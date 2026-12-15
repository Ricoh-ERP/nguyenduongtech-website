# Homepage 2026 Refresh — Current Implementation Plan

## Goal and constraints

Keep the approved light industrial homepage, bilingual business content, navigation, anchors, CTA/form behavior, customers/partners, and all downstream sections. Replace the mounted seven-chapter Blender/WebGL hero with a cinematic photo-driven scroll story built from the supplied images in frontend/public/images/cinematic/.

The existing Blender implementation remains in source as a recoverable baseline but is not mounted. Photos are AI-generated industrial illustrations, not verified customer facilities, live telemetry, or operational integration.

## Sequential implementation phases

### Phase 0 — Repository and asset baseline

- Check repository instructions, current branch/worktree, homepage component ownership, dependencies, UI conventions, and all supplied image compositions.
- Preserve pre-existing work and user-provided image files. Do not clean, reset, push, merge, or deploy.
- Reuse GSAP, ScrollTrigger, @gsap/react, and Next Image; do not add a 3D or animation dependency.
- Gate: record the active hero owner, seven content/anchor IDs, image mapping, image dimensions, and responsive constraints.

### Phase 1 — One-chapter proof of concept

- Build the pinned photo stage around 03-manufacturing.png with bounded zoom/pan, a reversible ScrollTrigger timeline, native chapter copy, and an SVG text-mask opening.
- Preview the actual local page in the browser at desktop and mobile widths. Refine crop, contrast, type placement, and transitions from screenshots.
- Gate: the manufacturing scene reads clearly, the headline/CTAs remain accessible, and reverse scrolling does not jump or leave stale styles.

### Phase 2 — Seven-chapter story

- Map the existing chapters without changing their copy, IDs, anchor destinations, or order.
- Use Master Image for overview; then 03-manufacturing, 02-factory-interior, 05-print-station, 04-warehouse, 06-control-center, and 07-connected-ecosystem. Omit 01-factory-exterior from this seven-scene sequence.
- Define per-image desktop/mobile crop, focal origin, pan, and zoom. Use image wipes, crossfades, and typography transitions without large opaque cards or excessive zoom.
- Preload the first image and progressively request later scenes through Next Image optimization.
- Gate: each scene communicates its matching chapter while preserving the current light industrial visual language.

### Phase 3 — Responsive, accessible, and fallback behavior

- Keep one pinned stage across six viewport-height intervals. The single timeline controls scene transforms, chapter copy, and the active step; direct chapter links seek to the corresponding progress point.
- On resize/orientation changes, retain story progress and remeasure the ScrollTrigger. Keep all scene content in native HTML.
- Reduced-motion users receive seven static photo-and-copy chapters in normal flow; server-rendered opening content and no-JavaScript copy remain readable.
- Gate: VI/EN, keyboard navigation, reverse scroll, resize preservation, reduced motion, responsive crop, and overflow pass.

### Phase 4 — Verification and evidence

- Run the cinematic mapping/assets test, legacy Blender asset test, type-check, scoped ESLint, isolated production build, and Playwright against the local production preview.
- Capture each chapter at its active scroll position, plus opening, mobile, reduced-motion, and EN stills. Record image response formats, browser/page errors, and responsive dimensions.
- Gate: report actual results and remaining limitations in PROGRESS.md; do not claim browser acceptance until the rendered screenshots and interactions have been inspected.

### Phase 5 — Release

- Keep the implementation local. No production deployment, merge, push, or commit without explicit authorization.

## Tool roles

- GSAP / ScrollTrigger / @gsap/react: one scoped, reversible pinned-story timeline.
- Next Image: local responsive crops, priority opening image, progressive WebP/AVIF optimization.
- Playwright / Chrome: production-mode preview, screenshots, responsive interaction checks, and browser error review.
- Existing Blender and 3D tools: not used for this photo-driven feature.

## Acceptance status

Keep implementation status distinct from browser-verified acceptance. Track each phase and evidence location in PROGRESS.md. Existing business sections, navigation, customer content, and inquiry behavior must remain intact.
