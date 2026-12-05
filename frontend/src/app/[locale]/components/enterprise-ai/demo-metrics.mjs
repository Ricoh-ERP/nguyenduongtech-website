const PERIOD_MONTHS = {
  Q1: ["01", "02", "03"],
  Q2: ["04", "05", "06"],
  H1: ["01", "02", "03", "04", "05", "06"],
};

export function recordsForPeriod(records, period) {
  const months = PERIOD_MONTHS[period] ?? [];
  return records.filter((record) => months.includes(record.month.slice(5, 7)));
}

export function calculateMetrics(records) {
  const revenue = records.reduce(
    (sum, record) => sum + (record.revenueA ?? 0) + (record.revenueB ?? 0),
    0,
  );
  const cogs = records.reduce((sum, record) => sum + (record.cogs ?? 0), 0);
  const grossProfit = revenue - cogs;

  return {
    revenue,
    cogs,
    grossProfit,
    grossMargin: revenue === 0 ? null : (grossProfit / revenue) * 100,
  };
}

export function percentageChange(current, previous) {
  if (previous === 0 || previous == null || current == null) return null;
  return ((current - previous) / previous) * 100;
}

export function percentagePointChange(currentMargin, previousMargin) {
  if (currentMargin == null || previousMargin == null) return null;
  return currentMargin - previousMargin;
}

export function productRevenue(records, product) {
  const key = product === "A" ? "revenueA" : "revenueB";
  return records.reduce((sum, record) => sum + (record[key] ?? 0), 0);
}

export function monthlyMetrics(records) {
  return records.map((record) => {
    const revenue = (record.revenueA ?? 0) + (record.revenueB ?? 0);
    const grossProfit = revenue - (record.cogs ?? 0);
    return {
      ...record,
      revenue,
      grossProfit,
      grossMargin: revenue === 0 ? null : (grossProfit / revenue) * 100,
    };
  });
}
