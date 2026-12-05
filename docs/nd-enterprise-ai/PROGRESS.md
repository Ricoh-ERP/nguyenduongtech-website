# ND Enterprise AI homepage implementation progress

Baseline commit: `a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5`

Branch: `feat/nd-enterprise-ai-homepage`

Implementation snapshot: feature commit `978a76e` plus Docker-context fix `ae1f351`, both pushed to `feat/nd-enterprise-ai-homepage`.
Production deployed: 2026-12-05 01:29 UTC at `https://nguyenduongtech.com/`; frontend image `sha256:9c36a44e79c37f992f8981416a98685423249e203badbb7dd8cf569123b2ba61`.
Last verified: 2026-12-05 01:30 UTC

## Overall status

**DEPLOYED_PENDING_QA** — the planned marketing feature and independent reviews are complete, production frontend is healthy, and the exercised browser/build paths are green. Formal acceptance remains partial because a true 200% zoom run, screen-reader review, and controlled performance lab comparison were not performed. The known baseline React hydration warning is also recorded below.

## Phases

| Phase | Status | Evidence and limits |
|---|---|---|
| 0 — Repository, business, and baseline audit | PASS | Read local repository instructions and all prompt-pack specifications `00`–`10` plus `fixtures/demo-data.json`. Recorded actual homepage architecture, owners, claims, data boundaries, integrations, dependency and asset decisions in `AUDIT.md`, `BUSINESS_DECISIONS.md`, `DEPENDENCY_DECISIONS.md`, and `ASSET_MANIFEST.md`. Before screenshots for VI/EN at 1440, 1024, 390, and 320 CSS px are in `evidence/before/`; the earlier local homepage was also visually inspected. Original baseline runtime returned HTTP 200 at `http://100.109.54.207:18443/vi`. |
| 1 — Bilingual static design foundation | PASS | Original inline SVG architecture, seven-step capability path, business outcomes, and deployment explanation added. VI/EN screenshots captured at 1440, 1024, 390, and 320 CSS px; 320px has no horizontal page overflow. Core content is server rendered and readable with JavaScript disabled (`vi-no-javascript-static.jpg`). |
| 2 — Homepage, navigation, footer, and inquiry integration | PASS | Enterprise AI sits between existing AI and equipment areas. Existing Custom AI section remains. Browser checks cover wide/compact/mobile navigation, footer and contextual LLM link, Escape, locale switch, and navigation from `/vi/about` to `/vi#nd-enterprise-ai`. Enterprise inquiry selects `custom-build`, retains existing form behavior, restores focus to its CTA after Escape, and does not submit during QA. |
| 3 — Data flow and knowledge demo | PASS | Local inline SVG separates document retrieval from structured analytics and carries a governance lane. Browser checks cover current SOP citation, version/page/section and excerpt, the HR and weekly-operations fixture questions, unsupported bonus question, archived SOP exclusion, clear/load/reset, tab keyboard navigation, reduced motion, normal play/pause/replay and offscreen pause. Demo interactions made no fetch/XHR calls and added no local/session storage. |
| 4 — Analytics, strategy, and private deployment | PASS | Pure tests verify Q1/Q2/H1 totals, margin/growth, product A/B decomposition, and missing/zero denominators (3/3 pass). Browser checks cover Q1/Q2/H1 selectors, SVG labels within its viewBox, source table, evidence link, strategy interpretation, unverified opportunity/threat hypotheses, owner/review actions, and all three deployment profiles. |
| 5 — Responsive, motion, accessibility, performance, regression | PARTIAL | Chromium checked VI/EN horizontal overflow at 320, 390, 768, 1024, 1440px, and 720px as a narrow-layout proxy. Reduced/normal motion and no-JS states pass. axe-core WCAG 2.1 A/AA scan found no violations in the five changed section roots. Actual browser zoom 200%, screen-reader spot check, Firefox/WebKit, and the three-run LCP/CLS/interaction lab comparison were not run. Build-reported route JS is 81.8 kB / 230 kB first load; baseline build report was 81.3 kB / 229 kB. These are Next build output figures, not gzip or controlled performance metrics. |
| 6 — Independent QA and handoff | PASS | Read-only business and visual reviewers inspected source and actual screenshots. Findings (chart label clipping, missing interpretation/opportunity/threat distinctions, localization, incomplete full-page capture, header overlap in screenshots, focus return, and inactive-tab contrast) were fixed. Both reviewers rechecked the updated source/evidence and reported no remaining blockers. On 2026-12-05, the user explicitly authorized production deployment; the frontend image was rebuilt and deployed without restarting CMS or PostgreSQL. Production HTTP and browser evidence is recorded below. |

## Acceptance traceability

Detailed IDs are defined in `../nd-enterprise-ai-prompts/09_QA_ACCEPTANCE_RELEASE.md`.

| IDs | Result | Evidence |
|---|---|---|
| B01–B04 | PASS | DOM order and full screenshots; bilingual review; synthetic-only fixture, non-live disclosures and distinct RAG/metrics/hypothesis paths; independent business review. See `BUSINESS_DECISIONS.md` and `evidence/after/`. |
| N01–N03 | PASS | `evidence/after/browser-qa-results.json`: desktop, `/vi/about` deep link, compact, mobile, footer/contextual link, locale switching and CTA/hash behavior. |
| D01–D07 | PASS | Browser assertions plus metric unit suite. Citation/abstention, clear/load/reset, Q1/Q2/H1, strategy, profiles, no API calls and no browser storage are recorded in `browser-qa-results.json`. |
| V01 | PASS | Independent visual reviewer checked current citation, unsupported answer, analytics/chart/table, strategy, deployment profiles, 320px layout, and corrected full-page images. Full screenshots were recaptured after revealing lazy sections; QA-only capture overrides `content-visibility` after scrolling so the full-page evidence includes all sections. |
| V02 | PARTIAL | No horizontal overflow at six CSS widths for VI and EN. 720px is only a 200%-zoom proxy; a true browser zoom test remains NOT_RUN. |
| V03 | PASS | Before/after full-page screenshots visually reviewed; the existing industrial sections remain and no global styles were introduced. No pixel-diff tool was run. |
| A01 | PASS | Keyboard tab arrows, menu Escape, dialog focus return, selected tab relationships, and no-JS state asserted in browser automation. |
| A02 | PASS_WITH_LIMITATION | axe-core WCAG 2.1 A/AA scan on all five changed section roots reported no violations; contrast values are documented in `DESIGN_SPEC.md`. A screen-reader review remains NOT_RUN. |
| M01 | PASS | Reduced-motion and regular GSAP sequence tests; pause, replay, and offscreen pause. |
| M02 | PASS_WITH_BASELINE_LIMITATION | 9 React minified error #418 warnings during repeated route/motion checks. The same error reproduces on the pre-change homepage during navigation/resizing. One Google Fonts CSP warning appeared in the local QA browser; the font link and CSP are pre-existing global setup, outside this feature. No other browser errors were observed. Raw warnings are retained in `browser-qa-results.json`. |
| P01 | PASS | No runtime package, lockfile, or raster-asset changes. Uses existing GSAP, React, Lucide, Playwright, and already-installed transitive `axe-core`; original inline SVGs and static/no-JS fallback. Demo network trace is empty for fetch/XHR. |
| P02 | PASS | `npm run build` exit 0; final `npm run type-check` exit 0 after build completed; scoped ESLint exit 0; whole-project lint exit 0 with 123 warnings and no errors; Node metric tests 3/3; `git diff --check` exit 0. Build warns about multiple lockfiles and stale Browserslist data. |
| P03 | PARTIAL | Build output figures above show a small route-size increase. No controlled three-run before/after LCP, CLS, TBT, or interaction lab comparison was run; do not infer performance budgets met. |
| R01 | PASS | `.agent/homepage` section map/shared UI guidance and this feature's implementation/business/dependency/asset/QA/rollback notes updated. No CMS/schema or database migration. Feature commits `978a76e` and `ae1f351` are pushed; production deploy touched only the frontend container. |

## Build and runtime evidence

- Final code build: `cd frontend && npm run build` — exit **0**, Next.js 15.4.11.
- Type check after build finished: `cd frontend && npm run type-check` — exit **0**. A concurrent type check during an earlier build raced while `.next/types` was being regenerated; it was rerun after the build and passed.
- Changed-file lint: `npx eslint 'src/app/[locale]/components/enterprise-ai' 'src/app/[locale]/components/HomeIndustrialSections.tsx' 'src/app/[locale]/page.tsx' src/components/omnisync/HomepageNavigation.tsx src/components/omnisync/Footer.tsx src/components/omnisync/HomepageInquiryModal.tsx src/components/omnisync/InquiryForm.tsx` — exit **0**, no output.
- Whole frontend lint: `npm run lint -- --ignore-pattern '**/.next-homepage-rework-stale/**'` — exit **0**, 123 warnings, 0 errors. The preserved generated cache is excluded; it was not cleaned or staged.
- Pure metrics: `node src/app/'[locale]'/components/enterprise-ai/demo-metrics.test.mjs` from `frontend/` — **3/3 pass**.
- Docker build: `docker compose --progress quiet build frontend` — exit **0**. A first build exposed that the synthetic fixture was outside the frontend Docker context; `ae1f351` adds the versioned fixture under the frontend component and updates the app/test imports. The checked-in fixture matches the prompt-pack fixture.
- Browser suite: `node docs/nd-enterprise-ai/evidence/qa/browser-qa.mjs` from repo root — all recorded feature checks pass on the final build; `M02` retains the baseline/runtime notes above. Chromium 1.64.1 / Playwright workspace install. Latest capture/report timestamp: `2026-12-04T16:25:32Z`.
- Production Docker health: `ai_enterprise_frontend` is `healthy` on image `sha256:9c36a44e79c37f992f8981416a98685423249e203badbb7dd8cf569123b2ba61`; Compose CMS and PostgreSQL remained running and healthy. Deployment command: `docker compose up -d --no-deps --force-recreate frontend`.
- Production routes: internal `/vi`, public `/vi`, and public `/en` all returned HTTP **200** and included the Enterprise AI, interactive demo, and deployment-profile content. Production CSS returned HTTP **200** (227,333 bytes). Playwright screenshot check on the public Vietnamese demo returned HTTP **200**, section visible, page errors **0**.
- Local production-mode test server: `http://127.0.0.1:3037/{vi,en}` returned HTTP 200 before deployment.
- Browser artifacts and raw assertions: `evidence/after/`; full screenshots: `vi-homepage-full.jpg`, `en-homepage-full.jpg`; feature states include `vi-knowledge-current-citation.jpg`, `vi-knowledge-insufficient-evidence.jpg`, `vi-analytics-q2-table.jpg`, `vi-strategy-review.jpg`, all three `vi-deployment-*.jpg`, inquiry/nav/mobile/reduced-motion and no-JS captures.
- Post-deploy screenshot: [`vi-enterprise-ai-production.jpg`](evidence/after/vi-enterprise-ai-production.jpg), captured from `https://nguyenduongtech.com/vi` at 1440px viewport width.

## Remaining release gates and rollback

Production is deployed, but formal acceptance remains partial until a true 200% desktop zoom check, a screen-reader spot check, and three controlled before/after performance lab runs (same device, throttling, and cache settings) are completed. Naming remains provisional per the prompt pack. The pre-existing hydration warning and Google Fonts CSP warning are separate global-site issues if a clean browser console is required.

Rollback: restore the previous frontend artifact `sha256:0a96d4cb8938c80be5c89f1e73213a9de7fda11cb692ce9e3127621dd6cf7e23` and recreate only the frontend service. No CMS/data migration exists.
