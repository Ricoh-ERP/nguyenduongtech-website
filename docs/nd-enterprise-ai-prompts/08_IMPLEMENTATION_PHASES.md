# 08 — Staged implementation prompts (Codex execution)

## Phase 0 — Audit and plan, no product changes yet

Read 00–07, 09–10 and local rules. Inspect actual working tree, repo status, frontend package manager, current header and CTA, source locales, runtime assets. Record `AUDIT.md`, `BUSINESS_DECISIONS.md`, `DEPENDENCY_DECISIONS.md`, `PROGRESS.md` in feature docs. Run baseline commands where environment permits and capture screenshots. Define changes by file; note current failures separately. Do not clean user changes or use prod credentials. Gate 0: audit and business/visual scope written; screenshots baseline verified or explicit blocker.

## Phase 1 — Static design foundation

Suggested feature folder (adapt to current repo conventions, not forced):

```text
frontend/src/app/[locale]/components/enterprise-ai/
  EnterpriseAISection.tsx        # server composition and core marketing copy
  enterprise-ai.copy.ts           # typed VI/EN data
  EnterpriseDataFlow.tsx          # narrowly scoped interactive SVG client island
  EnterpriseDemo.tsx              # stateful workbench client island
  KnowledgeDemo.tsx
  AnalyticsDemo.tsx
  StrategyDemo.tsx
  EvidencePanel.tsx
  demo-data.ts
  demo-metrics.ts
  EnterpriseBenefits.tsx
  PrivateDeployment.tsx
  EnterpriseInquiryCTA.tsx        # existing inquiry integration
  EnterpriseAI.module.css         # local styles only if needed
  README.md
frontend/public/enterprise-ai/    # only verified used assets
```

Do not force all files if smaller cohesive components fit; avoid giant monolith and duplicate shared UI. Use server section for heading/copy/benefits where possible, local client boundaries for motion and controls. Do not convert `page.tsx` or `HomeIndustrialSections.tsx` wholesale to client. Render static content and data fallback with correct semantic landmarks. Match existing `frame` widths and anchor offsets; scoped tokens. Establish typography, diagram, demo skeleton, role and deployment structure with actual copy. Verify both locales at 1440, 1024, 390, 320. Do not import new runtime deps yet. Gate 1: screenshot review of static section and surroundings; no overflow, no generic SaaS style, all copy readable.

## Phase 2 — Integration into homepage and lead conversion

- Edit `HomeIndustrialSections.tsx` to import and render `<EnterpriseAISection locale={locale} />` immediately following closing `#nd-ai-solutions`, before equipment. Existing arrays/markup remain intact except small contextual LLM link and if necessary accessible text-size change limited to new link. Keep anchor unique and `scroll-mt-24` or actual header offset.
- In `HomepageNavigation.tsx`, preserve current `#nd-ai-solutions` link; make enterprise AI a prominent sibling or dropdown child (recommended label “Giải pháp AI / AI Solutions” with “AI tùy biến / Custom AI” and “AI doanh nghiệp / Enterprise AI”). Reuse `DesktopDropdown` and mobile `details`; maintain compact 1024 wide nav, pointer/keyboard open/close, Escape and focus return. IDs must remain unique for compact and wide. Link uses `/${locale}#nd-enterprise-ai`. Verify nav on non-home route and locale switch, no header overflow.
- Add a scoped homepage footer link in `Footer.tsx`. No change to footer contact/address or global palette. Review metadata in `page.tsx` and locale layout: if needed, minimally add private enterprise AI/RAG in description without changing core manufacturing title, validate correct locale and metadata. Do not rebrand company.
- Reuse `HomepageInquiryModal`, `InquiryForm`, `custom-build` track. Existing event helper has no args and default ready-made; inspect actual contract. Option A: robust, backward-compatible optional event detail for `inquiryType` (validate against four enum options) and optional bounded context; handle old Event as default. Ensure state resets when appropriate, form receives updated initial selection when reopened (component initial state may not update props; handle key/reset explicitly without wiping user input mid-session). Option B: use existing supported `?track=custom-build#contact` route/hash and verify modal opens even when already on homepage and query/hash changes. Pick smallest reliable method; if neither safe, open existing modal with visible guidance to select custom build. No new schema or endpoint. Do not request upload. Verify legacy demo CTA and hash-close semantics. Do not expose token values; record existing public token risk as separate audit item if relevant.
- Update `.agent/homepage/README.md`, `sections/custom-ai.md`, new `sections/enterprise-ai.md`, shared UI notes if behavior changes, tech stack notes only if actual dependency changes.

Gate 2: anchors, deep-link, back navigation, header, mobile menu, footer and CTA work; bilingual; existing CTAs unchanged; form tests use mock/intercept (no spam or real submissions).

## Phase 3 — Build interactive architecture and knowledge workbench

Implement original SVG paths, source nodes, governance lane, RAG and metrics lanes. Follow 05 with static fallback first, motion only after geometry is verified. Implement demo A per 07; local fixture only, citation panel and unanswerable state. Use scoped `useGSAP`, CSS motion, existing Framer if needed. No animated infinite loops by default; stop on offscreen/hidden tabs, reduced motion and navigation. Provide static architecture description and controls. Gate 3: desktop/mobile SVG screenshot, motion timeline review, no missing labels, knowledge tests pass including unsupported question and source reference; no external demo requests.

## Phase 4 — Analytics, strategy and private deployment

Implement pure metrics, source table, range controls, trend chart and insight. Prefer native SVG for 6 data points or justify Recharts in 06. Implement strategy evidence mapping and role-specific outcomes. Show deployment profiles with distinct boundaries and no absolute claims. Optional imagery only if checked. Ensure UI uses computed metrics and explicit synthetic label. Gate 4: fixture unit calculations match 07, chart/test data agree, strategy uncertainty and citations work, three profiles selectable, no mobile horizontal scroll, no real backend.

## Phase 5 — Visual refinement, performance and regression

Take full and section screenshots for all states/widths, compare before/after other homepage sections. Test no JS or disabled animation: core marketing readable, no blank sections. Use a11y tooling and manual keyboard. Inspect LCP/CLS and lab interaction, JS/CSS bytes, runtime errors, asset loading, offscreen motion and memory. Implement only scoped fixes. Run lint, type-check, build and tests using actual scripts. If new tests are needed, choose existing runner first, Playwright for browser; no production package upgrade. Gate 5: matrix 09 passes, evidence recorded; if environment issue, report blocker and leave pending.

## Phase 6 — Independent review, documentation and handoff

Where available, use Codex subagents with read-only review role before final merge, not concurrent writers on same files. Suggested ownership: business architect (claims and content), UX/visual reviewer (geometry, animation, actual screenshots), frontend engineer (implementation), QA reviewer (independent test and regressions). Main agent integrates all changes. For parallel implementation, isolate nonoverlapping files/worktrees, sync at safe checkpoints. Independent reviewer receives exact git SHA/diff, fixture, acceptance matrix and local URLs; must inspect runtime where possible. If existing async QA queue in this repo supports snapshot checks, enqueue and report matching status; do not assume it exists or create infrastructure unrelated to website. Re-run after fixes; no `VERIFIED_COMPLETE` until acceptance evidence. Deliver feature branch diff and reports, no push/deploy without explicit authorization.

## Final reporting template

- Summary of implemented business capabilities and public demo limits.
- Actual repo HEAD and changed files, actual package changes/locked versions/licenses, migration none or explicit scope.
- Before/after images with paths and viewport/locale; screen recording if useful and permitted.
- Table of acceptance IDs, commands, actual outcomes, blockers and evidence paths.
- Open design decisions, unsupported features, actual security constraints, no production AI and no deployment.
- Rollback instructions and UAT/release gates. Any untested item remains pending. Never equate HTTP 200 with UI completion.
