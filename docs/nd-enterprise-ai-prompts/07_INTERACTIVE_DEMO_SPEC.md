# 07 — Interactive AI demonstration specification and implementation prompt

## Purpose and restrictions

Build a realistic but deterministic product demonstration, not a live model. Every source and number is synthetic; show the bilingual simulation label persistently. No file input, no real document upload, no request to any AI API, no customer data, no external network from demo handlers, no persistent sensitive state. Do not simulate a fake live AI connection, streaming, real sync or actual security. A person should be able to see exactly where a response or metric came from. Use `fixtures/demo-data.json` as a single source of truth; copy/adapt into typed frontend source, not a public download containing sensitive data (fixture is synthetic). Test fixtures against calculated outputs before rendering.

## Workbench state machine

Initial state: sample documents loaded, selected tab knowledge, selected first question, answer and evidence ready. “Nạp tài liệu mẫu / Load sample documents” can reset to sample dataset or toggle an empty state via explicit “Xóa mẫu / Clear sample” control. If no data: display helpful empty state and load button; never answer. Tab switching preserves selected question, analytics range and role unless reset. Reset returns all initial state; no timers or async side effects except optional brief CSS reveal. Support keyboard arrows/Home/End per tabs pattern, Enter/Space buttons, visible focus, correct `aria-selected`, tabpanel relationship, no hover-only interactions. If use Radix tabs not installed, implement accessible native tabs or inspect compatible existing primitive. Avoid introducing a new app-wide UI framework.

### Demo A — Knowledge Q&A

Documents:
- `SOP-QC-07`, v2, current, p.4 sec 3: hold nonconforming product, create incident record and wait for QA disposition; no release until authorized. Archived v1 exists but excluded from default retrieval.
- `HR-02`, v3, p.8 sec 5: annual leave requests submitted at least 3 working days before planned leave except emergencies; manager approval required.
- `OPS-03`, v1, p.2 sec 2: weekly production review compares planned vs actual and records top three downtime causes; team lead owns follow-up.

Show question chips with one selected. Initial: “Khi phát hiện sản phẩm không đạt, cần xử lý thế nào?” / “What should happen when a nonconforming product is detected?” Response: isolate/hold product, create incident record, await QA disposition. Cite actual `[1] SOP-QC-07 v2, p.4 §3`. Clicking citation opens a pane showing the exact fixture text, source metadata, and why it was used. Other questions: leave procedure; weekly review steps; missing information (e.g. “Mức thưởng Tết năm tới là bao nhiêu?” / “What is next year's holiday bonus?”) -> clearly “Không đủ dữ liệu trong tài liệu mẫu / Insufficient evidence in sample documents”; no citation fabricated. Offer “Chọn tài liệu liên quan / Choose a related document” to return to source list. Do not return false responses for unrecognized arbitrary input; preferred predefined chips without open-ended composer. If typed input added, match supported intent with explicit unsupported fallback; label limitations before input. Optional document comparison view: show current vs archived excerpt and explain version difference, not auto-retrieve outdated policy.

### Demo B — Business analytics

Use monthly sales and gross-cost fixture in integer million VND; currency label `triệu VND / VND million`. Values are hypothetical, not client results. Display Q1 Jan–Mar and Q2 Apr–Jun; actual range filter Q1, Q2, H1, with baseline comparison Q2 vs Q1 when selected. Define revenue as sample net revenue, cost as sample cost of goods sold, gross profit = revenue − COGS, gross margin = gross profit / revenue * 100 (if revenue zero, unavailable). Period growth = (current − previous) / previous * 100 (if zero prior, unavailable). Display rounded to one decimal, calculate on unrounded values. Aggregate product A and B; don't confuse revenue and profit. Chart with truthful axes, units, legend, tooltip and accessible HTML table; hide tooltip on Escape. Selected point highlights actual month and source row. Keep chart and table values from same computed functions. For Q1/Q2 fixture expected:
- Q1 revenue 3,000; COGS 2,100; gross profit 900; margin 30.0%.
- Q2 revenue 3,300; COGS 2,475; gross profit 825; margin 25.0%.
- Growth +10.0%; gross profit −8.3% vs Q1; margin −5.0 percentage points.
- Product A revenue Q1 1,800, Q2 2,100; B 1,200 both quarters. A contribution to revenue change is +300; cannot infer reasons from this alone.
- H1 revenue 6,300; COGS 4,575; gross profit 1,725; margin 27.4% rounded. No H1 comparison unless prior half-year exists.

Expected narrative (VI): “Doanh thu quý II tăng 10,0% so với quý I, nhưng biên lợi nhuận gộp giảm từ 30,0% xuống 25,0%. Dữ liệu mẫu cho thấy chi phí hàng bán tăng nhanh hơn doanh thu; chưa đủ căn cứ xác định nguyên nhân.” EN equivalent. Source: synthetic `sales-monthly.csv` rows Jan–Jun with data-as-of label. Add insight action “Xem bảng số liệu / View source data” toggles accessible table. Do not say actual company sells A/B or this is current. Provide meaningful no-data/zero-denominator handling in pure functions; tests use fixture and edge cases.

### Demo C — Strategy support

Show evidence-driven strategy draft for the same sample dataset. Separate observations, interpretation, missing evidence, hypothesis, proposed action and owner role. Example: strength = revenue growth (10.0%, Q2 vs Q1, source); weakness = gross margin down 5.0pp; opportunity hypothesis = review product mix/pricing or upsell A, needs product-level cost/customer data; threat hypothesis = rising input cost or price pressure, unverified, needs purchase/invoice/external evidence. Do not label hypothesis as proven cause or actual market trend. CTA “Xem căn cứ / Review evidence” switches to analytics source or opens source panel. Priorities:
1. Reconcile COGS increase by product/category — CFO, 2 weeks, KPI cost reconciliation completeness, prerequisites unit-cost details; risk missing cost allocation.
2. Review margin and pricing scenarios for product A — sales + finance, 4 weeks, KPI gross margin by product, assumption demand elasticity unknown; require review before pricing action.
3. Validate retention and channel trends — sales, 4 weeks, KPI repeat purchase/cohort retention, missing CRM/source data; no automatic changes.

Optional scenario control only if calculations implemented: Q2 fixed revenue 3,300; user selects hypothetical COGS reduction 0–5%, base 2,475; scenario gross profit = 3,300 − 2,475×(1−reduction/100). Clearly scenario, no forecast, no guaranteed savings, assumption revenue held constant. At 5%, COGS 2351.25, gross profit 948.75, gross margin 28.75%. Use locale formatting; reset returns zero. No need to include if timeline/bundle constrained; core strategy evidence remains required.

## Component/data contracts

Use typed `LocaleCopy`, `DemoDocument`, `DemoQuestion`, `Citation`, `MonthlyRecord`, `Period`, `MetricResult`, `StrategyItem`, `DeploymentProfile`. Keep sample data and pure functions separate from JSX (`demo-data.ts`, `demo-metrics.ts`). Derive numbers from records, not duplicated hardcoded chart strings. Validate all citation IDs and current version, currency/units, row counts and locale. State local to client island; no localStorage or analytics events containing questions. Prefer semantic HTML for document list, table, details and citation dialog; use React state, not a global store. Use stable keys, deterministic data, no random ID or Date during render. If using charts library, import only scoped module, reserve layout and have accessible table even when JS fails. Include static explanatory text server-side.

## Agent prompt and gate

Implement A, B, C sequentially. Unit tests: load/reset, citation references current doc, unsupported question, all period totals and growth, no-data/zero denominator, H1 no comparison, strategy references correct metric, optional scenario values. Browser tests: every question/tab/range, evidence open/close, keyboard, locale switch, clear/load/reset, responsive, reduced motion, no outbound demo network, no errors. Capture four screenshots per locale (knowledge, citation, analytics, strategy). Verify no sample numbers marketed as real. Gate: user can reproduce numbers from table and inspect source; unsupported evidence handled; no hidden live backend, no collection of real files.
