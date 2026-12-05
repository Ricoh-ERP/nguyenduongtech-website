import scenarioFixture from "./scenario-v3.json" with { type: "json" };
import demoFixture from "../demo-data.fixture.json" with { type: "json" };
import {
  calculateMetrics,
  monthlyMetrics,
} from "../demo-metrics.mjs";

export const scenario = scenarioFixture;
export const demoData = demoFixture;
export const SIMULATION_END_MS = scenario.finishMs;
export const PLAYBACK_END_MS = scenario.finishMs + scenario.settleMs;
export const REQUEST_COLORS = ["#087e89", "#476d96", "#bb6b25", "#476d63"];

const priority = {
  deliver: 0,
  submit: 1,
  enqueue: 2,
  dispatch: 3,
  phase: 4,
  semantic_ready: 5,
  keyword_ready: 6,
  fusion: 7,
  rerank_ready: 8,
  evidence: 9,
  metrics_rows_ready: 10,
  metrics_summary_ready: 11,
  verification: 12,
};

function sortEvents(events) {
  return events.sort((a, b) => a.atMs - b.atMs
    || priority[a.type] - priority[b.type]
    || a.requestOrder - b.requestOrder
    || (a.branch || "").localeCompare(b.branch || ""));
}

export function validateScenario(input = scenario, documents = demoData.documents) {
  const errors = [];
  const documentById = new Map(documents.map((document) => [document.id, document]));
  const ids = new Set();
  const requesters = new Set();
  if (input.schemaVersion !== 3) errors.push("scenario schemaVersion must be 3");
  if (input.synthetic !== true || input.policy?.syntheticOnly !== true) errors.push("scenario must be synthetic-only");
  if (documents.length !== 24 || documents.filter((document) => document.status === "archived").length !== 1) {
    errors.push("demo corpus must contain 24 documents with exactly one archived record");
  }
  if (input.capacity !== 2 || input.ingressMs !== 500 || input.finishMs !== 14700) errors.push("scenario schedule defaults changed unexpectedly");
  if (input.requests.length !== 4) errors.push("scenario must contain four requests");

  for (const [requestOrder, request] of input.requests.entries()) {
    if (ids.has(request.id)) errors.push(`duplicate request id ${request.id}`);
    if (requesters.has(request.requesterId)) errors.push(`duplicate requester id ${request.requesterId}`);
    ids.add(request.id);
    requesters.add(request.requesterId);
    if (request.expectedEnqueueMs !== request.arrivalMs + input.ingressMs) errors.push(`${request.id} enqueues before ingress completes`);
    if (request.requestOrder != null && request.requestOrder !== requestOrder) errors.push(`${request.id} request order is not stable`);
    if (request.route === "rag" || request.route === "abstain") {
      const retrieval = request.retrieval;
      for (const branch of ["semantic", "keyword"]) {
        const ranks = new Set();
        for (const candidate of retrieval?.[branch] ?? []) {
          const document = documentById.get(candidate.docId);
          if (!document) errors.push(`${request.id} ${branch} candidate ${candidate.docId} does not exist`);
          else {
            if (document.status !== "current") errors.push(`${request.id} candidate ${candidate.docId} is archived`);
            if (!request.allowedCategoriesEn?.includes(document.category.en)) errors.push(`${request.id} candidate ${candidate.docId} is outside policy scope`);
            if (candidate.chunkId !== `${candidate.docId}#excerpt-1`) errors.push(`${request.id} candidate ${candidate.chunkId} does not match its source`);
          }
          if (ranks.has(candidate.rank)) errors.push(`${request.id} ${branch} contains a duplicate rank`);
          ranks.add(candidate.rank);
        }
      }
      const currentCandidates = new Set([...(retrieval?.semantic ?? []), ...(retrieval?.keyword ?? [])].map((candidate) => candidate.chunkId));
      for (const reranked of retrieval?.mockRerank ?? []) {
        if (!currentCandidates.has(reranked.chunkId)) errors.push(`${request.id} rerank candidate ${reranked.chunkId} was not retrieved`);
      }
      for (const selected of retrieval?.selectedChunkIds ?? []) {
        if (!retrieval?.mockRerank?.some((candidate) => candidate.chunkId === selected && candidate.reason === "direct_evidence")) {
          errors.push(`${request.id} selects unsupported evidence ${selected}`);
        }
      }
      if (request.route === "abstain" && retrieval?.selectedChunkIds?.length) errors.push(`${request.id} abstention cannot select evidence`);
    }
  }
  return errors;
}

export function getQuestion(request) {
  if (request.question) return request.question;
  return demoData.questions.find((question) => question.id === request.questionId)?.question ?? { vi: "", en: "" };
}

export function getDocument(documentId) {
  return demoData.documents.find((document) => document.id === documentId) ?? null;
}

export function getEligibleDocuments(request) {
  if (!request.allowedCategoriesEn) return [];
  return demoData.documents.filter((document) => document.status === "current"
    && request.allowedCategoriesEn.includes(document.category.en));
}

export function retrieveForRequest(request) {
  if (request.route === "analytics") return { semantic: [], keyword: [], fused: [], reranked: [], selected: [] };
  const allowed = new Set(getEligibleDocuments(request).map((document) => document.id));
  const branches = {};
  for (const branch of ["semantic", "keyword"]) {
    branches[branch] = (request.retrieval?.[branch] ?? [])
      .filter((candidate) => allowed.has(candidate.docId))
      .map((candidate) => ({ ...candidate, document: getDocument(candidate.docId) }));
  }

  const fusedByChunk = new Map();
  for (const branch of ["semantic", "keyword"]) {
    for (const candidate of branches[branch]) {
      const prior = fusedByChunk.get(candidate.chunkId) ?? {
        ...candidate,
        score: 0,
        ranks: {},
        sources: [],
      };
      prior.score += 1 / (scenario.rrfConstant + candidate.rank);
      prior.ranks[branch] = candidate.rank;
      prior.sources.push(branch);
      fusedByChunk.set(candidate.chunkId, prior);
    }
  }
  const fused = [...fusedByChunk.values()].sort((a, b) => b.score - a.score
    || a.docId.localeCompare(b.docId)
    || a.chunkId.localeCompare(b.chunkId));
  const rerankMap = new Map((request.retrieval?.mockRerank ?? []).map((item) => [item.chunkId, item.reason]));
  const rerankOrder = new Map((request.retrieval?.mockRerank ?? []).map((candidate, index) => [candidate.chunkId, index]));
  const reranked = fused
    .filter((candidate) => rerankMap.has(candidate.chunkId))
    .map((candidate) => ({ ...candidate, reason: rerankMap.get(candidate.chunkId) }))
    .sort((a, b) => rerankOrder.get(a.chunkId) - rerankOrder.get(b.chunkId))
    .map((candidate, index) => ({ ...candidate, position: index + 1 }));
  const selectedIds = new Set(request.retrieval?.selectedChunkIds ?? []);
  const selected = reranked.filter((candidate) => selectedIds.has(candidate.chunkId));
  return { semantic: branches.semantic, keyword: branches.keyword, fused, reranked, selected };
}

export function getAnalyticsResult(request) {
  const bounds = request.structured;
  if (!bounds) return null;
  const rows = demoData.monthly.filter((record) => record.month >= bounds.fromMonth && record.month <= bounds.throughMonth);
  const totals = calculateMetrics(rows);
  const expected = {
    revenue: bounds.expectedRevenue,
    cogs: bounds.expectedCogs,
    grossProfit: bounds.expectedGrossProfit,
    grossMargin: bounds.expectedGrossMarginPercent,
  };
  return {
    sourceLabel: bounds.sourceLabel,
    fromMonth: bounds.fromMonth,
    throughMonth: bounds.throughMonth,
    currency: bounds.currency,
    unit: bounds.unit,
    rows: monthlyMetrics(rows),
    totals,
    expected,
    verified: totals.revenue === expected.revenue
      && totals.cogs === expected.cogs
      && totals.grossProfit === expected.grossProfit
      && totals.grossMargin === expected.grossMargin,
  };
}

function durationFor(request) {
  const profile = request.route === "analytics" ? "analytics" : request.route === "abstain" ? "abstain" : "rag";
  return scenario.phaseProfiles[profile].at(-1).endMs;
}

export function buildSimulationEvents(input = scenario) {
  const slots = Array.from({ length: input.capacity }, () => ({ freeAtMs: 0, requestId: null }));
  const events = [];
  const schedules = [];

  for (const [requestOrder, request] of input.requests.entries()) {
    const enqueueMs = request.arrivalMs + input.ingressMs;
    events.push({ type: "submit", atMs: request.arrivalMs, requestId: request.id, requestOrder });
    events.push({ type: "enqueue", atMs: enqueueMs, requestId: request.id, requestOrder });

    let slotIndex = 0;
    for (let index = 1; index < slots.length; index += 1) {
      if (slots[index].freeAtMs < slots[slotIndex].freeAtMs) slotIndex = index;
    }
    const dispatchMs = Math.max(enqueueMs, slots[slotIndex].freeAtMs);
    const deliverMs = dispatchMs + durationFor(request);
    if (request.expectedDispatchMs != null && request.expectedDispatchMs !== dispatchMs) throw new Error(`${request.id} dispatch mismatch: ${dispatchMs}`);
    if (request.expectedDeliverMs != null && request.expectedDeliverMs !== deliverMs) throw new Error(`${request.id} delivery mismatch: ${deliverMs}`);
    slots[slotIndex] = { freeAtMs: deliverMs, requestId: request.id };
    const schedule = { requestId: request.id, requesterId: request.requesterId, requestOrder, slotIndex, arrivalMs: request.arrivalMs, enqueueMs, dispatchMs, deliverMs, waitMs: dispatchMs - enqueueMs };
    schedules.push(schedule);
    events.push({ type: "dispatch", atMs: dispatchMs, requestId: request.id, requestOrder, slotIndex });

    const profile = input.phaseProfiles[request.route === "analytics" ? "analytics" : request.route === "abstain" ? "abstain" : "rag"];
    for (const phase of profile) events.push({ type: "phase", atMs: dispatchMs + phase.startMs, requestId: request.id, requestOrder, phaseId: phase.id });

    if (request.route !== "analytics") {
      const lookup = input.branchReadyOffsetMsFromDispatch;
      events.push({ type: "semantic_ready", atMs: dispatchMs + lookup.semantic, requestId: request.id, requestOrder });
      events.push({ type: "keyword_ready", atMs: dispatchMs + lookup.keyword, requestId: request.id, requestOrder });
      events.push({ type: "fusion", atMs: dispatchMs + input.phaseProfiles.rag.find((phase) => phase.id === "fusion").endMs, requestId: request.id, requestOrder });
      events.push({ type: "rerank_ready", atMs: dispatchMs + input.phaseProfiles.rag.find((phase) => phase.id === "rerank").endMs, requestId: request.id, requestOrder });
      events.push({ type: "evidence", atMs: dispatchMs + input.phaseProfiles.rag.find((phase) => phase.id === "context_gate").endMs, requestId: request.id, requestOrder });
      events.push({ type: "verification", atMs: dispatchMs + profile.find((phase) => phase.id.startsWith("verify")).endMs, requestId: request.id, requestOrder });
    } else {
      events.push({ type: "metrics_rows_ready", atMs: dispatchMs + profile.find((phase) => phase.id === "metrics_query").endMs, requestId: request.id, requestOrder });
      events.push({ type: "metrics_summary_ready", atMs: dispatchMs + profile.find((phase) => phase.id === "summarize").endMs, requestId: request.id, requestOrder });
      events.push({ type: "verification", atMs: dispatchMs + profile.find((phase) => phase.id === "verify").endMs, requestId: request.id, requestOrder });
    }
    events.push({ type: "deliver", atMs: deliverMs, requestId: request.id, requestOrder, slotIndex });
  }

  return { events: sortEvents(events), schedules, durationMs: input.finishMs, playbackEndMs: input.finishMs + input.settleMs };
}

export const simulationSchedule = buildSimulationEvents();

function getAnswer(request) {
  if (request.route === "analytics") {
    const result = getAnalyticsResult(request);
    if (!result?.verified) return { kind: "failed", text: { vi: "Không thể đối soát phép tính trong dữ liệu mẫu.", en: "The calculation could not be reconciled against the sample data." }, citations: [], analytics: result };
    const { totals } = result;
    return {
      kind: "analytics",
      text: {
        vi: `Quý II: doanh thu ${totals.revenue.toLocaleString("vi-VN")} triệu VND, lợi nhuận gộp ${totals.grossProfit.toLocaleString("vi-VN")} triệu VND, biên lợi nhuận ${totals.grossMargin}%.`,
        en: `Q2: revenue VND ${totals.revenue.toLocaleString("en-US")} million, gross profit VND ${totals.grossProfit.toLocaleString("en-US")} million, gross margin ${totals.grossMargin}%.`,
      },
      citations: [],
      analytics: result,
    };
  }
  const question = demoData.questions.find((item) => item.id === request.questionId);
  if (!question) return { kind: "failed", text: { vi: "Không tìm thấy câu trả lời mẫu.", en: "No sample answer was found." }, citations: [] };
  const kind = request.route === "abstain" ? "abstained" : "grounded";
  return { kind, text: question.answer, citations: question.citationIds, analytics: null };
}

function initialRequestState(request) {
  return {
    id: request.id,
    requesterId: request.requesterId,
    route: request.route,
    status: "scheduled",
    phaseId: null,
    arrivalMs: request.arrivalMs,
    enqueueMs: null,
    dispatchMs: null,
    deliverMs: request.expectedDeliverMs,
    slotIndex: null,
    semantic: [],
    keyword: [],
    semanticReady: false,
    keywordReady: false,
    fused: [],
    reranked: [],
    rerankReady: false,
    metricsRowsReady: false,
    metricsSummaryReady: false,
    selectedChunkIds: [],
    verified: false,
    response: null,
  };
}

export function stateAt(timeMs, input = scenario, schedule = simulationSchedule) {
  const nowMs = Math.max(0, Math.min(schedule.playbackEndMs, Math.round(timeMs)));
  const requestDefinitions = new Map(input.requests.map((request) => [request.id, request]));
  const requests = Object.fromEntries(input.requests.map((request) => [request.id, initialRequestState(request)]));
  const queue = [];
  const workers = Array.from({ length: input.capacity }, (_, index) => ({ slotIndex: index, requestId: null }));
  const recentEvents = [];
  let processedEvents = 0;

  for (const event of schedule.events) {
    if (event.atMs > nowMs) break;
    processedEvents += 1;
    const request = requests[event.requestId];
    const definition = requestDefinitions.get(event.requestId);
    if (!request || !definition) continue;
    switch (event.type) {
      case "submit":
        request.status = "sending";
        break;
      case "enqueue":
        request.status = "waiting";
        request.enqueueMs = event.atMs;
        queue.push(event.requestId);
        break;
      case "dispatch": {
        const queuedIndex = queue.indexOf(event.requestId);
        if (queuedIndex >= 0) queue.splice(queuedIndex, 1);
        request.status = "processing";
        request.dispatchMs = event.atMs;
        request.slotIndex = event.slotIndex;
        workers[event.slotIndex].requestId = event.requestId;
        break;
      }
      case "phase":
        request.phaseId = event.phaseId;
        break;
      case "semantic_ready":
        request.semantic = retrieveForRequest(definition).semantic;
        request.semanticReady = true;
        break;
      case "keyword_ready":
        request.keyword = retrieveForRequest(definition).keyword;
        request.keywordReady = true;
        break;
      case "fusion": {
        const retrieved = retrieveForRequest(definition);
        request.fused = retrieved.fused;
        break;
      }
      case "rerank_ready": {
        const retrieved = retrieveForRequest(definition);
        request.reranked = retrieved.reranked;
        request.rerankReady = true;
        break;
      }
      case "evidence":
        request.selectedChunkIds = (definition.retrieval?.selectedChunkIds ?? []).slice();
        break;
      case "metrics_rows_ready":
        request.metricsRowsReady = true;
        break;
      case "metrics_summary_ready":
        request.metricsSummaryReady = true;
        break;
      case "verification":
        request.verified = true;
        break;
      case "deliver":
        request.status = definition.expectedOutcome === "abstained" ? "abstained" : "completed";
        request.deliverMs = event.atMs;
        request.response = getAnswer(definition);
        if (workers[event.slotIndex]?.requestId === event.requestId) workers[event.slotIndex].requestId = null;
        break;
      default:
        break;
    }
    recentEvents.push(event);
    if (recentEvents.length > 12) recentEvents.shift();
  }

  return { nowMs, requests, queue, workers, recentEvents, processedEvents, done: nowMs >= input.finishMs };
}

export function getRequestPhaseLabel(phaseId, locale = "vi") {
  const labels = {
    intent_acl: { vi: "Làm rõ truy vấn & phạm vi", en: "Intent & policy scope" },
    parallel_retrieval: { vi: "Tìm ngữ nghĩa + từ khóa", en: "Semantic + keyword search" },
    fusion: { vi: "Hợp nhất RRF", en: "RRF fusion" },
    rerank: { vi: "Xếp hạng bằng chứng", en: "Evidence reranking" },
    context_gate: { vi: "Chọn bằng chứng", en: "Evidence selection" },
    synthesis: { vi: "Tổng hợp có căn cứ", en: "Grounded synthesis" },
    verify: { vi: "Kiểm chứng câu trả lời", en: "Answer verification" },
    insufficient_evidence: { vi: "Không đủ bằng chứng", en: "Insufficient evidence" },
    verify_abstention: { vi: "Kiểm chứng từ chối", en: "Abstention verification" },
    metrics_query: { vi: "Tính chỉ số Q2", en: "Calculate Q2 metrics" },
    summarize: { vi: "Diễn giải kết quả", en: "Summarize results" },
    return: { vi: "Định tuyến phản hồi", en: "Route response" },
  };
  return labels[phaseId]?.[locale] ?? phaseId ?? (locale === "vi" ? "Đang chờ" : "Waiting");
}

export function getStageBoundaries(input = scenario, schedule = simulationSchedule) {
  const boundaries = new Map([[0, "start"], [input.finishMs, "complete"]]);
  for (const event of schedule.events) {
    if (["phase", "deliver", "enqueue", "semantic_ready", "keyword_ready", "fusion", "rerank_ready", "evidence", "metrics_rows_ready", "metrics_summary_ready", "verification"].includes(event.type)) {
      const prior = boundaries.get(event.atMs);
      boundaries.set(event.atMs, prior ? `${prior} · ${event.type}` : event.type);
    }
  }
  return [...boundaries.entries()].map(([atMs, label]) => ({ atMs, label })).sort((a, b) => a.atMs - b.atMs);
}

export function getRequestDefinition(requestId, input = scenario) {
  return input.requests.find((request) => request.id === requestId) ?? null;
}

export function getRequestQuestionText(request, locale = "vi") {
  return getQuestion(request)[locale] ?? "";
}

export function getFixtureParityErrors(referenceFixture) {
  const errors = [];
  if (JSON.stringify(referenceFixture) !== JSON.stringify(scenarioFixture)) errors.push("frontend scenario differs from normative docs fixture");
  return errors;
}

const validationErrors = validateScenario();
if (validationErrors.length) throw new Error(`Invalid RAG scenario: ${validationErrors.join("; ")}`);
