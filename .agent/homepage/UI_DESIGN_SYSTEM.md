# ND SYSTEM Homepage UI Design System

This document records the visual language verified in the current localized Next.js homepage and the constraints for the 2026 refresh. Update it when shared tokens or component ownership change.

## Brand direction

- **Theme:** light industrial, precise, human-readable, technically credible.
- **Surfaces:** ice blue and cool white; use deeper navy in limited emphasis areas, not as the page-wide background.
- **Ink:** navy headings and body text; muted blue-gray for supporting copy.
- **Accent:** teal/cyan for links, process cues, focus states, and restrained light effects.
- **Shape:** squared or near-square panels; avoid generic oversized rounded cards and full-page pill styling.
- **Imagery:** industrial photography with a clear business reason for each frame. Homepage cinematic scenes use AI-generated illustrative imagery and do not imply a verified customer site or live production connection.

## Verified token set

| Role | Current values / source | Usage |
|---|---|---|
| Page surface | `#f1f6fa` (`page.tsx`) | Homepage background |
| Ice surface | `#eaf3f8`, `#e9f2f7`, `#eef4f8`, `#f7fafc`, `#e7f1f6` | Alternate section grounds |
| Primary ink | `#102a43` | Headlines and primary text |
| Supporting ink | `#526b7c`, `#173a54`, `#183b55` | Body, labels, metadata |
| Primary teal | `#168eae`, `#008b96` | Links, active states, diagrams |
| Deep teal | `#087e89`, `#0c929b` | Button and emphasis text |
| Floating call action | `#15A87C` → `#08796F` | Emerald handset icon, distinct from AI and email |
| Floating email action | `#F1A849` → `#D16B29` | Warm amber mail icon for direct contact |
| Floating AI action | `#6D69EF` → `#5653D5` → `#167D91` | Indigo-to-teal robot launcher with cyan details |
| Borders | `#d5e2eb`, `#d9e6ed`, `#c9dce5` | Section and panel boundaries |

Floating contact and AI launcher buttons use inline, multicolor SVGs owned by `frontend/src/components/icons/FloatingActionIcons.tsx`. Keep each action visually distinct while matching the ice-blue homepage shell; retain the current button size, fixed position, hover/focus behavior, and chat interactions.

Use the existing Tailwind classes and variables where practical. Keep component-specific values when they are part of an approved section. Do not treat the legacy dark globals as the homepage palette: the localized shell applies the light theme.

## Typography and hierarchy

- Reuse the loaded font families: Inter for primary UI/body, Roboto where existing components use it, and JetBrains Mono for compact technical labels.
- Preserve existing heading weights, family choices, and hierarchy. Typography sizes use the responsive scale in `frontend/src/app/globals.css`, exposed through `frontend/tailwind.config.ts`; avoid reintroducing fixed pixel sizes in component classes.
- Use `site-display`/`site-page-title` for primary headings (roughly 48–72px / 38–64px), `site-section-title` for section headings (26–40px), `site-card-title` for card headings (18–22px), and `site-lead` for standfirsts (18–20px).
- Use `site-copy` or `site-copy-lg` for body copy (16–17px / 17–18px on desktop; body copy stays at least 15px on narrow screens). Use `site-copy-sm` for supporting paragraphs, not as a way to pack more content into a fixed-height block.
- Keep `site-meta` for compact labels and `site-micro` only for small IDs, coordinates, and decorative technical annotations. The shared homepage desktop navigation uses `site-nav` at 14px. Avoid making required instructions or form labels microcopy.
- Let bilingual copy wrap and let sections/cards grow with it. Increase grid height or switch to fewer columns before reducing text size; avoid fixed-height copy containers and horizontal overflow.
- Use mono uppercase sparingly for IDs, chapter numbers, and technical metadata.

## Layout and responsive behavior

- The seven-chapter hero combines a full-width blue globe, orbital photography and native HTML in one sticky stage.
- The hero owns the scroll-driven chapter sequence only. Existing detailed product sections follow it in normal document flow and retain their IDs, navigation links, and inquiry routing.
- The full-motion stage uses responsive photography at desktop and mobile sizes. Reduced-motion users receive all seven static chapter images and copy in normal document flow.
- Preserve semantic headings, keyboard-operable chapter links, visible focus, and readable copy. Images support the story and do not replace its copy.
- Respect the site's current breakpoints and account for the sticky homepage header when sizing the stage. Keep scene controls clear of floating contact actions.

## Cinematic image direction

- Map photos using cinematic-story-config.ts. Use the exterior as an entry transition.
- Keep the original AI photography clear. Use a soft ice-blue veil and restrained contrast wash to support dark-navy copy; avoid large opaque cards, heavy blur, artificial perspective, and excessive zoom.
- AI illumination leads into a tilted orbit. Keep one large front-facing image and two smaller neighboring views at most.
- Keep chapter copy in native HTML. Every photograph is illustrative and must not be described as a named customer facility or live-connected factory.
- The previous Blender/R3F scene remains in HomepageFactoryExperience.tsx as an unmounted recovery baseline; do not reintroduce it into this photo-driven hero.

## Motion and interaction

- Use one GSAP ScrollTrigger timeline as the canonical source for chapter progress, scene transforms, and copy transitions. Chapter links scroll to matching timeline positions. Keep transforms on image children, not the pinned stage.
- Keep scroll motion continuous but bounded; no abrupt camera cuts, motion that obscures copy, or competing scrub timelines on the same target.
- Use `@gsap/react` for scoped setup and cleanup. The photo timeline has no independent animation loop and honors `prefers-reduced-motion` with a static story.
- Keep navigation, chapter controls, hotspots, CTAs, and forms as keyboard-operable HTML controls with visible focus.

## Asset and performance policy

- Stream nearby photographs using the Next image optimizer. Release distant textures.
- Keep imagery local. A single WebGL2 canvas is scoped to the orbit hero with a static HTML fallback.
- Reuse installed Three.js, GSAP and ScrollTrigger.
- Never use fabricated production metrics, customer deployment claims, or live-connection UI.

## Reference and ownership

- Homepage source ownership and localized composition are documented in [README.md](README.md) and [TECH_STACK.md](TECH_STACK.md).
- The 2026 content mapping is in [../../docs/homepage-2026-refresh/CONTENT_MAP.md](../../docs/homepage-2026-refresh/CONTENT_MAP.md).
- The reference audit is in [../../docs/homepage-2026-refresh/RESEARCH_52_SITES.md](../../docs/homepage-2026-refresh/RESEARCH_52_SITES.md).
