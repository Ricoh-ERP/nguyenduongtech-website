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

## Browser/testing tools

The frontend manifest has no test script or direct Playwright dependency. Workspace-root Playwright 1.64.1 is available. `axe-core` was already present transitively in `frontend/node_modules`; it was injected only into the local QA browser page to scan changed section roots, with no package or lockfile change. Chromium was installed in the user-level browser cache for screenshots and browser validation; neither action changed a package manifest or lockfile. Use Node's built-in test runner for pure metric cases and existing workspace browser tooling for E2E/visual checks. If the workspace browser becomes unavailable, report the exact blocker rather than adding a production dependency.

## Asset policy

Use original inline SVG authored in the feature source for the data flow and deployment topology. Do not download or hotlink imagery, use competitor screenshots, reuse partner imagery as customer AI proof, or add generated raster art. This keeps the new raster asset delta at zero. Record source, authorship, license status, dimensions/viewBox, alt text, and use in `ASSET_MANIFEST.md`.
