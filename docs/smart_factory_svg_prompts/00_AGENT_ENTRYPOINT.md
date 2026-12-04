# MASTER PROMPT — BUILD THE COMPLETE SEVEN-LAYER FACTORY

You are the lead frontend engineer, SVG illustrator, motion designer and visual QA engineer working directly in an **existing** Next.js repository. Implement an interactive seven-floor **isometric industrial digital twin illustration**, matching `reference/factory-seven-layers.png` in conceptual composition, richness, and activity, using the rendering/animation method demonstrated in `reference/pasted-svg-animation.html`.

## Non-negotiable output
A finished, responsive, working frontend feature with seven visually detailed animated floors in a **single cohesive SVG scene**, plus navigation, scroll transitions, scene controls, reduced-motion mode and browser-verified screenshots. DO NOT deliver only design notes or a scaffold.

## Instructions
1. Read every `.md` in this pack, and inspect both supplied reference files, before modifying code. Follow `01` through `12` in the order defined by README; layer-specific documents are authoritative for the corresponding floor.
2. Audit the repository before installing anything; preserve package manager and existing stack. Install `gsap` and `@gsap/react` only if missing. Use built-in React/TypeScript/SVG rather than a new renderer.
3. Implement **custom React SVG components**: no `three`, `@react-three/fiber`, GLB, Blender, WebGL, embedded video, CSS-only rectangles masquerading as industrial machines, or screenshot-as-scene.
4. Implement detailed foreground and midground machines, tools, people, consoles, cables, products and industrial topology at every level. Each floor has a specific operational story. Prioritize legibility, dimensionality, and consistent vanishing axes over excessive decoration.
5. Use seven independently addressable `<g data-floor="L#">` groups inside one `<svg viewBox="...">`. Interaction changes scene emphasis and a virtual camera `<g>` transform; preserve all scenes mounted and keep GSAP timelines properly scoped and cleaned up.
6. Animate believable machine cycles, worker movements, conveyor products, data packets and dashboard changes. Coordinate sequences; do not randomly wiggle every object at once.
7. Build accessible floor selectors, scroll-driven focus, mouse/touch/keyboard interactions, visible focus states, and a global animation pause control. Respect `prefers-reduced-motion`.
8. Develop incrementally: complete floor shell + L2 proof of concept first, then L1, L3, L4, L5, L6, L7, integrate, run QA and improve.
9. Use local terminal commands for work: inspect repo, install dependencies, typecheck, lint, build, launch, run Playwright screenshot/interaction tests. If a tool is missing, find an available supported substitute. Do not invent success; report test limitations.
10. Do not modify unrelated Next.js routes, deployment, authentication, or backend code. No paid APIs, purchased assets, external downloads with ambiguous licenses, telemetry claims, or secrets.

## Mandatory acceptance
- Overview fits all 7 floors and the characteristic exploded-isometric stack.
- L1–L4 show distinct machinery and moving actors; L5–L7 show human, planning, business and data systems.
- Selecting any floor produces correct camera/scene focus and returns reliably.
- UI mirrors selection in left-side floor navigation and optional detail panel; scroll selection and click selection are harmonized.
- At least one believable animated process per floor, several on L1/L2/L4.
- No overlapping clipping, squashed isometric axes, blurry text, hydration errors, memory leaks, inaccessible controls, or broken mobile layout.
- Visual screenshots captured at overview, L2 focus, L4 focus, L7 focus and mobile widths; findings and fixes documented.

## Output artifacts in the repository
- Actual components, styles, data model and tests.
- `docs/smart-factory-svg/IMPLEMENTATION_REPORT.md` with implemented features, commands run, screenshots paths, visual gaps, performance observations, and limitations.
- Clear path/usage instructions for the page/component.

**Start coding, testing and refining, not just planning.**
