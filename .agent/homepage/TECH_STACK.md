# Homepage Tech Stack and Shared Conventions

Verified against frontend/package.json and the current homepage source. Recheck manifests before changing versions here.

## Runtime and libraries

- Frontend: Next.js 15.4.11 App Router, React 19, TypeScript 5, Tailwind CSS 3.4.19.
- Localization: next-intl 4.13.x; homepage route is frontend/src/app/[locale]/ with vi and en copy.
- Motion: GSAP 3.15.x, @gsap/react 2.1.x, and ScrollTrigger. SFactory's flow and the homepage cinematic story use scroll-linked timelines; PerformanceAnimation supplies lightweight section entrances.
- UI and icons: Radix UI Dialog 1.1.x backs the inquiry modal; lucide-react 1.8.x supplies icons.
- Images/video: Next.js Image plus static assets under frontend/public/. The previous HeroMedia video is not mounted.
- The active hero dynamically imports Three.js for WebGL2. R3F stays with the archived factory model.
- Runtime services: Docker Compose runs only the Next.js frontend. The local Strapi/PostgreSQL service and source have been retired. Homepage and solution content uses local data; legacy frontend API helpers are not part of those content paths.
- Production env is read from the ignored repository-root `.env`. Compose passes only the frontend port, `NEXT_PUBLIC_SERVER_URL`, `NEXT_PUBLIC_CHAT_WS_URL`, reCAPTCHA, and SMTP/email settings. No Strapi, PostgreSQL, preview, or CMS token variables are required or injected. The inquiry/contact/promotion routes send through the configured team email; the public Strapi token was removed from client builds.
- Typography currently loaded in the locale layout: Inter, JetBrains Mono, and Roboto. Responsive type tokens are defined in `src/app/globals.css` and exposed by `tailwind.config.ts` (including the `site-*` hierarchy); use these semantic classes rather than fixed pixel utilities for new or revised UI.

## Homepage source and data flow

- page.tsx passes localized hero copy, calls getHomepage(locale), and passes CTA data to the booking CTA.
- HomeIndustrialSections.tsx owns the bilingual content arrays for SFactory modules, TracePrint, stations, equipment, partners, and capability statements. CustomAISolutionsShowcase.tsx owns embedded AI use cases, capability interactions, and package copy.
- getHomepage() currently returns MOCK_HOMEPAGE (or Vietnamese fallback); the Strapi request is commented out. Do not describe the homepage as CMS-driven.
- A generated-image copy block in page.tsx checks fixed developer-machine paths at request time. This is environment-specific; do not rely on those paths elsewhere.

## Container build and runtime

- `docker-compose.yml` defines one service: `frontend`.
- `frontend/Dockerfile` uses Next.js standalone output and copies only its traced server bundle, runtime packages, static bundle, and public assets into the non-root runner. Keep the source tree, dev dependencies, tests, and build cache out of the runtime image.
- Docker BuildKit caches npm downloads and `.next/cache`; `.dockerignore` excludes tests, local Next build directories, and environment files from the frontend build context.
- `scripts/deploy-production.sh` is the production entry point. Its `--remove-orphans` behavior removes containers from retired Compose services without deleting named Docker volumes.

## Visual and responsive guardrails

- Preserve the light industrial palette: pale blue/white surfaces, navy body text, teal/cyan actions, fine borders, restrained radius, and context-appropriate industrial photography.
- Desktop homepage typography and layouts remain approved outside the requested hero. Keep responsive adjustments scoped to the target feature.
- Preserve Vietnamese and English meaning. Do not invent performance metrics, customer deployments, telemetry, or guaranteed outcomes.
- Industrial images and diagrams are illustrative unless verified evidence proves otherwise. Preserve or add clear image disclaimers where relevant.
- Keep meaningful image alt text, responsive sizes, keyboard access, visible focus, and reduced-motion behavior.

## Cinematic homepage story

- page.tsx mounts IndustrialOrbitExperience around HomeHero. CinematicFactoryExperience remains recoverable.
- factory-story-config.ts remains the source for the seven bilingual chapter titles, summaries, IDs, and business anchors. cinematic-story-config.ts maps them to local photos, desktop camera motion/focal points, and a per-scene mobile crop position.
- The seven scenes use Master Image, 03-manufacturing, 02-factory-interior, 05-print-station, 04-warehouse, 06-control-center, and 07-connected-ecosystem. 01-factory-exterior is not part of this seven-chapter mapping.
- A single ScrollTrigger updates the sticky stage via resolveStoryState. The renderer draws on demand and clears depth between the globe and photo passes.
- Load the relief texture and progressively stream optimized local images including the exterior transition. Release distant textures.
- Reduced-motion users receive the same seven scene nodes in normal document flow with static photo-and-copy content. Keep DOM shape stable through hydration; do not render a different hero subtree based on a client-only media query. The server-rendered opening and no-JavaScript copy remain readable. No runtime dependency was added for this experience.
- useMobileAnimation.ts reads mobile and reduced-motion media queries after the first hydration render so shared MotionDiv markup stays consistent between server and client.
- HomepageFactoryExperience.tsx and factory-story.module.css remain available as the unmounted Blender/R3F recovery baseline. Do not reintroduce them to the current homepage without a direct request.
- Photos are AI-generated illustrative material; do not represent them as specific customer sites or a real-time digital twin.

## Animation and review

- Use @gsap/react to scope setup and cleanup. Do not create an independent animation loop or per-frame React state updates for the photo sequence.
- Keep transforms on image-plane children, never on the ScrollTrigger-pinned stage. Use a single timeline, smooth scrubbing, and reversible transitions.
- Run cd frontend && npm run test:cinematic-story, npm run type-check, scoped ESLint, npm run build, and HOMEPAGE_FACTORY_URL=<production-preview-url> npm run test:cinematic-story:browser.
- Browser QA must cover all chapters in vi/en, reverse scrolling, responsive crops and overflow, desktop/tablet/mobile resizing, reduced-motion static content, optimized image format/loading, existing anchors, screenshots, and browser errors.
- Keep this document, .agent/homepage/sections/hero.md, and docs/homepage-2026-refresh/PROGRESS.md aligned when the hero changes.
