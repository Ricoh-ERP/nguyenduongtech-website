# ND SYSTEM Homepage UI Design System

This document records the visual language verified in the current localized Next.js homepage and the constraints for the 2026 refresh. Update it when shared tokens or component ownership change.

## Brand direction

- **Theme:** light industrial, precise, human-readable, technically credible.
- **Surfaces:** ice blue and cool white; use deeper navy in limited emphasis areas, not as the page-wide background.
- **Ink:** navy headings and body text; muted blue-gray for supporting copy.
- **Accent:** teal/cyan for links, process cues, focus states, and restrained light effects.
- **Shape:** squared or near-square panels; avoid generic oversized rounded cards and full-page pill styling.
- **Imagery:** real manufacturing and equipment context, with consistent lighting and a clear reason for each image. 3D is used to explain a process or product, not to imply a connected live factory.

## Verified token set

| Role | Current values / source | Usage |
|---|---|---|
| Page surface | `#f1f6fa` (`page.tsx`) | Homepage background |
| Ice surface | `#eaf3f8`, `#e9f2f7`, `#eef4f8`, `#f7fafc`, `#e7f1f6` | Alternate section grounds |
| Primary ink | `#102a43` | Headlines and primary text |
| Supporting ink | `#526b7c`, `#173a54`, `#183b55` | Body, labels, metadata |
| Primary teal | `#168eae`, `#008b96` | Links, active states, diagrams |
| Deep teal | `#087e89`, `#0c929b` | Button and emphasis text |
| Borders | `#d5e2eb`, `#d9e6ed`, `#c9dce5` | Section and panel boundaries |

Use the existing Tailwind classes and variables where practical. Keep component-specific values when they are part of an approved section. Do not treat the legacy dark globals as the homepage palette: the localized shell applies the light theme.

## Typography and hierarchy

- Reuse the loaded font families: Inter for primary UI/body, Roboto where existing components use it, and JetBrains Mono for compact technical labels.
- Preserve existing heading weights and hierarchy unless the new content requires a measured layout change.
- Keep body copy at readable desktop sizes and allow bilingual text to wrap naturally; do not shrink copy to fit a fixed 3D overlay.
- Use mono uppercase sparingly for IDs, chapter numbers, and technical metadata.

## Layout and responsive behavior

- The homepage hero is a full-width, seven-step scroll story. One sticky stage combines the factory scene and short semantic copy overlays; do not recreate a separate right-side 3D rail.
- The hero owns the scroll-driven chapter sequence only. Existing detailed product sections follow it in normal document flow and retain their IDs, navigation links, and inquiry routing.
- At >=1280px, mount one full-stage Canvas. Below 1280px, keep the same sticky composition and chapter progression with the compressed static poster; do not mount a hidden Canvas.
- Preserve readable semantic HTML in each chapter, keyboard-operable chapter links, and visible focus. The 3D scene supports the story but does not replace its copy.
- Respect the site's current breakpoints and account for the sticky homepage header when sizing the stage. Keep scene controls clear of floating contact actions.

## 3D art direction

- Model a coherent industrial environment with a small set of recognizable focal objects: production cell, material flow, edge/print station, warehouse/logistics, and the systems layer that connects them.
- Keep industrial materials and silhouettes legible against the light site palette: cool steel, concrete, navy structural parts, selective orange safety accents, and controlled cyan/teal illumination.
- Give each scroll chapter one visual action that explains the corresponding business capability. Avoid decorative particles and telemetry-like numbers unless the content fixture provides them.
- Use original Blender assets and a shared scene graph. Keep the same art direction through lighting, materials, camera, and transitions.
- Provide a static rendered fallback for unsupported WebGL and reduced-motion users. The fallback and server-rendered content must still communicate the same information.

## Motion and interaction

- Use the hero section's normalized scroll range as the single chapter-progress source. GSAP smooths camera response and animates scene actors; direct chapter links scroll to the matching hero stop. Avoid adding ScrollTrigger to this experience because refreshes can interrupt native scrolling. Continue using `@gsap/react` for scoped setup and cleanup.
- Keep scroll motion continuous but bounded; no abrupt camera cuts, motion that obscures copy, or competing scrub timelines on the same target.
- Pause offscreen rendering and honor `prefers-reduced-motion` with a stable scene pose.
- Keep navigation, chapter controls, hotspots, CTAs, and forms as keyboard-operable HTML controls with visible focus.

## Asset and performance policy

- Load the GLB on the client only for wide desktop. The current model is 3.1 MB; the transparent static fallback is about 114 KB.
- Use one scene and camera progression tied to the seven hero stops. Keep the corresponding detail-section anchors as fallbacks and navigation targets; do not mount separate canvases for chapters.
- Document the Blender scene, model scale, node names, origin, licensing, and file size in the asset manifest.
- Avoid new runtime dependencies while existing Next.js 15, React 19, Three.js 0.183, React Three Fiber 9, Drei 10, GSAP 3.15, and `@gsap/react` cover the feature.
- Never use fabricated production metrics, customer deployment claims, or live-connection UI.

## Reference and ownership

- Homepage source ownership and localized composition are documented in [README.md](README.md) and [TECH_STACK.md](TECH_STACK.md).
- The 2026 content mapping is in [../../docs/homepage-2026-refresh/CONTENT_MAP.md](../../docs/homepage-2026-refresh/CONTENT_MAP.md).
- The reference audit is in [../../docs/homepage-2026-refresh/RESEARCH_52_SITES.md](../../docs/homepage-2026-refresh/RESEARCH_52_SITES.md).
