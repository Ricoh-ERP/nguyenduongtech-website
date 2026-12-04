# Homepage Tech Stack and Shared Conventions

Verified against `frontend/package.json`, `strapi-cms/package.json`, and the current homepage source. Recheck manifests before changing versions here.

## Runtime and libraries

- Frontend: Next.js 15.4.11 App Router, React 19, TypeScript 5, Tailwind CSS 3.4.19.
- Localization: `next-intl` 4.13.x; homepage route is `frontend/src/app/[locale]/` with `vi` and `en` copy.
- Motion: GSAP 3.15.x, `@gsap/react` 2.1.x, and GSAP ScrollTrigger for the SFactory flow and section process reveals. `PerformanceAnimation` supplies CSS-keyframe entrance effects. Framer Motion 12.38.x is also installed; do not assume every section uses it.
- UI and icons: Radix UI Dialog 1.1.x backs the inquiry modal; `lucide-react` 1.8.x supplies icons.
- Images/video: Next.js `Image` plus static assets under `frontend/public/`; hero video is rendered by a client component.
- CMS: separate Strapi 5.40.0 app in `strapi-cms/`. The homepage query currently returns mock data; its Strapi request is commented out.
- Typography currently loaded in the locale layout: Inter, JetBrains Mono, and Roboto. Confirm actual Tailwind font aliases in `frontend/tailwind.config.ts` before introducing a new font class.

## Homepage source and data flow

- `page.tsx` passes localized hero copy as props, calls `getHomepage(locale)`, and passes only `cta_title`, `cta_subtitle`, and `cta_button_text` to the booking CTA.
- `HomeIndustrialSections.tsx` owns the current inline bilingual content arrays for solution modules, services, platform layers, stations, AI use cases, equipment, partners, and capability statements.
- `getHomepage()` currently returns `MOCK_HOMEPAGE[locale]` (or Vietnamese fallback); its network/Strapi implementation is commented out. Mock hero/philosophy copy is legacy and is not rendered by the current homepage hero.
- A separate generated-image copy block in `page.tsx` checks fixed `/Users/hoabui/.gemini/...` paths at request time and copies files into `public/`. This is machine-specific behavior; do not assume those source files exist in another environment. The hero video and poster use `/hero/nd-system-factory-overview.mp4` and `/hero/nd-system-factory-overview-poster.webp`.

## Visual and responsive guardrails

- The homepage uses a light industrial palette: pale blue/white surfaces, navy body text, teal/cyan accents, fine borders, and restrained industrial imagery. Preserve the visual language of the target section rather than applying one card treatment everywhere.
- Desktop homepage layout and typography are treated as approved. For a mobile-responsive task, constrain layout changes to responsive classes/breakpoints and verify desktop behavior remains intact.
- The established sections use restrained corner radii, generally square or near-square cards. Keep existing section-specific radii; avoid adding large generic pill/card rounding.
- Preserve existing Vietnamese and English meaning. Update both locales together when changing copy. Do not invent performance metrics, customer deployments, telemetry, or guaranteed outcomes.
- Industrial photos and the SFactory flow diagram are illustrative. They are not a connection to a live factory system. Preserve or add clear image disclaimers where relevant.
- Keep image `alt` text meaningful, preserve responsive `sizes`, and retain appropriate video controls/accessibility behavior if the hero media changes.

## Animation and interaction rules

- Scroll process reveals are selected by `[data-gsap-process]` / `[data-gsap-step]` in `IndustrialProcessMotion.tsx`; SFactory's SVG flow is managed in `SFactoryFlowMap.tsx`.
- Respect reduced-motion behavior already implemented with GSAP matchMedia. Do not attach competing timelines to the same targets or remount the whole section to trigger motion.
- Use the `PerformanceAnimation` wrapper for its supported lightweight entrance presets where appropriate. It is not a replacement for GSAP's existing process/diagram timelines.
- Keep interactions keyboard accessible and preserve existing focus, dialog, and dropdown behavior when changing shared controls.
