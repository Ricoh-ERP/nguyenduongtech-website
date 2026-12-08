# Hero — Seven-step factory story (`gioi-thieu`)

## Purpose and audience

Introduce ND System's software ecosystem and embedded AI offer to manufacturing and logistics enterprises, then help visitors understand how factory operations, software, traceability, IoT, AI, and implementation fit together.

## Current message and locale

`page.tsx` passes the bilingual hero tagline, title, subtitle, and two CTA labels to `HomeHero`. The first story stop keeps this approved positioning and the destinations `#software` and `#nd-ai-solutions`. The other six short chapter messages live in `factory-story-config.ts`; detailed business content remains in `HomeIndustrialSections.tsx` below the hero.

## Layout and interaction

- `HomepageFactoryExperience.tsx` owns one full-width, sticky stage spanning the hero's seven scroll intervals. The factory model stays central; chapter copy appears in a compact light overlay. There is no separate right-side scene rail.
- Normal page scroll determines chapter progress. One passive scroll handler updates the active chapter and the canonical progress value; GSAP smooths the camera through the matching focus frames and runs the existing robot, conveyor, product, beacon, and AGV loops.
- Chapter navigation is keyboard-operable and scrolls to its matching stop. The anchor in each chapter config points to the corresponding detailed section for no-JavaScript fallback.
- The story exits naturally into the existing solution sections. Do not move those sections into the sticky stage or change their IDs as part of hero work.

## Media and fallback

- Shared model: `/models/nd-system-factory.glb`; transparent fallback poster: `/hero/nd-system-factory-poster-cutout.webp` (about 114 KB), edited from the same illustrative scene render.
- At >=1280px with motion enabled, use one full-stage R3F Canvas. At narrower widths, reduced motion, no-JS, or WebGL/model failure, retain the poster and semantic copy without mounting a hidden Canvas.
- Keep `/homepage_hero_bg.png` as a restrained cover background behind the model. The scene is illustrative and is not live factory telemetry or a named customer's facility.
- The previous `/hero/nd-system-factory-overview.mp4` and poster remain unmounted. The server route's fixed developer-machine asset-copy block is a known environment dependency; do not assume those source files exist elsewhere.

## Review constraints

- Preserve the light industrial palette, current hero copy, bilingual meaning, title hierarchy, CTAs, customer section, and all downstream anchors.
- Keep the model visually dominant without covering its key equipment with copy. Use overlays to integrate text with the scene; never reintroduce a boxed 3D column.
- Verify all seven stops, forward/reverse scroll, direct chapter navigation, desktop Canvas, tablet/mobile poster, reduced motion, no-JS, and WebGL-failure fallback. Capture browser screenshots and a short real interaction recording.
