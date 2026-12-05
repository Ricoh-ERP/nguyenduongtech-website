# 09 — QA/QC acceptance, performance, and release prompt

## Required test matrix

Record actual result PASS/FAIL/BLOCKED/NOT_RUN and evidence for each ID; not just a checklist with assumed passes. All required IDs need evidence for VERIFIED_COMPLETE. Run baseline before changes; separate pre-existing failures from new regressions and document.

| ID | Acceptance requirement | Verification |
|---|---|---|
| B01 | New area positioned after existing AI, before equipment; no existing sections removed | DOM order / full screenshots |
| B02 | Both VI/EN explain private data, RAG, document analysis, quantitative BI, strategy and business outcomes | copy review, locale switch, heading/alt labels |
| B03 | No fabricated customer evidence, ROI, accuracy, live data, guarantees or absolute privacy | independent copy/image review |
| B04 | RAG and deterministic metric paths distinct; model not trained by upload; strategy hypotheses labeled | architecture and demo review |
| N01 | Desktop wide and compact nav, mobile nav and footer link correct anchors; existing links still work | browser at 1440, 1024, 390; deep link from non-home; Escape/focus |
| N02 | Existing CTA/modal works; enterprise CTA opens correct track or documented fallback; close clears hash correctly | E2E intercepted submission; no real contact form submission |
| N03 | Locale switch and direct `/vi`, `/en`, hash navigation; no missing translations | browser and DOM checks |
| D01 | Load/clear/reset sample documents; valid citation points to current document/version/page/section | unit + browser interaction |
| D02 | Unsupported question yields insufficient evidence; no invented source; archived version not used for current policy | unit + browser |
| D03 | Q1/Q2/H1 revenue, COGS, margin, profit, growth and margin change match 07; missing/zero denominators handled | pure function tests, table comparison, source |
| D04 | Analytics period/chart/table/source updates; tooltips keyboard or equivalent table | browser test and accessibility |
| D05 | Strategy links to evidence, distinguishes hypothesis, owner and review; no automatic actions | browser test, semantic review |
| D06 | Three deployment profiles change topology/copy correctly; controlled hybrid egress, no misleading guarantees | browser screenshots and copy review |
| D07 | No real file input, upload, LLM/ERP requests or visitor question persistence; simulation label stays visible | network intercept/trace, DOM/storage inspection |
| V01 | Visual quality: no overlapping text, clipped SVG, tiny labels, broken images, generic template style | actual screenshot inspection and visual reviewer |
| V02 | 320, 390, 768, 1024, 1440px + zoom 200%; no page horizontal overflow or inaccessible state | viewport DOM assertions + manual review |
| V03 | Surrounding homepage sections retain approved desktop layout and behavior; no new global style | before/after screenshot diff excluding intentional vertical displacement |
| A01 | Keyboard navigation, visible focus, tabs/accordion/dialog semantics; Escape closes; focus returns | manual keyboard + browser assertions |
| A02 | WCAG AA contrast target; no critical/serious axe issues in changed UI; meaningful headings, alt, labels, live region | axe + manual contrast and screen reader spot-check |
| M01 | Reduced-motion static readable; no forced looping, pinning or scroll hijack; pause/replay works if offered | emulate reduced-motion, screenshots, event tests |
| M02 | Animations offscreen/hidden pause; unmount/route cleanup; no competing timelines, console/hydration errors | profile, navigation repeated, console capture |
| P01 | No unnecessary runtime dependency, asset size/rights manifest, static fallbacks and local paths | lockfile diff, manifest, network requests |
| P02 | Production build, lint, type-check pass or explicitly document baseline/env blocker; target tests run | logs with command, exit status, date, SHA |
| P03 | No significant homepage performance regression; measure JS delta, LCP, CLS, lab interaction | controlled before/after run, report exact numbers |
| R01 | Docs and `.agent` section map updated, rollout/rollback notes, no unintended CMS/secret/deploy changes | git diff, review |

## Performance budgets (proposed, not measured or guaranteed)

- Target page p75 Core Web Vitals LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 where real field measurements exist. Lab runs are diagnostic, not field certification; report Lighthouse LCP/CLS/TBT and actual scripted interactions, do not call TBT INP. Run 3 comparable lab runs with same device/throttle/cache config and compare median. If old page exceeds targets, don't worsen; note baseline and blockers.
- Aim incremental initial route JS <= 50 KB gzip attributable to this feature; lazy-loaded demo chunk <= 100 KB gzip as a target, measure actual. No unnecessary chart/graph lib if native SVG sufficient. If exceed, profile and justify trade-off; record actual measurements, avoid hard promise.
- New raster assets <= 350 KB total targeted; no new hero video, full-page background or runtime external asset. SVG reserve aspect ratio, cap node/dot count, avoid excessive filters. Verify no section layout jump during hydration. Avoid continuous offscreen CPU and memory leaks. Inspect page console/errors/network and trace after navigating away and back.

## Commands and evidence

Confirm package manager and scripts. For npm frontend, example (adapt based on repo and working tree):

```bash
cd frontend
npm run lint
npm run type-check
npm run build
```

Use documented safe local start (`npm run dev` or production start); only local/staging credentials. Don't execute destructive reset or deploy. If browser harness exists, run it; otherwise add a scoped Playwright dev test or use an available browser tool, with documented installation only if approved. Automated checks should assert IDs, text, computed fixture outputs and network absence, not arbitrary sleep-based screenshots. Use `prefers-reduced-motion` emulation and disable animations for stable screenshots; separate motion recordings for actual choreography. Capture Firefox/WebKit when available; if unavailable record limitation. Avoid test-only changes to existing user flows. Intercept `/api/contact-inquiries` with local mock response for CTA test; do not post real inquiry.

Evidence suggested under feature `evidence/`: `before/`, `after/`, `motion/`, `qa/`; filenames include `vi/en`, viewport width, state, revision. Required: full homepage before/after; new section desktop + mobile, knowledge with citation, no-data/unsupported, Q2 chart/source table, strategy, three deployment states, nav and inquiry, reduced-motion. Inspect screenshots at full size; do not mark passed from capture existence. Include browser console, actual logs, screenshots and test results. Protect secrets and avoid screenshots of real customer data.

## Release gates and rollback

Website marketing scope only, no production AI. Before release: product owner approves naming/content, no unsupported claims; confirm image rights; reviewer checks visual and regression evidence; UAT signs off on bilingual links and inquiry; deployment owner approves release and can restore previous build. If DB/CMS changes unexpectedly required, pause and obtain separate approval with backup/restore/migration/rollback plan; default no migration. Rollback: revert feature commit(s) or redeploy previous known-good frontend artifact using approved deployment workflow; if CMS unaffected, no DB rollback needed. Re-test homepage, anchors, old CTA and locale after rollback. Do not deploy from this prompt.

## Independent QA prompt

You are a reviewer, not the author. Given exact snapshot and 00–09, verify product scope and all mandatory IDs. Inspect real screenshots and source, run tests in isolated safe copy when possible. Recompute numbers from fixture and test negative conditions. Report evidence, severity, reproducible steps and remediation. Mark FAIL for real issue, BLOCKED for unavailable environment, NOT_RUN for omitted test; do not infer pass. Main agent fixes issues and obtains matching verification for revised snapshot. Only after all required gates pass may report VERIFIED_COMPLETE; otherwise IMPLEMENTED_PENDING_QA or BLOCKED. No assumption of a background queue.
