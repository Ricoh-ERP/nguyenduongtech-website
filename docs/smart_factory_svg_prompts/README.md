# Smart Factory — 7-Layer SVG Isometric Animation Prompt Pack

**Target:** existing Next.js application. **Primary technology:** React inline SVG + CSS animations + GSAP/ScrollTrigger. **Not** Blender, GLB, Three.js, video, Canvas, WebGL, Lottie, or raster stand-ins.

## Quick start
1. Copy this entire folder to `<repo>/docs/smart-factory-svg/`.
2. Keep the two files in `reference/` together with the prompts; the PNG is the visual art-direction source and HTML is the animation-technique source.
3. Give your coding agent the text of `00_AGENT_ENTRYPOINT.md` or tell it: **"Read docs/smart-factory-svg/00_AGENT_ENTRYPOINT.md, then execute the linked prompts in order. Implement the feature in the existing Next.js project."**
4. Give the agent full access to the local repository and ability to run package install, dev server, Playwright and screenshot tools as appropriate. It must avoid altering unrelated features.

## Execution order

| Order | Document | Purpose |
|---|---|---|
| 0 | `00_AGENT_ENTRYPOINT.md` | End-to-end autonomous task instructions |
| 1 | `01_REPO_AUDIT.md` | Framework/design-system discovery |
| 2 | `02_REFERENCE_TECHNIQUE_AUDIT.md` | Extract exact SVG techniques from supplied HTML |
| 3 | `03_VISUAL_DESIGN_SYSTEM.md` | Match reference visual language |
| 4 | `04_SCENE_ARCHITECTURE.md` | One responsive isometric scene, 7 SVG groups |
| 5 | `05_SVG_PRIMITIVES_AND_ACTORS.md` | Reusable SVG machines, workers, charts |
| 6 | `06_ANIMATION_ENGINE.md` | GSAP, CSS, lifecycles and actor timing |
| 7 | `07_NAVIGATION_AND_SCROLL.md` | Overview, focus, click, scroll, return |
| 8 | `08_RESPONSIVE_ACCESSIBILITY.md` | Keyboard/mobile/reduced motion |
| 9 | `09_PERFORMANCE_AND_SAFETY.md` | DOM performance, guardrails |
| 10 | `layers/L1...L7` | Floor-specific builds |
| 11 | `10_INTEGRATION_AND_CONTENT.md` | Existing frontend integration |
| 12 | `11_TESTING_AND_ACCEPTANCE.md` | Screenshot QA, interaction and motion tests |
| 13 | `12_ROADMAP_AND_REPORTING.md` | Milestones and final report |

## Important interpretation
- The PNG is an illustrated art-direction target, not a literal ready-to-use vector asset. Recreate it with original editable React SVG geometry; do not place the PNG as a full-page background and call the feature complete.
- The HTML demonstrates **inline SVG**, moving groups, perspective/isometric `transform` matrices, CSS keyframes, SVG `path` animations, scene stacking with `opacity/visibility`, and likely GSAP-style transforms. GSAP is an **inference** from DOM attributes, not a confirmed source dependency: use GSAP deliberately in the new implementation.
- Each layer is a miniature industrial scene with distinct actors and production semantics, not plain slabs, outlines, or floating cards.
- All data shown without connected backends is **simulated**, never represented as real manufacturing telemetry.
- No external model downloading is needed for this vector approach. npm dependencies are installed from the official package registry; original SVG artwork is authored as code. Optional third-party icons must satisfy their licenses.

## Official documentation
- https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- https://gsap.com/resources/React/
- https://github.com/greensock/gsap-skills/tree/main/skills/gsap-react
- https://developer.mozilla.org/en-US/docs/Web/SVG
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- https://nextjs.org/docs
- https://playwright.dev/docs/intro
