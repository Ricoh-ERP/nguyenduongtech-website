# Hero — Introduction (`gioi-thieu`)

## Purpose and audience

Introduce ND System's industrial systems integration offer to manufacturers and guide visitors into the SFactory and TracePrint solution sections.

## Current message and locale

`page.tsx` passes a tagline, title, subtitle, and two CTA labels to `HomeHero`. Vietnamese positioning is a system integrator for computing infrastructure and factory IoT; English copy introduces system integration for computing infrastructure and factory IoT. Primary CTA links to `#sfactory`; secondary CTA links to `#traceprint`.

## Implementation and media

- `frontend/src/app/[locale]/components/HomeHero.tsx` owns the section layout, grid, background treatment, title and links.
- `HeroMedia.tsx` is client-side: it attempts muted autoplay and shows the poster after video end, playback failure, or media error.
- Media paths: `/hero/nd-system-factory-overview.mp4` and `/hero/nd-system-factory-overview-poster.webp`; background uses `/homepage_hero_bg.png`.
- The server route currently also attempts to copy generated images from a fixed developer-machine path. Treat that as a known environment-specific dependency, not a guaranteed asset source.

## Review constraints

- Preserve the desktop two-column balance and approved typography; mobile changes must not disturb desktop sizing.
- Keep both CTA anchors valid and preserve an accessible video label and poster alt text.
- Do not imply that the video is a live system feed or that the depicted facility belongs to a named customer.
