# Embedded AI Solutions (nd-ai-solutions)

## Purpose and audience

Explain how ND SYSTEM can embed AI capabilities into existing business applications and workflows for manufacturing, heavy industry, textiles, and logistics teams. This is now the single AI section at homepage order 6, immediately after TracePrint and in the former IT–OT integration position.

## Content and implementation

- Section heading and Vietnamese/English content follow “GIẢI PHÁP AI NHÚNG TRỰC TIẾP VÀO LÕI NGHIỆP VỤ” in the supplied `nd-system-2026 (1).html`: AI is embedded in existing operations, with AI Vision and operational data, a private knowledge assistant, and workflow automation across MES/WMS/ERP. The earlier integration section is removed and this section is not repeated later.
- The visual story pairs an illustrative control-room image and an SVG route with three keyboard-operable capability selectors. The SVG packet follows one continuous 1 → 2 → 3 → 1 cycle; a separate moving dash stream makes data movement visible on the connector. Pause the automatic cycle while the capability list has pointer or keyboard focus, and resume when interaction ends. These are illustrative motions, not live system telemetry.
- Four localized industry-context images remain visible with title-only overlays. The alt text describes the scene; do not add visible customer deployment claims or operational metrics.
- Three package pathways remain inside this section: ND-Copilot, ND-AgentFlow, and ND-Vision AI + IoT Realtime. Their concise feature labels retain the scope from the supplied HTML. The 2–3 week and 3–4 week labels are copied from that source; they are indicative and subject to discovery, data readiness, and delivery scope.
- Package cards are text-led and retain the three pathways, scope, timing labels, and consultation links to #contact. Do not add package artwork or numeric prices.
- `CustomAISolutionsShowcase.tsx` owns the interactive visuals, SVG data route, capability selectors, local industry imagery, and package cards. `HomeIndustrialSections.tsx` owns the section anchor, localized heading, and page order. Use Next Image with local assets only.

## Motion and accessibility

- GSAP and ScrollTrigger draw the SVG route when the section enters view, then pause the continuous packet and line-stream animations offscreen. The packet position is sampled from the rendered route with `getPointAtLength`; phase changes activate Vision, private AI, then Workflow. Selecting or keyboard-focusing a capability pauses the automatic cycle and pulses its matching node. `gsap.matchMedia()` skips route motion for reduced-motion preferences and the packet stays hidden.
- Framer Motion handles restrained package-card hover/focus lift and sequential checkmark drawing on hover. It does not animate the same elements as GSAP. Card content remains readable without hover and the contact destination remains a normal link.
- Capability selectors are buttons with aria-pressed; they work by pointer, click, and keyboard focus. Layouts stack at narrow widths, with no horizontal scroll.
- Keep photo alt text meaningful and focus states visible. Use the same title-only industry cards and concise capability selectors in both locales.

## Review constraints

- Do not imply a named customer uses a capability shown beside its photo.
- Do not depict the SVG route as live telemetry, a running AI service, or a real ERP/MES/WMS connection.
- Do not add accuracy, productivity, safety, financial, or deployment claims. Preserve only package timings present in the supplied HTML and retain the scope/assessment caveat.
- Keep the paused Enterprise AI experience distinct and unlinked from this use-case section.
- Preserve `#nd-ai-solutions` and `#ai-packages`; do not restore the retired `#dich-vu-si` or `#nd-iot-platform` anchors.

## AI package pricing cards — 2026-12-15

- `CustomAISolutionsShowcase.tsx` renders the three pathways as responsive pricing cards. Pricing is intentionally “Báo giá theo phạm vi” / “Quoted by scope”; do not invent amounts. Existing contact links target `#contact`.
- ND-AgentFlow is featured as “GÓI NỔI BẬT” / “FEATURED” through a static tinted surface and border. Package cards contain no SVG illustrations or moving perimeter. Checklist marks use a thin, pale check at rest; Framer Motion draws a darker stroke sequentially on hover. Reduced-motion sets the check transitions to zero duration. Those checkmark effects add no dependency; the separate tour uses Floating UI.
- Browser regression coverage lives in `frontend/tests/software-ecosystem-browser.mjs`. Run `npm run test:software-ecosystem:browser` from `frontend/`; set `SOFTWARE_ECOSYSTEM_URL` and `SOFTWARE_ECOSYSTEM_EVIDENCE_DIR` for a custom preview. Production deployment uses `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh` from repository root after local build and browser verification.
- Verified locally on 2026-12-15: Next production build, TypeScript, scoped ESLint, `git diff --check`, and Chromium suite passed (15 behavior checks, ten general breakpoints, seven AI-section widths; no page or application-console errors). Screenshots and JSON report are in `docs/homepage-2026-refresh/evidence/ai-package-pricing/local/`. Production status is recorded in `docs/homepage-2026-refresh/PROGRESS.md` after deployment.
- Deployed and rechecked on 2026-12-15: frontend image `sha256:b700348d99ede97df5bbd5caa5e3995da296ed40c8226c2c6c876b620c99a9bc`, container healthy, public `/vi` and `/en` HTTP 200. Chromium passed the same 15 behavior checks, 10 breakpoints, and 7 AI widths. No application/page errors; Cloudflare Insights script blocks due to the existing CSP were separately recorded. Production captures/reports are in `docs/homepage-2026-refresh/evidence/ai-package-pricing/production/`.
- Latest card cleanup was deployed on 2026-12-15. The frontend image and smoke results are recorded in `docs/homepage-2026-refresh/PROGRESS.md`.

### Checklist deployment tour — local implementation — 2026-12-15

- `AIPackagePricingTour.tsx` owns the three package cards, nine source-grounded checklist explanations, local industrial imagery, Floating UI positioning/dismissal, a single SVG connector, and Framer Motion entrance/step transitions. The source map is the matching AI section in `nd-system-2026 (1).html`; keep copy limited to its described scope and avoid implying that illustrative photos are customer sites.
- Desktop card hover performs one three-step tour at 2 seconds per step. Hovering/focusing a checklist row selects its exact step and pauses automatic advancement. The popup is positioned from that real row with `computePosition`, `autoUpdate`, `flip`, `shift`, and viewport sizing; the SVG connector is recalculated from the rendered row/popup rectangles and changes side when the placement flips. Esc and outside press dismiss; explicit close returns focus without reopening the tour.
- Touch activation opens a persistent step with previous/next/close controls and does not auto-advance. Touch leave/hover dismissal must not close the selected step. Reduced-motion skips the timed card tour and uses a zero-duration popup transition. Checklist buttons, headings, localized alt text, and contact links remain accessible without hover.
- `@floating-ui/react` is a direct frontend dependency for collision-aware placement, safe hover handoff, focus and dismiss behavior. No runtime service, API, storage, or remote image was added.
- Browser coverage is `frontend/tests/ai-package-tour-browser.mjs`; run `AI_PACKAGE_TOUR_URL=http://127.0.0.1:<preview-port> npm run test:ai-package-tour:browser` from `frontend/`. The test checks all nine localized descriptions and local assets, the true SVG connector endpoints, hover auto-tour, row/manual navigation, close and Escape, touch navigation, and overflow at 1440/1024/768/390/360/320px.
- Local production-preview Chromium verification passed on 2026-12-15: 24 behavior/source checks, 19 geometry samples, and 12 locale/viewport layout samples; maximum connector endpoint error was 0.734 CSS px (acceptance <=1 CSS px) and there were no page or browser-console errors. Local report and screenshots are in `docs/homepage-2026-refresh/evidence/ai-package-tour/local/`.
- Final local production-preview verification after fixing Escape focus restoration and waiting for popup geometry to settle passed all 24 browser checks, 19 geometry samples, and 12 responsive samples; maximum connector error was 0 CSS px locally. The strict connector assertion is <=1 CSS px. Escape dismisses without reopening when focus returns to the checklist item.
- `NEXT_DIST_DIR=.next-ai-package-tour npm run build`, `npm run type-check`, and scoped ESLint passed. The build emitted the existing multiple-lockfile and stale Browserslist notices. Next.js added a temporary build type path to `tsconfig.json`; that generated-only edit was removed after the build.
- Deployed on 2026-12-15 with frontend image `sha256:a471f52d1fbd76d5ced9c766037c489d0cbbbfbff2055e217fe8fbcdbb975ecd`; rollback tag `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-134903`. The container is healthy and the deployment script returned HTTP 200 for `/vi` and `/en` inside the container and through `https://nguyenduongtech.com`.
- Full tour browser coverage passed against production on 2026-12-15: 24 checks, 19 geometry samples, 12 responsive samples, and maximum connector error 0.015625 CSS px. There were no page or console errors. The browser reported external Cloudflare Insights CSP and intermittent network-change warnings, recorded in the production JSON report; public HTTP smoke checks also returned 200.

## Latest production verification

- Local and production Chromium smoke reports plus VI/EN desktop and mobile captures are in `docs/homepage-2026-refresh/evidence/custom-ai-section/`.
- `npm run build`, `npm run type-check`, scoped ESLint, and the bilingual responsive browser checks passed on 2026-12-08. Production frontend health is `healthy`; public `/vi` and `/en` return HTTP 200. See `docs/homepage-2026-refresh/PROGRESS.md` for image IDs, rollback tag, and measured checks.
