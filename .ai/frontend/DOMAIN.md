# Frontend Domain Map

This file records the current frontend structure. Homepage task details are maintained separately in the [homepage agent map](../../.agent/homepage/README.md).

## Runtime and routes

The frontend is a Next.js 15.4.11 App Router application using React 19, TypeScript 5, Tailwind CSS 3.4, and `next-intl`. Localized routes are under `frontend/src/app/[locale]/`.

Current route files include the homepage, about, blog, case studies, pricing, solutions (index and `[slug]`), and technology. Shared locale shell is `frontend/src/app/[locale]/layout.tsx`; global not-found/error handling is defined at the app level and locale level.

## Homepage composition

- `frontend/src/app/[locale]/page.tsx` composes `HomeHero`, `HomeIndustrialSections`, and `DemoBookingCTA`.
- `HomeHero.tsx` and `HeroMedia.tsx` implement the localized hero and video/poster behavior.
- `HomeIndustrialSections.tsx` owns the current solution-section copy and markup. `SFactoryFlowMap.tsx` provides the illustrative animated process map; `IndustrialProcessMotion.tsx` coordinates section scroll reveals.
- Section order, anchors, business purpose, content source, and constraints are in [`.agent/homepage/README.md`](../../.agent/homepage/README.md) and its section briefs.
- The homepage currently hides the earlier SYSTEM MAP.

## Homepage data ownership

`page.tsx` calls `getHomepage(locale)` and passes its CTA title, subtitle, and button label to the booking CTA. The Strapi request in `frontend/src/lib/api/queries.ts` is currently commented out; `getHomepage()` returns `MOCK_HOMEPAGE`. Most current solution-section copy is inline bilingual data in `HomeIndustrialSections.tsx`. Do not describe the current homepage as CMS-driven.

## Shared UI and localization

`frontend/src/app/[locale]/layout.tsx` renders the shared header, footer, progress bar, floating contact controls, and chat. Homepage navigation and inquiry modal implementation live under `frontend/src/components/omnisync/`. Locale content uses `next-intl` for shared messages and local `{ vi, en }` objects for several homepage sections.

## Styling and motion

The current homepage is a light industrial theme with pale blue and white surfaces, navy text, teal accents, thin borders, and restrained corner rounding. Tailwind CSS is version 3.4.19. Fonts loaded in the locale shell are Inter, JetBrains Mono, and Roboto.

GSAP and ScrollTrigger drive the SFactory illustration and process reveals. `PerformanceAnimation` uses CSS keyframes for supported entrance presets. Keep reduced-motion support and existing responsive behavior. For mobile-only work, avoid unintended changes to approved desktop layouts.
