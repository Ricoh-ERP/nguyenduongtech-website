import type { DemoDocument, LocaleText } from "../demo-data";

export type RequestRoute = "rag" | "analytics" | "abstain";
export type RequestStatus = "scheduled" | "sending" | "waiting" | "processing" | "completed" | "abstained";
export type FlowFilter = "all" | "current" | "archived";

export type SourceCandidate = { docId: string; chunkId: string; rank: number };
export type RankedSourceCandidate = SourceCandidate & { document: DemoDocument };

export type RequestDefinition = {
  id: string;
  requesterId: string;
  role: LocaleText;
  route: RequestRoute;
  questionId?: string;
  question?: LocaleText;
  arrivalMs: number;
  expectedEnqueueMs: number;
  expectedDispatchMs: number;
  expectedDeliverMs: number;
  expectedOutcome: "completed" | "abstained";
  allowedCategoriesEn?: string[];
  retrieval?: {
    semantic: SourceCandidate[];
    keyword: SourceCandidate[];
    mockRerank: Array<{ chunkId: string; reason: string }>;
    selectedChunkIds: string[];
    topKLimit: number;
  };
  structured?: {
    sourceLabel: string;
    fromMonth: string;
    throughMonth: string;
    currency: string;
    unit: string;
    expectedRevenue: number;
    expectedCogs: number;
    expectedGrossProfit: number;
    expectedGrossMarginPercent: number;
  };
};

export type ScenarioDefinition = {
  schemaVersion: number;
  synthetic: boolean;
  clockUnit: "ms";
  capacity: number;
  ingressMs: number;
  rrfConstant: number;
  finishMs: number;
  settleMs: number;
  phaseProfiles: Record<"rag" | "analytics" | "abstain", Array<{ id: string; startMs: number; endMs: number }>>;
  branchReadyOffsetMsFromDispatch: { semantic: number; keyword: number };
  policy: { syntheticOnly: boolean; requireStatus: string; description: string };
  requests: RequestDefinition[];
};

export type RankedDocument = {
  docId: string;
  chunkId: string;
  rank: number;
  document: DemoDocument;
};

export type FusedDocument = RankedDocument & {
  score: number;
  ranks: Partial<Record<"semantic" | "keyword", number>>;
  sources: Array<"semantic" | "keyword">;
};

export type RerankedDocument = FusedDocument & {
  position: number;
  reason: string;
};

export type ResponseResult = {
  kind: "grounded" | "analytics" | "abstained" | "failed";
  text: LocaleText;
  citations: string[];
  analytics: AnalyticsResult | null;
};

export type MonthlyDisplayRow = {
  month: string;
  revenueA: number;
  revenueB: number;
  cogs: number;
  revenue: number;
  grossProfit: number;
  grossMargin: number | null;
};

export type AnalyticsResult = {
  sourceLabel: string;
  fromMonth: string;
  throughMonth: string;
  currency: string;
  unit: string;
  rows: MonthlyDisplayRow[];
  totals: { revenue: number; cogs: number; grossProfit: number; grossMargin: number | null };
  expected: { revenue: number; cogs: number; grossProfit: number; grossMargin: number };
  verified: boolean;
};

export type RequestRuntime = {
  id: string;
  requesterId: string;
  route: RequestRoute;
  status: RequestStatus;
  phaseId: string | null;
  arrivalMs: number;
  enqueueMs: number | null;
  dispatchMs: number | null;
  deliverMs: number | null;
  slotIndex: number | null;
  semantic: RankedDocument[];
  keyword: RankedDocument[];
  semanticReady: boolean;
  keywordReady: boolean;
  fused: FusedDocument[];
  reranked: RerankedDocument[];
  rerankReady: boolean;
  metricsRowsReady: boolean;
  metricsSummaryReady: boolean;
  selectedChunkIds: string[];
  verified: boolean;
  response: ResponseResult | null;
};

export type FlowEvent = {
  atMs: number;
  type: string;
  requestId: string;
  requestOrder: number;
  phaseId?: string;
  branch?: string;
  slotIndex?: number;
};

export type WorkerSnapshot = { slotIndex: number; requestId: string | null };
export type SimulationSnapshot = {
  nowMs: number;
  requests: Record<string, RequestRuntime>;
  queue: string[];
  workers: WorkerSnapshot[];
  recentEvents: FlowEvent[];
  processedEvents: number;
  done: boolean;
};
