# Homepage Tech Stack and Shared Conventions

Verified against `frontend/package.json`, `strapi-cms/package.json`, and the current homepage source. Recheck manifests before changing versions here.

## Runtime and libraries

- Frontend: Next.js 15.4.11 App Router, React 19, TypeScript 5, Tailwind CSS 3.4.19.
- Localization: `next-intl` 4.13.x; homepage route is `frontend/src/app/[locale]/` with `vi` and `en` copy.
- Motion: GSAP 3.15.x, `@gsap/react` 2.1.x, and GSAP ScrollTrigger for the SFactory flow and section process reveals. `PerformanceAnimation` supplies CSS-keyframe entrance effects. Framer Motion 12.38.x is also installed; do not assume every section uses it.
- UI and icons: Radix UI Dialog 1.1.x backs the inquiry modal; `lucide-react` 1.8.x supplies icons.
- Images/video: Next.js `Image` plus static assets under `frontend/public/`; the previous `HeroMedia` video remains in source but is no longer mounted on the refreshed homepage.
- 3D: Three.js 0.183.x, React Three Fiber 9.5.x and Drei 10.7.x are already installed. One GLB-backed Canvas is owned by `HomepageFactoryExperience.tsx` and fills the sticky hero stage at >=1280px; narrower layouts use the compressed poster.
- CMS: separate Strapi 5.40.0 app in `strapi-cms/`. The homepage query currently returns mock data; its Strapi request is commented out.
- Typography currently loaded in the locale layout: Inter, JetBrains Mono, and Roboto. Confirm actual Tailwind font aliases in `frontend/tailwind.config.ts` before introducing a new font class.

## Homepage source and data flow

- `page.tsx` passes localized hero copy as props, calls `getHomepage(locale)`, and passes only `cta_title`, `cta_subtitle`, and `cta_button_text` to the booking CTA.
- `HomeIndustrialSections.tsx` owns the current inline bilingual content arrays for solution modules, services, platform layers, stations, AI use cases, equipment, partners, and capability statements.
- `getHomepage()` currently returns `MOCK_HOMEPAGE[locale]` (or Vietnamese fallback); its network/Strapi implementation is commented out. Mock hero/philosophy copy is legacy and is not rendered by the current homepage hero.
- A separate generated-image copy block in `page.tsx` checks fixed `/Users/hoabui/.gemini/...` paths at request time and copies files into `public/`. This is machine-specific behavior; do not assume those source files exist in another environment. The current hero is the GLB-backed factory story; the old overview video is unmounted.

## Visual and responsive guardrails

- The homepage uses a light industrial palette: pale blue/white surfaces, navy body text, teal/cyan accents, fine borders, and restrained industrial imagery. Preserve the visual language of the target section rather than applying one card treatment everywhere.
- Desktop homepage layout and typography are treated as approved. For a mobile-responsive task, constrain layout changes to responsive classes/breakpoints and verify desktop behavior remains intact.
- The established sections use restrained corner radii, generally square or near-square cards. Keep existing section-specific radii; avoid adding large generic pill/card rounding.
- Preserve existing Vietnamese and English meaning. Update both locales together when changing copy. Do not invent performance metrics, customer deployments, telemetry, or guaranteed outcomes.
- Industrial photos and the SFactory flow diagram are illustrative. They are not a connection to a live factory system. Preserve or add clear image disclaimers where relevant.
- Keep image `alt` text meaningful, preserve responsive `sizes`, and retain appropriate video controls/accessibility behavior if the hero media changes.

## 2026 3D experience

- The homepage hero uses one original GLB authored in Blender MCP and one R3F Canvas for a seven-stop scroll story. `factory-story-config.ts` owns localized chapter messages, fallback detail anchors, and GLTFLoader runtime focus names. `@gsap/react` scopes cleanup; camera progress follows the normalized hero scroll range.
- Accessible chapter links scroll to fixed stops within the hero; their hrefs point to existing detail sections as a no-JavaScript fallback. A passive scroll listener, window resize handler, and ResizeObserver update progress and preserve the selected chapter across responsive changes. Avoid ScrollTrigger refreshes in this story because they can interrupt native scrolling. `/hero/nd-system-factory-poster-cutout.webp` is server-rendered behind the Canvas and available for no-JS, reduced-motion, narrow-screen, and WebGL/model failure fallback. Its transparent background lets the factory illustration sit on the existing ice-blue stage without an opaque image rectangle.
- Actor names are a cross-layer contract. Do not rename `motion_robot_shoulder`, `motion_robot_elbow`, `motion_robot_wrist`, `motion_product_01`–`03`, or `motion_agv_root` without updating the animation lookup and asset manifest.
- Keep copy, CTAs, navigation, customer evidence, forms, and anchors in semantic HTML. The 3D scene does not replace page content.
- At >=1280px with motion enabled, one Canvas fills the central full-width sticky hero stage. Below that width, with reduced motion, or on scene/WebGL failure, show the poster and retain the scroll chapter copy. Detailed homepage sections render after the hero in ordinary document flow.
- The GLB is an authored illustration, not a live plant feed. Do not add machine readings, customer branding, or fabricated business metrics.
- Use [UI_DESIGN_SYSTEM.md](UI_DESIGN_SYSTEM.md) as the design authority, `frontend/public/models/asset-manifest.json` for the model contract, and [homepage-2026-refresh/PROGRESS.md](../../docs/homepage-2026-refresh/PROGRESS.md) for evidence.
- QA: `cd frontend && npm run test:homepage-factory` validates GLB focus/animation node names and the bilingual seven-chapter/detail-anchor contract. Start a local production preview, then run `HOMEPAGE_FACTORY_URL=<url> npm run test:homepage-factory:browser` for full-width stage geometry, scroll/camera progress, chapter navigation, resize preservation, responsive overflow, no-JS/reduced-motion fallback, screenshots, and a short browser recording.

## Animation and interaction rules

- Scroll process reveals are selected by `[data-gsap-process]` / `[data-gsap-step]` in `IndustrialProcessMotion.tsx`; SFactory's SVG flow is managed in `SFactoryFlowMap.tsx`.
- Respect reduced-motion behavior already implemented with GSAP matchMedia. Do not attach competing timelines to the same targets or remount the whole section to trigger motion.
- Use the `PerformanceAnimation` wrapper for its supported lightweight entrance presets where appropriate. It is not a replacement for GSAP's existing process/diagram timelines.
- Keep interactions keyboard accessible and preserve existing focus, dialog, and dropdown behavior when changing shared controls.
