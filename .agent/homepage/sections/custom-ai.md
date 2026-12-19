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

### Checklist walkthrough — current interaction — 2026-12-18

- `AIPackagePricingTour.tsx` owns the three pricing cards, nine bilingual checklist explanations and local industrial images. The source map is the matching AI section in `nd-system-2026 (1).html`; keep explanations within that scope and do not imply that illustrative photos show customer deployments.
- Hovering or focusing a plan opens three independent popups at once; there is no timed slide or previous/next control. The matching checklist label highlights its popup and connector. Desktop (>=1280px) uses a zigzag arrangement around the selected plan: items 1 and 3 on one side, item 2 on the other. Tablet (768–1279px) uses three inline popups stacked after the selected plan. Below 768px, the annotation tour is completely disabled: no popup or connector opens on hover, tap/click, or keyboard focus.
- Popup headers show only the checklist title; do not restore the “Mục/Item 01–03” label or an X control. Hover opens the tour only from a fine pointer at >=768px. Escape, outside press, and tapping the selected checklist again dismiss the panels on tablet/desktop. Resizing an open tour below 768px closes it.
- Every SVG connector measures the actual checklist-label span and its corresponding popup boundary. The connector SVG and fixed desktop popups are portaled to `body` so transformed ancestors cannot offset their viewport coordinates. Positions are repainted on resize and scroll. Reduced-motion suppresses entrance motion and connector dashing. Browser coverage is `frontend/tests/ai-package-tour-browser.mjs`; from `frontend/`, run `AI_PACKAGE_TOUR_URL=http://127.0.0.1:<preview-port> npm run test:ai-package-tour:browser`. It checks localized image/copy mappings, popup behavior, desktop hover vs mobile no-popup behavior, label and popup endpoint geometry, touch/keyboard/outside-dismiss behavior, resize-to-mobile dismissal, reduced motion, no horizontal overflow and responsive layouts at 1440/1280/1024/768/390/360/320px.
- Local production-preview verification passed on 2026-12-15: 25 browser checks, 61 geometry samples and 14 locale/viewport samples; maximum connector endpoint error was 0 CSS px. There were no page errors, application console errors or external browser warnings. Desktop/mobile screenshots and the JSON report are in `docs/homepage-2026-refresh/evidence/ai-package-tour/local/multi-popover/`.
- `NEXT_DIST_DIR=.next-ai-package-tour-multi npm run build`, `npm run type-check`, scoped ESLint and `git diff --check` passed. The build emitted existing multiple-lockfile and stale Browserslist notices; its temporary `tsconfig.json` include edit was restored. The static browser preview uses the standalone build and local `.env.local` without recording environment values.
- Latest production build on 2026-12-18 includes the three-popup layout, title-only popup headers, and hover activation only for fine-pointer devices at >=768px. Production image and rollback details are recorded in `docs/homepage-2026-refresh/PROGRESS.md`.
- Deployed on 2026-12-19: below 768px, hover, tap/click and keyboard focus do not open annotation popups; resizing an open tour below the breakpoint closes it. Production image and rollback details are in `docs/homepage-2026-refresh/PROGRESS.md`.
- Deployed on 2026-12-18: frontend image `sha256:4b435da0dd21d5a86e4bc8f1abe6b9b9dc1a33c958ed1d9fe0545b402a68ad96`, rollback tag `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-021116`. Container health is `healthy`; `/vi` and `/en` return HTTP 200 in-container and through `https://nguyenduongtech.com`.
- Production browser suite passed on 2026-12-18: 25 checks, 61 connector geometry samples, 14 VI/EN viewport samples, maximum endpoint error 0 CSS px, with no page errors or application console errors. Two existing Cloudflare Insights CSP blocks were recorded as external warnings. Evidence is in `docs/homepage-2026-refresh/evidence/ai-package-tour/production/multi-popover/`.

## Latest production verification

- Local and production Chromium smoke reports plus VI/EN desktop and mobile captures are in `docs/homepage-2026-refresh/evidence/custom-ai-section/`.
- `npm run build`, `npm run type-check`, scoped ESLint, and the bilingual responsive browser checks passed on 2026-12-08. Production frontend health is `healthy`; public `/vi` and `/en` return HTTP 200. See `docs/homepage-2026-refresh/PROGRESS.md` for image IDs, rollback tag, and measured checks.
