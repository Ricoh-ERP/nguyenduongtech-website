import { scenario, simulationSchedule } from "./engine.mjs";
import type { RequestRoute, ScenarioDefinition } from "./types";

export type Point = { x: number; y: number };
export type FlowNode = { id: string; x: number; y: number; width: number; height: number; title: { vi: string; en: string }; subtitle: { vi: string; en: string }; tone: "teal" | "amber" | "green" | "navy"; ports: Record<string, Point> };
export type FlowEdgeKind = "request" | "search" | "analytics" | "abstention" | "response";
export type FlowEdge = { id: string; fromPort: string; toPort: string; d: string; kind: FlowEdgeKind; points: Point[] };
export type FlowAnchor = { id: string; point: Point; kind: "requester" | "queue" | "junction" | "hold"; owner?: string };
export type PacketTokenKind = "request" | "semantic" | "keyword";
export type PacketPose = { visible: boolean; requestId: string; tokenKind: PacketTokenKind; phaseId: string | null; edgeId?: string; progress?: number; holdAnchorId?: string };

const node = (id: string, x: number, y: number, width: number, height: number, title: string, subtitle: string, tone: FlowNode["tone"], ports: Record<string, Point>): FlowNode => ({ id, x, y, width, height, title: { vi: title, en: title }, subtitle: { vi: subtitle, en: subtitle }, tone, ports });

export const FLOW_VIEWBOX = "0 0 1280 560";
export const RESPONSE_ARRIVAL_HOLD_MS = 100;

export const FLOW_NODES: FlowNode[] = [
  node("gateway", 88, 132, 108, 160, "API GATEWAY", "ingress · requestId", "teal", {
    inR01: { x: 88, y: 146 }, inR02: { x: 88, y: 186 }, inR03: { x: 88, y: 226 }, inR04: { x: 88, y: 266 }, out: { x: 196, y: 212 },
  }),
  node("queue", 248, 162, 108, 100, "FIFO QUEUE", "2 worker slots", "navy", {
    in: { x: 248, y: 212 },
  }),
  node("workers", 406, 162, 120, 100, "2 WORKERS", "bounded concurrency", "teal", {
    in0: { x: 406, y: 220 }, in1: { x: 406, y: 244 }, out0: { x: 526, y: 220 }, out1: { x: 526, y: 244 },
  }),
  node("index", 572, 162, 118, 100, "INDEX LOOKUP", "24 synthetic records", "teal", {
    in: { x: 572, y: 212 }, out: { x: 690, y: 212 },
  }),
  node("semantic", 752, 66, 132, 88, "SEMANTIC SEARCH", "vector candidates", "teal", {
    in: { x: 752, y: 110 }, out: { x: 884, y: 110 },
  }),
  node("keyword", 752, 270, 132, 88, "KEYWORD SEARCH", "BM25 candidates", "teal", {
    in: { x: 752, y: 314 }, out: { x: 884, y: 314 },
  }),
  node("fusion", 944, 174, 82, 76, "RRF", "rank merge", "teal", {
    in: { x: 944, y: 234 }, out: { x: 1026, y: 234 },
  }),
  node("rerank", 1038, 174, 82, 76, "RERANK", "evidence score", "teal", {
    in: { x: 1038, y: 234 }, out: { x: 1120, y: 234 },
  }),
  node("evidence", 1138, 174, 112, 76, "EVIDENCE GATE", "selected source", "teal", {
    in: { x: 1138, y: 234 }, out: { x: 1250, y: 234 },
  }),
  node("analytics", 572, 366, 118, 72, "Q2 METRICS", "structured query", "navy", {
    in: { x: 572, y: 426 }, out: { x: 690, y: 426 }, hold: { x: 631, y: 426 },
  }),
  node("summary", 752, 366, 132, 72, "SUMMARIZE", "verified totals", "navy", {
    in: { x: 752, y: 426 }, out: { x: 884, y: 426 }, hold: { x: 818, y: 426 },
  }),
  node("abstain", 1004, 302, 108, 76, "ABSTAIN", "no supported claim", "amber", {
    in: { x: 1004, y: 362 }, out: { x: 1112, y: 362 },
  }),
  node("synthesis", 1138, 298, 112, 80, "SYNTHESIS", "grounded answer", "teal", {
    in: { x: 1138, y: 362 }, out: { x: 1250, y: 362 },
  }),
  node("verify", 996, 408, 130, 76, "VERIFY", "source · arithmetic", "green", {
    inRag: { x: 1126, y: 426 }, inAnalytics: { x: 996, y: 446 }, inAbstain: { x: 1032, y: 408 }, out: { x: 1061, y: 484 },
  }),
  node("return", 612, 444, 170, 64, "RESPONSE ROUTER", "requestId → requesterId", "green", {
    in: { x: 782, y: 476 }, out: { x: 612, y: 498 },
  }),
];

const nodeById = new Map(FLOW_NODES.map((item) => [item.id, item]));
export const REQUEST_IDS = scenario.requests.map((request) => request.id);
const requesterY: Record<string, number> = { R01: 146, R02: 186, R03: 226, R04: 266 };

export const FLOW_ANCHORS: FlowAnchor[] = [
  ...REQUEST_IDS.map((id) => ({ id: `requester-${id}`, point: { x: 42, y: requesterY[id] }, kind: "requester" as const })),
  { id: "queue-slot-0", point: { x: 278, y: 242 }, kind: "queue", owner: "queue" },
  { id: "queue-slot-1", point: { x: 326, y: 242 }, kind: "queue", owner: "queue" },
  { id: "search-fork", point: { x: 720, y: 212 }, kind: "junction" },
  { id: "search-merge", point: { x: 920, y: 212 }, kind: "junction" },
  { id: "analytics-hold", point: { x: 631, y: 426 }, kind: "hold", owner: "analytics" },
  { id: "summary-hold", point: { x: 818, y: 426 }, kind: "hold", owner: "summary" },
  { id: "verify-hold", point: { x: 1061, y: 446 }, kind: "hold", owner: "verify" },
  { id: "response-router-split", point: { x: 624, y: 498 }, kind: "junction", owner: "return" },
  { id: "return-trunk-bottom", point: { x: 596, y: 544 }, kind: "junction", owner: "return" },
  { id: "return-side-bottom", point: { x: 16, y: 544 }, kind: "junction", owner: "return" },
  ...REQUEST_IDS.map((id) => ({ id: `return-trunk-exit-${id}`, point: { x: 16, y: requesterY[id] }, kind: "junction" as const, owner: "return" })),
];
const anchorById = new Map(FLOW_ANCHORS.map((item) => [item.id, item.point]));

type EdgeSpec = { id: string; from: string; to: string; via?: Point[]; kind: FlowEdgeKind };
const endpoint = (ref: string): Point => {
  const [nodeId, port] = ref.split(".");
  const point = nodeById.get(nodeId)?.ports[port] ?? anchorById.get(ref);
  if (!point) throw new Error(`Unknown flow port/anchor: ${ref}`);
  return point;
};
const edgeSpecs: EdgeSpec[] = [];
const add = (id: string, from: string, to: string, kind: FlowEdgeKind, via: Point[] = []) => edgeSpecs.push({ id, from, to, kind, via });

// Four stable requester ingress spokes enter one shared gateway and the FIFO.
for (const id of REQUEST_IDS) {
  const y = requesterY[id];
  add(`ingress-${id}`, `requester-${id}`, `gateway.in${id}`, "request", [{ x: 64, y }]);
  const gatewayLaneY = y <= 146 ? 212 : y <= 186 ? 186 : y <= 226 ? 226 : 250;
  add(`gateway-request-${id}`, `gateway.in${id}`, "gateway.out", "request", [{ x: 108, y }, { x: 108, y: gatewayLaneY }, { x: 176, y: gatewayLaneY }, { x: 176, y: 212 }]);
}
add("gateway-queue", "gateway.out", "queue.in", "request");
add("queue-slot-0", "queue.in", "queue-slot-0", "request", [{ x: 278, y: 212 }, { x: 278, y: 242 }]);
add("queue-slot-1", "queue.in", "queue-slot-1", "request", [{ x: 326, y: 212 }, { x: 326, y: 242 }]);
add("dispatch-R01", "queue-slot-0", "workers.in0", "request", [{ x: 356, y: 242 }, { x: 356, y: 220 }]);
add("dispatch-R02", "queue-slot-1", "workers.in1", "request", [{ x: 356, y: 242 }, { x: 356, y: 244 }]);
add("dispatch-R03", "queue-slot-0", "workers.in1", "request", [{ x: 368, y: 242 }, { x: 368, y: 244 }]);
add("dispatch-R04", "queue-slot-1", "workers.in0", "request", [{ x: 344, y: 242 }, { x: 344, y: 220 }]);
add("worker-0-process", "workers.in0", "workers.out0", "request");
add("worker-1-process", "workers.in1", "workers.out1", "request");
add("worker-0-index", "workers.out0", "index.in", "request", [{ x: 548, y: 220 }, { x: 548, y: 212 }]);
add("worker-1-index", "workers.out1", "index.in", "request", [{ x: 548, y: 244 }, { x: 548, y: 212 }]);
add("index-read", "index.in", "index.out", "search", [{ x: 590, y: 212 }, { x: 672, y: 212 }]);
add("worker-1-metrics", "workers.out1", "analytics.in", "analytics", [{ x: 548, y: 244 }, { x: 548, y: 426 }]);

// The index fork and two independently visible retrieval branches converge at RRF.
add("index-fork", "index.out", "search-fork", "search");
add("fork-semantic-in", "search-fork", "semantic.in", "search", [{ x: 720, y: 110 }]);
add("semantic-scan", "semantic.in", "semantic.out", "search", [{ x: 778, y: 110 }, { x: 778, y: 138 }, { x: 858, y: 138 }, { x: 858, y: 110 }]);
add("semantic-merge", "semantic.out", "search-merge", "search", [{ x: 904, y: 110 }, { x: 904, y: 212 }]);
add("fork-keyword-in", "search-fork", "keyword.in", "search", [{ x: 720, y: 314 }]);
add("keyword-scan", "keyword.in", "keyword.out", "search", [{ x: 778, y: 314 }, { x: 778, y: 342 }, { x: 858, y: 342 }, { x: 858, y: 314 }]);
add("keyword-merge", "keyword.out", "search-merge", "search", [{ x: 904, y: 314 }, { x: 904, y: 212 }]);
add("merge-rrf", "search-merge", "fusion.in", "search", [{ x: 920, y: 234 }]);
add("rrf-score", "fusion.in", "fusion.out", "search");
add("rrf-rerank", "fusion.out", "rerank.in", "search");
add("rerank-score", "rerank.in", "rerank.out", "search");
add("rerank-evidence", "rerank.out", "evidence.in", "search");
add("evidence-select", "evidence.in", "evidence.out", "search");
add("evidence-synthesis", "evidence.out", "synthesis.in", "search", [{ x: 1264, y: 234 }, { x: 1264, y: 362 }]);
add("synthesis-compose", "synthesis.in", "synthesis.out", "search");
add("synthesis-verify", "synthesis.out", "verify.inRag", "response", [{ x: 1264, y: 362 }, { x: 1264, y: 426 }]);
add("rerank-abstain", "rerank.out", "abstain.in", "abstention", [{ x: 1128, y: 234 }, { x: 1128, y: 362 }]);
add("abstain-decision", "abstain.in", "abstain.out", "abstention");
add("abstain-verify", "abstain.out", "verify.inAbstain", "abstention", [{ x: 1126, y: 362 }, { x: 1126, y: 392 }, { x: 1032, y: 392 }]);

// Structured metrics stay isolated from the document retrieval branch.
add("metrics-summary", "analytics.out", "summary.in", "analytics");
add("summary-scan", "summary.in", "summary.hold", "analytics", [{ x: 784, y: 426 }]);
add("summary-ready", "summary.hold", "summary.out", "analytics", [{ x: 852, y: 426 }]);
add("metrics-scan", "analytics.in", "analytics.hold", "analytics", [{ x: 590, y: 426 }]);
add("metrics-ready", "analytics.hold", "analytics.out", "analytics", [{ x: 672, y: 426 }]);
add("summary-verify", "summary.out", "verify.inAnalytics", "analytics", [{ x: 918, y: 426 }, { x: 918, y: 446 }]);
add("verify-rag", "verify.inRag", "verify.out", "response", [{ x: 1126, y: 446 }, { x: 1061, y: 446 }]);
add("verify-analytics", "verify.inAnalytics", "verify.out", "analytics", [{ x: 996, y: 484 }]);
add("verify-abstain", "verify.inAbstain", "verify.out", "abstention", [{ x: 1032, y: 446 }, { x: 1061, y: 446 }]);
add("verify-response-router", "verify.out", "return.in", "response", [{ x: 1061, y: 520 }, { x: 782, y: 520 }]);
add("response-router-dispatch", "return.in", "response-router-split", "response", [{ x: 782, y: 498 }]);
add("response-router-output", "response-router-split", "return.out", "response");
add("response-router-trunk-entry", "return.out", "return-trunk-bottom", "response", [{ x: 596, y: 498 }]);
add("response-return-bottom", "return-trunk-bottom", "return-side-bottom", "response");
add("response-return-side", "return-side-bottom", "return-trunk-exit-R01", "response");
for (const id of REQUEST_IDS) {
  add(`return-${id}`, `return-trunk-exit-${id}`, `requester-${id}`, "response");
}

export const FLOW_EDGES: FlowEdge[] = edgeSpecs.map((spec) => {
  const points = [endpoint(spec.from), ...(spec.via ?? []), endpoint(spec.to)];
  const d = points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`).join(" ");
  return { id: spec.id, fromPort: spec.from, toPort: spec.to, d, kind: spec.kind, points };
});
export const FLOW_EDGE_BY_ID = new Map(FLOW_EDGES.map((edge) => [edge.id, edge]));

const scheduleById = new Map(simulationSchedule.schedules.map((item) => [item.requestId, item]));
const definitionById = new Map(scenario.requests.map((item) => [item.id, item]));
type RouteStep = { edgeId: string; from: number; to: number; progressStart?: number; progressEnd?: number };
const queueSlotFor = (requestId: string) => requestId === "R02" || requestId === "R04" ? 1 : 0;
function edgeLength(edgeId: string) {
  const edge = FLOW_EDGE_BY_ID.get(edgeId);
  if (!edge) return 1;
  let length = 0;
  for (let index = 1; index < edge.points.length; index += 1) length += Math.hypot(edge.points[index].x - edge.points[index - 1].x, edge.points[index].y - edge.points[index - 1].y);
  return length;
}
function routePose(requestId: string, timeMs: number, phaseId: string, steps: RouteStep[]): PacketPose {
  const duration = steps.at(-1)!.to - steps[0].from;
  const elapsed = Math.max(0, Math.min(duration, timeMs - steps[0].from));
  const lengths = steps.map((step) => edgeLength(step.edgeId) * Math.abs((step.progressEnd ?? 1) - (step.progressStart ?? 0)));
  const fullLength = lengths.reduce((sum, length) => sum + length, 0);
  let remaining = fullLength * elapsed / duration;
  for (let index = 0; index < steps.length; index += 1) {
    const edge = steps[index];
    const length = lengths[index];
    if (remaining <= length || index === steps.length - 1) {
      const start = edge.progressStart ?? 0;
      const end = edge.progressEnd ?? 1;
      const segmentProgress = length === 0 ? 1 : Math.max(0, Math.min(1, remaining / length));
      return { visible: true, requestId, tokenKind: "request", phaseId, edgeId: edge.edgeId, progress: start + (end - start) * segmentProgress };
    }
    remaining -= length;
  }
  return { visible: false, requestId, tokenKind: "request", phaseId };
}
function routeEdges(route: RequestRoute, phaseId: string, slotIndex: number, requestId: string): string[] {
  const workerIndex = slotIndex;
  const worker = workerIndex === 0 ? "worker-0" : "worker-1";
  if (phaseId === "intent_acl") return [`dispatch-${requestId}`, `${worker}-process`, `${worker}-${route === "analytics" ? "metrics" : "index"}`, ...(route === "analytics" ? [] : ["index-read"])];
  if (phaseId === "fusion") return ["merge-rrf", "rrf-score"];
  if (phaseId === "rerank") return ["rrf-rerank", "rerank-score"];
  if (phaseId === "context_gate") return ["rerank-evidence", "evidence-select"];
  if (phaseId === "synthesis") return ["evidence-synthesis", "synthesis-compose"];
  if (phaseId === "insufficient_evidence") return ["rerank-abstain", "abstain-decision"];
  if (phaseId === "verify") return route === "analytics" ? ["summary-verify", "verify-analytics"] : ["synthesis-verify", "verify-rag"];
  if (phaseId === "verify_abstention") return ["abstain-verify", "verify-abstain"];
  if (phaseId === "return") return ["verify-response-router", "response-router-dispatch", "response-router-output", "response-router-trunk-entry", "response-return-bottom", "response-return-side", `return-${requestId}`];
  if (phaseId === "metrics_query") return ["metrics-scan", "metrics-ready", "metrics-summary"];
  if (phaseId === "summarize") return ["summary-scan", "summary-ready"];
  return [];
}
export function resolvePacketPose(requestId: string, timeMs: number, tokenKind: PacketTokenKind = "request"): PacketPose {
  const request = definitionById.get(requestId);
  const schedule = scheduleById.get(requestId);
  if (!request || !schedule || !Number.isFinite(timeMs)) return { visible: false, requestId, tokenKind, phaseId: null };
  const { arrivalMs, enqueueMs, dispatchMs, deliverMs, slotIndex } = schedule;
  if (timeMs < arrivalMs || timeMs > deliverMs) return { visible: false, requestId, tokenKind, phaseId: null };
  const retrievalPhase = routeDurationFor(request.route, "parallel_retrieval");
  if (tokenKind !== "request" && (request.route === "analytics" || !retrievalPhase || timeMs < dispatchMs + retrievalPhase.startMs)) {
    return { visible: false, requestId, tokenKind, phaseId: request.route === "analytics" ? "metrics_query" : "intent_acl" };
  }
  if (timeMs < enqueueMs) {
    const localProgress = (timeMs - arrivalMs) / scenario.ingressMs;
    const ingressEdge = FLOW_EDGE_BY_ID.get(`ingress-${requestId}`)!;
    const ingressEdges = [ingressEdge.id, `gateway-request-${requestId}`, "gateway-queue", `queue-slot-${queueSlotFor(requestId)}`];
    const lengths = ingressEdges.map(edgeLength);
    let remaining = localProgress * lengths.reduce((sum, length) => sum + length, 0);
    for (let index = 0; index < ingressEdges.length; index += 1) {
      if (remaining <= lengths[index] || index === ingressEdges.length - 1) return { visible: true, requestId, tokenKind, phaseId: "ingress", edgeId: ingressEdges[index], progress: remaining / lengths[index] };
      remaining -= lengths[index];
    }
  }
  if (timeMs < dispatchMs) {
    const anchorId = `queue-slot-${queueSlotFor(requestId)}`;
    return { visible: true, requestId, tokenKind, phaseId: "queued", holdAnchorId: anchorId };
  }

  const relative = timeMs - dispatchMs;
  if (tokenKind !== "request") {
    if (!retrievalPhase) return { visible: false, requestId, tokenKind, phaseId: "parallel_retrieval" };
    const branchStart = retrievalPhase.startMs;
    const readyAt = scenario.branchReadyOffsetMsFromDispatch[tokenKind];
    if (request.route !== "rag" && request.route !== "abstain") return { visible: false, requestId, tokenKind, phaseId: "parallel_retrieval" };
    if (relative < branchStart) return { visible: false, requestId, tokenKind, phaseId: "parallel_retrieval" };
    if (relative > readyAt && relative < retrievalPhase.endMs) return { visible: true, requestId, tokenKind, phaseId: "parallel_retrieval", holdAnchorId: "search-merge" };
    if (relative >= retrievalPhase.endMs) return { visible: false, requestId, tokenKind, phaseId: "parallel_retrieval" };
    const branchEdges = tokenKind === "semantic" ? ["index-fork", "fork-semantic-in", "semantic-scan", "semantic-merge"] : ["index-fork", "fork-keyword-in", "keyword-scan", "keyword-merge"];
    const pose = routePose(requestId, relative, "parallel_retrieval", branchEdges.map((edgeId) => ({ edgeId, from: branchStart, to: readyAt })));
    return { ...pose, tokenKind, phaseId: "parallel_retrieval" };
  }

  const profileId = request.route === "analytics" ? "analytics" : request.route === "abstain" ? "abstain" : "rag";
  const phase = scenario.phaseProfiles[profileId].find((candidate) => relative >= candidate.startMs && relative < candidate.endMs);
  if (phase?.id === "parallel_retrieval") return { visible: false, requestId, tokenKind, phaseId: phase.id };
  if (!phase) {
    if (timeMs === deliverMs) return { visible: true, requestId, tokenKind, phaseId: "delivered", holdAnchorId: `requester-${requestId}` };
    return { visible: false, requestId, tokenKind, phaseId: null };
  }
  if (phase.id === "return" && relative >= phase.endMs - RESPONSE_ARRIVAL_HOLD_MS) {
    return { visible: true, requestId, tokenKind, phaseId: "return", holdAnchorId: `requester-${requestId}` };
  }
  const ids = routeEdges(request.route, phase.id, slotIndex, requestId);
  if (!ids.length) return { visible: true, requestId, tokenKind, phaseId: phase.id, holdAnchorId: phase.id === "summarize" ? "summary-hold" : "verify-hold" };
  const motionEndMs = phase.id === "return" ? phase.endMs - RESPONSE_ARRIVAL_HOLD_MS : phase.endMs;
  const requesterExitProgress = (544 - requesterY[requestId]) / (544 - requesterY.R01);
  const steps: RouteStep[] = ids
    .map((edgeId) => ({
      edgeId,
      from: phase.startMs,
      to: motionEndMs,
      ...(edgeId === "response-return-side" ? { progressStart: 0, progressEnd: requesterExitProgress } : {}),
    }));
  return routePose(requestId, relative, phase.id, steps);
}

export function getRouteEdgeIds(requestId: string, tokenKind: PacketTokenKind = "request"): string[] {
  const request = definitionById.get(requestId);
  if (!request) return [];
  const ids = new Set<string>();
  for (let timeMs = 0; timeMs <= simulationSchedule.durationMs; timeMs += 1) {
    const pose = resolvePacketPose(requestId, timeMs, tokenKind);
    if (pose.edgeId) ids.add(pose.edgeId);
  }
  return [...ids];
}

export function validateRouteGeometry(input: { nodes?: FlowNode[]; edges?: FlowEdge[] } = {}) {
  const nodes = input.nodes ?? FLOW_NODES;
  const edges = input.edges ?? FLOW_EDGES;
  const errors: string[] = [];
  for (const edge of edges) {
    if (!edge.d || edge.points.length < 2 || edge.points.some((point) => !Number.isFinite(point.x) || !Number.isFinite(point.y))) errors.push(`${edge.id}: invalid path points`);
    if (!(edge.points.slice(1).reduce((sum, point, index) => sum + Math.hypot(point.x - edge.points[index].x, point.y - edge.points[index].y), 0) > 0)) errors.push(`${edge.id}: zero path length`);
    const [fromNode, fromPort] = edge.fromPort.split(".");
    const [toNode, toPort] = edge.toPort.split(".");
    const from = nodeById.get(fromNode)?.ports[fromPort] ?? anchorById.get(edge.fromPort);
    const to = nodeById.get(toNode)?.ports[toPort] ?? anchorById.get(edge.toPort);
    if (!from || !to) errors.push(`${edge.id}: unresolved endpoint`);
    else {
      if (Math.hypot(from.x - edge.points[0].x, from.y - edge.points[0].y) > 0.5) errors.push(`${edge.id}: start does not match port`);
      if (Math.hypot(to.x - edge.points.at(-1)!.x, to.y - edge.points.at(-1)!.y) > 0.5) errors.push(`${edge.id}: end does not match port`);
    }
    const ownerOf = (ref: string) => {
      if (ref.includes(".")) return ref.split(".")[0];
      return FLOW_ANCHORS.find((anchor) => anchor.id === ref)?.owner;
    };
    const allowedOwners = new Set([ownerOf(edge.fromPort), ownerOf(edge.toPort)]);
    for (let index = 1; index < edge.points.length; index += 1) {
      const start = edge.points[index - 1], end = edge.points[index];
      for (const candidate of nodes) {
        if (allowedOwners.has(candidate.id)) continue;
        const inset = 1;
        const horizontalOverlap = start.y === end.y
          && start.y > candidate.y + inset && start.y < candidate.y + candidate.height - inset
          && Math.max(Math.min(start.x, end.x), candidate.x + inset) < Math.min(Math.max(start.x, end.x), candidate.x + candidate.width - inset);
        const verticalOverlap = start.x === end.x
          && start.x > candidate.x + inset && start.x < candidate.x + candidate.width - inset
          && Math.max(Math.min(start.y, end.y), candidate.y + inset) < Math.min(Math.max(start.y, end.y), candidate.y + candidate.height - inset);
        if (horizontalOverlap || verticalOverlap) errors.push(`${edge.id}: passes behind unrelated node ${candidate.id}`);
      }
    }
  }
  const intendedTouching = new Set(["gateway", "queue", "workers", "index", "semantic", "keyword", "fusion", "rerank", "evidence", "analytics", "summary", "abstain", "synthesis", "verify", "return"]);
  for (let i = 0; i < nodes.length; i += 1) for (let j = i + 1; j < nodes.length; j += 1) {
    const a = nodes[i], b = nodes[j];
    const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
    const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);
    if (overlapX > 0 && overlapY > 0 && intendedTouching.has(a.id) && intendedTouching.has(b.id)) errors.push(`node overlap: ${a.id}/${b.id} (${overlapX}×${overlapY})`);
  }
  return errors;
}

export function routeDurationFor(route: RequestRoute, phaseId: string, input: ScenarioDefinition = scenario) {
  const id = route === "analytics" ? "analytics" : route === "abstain" ? "abstain" : "rag";
  return input.phaseProfiles[id].find((phase) => phase.id === phaseId) ?? null;
}
