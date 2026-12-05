# Dependency and asset decisions

## Runtime packages

| Need | Decision | Installed version/evidence | Fallback |
|---|---|---|---|
| Scoped data-flow and state choreography | Reuse `gsap` and `@gsap/react` | frontend manifest: GSAP `^3.15.0`, React hook `^2.1.2` | Static completed SVG and readable text |
| Localized panel transitions | Use CSS transitions; Framer Motion only if a state transition materially benefits | frontend manifest: `framer-motion` `^12.38.0` | Immediate state update |
| Consistent interface icons | Reuse named Lucide imports | frontend manifest: `lucide-react` `^1.8.0` | Inline original SVG where the icon is part of the diagram |
| Accessible tabs/dialog patterns | Native ARIA tabs and existing Radix inquiry dialog | Radix Dialog `^1.1.15` is installed | Semantic native buttons/details |
| Business chart | Original inline SVG plus accessible source table | No chart package added | Table and text summary remain available |
| Continuous request, retrieval, and response choreography | Existing GSAP 3.15 `MotionPathPlugin` and ScrollTrigger | Both are already installed with GSAP; no new package or plugin registry asset | Original SVG stays static and readable when motion is disabled |

No runtime or manifest dependency change is planned. React Flow, Recharts, Magic UI, shadcn registry installs, Three.js, and additional animation engines are deferred because a fixed diagram and six-point chart do not need them.

## Request flow simulator v3 (2026-12-05)

The operations simulator reuses existing GSAP/MotionPathPlugin, React state, Tailwind, Lucide, and Radix Dialog. Its scheduler, deterministic retrieval, RRF/rerank selection, analytics parity, and `stateAt(t)` replay use plain `.mjs` plus Node's built-in `node:test`; no graph, state, animation, chart, or runtime package was added. Workspace-root Playwright is used for Chromium browser evidence and is not a frontend dependency. No lockfile, media asset, API, external runtime service, or browser storage was added for v3. The feature adds one browser-test script and a package script invoking already-installed workspace Playwright.

Build output for the scoped route changed from the captured pre-change `103 kB / 251 kB` route / first-load figures to `117 kB / 266 kB` in final build `HdNmGIunBV1YxYn385YS7`. These are Next build output figures, not gzip size or controlled performance measurements. Final browser evidence and the build report are linked from `PROGRESS.md`; performance budgets remain unmeasured without a controlled trace.

## Browser/testing tools

The frontend manifest has no test script or direct Playwright dependency. Workspace-root Playwright 1.64.1 is available. `axe-core` was already present transitively in `frontend/node_modules`; it was injected only into the local QA browser page to scan changed section roots, with no package or lockfile change. Chromium was installed in the user-level browser cache for screenshots and browser validation; neither action changed a package manifest or lockfile. Use Node's built-in test runner for pure metric cases and existing workspace browser tooling for E2E/visual checks. If the workspace browser becomes unavailable, report the exact blocker rather than adding a production dependency.

## Asset policy

Use original inline SVG authored in the feature source for the data flow and deployment topology. Do not download or hotlink imagery, use competitor screenshots, reuse partner imagery as customer AI proof, or add generated raster art. This keeps the new raster asset delta at zero. Record source, authorship, license status, dimensions/viewBox, alt text, and use in `ASSET_MANIFEST.md`.
