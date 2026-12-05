import assert from "node:assert/strict";
import test from "node:test";
import fixture from "../../../../../../docs/nd-enterprise-ai-prompts/fixtures/demo-data.json" with { type: "json" };
import {
  calculateMetrics,
  monthlyMetrics,
  percentageChange,
  percentagePointChange,
  productRevenue,
  recordsForPeriod,
} from "./demo-metrics.mjs";

test("Q1 and Q2 metrics reconcile to the synthetic fixture", () => {
  const q1Rows = recordsForPeriod(fixture.monthly, "Q1");
  const q2Rows = recordsForPeriod(fixture.monthly, "Q2");
  const q1 = calculateMetrics(q1Rows);
  const q2 = calculateMetrics(q2Rows);

  assert.deepEqual(q1, {
    revenue: 3000,
    cogs: 2100,
    grossProfit: 900,
    grossMargin: 30,
  });
  assert.deepEqual(q2, {
    revenue: 3300,
    cogs: 2475,
    grossProfit: 825,
    grossMargin: 25,
  });
  assert.equal(percentageChange(q2.revenue, q1.revenue), 10);
  assert.equal(percentageChange(q2.grossProfit, q1.grossProfit), -8.333333333333332);
  assert.equal(percentagePointChange(q2.grossMargin, q1.grossMargin), -5);
  assert.equal(productRevenue(q1Rows, "A"), 1800);
  assert.equal(productRevenue(q2Rows, "A"), 2100);
  assert.equal(productRevenue(q1Rows, "B"), 1200);
  assert.equal(productRevenue(q2Rows, "B"), 1200);
});

test("H1 totals use all six months and do not invent a prior period", () => {
  const h1 = calculateMetrics(recordsForPeriod(fixture.monthly, "H1"));
  assert.equal(h1.revenue, 6300);
  assert.equal(h1.cogs, 4575);
  assert.equal(h1.grossProfit, 1725);
  assert.equal(Math.round(h1.grossMargin * 10) / 10, 27.4);
});

test("empty or zero-revenue data handles missing denominators explicitly", () => {
  assert.deepEqual(calculateMetrics([]), {
    revenue: 0,
    cogs: 0,
    grossProfit: 0,
    grossMargin: null,
  });
  assert.equal(percentageChange(10, 0), null);
  assert.equal(percentagePointChange(null, 30), null);
  assert.equal(monthlyMetrics([{ month: "2026-01", revenueA: 0, revenueB: 0, cogs: 0 }])[0].grossMargin, null);
});
