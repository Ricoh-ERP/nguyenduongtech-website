import type { MonthlyRecord } from "./demo-data";

export type AnalyticsPeriod = "Q1" | "Q2" | "H1";
export type MonthlyMetric = MonthlyRecord & {
  revenue: number;
  grossProfit: number;
  grossMargin: number | null;
};
export type MetricSummary = {
  revenue: number;
  cogs: number;
  grossProfit: number;
  grossMargin: number | null;
};

export function recordsForPeriod(
  records: MonthlyRecord[],
  period: AnalyticsPeriod,
): MonthlyRecord[];
export function calculateMetrics(records: MonthlyRecord[]): MetricSummary;
export function percentageChange(current: number, previous: number): number | null;
export function percentagePointChange(
  currentMargin: number | null,
  previousMargin: number | null,
): number | null;
export function productRevenue(
  records: MonthlyRecord[],
  product: "A" | "B",
): number;
export function monthlyMetrics(records: MonthlyRecord[]): MonthlyMetric[];
