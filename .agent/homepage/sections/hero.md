# Hero — Industrial orbit

## Ownership

The localized homepage wraps HomeHero with industrial-orbit/IndustrialOrbitExperience. Keep the one H1, intro copy and both links in page.tsx. The hero owns #gioi-thieu. The software and AI CTAs go directly to #software and #nd-ai-solutions. Preserve all detailed sections outside the sticky stage.

factory-story-config.ts owns IDs, labels, summaries and destinations. cinematic-story-config.ts supplies photos and alt text. The exterior image bridges the globe and overview without adding a navigation step.

- The image sequence is: overview / Master Image, operations / 03-manufacturing, workflow / 02-factory-interior, traceability / 05-print-station, connected / 04-warehouse, intelligence / 06-control-center, partners / 07-connected-ecosystem.
- Photos are illustrative AI-generated imagery, not verified customer sites or live factory telemetry.

## One reversible scene

- story.ts resolves progress from one ScrollTrigger into chapter, orbit, globe rotation, energy and regional illumination. Stage height reserves eight desktop or 5.5 narrow viewport lengths below the 80px header. Use photoStop() to convert original chapter positions to the longer story. Preserve physical scroll distance between photos. Navigation uses these mapped stops and native anchors.
- scene.ts owns a single Three.js renderer. Only scroll, layout and asset events repaint it. The globe and foreground photo group share a camera. A second pass clears depth before drawing the transparent photos in focus order. The first light touches Vietnam. 48 illustrative sites and deterministic phases demonstrate AI diffusion without implying deployment coverage.
- power.ts builds the dark processor face and smaller red AI badges once using canvas textures. The beam travels from the chip contact to Vietnam. Two rings and a shader wave propagate from there. The 48 sites activate in a geographic sweep with one red pulse per site. Neighboring chips can move to a free side of the exact flare. The globe turns 360 degrees after impact before any photo becomes visible. Keep all motion reversible with no idle loop.
- shaders.ts shades relief, graticule and land dots. Local earth.webp and earth-sm.webp derive from [Natural Earth II shaded relief with water](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-2/), [public domain](https://www.naturalearthdata.com/about/terms-of-use/).
- Images enter on an inclined elliptical orbit. Keep the active plane readable and the copy clear. Mobile placement accounts for measured intro height. Use the Next image optimizer and dispose distant textures.
- The server renders seven articles. Reduced motion, short windows below 620px, disabled JS and unavailable WebGL retain normal document flow. Context loss releases the scene and restores static content.

## Recovery and QA

Restore CinematicFactoryExperience as the page wrapper to recover the photo experience. Preserve its CSS imported by HomeHero and the dormant HomepageFactoryExperience GLB baseline. The old cinematic-story-browser.mjs targets the photo version. Run the current npm browser script against a production preview per TECH_STACK.md.

Review [evidence](../../../docs/homepage-2026-refresh/evidence/orbit-power/) for VI and EN, responsive text, chapter stops, backwards scrolling and fallback. Test real GPU frame pacing separately from software-rendered Chromium.
