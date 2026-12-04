# Phase 9 — SVG complexity, frame budget and maintainability

## Performance budget (targets, not guarantees)
- Test interactive desktop ~60 FPS and mid-range mobile ~30 FPS where feasible; measure in Chromium devtools rather than asserting theoretical FPS.
- Use at most one long-running scene orchestration root; avoid duplicate ScrollTrigger instances after navigation.
- Target a bounded SVG DOM node count: avoid manually drawing thousands of repeating roller lines/pallets. Use SVG `<symbol>/<use>` for **static** repeats where animation/individual focus is not needed; use 5–10 looped elements rather than hundreds.
- Minimize large blur filters, SVG filters applied to every actor, broad drop shadows, persistent `will-change` on hundreds of nodes, and updates to text nodes every frame.
- Keep CSS keyframes light, animate `transform`/`opacity` predominantly, and apply GPU compositing pragmatically. SVG transformation performance varies by browser; profile actual devices.
- Don't render data charts with a heavyweight charting library inside each tiny floor screen: author SVG bars/paths and animate only a few meaningful values.
- Manage `gsap.timeline` lifecycle with `useGSAP` cleanup, React state ownership, and animation pause when route/tab hidden if needed.

## Maintainability
- Central design tokens + typed floor manifest + reusable machine SVG components. No giant 6000-line monolithic TSX.
- Use readable `data-*` actor selectors and `data-floor` attributes. Keep stable naming for QA.
- Avoid direct DOM mutation outside GSAP-owned animation elements; static SVG tree belongs to React.
- No network-driven telemetry unless real APIs already exist and are explicitly integrated. Demo status must be labeled simulated.

## Legal/security
- Original SVG art derived from concept, not extraction or direct duplication of third-party protected SVG illustrations.
- No untrusted runtime SVG HTML injection (`dangerouslySetInnerHTML` or unsanitized SVG). No external credentials or unnecessary network access.
- If external icon assets are used, document licenses. The reference PNG is user-supplied design direction and stays local.
