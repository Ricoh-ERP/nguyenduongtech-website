# Homepage Agent Map

This is the entry point for understanding or improving the localized ND System homepage. Read this index, then open only the section brief or shared guide relevant to the task.

## Render order and section briefs

| Order | Section / anchor | Business purpose | Brief |
|---|---|---|---|
| 1 | Hero · `gioi-thieu` | Introduce software platforms and embedded AI for manufacturing/logistics | [hero.md](sections/hero.md) |
| 2 | Software ecosystem · `software` | Route by manufacturing, logistics, or construction operating model | [software-ecosystem.md](sections/software-ecosystem.md) |
| 3 | SFactory · `sfactory` | Present the smart factory solution suite across APS, WMS, MES, QMS, AES | [sfactory.md](sections/sfactory.md) |
| 4 | ND-Build Studio · `custom-software` | Explain custom software discovery, AI-assisted delivery, verification and integration | [custom-software.md](sections/custom-software.md) |
| 5 | TracePrint · `traceprint` | Explain product identification, edge printing/marking, verification, and trace logs | [traceprint.md](sections/traceprint.md) |
| 6 | IT–IoT integration · `dich-vu-si` | Describe six deployment and system-integration capabilities | [it-iot-integration.md](sections/it-iot-integration.md) |
| 7 | ND-IoT · `nd-iot-platform` | Explain the Edge, on-premise, and cloud platform tiers | [nd-iot-platform.md](sections/nd-iot-platform.md) |
| 8 | Smart Workstation · `nd-smart-station` | Present modular station solutions for test, binding, vision, and warranty workflows | [smart-workstation.md](sections/smart-workstation.md) |
| 9 | Custom AI · `nd-ai-solutions` | Group AI Vision, Agent, LLM use cases and three deployment pathways | [custom-ai.md](sections/custom-ai.md) |
| 10 | Enterprise AI · `nd-enterprise-ai` | Paused; source remains available while the homepage section is revised | [enterprise-ai.md](sections/enterprise-ai.md) |
| 11 | Core equipment · `thiet-bi-co-loi` | Show hardware categories supporting industrial integration | [core-equipment.md](sections/core-equipment.md) |
| 12 | Customers & partners · `doi-tac` | Show industry references with company links, photos, and logos | [customers-partners.md](sections/customers-partners.md) |
| 13 | Capabilities · `why-choose-us` | Explain delivery strengths and support positioning | [capabilities.md](sections/capabilities.md) |
| 14 | Demo booking CTA · `contact` | Invite a consultation and open the inquiry form modal | [demo-cta.md](sections/demo-cta.md) |

The shared header, dropdown navigation, inquiry modal, footer, floating contact actions, and chat are covered in [shared UI](SHARED_UI.md). The implementation stack and cross-section guardrails are in [tech stack and conventions](TECH_STACK.md). The verified palette, typography, layout, motion, and 3D rules are in [UI Design System](UI_DESIGN_SYSTEM.md). The approved 2026 copy mapping and refresh status are in [CONTENT_MAP.md](../../docs/homepage-2026-refresh/CONTENT_MAP.md) and [PROGRESS.md](../../docs/homepage-2026-refresh/PROGRESS.md).

## Source of truth and current architecture

- The page composition is `frontend/src/app/[locale]/page.tsx`; global homepage shell and shared controls are in `frontend/src/app/[locale]/layout.tsx`.
- `page.tsx` mounts `HomeHero.tsx` inside one full-width `HomepageFactoryExperience.tsx`, then renders `HomeIndustrialSections.tsx` in ordinary page flow. The hero's single Blender GLB/R3F stage stays sticky across seven scroll chapters; it is composed with overlay copy rather than a separate right rail. `HeroMedia.tsx` and the previous hero video remain in the repository but are not mounted by the homepage.
- The software ecosystem, SFactory, ND-Build Studio, TracePrint, IT–IoT, ND-IoT, Smart Workstation, Custom AI, equipment, partners, and capabilities render from `HomeIndustrialSections.tsx`; SFactory's visual workflow is in `SFactoryFlowMap.tsx`.
- CTA copy is passed from `getHomepage(locale)`, but the Strapi fetch in `frontend/src/lib/api/queries.ts` is currently commented out and the function returns `MOCK_HOMEPAGE`. Do not describe the homepage as currently CMS-driven.
- Most section copy is a local `{ vi, en }` object in `HomeIndustrialSections.tsx`; hero copy is passed from `page.tsx`; shared modal text and CTA fallback use `next-intl` messages.
- The SYSTEM MAP is intentionally hidden. Do not restore it as part of an unrelated section change.
- Enterprise AI is temporarily not mounted while its section is unfinished. Keep its component files separate and do not link to the hidden `#nd-enterprise-ai` anchor from homepage navigation or the AI use-case card.
- The 2026 refresh uses the content mapping in `../../docs/homepage-2026-refresh/CONTENT_MAP.md`. The customer/partner section remains mounted; the unfinished Enterprise AI section remains unmounted.

## Shared 3D story ownership

- Component: `frontend/src/app/[locale]/components/HomepageFactoryExperience.tsx`; chapter/anchor/node mapping: `factory-story-config.ts`; styles: `factory-story.module.css`.
- Model: `frontend/public/models/nd-system-factory.glb`; compressed static render: `frontend/public/hero/nd-system-factory-poster.webp`; file size and actor names are in `frontend/public/models/asset-manifest.json`.
- Seven localized chapters have independent short hero copy, a focus target set, and a fallback detail-section anchor in `factory-story-config.ts`. Camera focus and active copy are driven by normalized progress through the hero's own scroll range; detailed business copy remains in the page sections below.
- Focus and motion names must match the Three.js GLTFLoader runtime hierarchy (spaces and slashes are normalized to underscores); `npm run test:homepage-factory` checks all configured focus and animated nodes against the shipped GLB.
- One Canvas fills the desktop hero stage and changes camera focus from the hero's single normalized scroll progress. A passive scroll listener and ResizeObserver own geometry; GSAP animates camera smoothing plus named robot joints, conveyor rollers, products, a status beacon, and the AGV. The active chapter is retained when responsive dimensions change. Rendering and actor motion pause when the stage is offscreen.
- Canvas starts at 1280px. The same-scene poster is server-rendered and remains available for reduced-motion, tablet/mobile, no-JS, and WebGL/model failures. Chapter links scroll to story stops and keep hrefs to existing detail sections as fallback.
- The GLB is illustrative, not a named customer's factory or live telemetry. Do not add real machine readings, client identities, or implied connectivity.
- When a chapter or detail anchor changes, update the bilingual story copy, focus targets, browser checks, this file, and `../../docs/homepage-2026-refresh/PROGRESS.md`.

## How to use and update these briefs

Each brief records purpose/audience, the current message and locale source, implementation and assets, interaction behavior, and review constraints. Treat current copy as the approved baseline unless the user requests editorial changes. When code changes alter a section's source, content, interaction, or assets, update its brief and this index if its anchor or render order changes.
