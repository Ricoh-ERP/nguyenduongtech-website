import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import scenarioFixture from "../src/app/[locale]/components/enterprise-ai/request-flow/scenario-v3.json" with { type: "json" };
import demoFixture from "../src/app/[locale]/components/enterprise-ai/demo-data.fixture.json" with { type: "json" };
import {
  PLAYBACK_END_MS,
  SIMULATION_END_MS,
  buildSimulationEvents,
  getAnalyticsResult,
  getDocument,
  getEligibleDocuments,
  getFixtureParityErrors,
  getRequestDefinition,
  retrieveForRequest,
  scenario,
  simulationSchedule,
  stateAt,
  validateScenario,
} from "../src/app/[locale]/components/enterprise-ai/request-flow/engine.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

test("the frontend scenario matches the normative v3 fixture and validated demo corpus", async () => {
  const reference = JSON.parse(await fs.readFile(path.join(root, "docs/nd-rag-flow-redesign/fixtures/scenario-v3.json"), "utf8"));
  assert.deepEqual(getFixtureParityErrors(reference), []);
  assert.deepEqual(validateScenario(), []);
  assert.equal(scenarioFixture.requests.length, 4);
  assert.equal(demoFixture.documents.length, 24);
  assert.equal(demoFixture.documents.filter((document) => document.status === "archived").length, 1);
});

test("request identity, ingress, bounded FIFO slots, and out-of-order delivery are deterministic", () => {
  assert.deepEqual(simulationSchedule.schedules.map(({ requestId, requesterId, enqueueMs, dispatchMs, deliverMs, waitMs }) => ({ requestId, requesterId, enqueueMs, dispatchMs, deliverMs, waitMs })), [
    { requestId: "R01", requesterId: "quality", enqueueMs: 500, dispatchMs: 500, deliverMs: 9200, waitMs: 0 },
    { requestId: "R02", requesterId: "analytics", enqueueMs: 1300, dispatchMs: 1300, deliverMs: 5500, waitMs: 0 },
    { requestId: "R03", requesterId: "weekly", enqueueMs: 2100, dispatchMs: 5500, deliverMs: 14200, waitMs: 3400 },
    { requestId: "R04", requesterId: "unknown", enqueueMs: 2900, dispatchMs: 9200, deliverMs: 14700, waitMs: 6300 },
  ]);
  assert.equal(SIMULATION_END_MS, 14700);
  assert.equal(PLAYBACK_END_MS, 15000);

  const at3s = stateAt(3000);
  assert.deepEqual(at3s.queue, ["R03", "R04"]);
  assert.deepEqual(at3s.workers.map((worker) => worker.requestId), ["R01", "R02"]);
  assert.equal(Object.values(at3s.requests).filter((request) => request.status === "processing").length, 2);

  const at55s = stateAt(5500);
  assert.equal(at55s.requests.R02.status, "completed");
  assert.equal(at55s.requests.R03.status, "processing");
  assert.deepEqual(at55s.workers.map((worker) => worker.requestId), ["R01", "R03"]);

  const at92s = stateAt(9200);
  assert.equal(at92s.requests.R01.status, "completed");
  assert.equal(at92s.requests.R04.status, "processing");
  assert.deepEqual(at92s.requests.R01.response.citations, ["SOP-QC-07-v2"]);
  assert.equal(at92s.requests.R01.requesterId, "quality");
  assert.deepEqual(at92s.requests.R03.response, null);

  const at142 = stateAt(14200);
  assert.equal(at142.requests.R03.status, "completed");
  assert.equal(at142.requests.R04.status, "processing");
  const final = stateAt(14700);
  assert.deepEqual(Object.values(final.requests).map((request) => request.id), ["R01", "R02", "R03", "R04"]);
  assert.deepEqual(Object.values(final.requests).map((request) => request.status), ["completed", "completed", "completed", "abstained"]);
  assert.deepEqual(final.workers.map((worker) => worker.requestId), [null, null]);
  assert.equal(final.done, true);
  assert.deepEqual(final, stateAt(14700), "replay reconstructs the exact state from the fixture");
});

test("RAG branches run in parallel, fuse with stable RRF, and select only the supported top-k source", () => {
  const quality = getRequestDefinition("R01");
  const retrieval = retrieveForRequest(quality);
  assert.deepEqual(retrieval.semantic.map((item) => item.docId), ["SOP-QC-07-v2", "QMS-NCR-09-v1", "QMS-CAL-04-v1"]);
  assert.deepEqual(retrieval.keyword.map((item) => item.docId), ["SOP-QC-07-v2", "QMS-NCR-09-v1"]);
  assert.equal(retrieval.fused[0].docId, "SOP-QC-07-v2");
  assert.equal(retrieval.fused[0].score, 2 / 61);
  assert.deepEqual(retrieval.selected.map((item) => item.docId), ["SOP-QC-07-v2"]);
  assert.equal(retrieval.selected[0].document.page, 4);
  assert.equal(retrieval.selected[0].document.section, "3");

  const ops = retrieveForRequest(getRequestDefinition("R03"));
  assert.deepEqual(ops.selected.map((item) => item.docId), ["OPS-03-v1"]);
  assert.deepEqual(ops.selected.map((item) => item.document.status), ["current"]);
  const unknown = retrieveForRequest(getRequestDefinition("R04"));
  assert.deepEqual(unknown.selected, []);
  assert.deepEqual(unknown.semantic.map((item) => item.docId), ["HR-02-v3"]);
  assert.ok(unknown.reranked.every((item) => item.reason === "irrelevant_to_bonus"));

  const at2950 = stateAt(500 + 2450);
  assert.equal(at2950.requests.R01.semantic.length, 3);
  assert.equal(at2950.requests.R01.keyword.length, 2);
  const at3150 = stateAt(500 + 2650);
  assert.equal(at3150.requests.R01.fused.length, 0, "fusion results do not appear before the fusion phase completes");
  assert.ok(at3150.requests.R01.semantic.length && at3150.requests.R01.keyword.length, "both retrieval branches have returned before fusion");
  const fusedAt3950 = stateAt(500 + 3450).requests.R01;
  assert.equal(fusedAt3950.fused[0].docId, "SOP-QC-07-v2");
  assert.equal(fusedAt3950.rerankReady, false, "rerank results stay hidden while that phase runs");
  assert.deepEqual(fusedAt3950.reranked, []);
  const rerankedAt4950 = stateAt(500 + 4450).requests.R01;
  assert.equal(rerankedAt4950.rerankReady, true);
  assert.deepEqual(rerankedAt4950.selectedChunkIds, [], "evidence is not shown while the context gate is still running");
  const evidenceAt5650 = stateAt(500 + 5150).requests.R01;
  assert.deepEqual(evidenceAt5650.selectedChunkIds, ["SOP-QC-07-v2#excerpt-1"], "the supported source appears when context selection completes");
  assert.equal(stateAt(500 + 7500).requests.R01.verified, false, "verification is not green at phase start");
  assert.equal(stateAt(500 + 7750).requests.R01.verified, true, "verification turns green at phase completion");

  assert.deepEqual(ops.reranked.map((item) => item.docId), ["OPS-03-v1", "OEE-LOG-02-v1", "SHIFT-HAND-02-v1", "MES-ORDER-07-v1"], "fixture mock-rerank order is honored after RRF fusion");
});

test("policy and version filters reject an archived or out-of-scope candidate", () => {
  const bad = structuredClone(scenario);
  bad.requests[0].retrieval.semantic.push({ docId: "SOP-QC-07-v1", chunkId: "SOP-QC-07-v1#excerpt-1", rank: 4 });
  bad.requests[0].retrieval.keyword.push({ docId: "HR-02-v3", chunkId: "HR-02-v3#excerpt-1", rank: 3 });
  const errors = validateScenario(bad);
  assert.ok(errors.some((error) => error.includes("SOP-QC-07-v1 is archived")));
  assert.ok(errors.some((error) => error.includes("HR-02-v3 is outside policy scope")));
  assert.equal(getDocument("SOP-QC-07-v1").status, "archived");
  assert.ok(getEligibleDocuments(getRequestDefinition("R01")).every((document) => document.status === "current"));
});

test("structured analytics is derived from the monthly fixture and verified separately from RAG", () => {
  const analytics = getAnalyticsResult(getRequestDefinition("R02"));
  assert.equal(analytics.verified, true);
  assert.deepEqual(analytics.totals, { revenue: 3300, cogs: 2475, grossProfit: 825, grossMargin: 25 });
  assert.equal(stateAt(3299).requests.R02.metricsRowsReady, false, "rows stay hidden while the structured query is running");
  assert.equal(stateAt(3299).requests.R02.metricsSummaryReady, false, "summary totals stay hidden before calculation");
  assert.equal(stateAt(3300).requests.R02.metricsRowsReady, true, "rows become available after query completion");
  assert.equal(stateAt(3300).requests.R02.metricsSummaryReady, false, "totals wait for the summary stage");
  assert.equal(stateAt(3999).requests.R02.metricsSummaryReady, false);
  assert.equal(stateAt(4000).requests.R02.metricsSummaryReady, true, "totals become available after summary completion");
  assert.equal(stateAt(4549).requests.R02.verified, false, "analytics is not verified before verification completes");
  assert.equal(stateAt(4550).requests.R02.verified, true);
  const state = stateAt(5500);
  assert.equal(state.requests.R02.response.kind, "analytics");
  assert.deepEqual(state.requests.R02.response.citations, []);
  assert.equal(state.requests.R02.response.analytics.totals.grossMargin, 25);
  assert.equal(state.requests.R04.response, null, "an answer is not visible until its response reaches the original requester");
  assert.equal(getRequestDefinition("R02").route, "analytics");
});

test("abstention verifies missing evidence, skips synthesis, and keeps its result after delivery", () => {
  const unknown = stateAt(14700).requests.R04;
  assert.equal(unknown.status, "abstained");
  assert.equal(unknown.phaseId, "return");
  assert.equal(unknown.response.kind, "abstained");
  assert.deepEqual(unknown.response.citations, []);
  assert.equal(unknown.verified, true);
  assert.equal(stateAt(13749).requests.R04.verified, false, "abstention does not turn green before its verification phase completes");
  assert.equal(stateAt(13750).requests.R04.verified, true);
  assert.ok(!simulationSchedule.events.some((event) => event.requestId === "R04" && event.phaseId === "synthesis"));
  assert.equal(stateAt(PLAYBACK_END_MS).requests.R01.response.text.vi, stateAt(9200).requests.R01.response.text.vi);
});

test("snapshot boundaries preserve queue and request state at each requested checkpoint", () => {
  const checkpoints = [0, 500, 1300, 2100, 2900, 3000, 5500, 9200, 14200, 14700];
  for (const checkpoint of checkpoints) {
    const state = stateAt(checkpoint);
    assert.equal(state.nowMs, checkpoint);
    assert.equal(state.queue.length, new Set(state.queue).size);
    assert.equal(state.workers.filter((worker) => worker.requestId).length, Object.values(state.requests).filter((request) => request.status === "processing").length);
  }
  assert.equal(buildSimulationEvents().schedules.length, 4);
  assert.equal(stateAt(0).requests.R01.status, "sending");
  assert.equal(stateAt(499).requests.R01.status, "sending");
  assert.equal(stateAt(500).requests.R01.status, "processing");
  assert.deepEqual(stateAt(2100).queue, ["R03"]);
  assert.deepEqual(stateAt(2900).queue, ["R03", "R04"]);
});
