import type { DemoData, DemoDocument, DemoQuestion } from "../demo-data";
import type { AnalyticsResult, FusedDocument, FlowEvent, RankedDocument, RerankedDocument, RequestDefinition, ScenarioDefinition, SimulationSnapshot } from "./types";

export const scenario: ScenarioDefinition;
export const demoData: DemoData;
export const SIMULATION_END_MS: number;
export const PLAYBACK_END_MS: number;
export const REQUEST_COLORS: string[];
export const simulationSchedule: {
  events: FlowEvent[];
  schedules: Array<{ requestId: string; requesterId: string; requestOrder: number; slotIndex: number; arrivalMs: number; enqueueMs: number; dispatchMs: number; deliverMs: number; waitMs: number }>;
  durationMs: number;
  playbackEndMs: number;
};
export function validateScenario(input?: ScenarioDefinition, documents?: DemoDocument[]): string[];
export function getQuestion(request: RequestDefinition): DemoQuestion["question"];
export function getDocument(documentId: string): DemoDocument | null;
export function getEligibleDocuments(request: RequestDefinition): DemoDocument[];
export function retrieveForRequest(request: RequestDefinition): {
  semantic: RankedDocument[];
  keyword: RankedDocument[];
  fused: FusedDocument[];
  reranked: RerankedDocument[];
  selected: RerankedDocument[];
};
export function getAnalyticsResult(request: RequestDefinition): AnalyticsResult | null;
export function buildSimulationEvents(input?: ScenarioDefinition): {
  events: FlowEvent[];
  schedules: Array<{ requestId: string; requesterId: string; requestOrder: number; slotIndex: number; arrivalMs: number; enqueueMs: number; dispatchMs: number; deliverMs: number; waitMs: number }>;
  durationMs: number;
  playbackEndMs: number;
};
export function stateAt(timeMs: number, input?: ScenarioDefinition, schedule?: typeof simulationSchedule): SimulationSnapshot;
export function getRequestPhaseLabel(phaseId: string | null, locale?: string): string;
export function getStageBoundaries(input?: ScenarioDefinition, schedule?: typeof simulationSchedule): Array<{ atMs: number; label: string }>;
export function getRequestDefinition(requestId: string, input?: ScenarioDefinition): RequestDefinition | null;
export function getRequestQuestionText(request: RequestDefinition, locale?: string): string;
export function getFixtureParityErrors(referenceFixture: ScenarioDefinition): string[];
