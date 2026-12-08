import test from "node:test";
import assert from "node:assert/strict";
import {
  FLOW_ANCHORS,
  FLOW_EDGES,
  FLOW_NODES,
  RESPONSE_ARRIVAL_HOLD_MS,
  getRouteEdgeIds,
  resolvePacketPose,
  validateRouteGeometry,
} from "../src/app/[locale]/components/enterprise-ai/request-flow/route-geometry.ts";
import { scenario, simulationSchedule } from "../src/app/[locale]/components/enterprise-ai/request-flow/engine.mjs";

const requests = scenario.requests.map((request) => request.id);
const anchorById = new Map(FLOW_ANCHORS.map((anchor) => [anchor.id, anchor.point]));
const edgeById = new Map(FLOW_EDGES.map((edge) => [edge.id, edge]));
const scheduleById = new Map(simulationSchedule.schedules.map((schedule) => [schedule.requestId, schedule]));

function pointOnEdge(edge, progress) {
  const segments = edge.points.slice(1).map((point, index) => ({
    from: edge.points[index],
    to: point,
    length: Math.hypot(point.x - edge.points[index].x, point.y - edge.points[index].y),
  }));
  const fullLength = segments.reduce((sum, segment) => sum + segment.length, 0);
  let remaining = fullLength * Math.max(0, Math.min(1, progress));
  for (const segment of segments) {
    if (remaining <= segment.length) {
      const t = segment.length ? remaining / segment.length : 0;
      return { x: segment.from.x + (segment.to.x - segment.from.x) * t, y: segment.from.y + (segment.to.y - segment.from.y) * t };
    }
    remaining -= segment.length;
  }
  return edge.points.at(-1);
}

function pointForPose(pose) {
  if (pose.edgeId) return pointOnEdge(edgeById.get(pose.edgeId), pose.progress);
  if (pose.holdAnchorId) return anchorById.get(pose.holdAnchorId);
  return null;
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function segmentIntersections(a, b) {
  const points = [];
  const overlaps = [];
  for (let i = 1; i < a.points.length; i += 1) for (let j = 1; j < b.points.length; j += 1) {
    const a1 = a.points[i - 1], a2 = a.points[i], b1 = b.points[j - 1], b2 = b.points[j];
    if (a1.y === a2.y && b1.x === b2.x && b1.x >= Math.min(a1.x, a2.x) && b1.x <= Math.max(a1.x, a2.x) && a1.y >= Math.min(b1.y, b2.y) && a1.y <= Math.max(b1.y, b2.y)) {
      points.push({ x: b1.x, y: a1.y });
    }
    if (a1.x === a2.x && b1.y === b2.y && a1.x >= Math.min(b1.x, b2.x) && a1.x <= Math.max(b1.x, b2.x) && b1.y >= Math.min(a1.y, a2.y) && b1.y <= Math.max(a1.y, a2.y)) {
      points.push({ x: a1.x, y: b1.y });
    }
    if (a1.y === a2.y && b1.y === b2.y && a1.y === b1.y) {
      const low = Math.max(Math.min(a1.x, a2.x), Math.min(b1.x, b2.x));
      const high = Math.min(Math.max(a1.x, a2.x), Math.max(b1.x, b2.x));
      if (high > low) overlaps.push({ from: { x: low, y: a1.y }, to: { x: high, y: a1.y } });
    }
    if (a1.x === a2.x && b1.x === b2.x && a1.x === b1.x) {
      const low = Math.max(Math.min(a1.y, a2.y), Math.min(b1.y, b2.y));
      const high = Math.min(Math.max(a1.y, a2.y), Math.max(b1.y, b2.y));
      if (high > low) overlaps.push({ from: { x: a1.x, y: low }, to: { x: a1.x, y: high } });
    }
  }
  return { points, overlaps };
}

test("canonical nodes, ports, and visible edge geometry are valid and non-overlapping", () => {
  assert.deepEqual(validateRouteGeometry(), []);
  const nodeById = new Map(FLOW_NODES.map((node) => [node.id, node]));
  for (const node of FLOW_NODES) {
    for (const [name, port] of Object.entries(node.ports)) {
      assert.ok(port.x >= node.x - 0.5 && port.x <= node.x + node.width + 0.5, `${node.id}.${name} x outside node bounds`);
      assert.ok(port.y >= node.y - 0.5 && port.y <= node.y + node.height + 0.5, `${node.id}.${name} y outside node bounds`);
    }
  }
  for (const edge of FLOW_EDGES) {
    assert.ok(edge.d.startsWith("M") && edge.d.length > 5, `${edge.id} has empty d`);
    assert.ok(edge.points.length >= 2, `${edge.id} has fewer than two points`);
    assert.ok(edge.points.every((point) => Number.isFinite(point.x) && Number.isFinite(point.y)), `${edge.id} has a non-finite point`);
    const length = edge.points.slice(1).reduce((sum, point, index) => sum + distance(point, edge.points[index]), 0);
    assert.ok(length > 0, `${edge.id} has no length`);
    for (let index = 1; index < edge.points.length; index += 1) {
      assert.ok(edge.points[index].x === edge.points[index - 1].x || edge.points[index].y === edge.points[index - 1].y, `${edge.id} contains an unexplained diagonal segment`);
    }
    const start = edge.fromPort.includes(".") ? nodeById.get(edge.fromPort.split(".")[0])?.ports[edge.fromPort.split(".")[1]] : anchorById.get(edge.fromPort);
    const end = edge.toPort.includes(".") ? nodeById.get(edge.toPort.split(".")[0])?.ports[edge.toPort.split(".")[1]] : anchorById.get(edge.toPort);
    assert.ok(start && end, `${edge.id} endpoint does not resolve`);
    assert.ok(distance(start, edge.points[0]) <= 0.5, `${edge.id} start misses its port`);
    assert.ok(distance(end, edge.points.at(-1)) <= 0.5, `${edge.id} end misses its port`);
    const canonicalD = edge.points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x} ${point.y}`).join(" ");
    assert.equal(edge.d, canonicalD, `${edge.id} path differs from canonical points`);
  }
});

test("every animated edge is a visible canonical edge and every edge is exercised", () => {
  const animated = new Set();
  for (const requestId of requests) for (const tokenKind of ["request", "semantic", "keyword"]) {
    for (const id of getRouteEdgeIds(requestId, tokenKind)) animated.add(id);
  }
  assert.equal(animated.size, FLOW_EDGES.length, "some visible edges have no packet route sample");
  for (const edge of FLOW_EDGES) assert.ok(animated.has(edge.id), `${edge.id} is visible but never animated`);
  assert.equal(new Set(FLOW_EDGES.map((edge) => edge.id)).size, FLOW_EDGES.length, "edge ids must be unique");
});

test("shared outer return trunk and requester spokes do not cross ingress or node cards", () => {
  const returnEdges = FLOW_EDGES.filter((edge) => edge.kind === "response");
  const ingressEdges = FLOW_EDGES.filter((edge) => edge.id.startsWith("ingress-"));
  const allowedRequesterJoins = new Set();
  for (const requestId of requests) allowedRequesterJoins.add(`return-${requestId}|ingress-${requestId}|${anchorById.get(`requester-${requestId}`).x},${anchorById.get(`requester-${requestId}`).y}`);

  for (const response of returnEdges) for (const ingress of ingressEdges) {
    const { points, overlaps } = segmentIntersections(response, ingress);
    assert.deepEqual(overlaps, [], `${response.id} overlaps ${ingress.id}`);
    for (const point of points) {
      const allowed = allowedRequesterJoins.has(`${response.id}|${ingress.id}|${point.x},${point.y}`);
      assert.ok(allowed, `${response.id} crosses ${ingress.id} at (${point.x}, ${point.y})`);
    }
  }

  for (const requestId of requests) {
    const edge = edgeById.get(`return-${requestId}`);
    const requester = anchorById.get(`requester-${requestId}`);
    assert.ok(edge);
    assert.deepEqual(edge.points, [{ x: 16, y: requester.y }, requester], `${requestId} response has a short, isolated requester spoke`);
    for (const candidate of FLOW_EDGES) {
      if (candidate.id.startsWith("ingress-")) {
        if (candidate.id === `ingress-${requestId}`) {
          assert.equal(candidate.points[0].x, requester.x, "return and matching ingress meet only at their requester's anchor");
          assert.equal(edge.points.at(-1).x, requester.x);
        } else {
          assert.notEqual(candidate.points[0].y, requester.y, `${edge.id} crosses ${candidate.id}`);
        }
      }
    }
  }
});

test("all request and branch poses stay on finite connected routes from arrival through delivery", () => {
  const counts = new Map();
  const routeIds = new Map();
  for (const requestId of requests) {
    const schedule = scheduleById.get(requestId);
    assert.ok(schedule);
    for (const tokenKind of ["request", "semantic", "keyword"]) {
      let visibleCount = 0;
      let edgeCount = 0;
      const seenEdges = new Set();
      let prior = null;
      for (let timeMs = 0; timeMs <= simulationSchedule.durationMs; timeMs += 50) {
        const pose = resolvePacketPose(requestId, timeMs, tokenKind);
        if (timeMs < schedule.arrivalMs || timeMs > schedule.deliverMs) assert.equal(pose.visible, false, `${requestId}/${tokenKind} visible outside lifetime at ${timeMs}`);
        if (!pose.visible) {
          prior = null;
          continue;
        }
        visibleCount += 1;
        const current = pointForPose(pose);
        assert.ok(current && Number.isFinite(current.x) && Number.isFinite(current.y), `${requestId}/${tokenKind} has no finite point at ${timeMs}`);
        if (pose.edgeId) {
          edgeCount += 1;
          seenEdges.add(pose.edgeId);
          assert.ok(edgeById.has(pose.edgeId), `${requestId}/${tokenKind} references invisible edge ${pose.edgeId}`);
          assert.ok(Number.isFinite(pose.progress) && pose.progress >= 0 && pose.progress <= 1, `${requestId}/${tokenKind} invalid progress at ${timeMs}`);
        } else assert.ok(pose.holdAnchorId && anchorById.has(pose.holdAnchorId), `${requestId}/${tokenKind} floating hold at ${timeMs}`);
        if (prior && timeMs - prior.timeMs <= 50) {
          const jump = distance(prior.point, current);
          assert.ok(jump < 100, `${requestId}/${tokenKind} jumped ${jump.toFixed(2)} SVG units between ${prior.timeMs} and ${timeMs}`);
        }
        prior = { timeMs, point: current };
      }
      counts.set(`${requestId}/${tokenKind}`, { visibleCount, edgeCount });
      routeIds.set(`${requestId}/${tokenKind}`, [...seenEdges]);
      if (requestId === "R02" && tokenKind !== "request") assert.equal(visibleCount, 0, "analytics request must not render retrieval branches");
      if (tokenKind !== "request" && requestId !== "R02") assert.ok(visibleCount > 0 && edgeCount > 0, `${requestId}/${tokenKind} branch was not sampled`);
      if (tokenKind === "request") assert.ok(visibleCount > 0 && edgeCount > 0, `${requestId} request was not sampled`);
    }
  }

  const report = Object.fromEntries(counts);
  assert.deepEqual(Object.keys(report).length, 12);
  for (const [requestId, schedule] of scheduleById) {
    const requesterArrival = resolvePacketPose(requestId, schedule.deliverMs - RESPONSE_ARRIVAL_HOLD_MS, "request");
    assert.equal(requesterArrival.phaseId, "return", `${requestId} must reach its requester before delivery`);
    assert.equal(requesterArrival.holdAnchorId, `requester-${requestId}`, `${requestId} must hold at its requester before the answer is delivered`);
    const delivered = resolvePacketPose(requestId, schedule.deliverMs, "request");
    assert.equal(delivered.phaseId, "delivered");
    assert.equal(delivered.holdAnchorId, requesterArrival.holdAnchorId);
    assert.equal(resolvePacketPose(requestId, schedule.deliverMs + 1, "request").visible, false, `${requestId} remained visible after delivery`);
  }

  assert.ok(!routeIds.get("R02/request").some((id) => /index|semantic|keyword|fusion|rerank|evidence/.test(id)), "R02 incorrectly entered the RAG route");
  for (const timeMs of Array.from({ length: 295 }, (_, index) => index * 50)) {
    assert.notEqual(resolvePacketPose("R04", timeMs).phaseId, "synthesis", `R04 fabricated a synthesis phase at ${timeMs}`);
  }
  assert.deepEqual(report["R02/request"].visibleCount > 0, true);
});

test("one-millisecond adjacent poses do not teleport at edge, hold, or phase boundaries", () => {
  for (const requestId of requests) for (const tokenKind of ["request", "semantic", "keyword"]) {
    const schedule = scheduleById.get(requestId);
    let previous = null;
    for (let timeMs = schedule.arrivalMs; timeMs <= schedule.deliverMs; timeMs += 1) {
      const pose = resolvePacketPose(requestId, timeMs, tokenKind);
      if (!pose.visible) {
        previous = null;
        continue;
      }
      const point = pointForPose(pose);
      assert.ok(point && Number.isFinite(point.x) && Number.isFinite(point.y), `${requestId}/${tokenKind} invalid point at ${timeMs}`);
      if (previous) {
        const step = distance(previous.point, point);
        assert.ok(step < 5, `${requestId}/${tokenKind} jumped ${step.toFixed(3)} SVG units between ${previous.timeMs}ms and ${timeMs}ms`);
      }
      previous = { timeMs, point };
    }
  }
});

test("phase changes preserve endpoint continuity, branch merge timing, and stable request identity", () => {
  const boundaries = [];
  for (const request of scenario.requests) {
    const schedule = scheduleById.get(request.id);
    const profile = scenario.phaseProfiles[request.route === "analytics" ? "analytics" : request.route === "abstain" ? "abstain" : "rag"];
    boundaries.push(schedule.enqueueMs, schedule.dispatchMs, ...profile.map((phase) => schedule.dispatchMs + phase.startMs), schedule.deliverMs);
  }
  for (const requestId of requests) {
    const schedule = scheduleById.get(requestId);
    const request = scenario.requests.find((item) => item.id === requestId);
    const profile = scenario.phaseProfiles[request.route === "analytics" ? "analytics" : request.route === "abstain" ? "abstain" : "rag"];
    for (const phase of profile) {
      if (phase.id === "parallel_retrieval" || phase.id === "fusion") continue;
      const boundary = schedule.dispatchMs + phase.startMs;
      if (boundary <= schedule.arrivalMs || boundary > schedule.deliverMs) continue;
      const before = resolvePacketPose(requestId, boundary - 1, "request");
      const after = resolvePacketPose(requestId, boundary, "request");
      if (!before.visible && !after.visible) continue;
      assert.ok(before.visible && after.visible, `${requestId} visibility discontinuity at ${boundary}`);
      assert.ok(distance(pointForPose(before), pointForPose(after)) < 30, `${requestId} phase discontinuity at ${boundary}`);
    }
  }
  for (const requestId of ["R01", "R03", "R04"]) {
    const dispatch = scheduleById.get(requestId).dispatchMs;
    const semanticReady = dispatch + scenario.branchReadyOffsetMsFromDispatch.semantic;
    const keywordReady = dispatch + scenario.branchReadyOffsetMsFromDispatch.keyword;
    const semantic = resolvePacketPose(requestId, semanticReady, "semantic");
    const keyword = resolvePacketPose(requestId, keywordReady, "keyword");
    assert.equal(semantic.requestId, requestId);
    assert.equal(keyword.requestId, requestId);
    assert.equal(semantic.edgeId, "semantic-merge");
    assert.equal(semantic.progress, 1);
    assert.equal(keyword.edgeId, "keyword-merge");
    assert.equal(keyword.progress, 1);
    assert.equal(resolvePacketPose(requestId, semanticReady + 1, "semantic").holdAnchorId, "search-merge");
    assert.equal(resolvePacketPose(requestId, keywordReady + 1, "keyword").holdAnchorId, "search-merge");
  }
  assert.ok(boundaries.length > 0);
});
