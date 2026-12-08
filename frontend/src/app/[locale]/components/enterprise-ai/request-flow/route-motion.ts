import { FLOW_EDGES, resolvePacketPose } from "./route-geometry";

export type MeasuredFlowGeometry = {
  svg: SVGSVGElement;
  edges: Map<string, SVGPathElement>;
  lengths: Map<string, number>;
  anchors: Map<string, SVGCircleElement>;
};
export type FlowLengthCache = Map<string, { element: SVGPathElement; d: string; length: number }>;

function isMeasurable(svg: SVGSVGElement) {
  const rect = svg.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0 && getComputedStyle(svg).display !== "none" && getComputedStyle(svg).visibility !== "hidden";
}

export function measureFlowGeometry(root: ParentNode, cache: FlowLengthCache = new Map()): MeasuredFlowGeometry | null {
  const svg = root.querySelector<SVGSVGElement>("[data-flow-activity-map]");
  if (!svg || !isMeasurable(svg)) return null;
  const edges = new Map<string, SVGPathElement>();
  const lengths = new Map<string, number>();
  for (const definition of FLOW_EDGES) {
    const element = svg.querySelector<SVGPathElement>(`[data-flow-edge-id="${definition.id}"]`);
    if (!element || element.getAttribute("d") !== definition.d) return null;
    try {
      const d = element.getAttribute("d") ?? "";
      const cached = cache.get(definition.id);
      const length = cached?.element === element && cached.d === d ? cached.length : element.getTotalLength();
      if (!(length > 0) || !Number.isFinite(length)) return null;
      cache.set(definition.id, { element, d, length });
      edges.set(definition.id, element);
      lengths.set(definition.id, length);
    } catch {
      return null;
    }
  }
  const anchors = new Map<string, SVGCircleElement>();
  for (const anchor of svg.querySelectorAll<SVGCircleElement>("[data-flow-visible-anchors] > [data-flow-anchor-id]")) {
    const id = anchor.getAttribute("data-flow-anchor-id");
    if (id) anchors.set(id, anchor);
  }
  return { svg, edges, lengths, anchors };
}

function convertPoint(point: DOMPoint, source: SVGGraphicsElement, target: SVGGraphicsElement) {
  const sourceCtm = source.getScreenCTM();
  const targetCtm = target.getScreenCTM();
  if (!sourceCtm || !targetCtm) return null;
  return point.matrixTransform(sourceCtm).matrixTransform(targetCtm.inverse());
}

function hideMarker(marker: SVGCircleElement) {
  marker.setAttribute("opacity", "0");
  marker.removeAttribute("data-flow-edge-id");
  marker.removeAttribute("data-flow-progress");
  marker.removeAttribute("data-flow-hold-anchor-id");
}

export function paintFlowPackets(root: ParentNode, timeMs: number, geometry: MeasuredFlowGeometry | null) {
  const markers = root.querySelectorAll<SVGCircleElement>("[data-flow-request-id][data-flow-token-kind]");
  if (!geometry || !isMeasurable(geometry.svg)) {
    markers.forEach(hideMarker);
    return;
  }
  markers.forEach((marker) => {
    const requestId = marker.getAttribute("data-flow-request-id");
    const tokenKind = marker.getAttribute("data-flow-token-kind") as "request" | "semantic" | "keyword" | null;
    if (!requestId || !tokenKind) return hideMarker(marker);
    const pose = resolvePacketPose(requestId, timeMs, tokenKind);
    if (!pose.visible) return hideMarker(marker);
    const target = marker.parentElement;
    if (!(target instanceof SVGGraphicsElement)) return hideMarker(marker);
    let point: DOMPoint | null = null;
    if (pose.edgeId && pose.progress != null) {
      const edge = geometry.edges.get(pose.edgeId);
      const length = geometry.lengths.get(pose.edgeId);
      if (!edge || length == null) return hideMarker(marker);
      const localPoint = edge.getPointAtLength(length * Math.min(1, Math.max(0, pose.progress)));
      point = convertPoint(new DOMPoint(localPoint.x, localPoint.y), edge, target);
      marker.setAttribute("data-flow-edge-id", pose.edgeId);
      marker.setAttribute("data-flow-progress", String(pose.progress));
      marker.removeAttribute("data-flow-hold-anchor-id");
    } else if (pose.holdAnchorId) {
      const anchor = geometry.anchors.get(pose.holdAnchorId);
      if (!anchor) return hideMarker(marker);
      // Anchors and packet circles are direct, untransformed children of groups
      // in the same root SVG user coordinate system. Keep hold poses in those
      // canonical coordinates; converting through element CTMs here caused the
      // delivered R04 packet to retain its previous edge endpoint in production.
      point = new DOMPoint(Number(anchor.getAttribute("cx")), Number(anchor.getAttribute("cy")));
      marker.removeAttribute("data-flow-edge-id");
      marker.removeAttribute("data-flow-progress");
      marker.setAttribute("data-flow-hold-anchor-id", pose.holdAnchorId);
    }
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) return hideMarker(marker);
    marker.setAttribute("cx", String(point.x));
    marker.setAttribute("cy", String(point.y));
    marker.setAttribute("data-flow-phase-id", pose.phaseId ?? "");
    marker.setAttribute("opacity", "0.96");
  });
}
