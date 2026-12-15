# Homepage Agent Map

This is the entry point for understanding or improving the localized ND System homepage. Read this index, then open only the section brief or shared guide relevant to the task.

## Render order and section briefs

| Order | Section / anchor | Business purpose | Brief |
|---|---|---|---|
| 1 | Hero · `gioi-thieu` | Introduce software platforms and embedded AI for manufacturing/logistics | [hero.md](sections/hero.md) |
| 2 | Software ecosystem · `software` | Route by manufacturing, logistics, or construction operating model; Logistics is the detailed default tab | [software-ecosystem.md](sections/software-ecosystem.md) |
| 3 | SFactory · `sfactory` | Present the smart factory solution suite across APS, WMS, MES, QMS, AES | [sfactory.md](sections/sfactory.md) |
| 4 | ND-Build Studio · `custom-software` | Explain custom software discovery, AI-assisted delivery, verification and integration | [custom-software.md](sections/custom-software.md) |
| 5 | TracePrint · `traceprint` | Explain product identification, edge printing/marking, verification, and trace logs | [traceprint.md](sections/traceprint.md) |
| 6 | Embedded AI · `nd-ai-solutions` | Show AI Vision, private business knowledge, workflow automation, industry contexts, and deployment pathways | [custom-ai.md](sections/custom-ai.md) |
| 7 | Smart Workstation · `nd-smart-station` | Present modular station solutions for test, binding, vision, and warranty workflows | [smart-workstation.md](sections/smart-workstation.md) |
| 8 | Enterprise AI · `nd-enterprise-ai` | Paused; source remains available while the homepage section is revised | [enterprise-ai.md](sections/enterprise-ai.md) |
| 9 | Core equipment · `thiet-bi-co-loi` | Show four compact hardware categories supporting industrial integration | [core-equipment.md](sections/core-equipment.md) |
| 10 | Customers & partners · `doi-tac` | Show industry references with company links, photos, and logos | [customers-partners.md](sections/customers-partners.md) |
| 11 | Capabilities · `why-choose-us` | Explain delivery strengths and support positioning | [capabilities.md](sections/capabilities.md) |
| 12 | Demo booking CTA · `contact` | Invite a consultation and open the inquiry form modal | [demo-cta.md](sections/demo-cta.md) |

The shared header, dropdown navigation, inquiry modal, footer, floating contact actions, and chat are covered in [shared UI](SHARED_UI.md). The implementation stack and cross-section guardrails are in [tech stack and conventions](TECH_STACK.md). The verified palette, typography, layout, cinematic imagery, and motion rules are in [UI Design System](UI_DESIGN_SYSTEM.md). The approved 2026 copy mapping and refresh status are in [CONTENT_MAP.md](../../docs/homepage-2026-refresh/CONTENT_MAP.md) and [PROGRESS.md](../../docs/homepage-2026-refresh/PROGRESS.md).

## Source of truth and current architecture

- The page composition is `frontend/src/app/[locale]/page.tsx`; global homepage shell and shared controls are in `frontend/src/app/[locale]/layout.tsx`.
- page.tsx mounts HomeHero inside IndustrialOrbitExperience, then HomeIndustrialSections. The earlier photo and Blender wrappers remain recoverable.
- The software ecosystem tabs are isolated in `SoftwareEcosystemShowcase.tsx`. SFactory, ND-Build Studio, TracePrint, Smart Workstation, compact equipment, partners, and capabilities render from `HomeIndustrialSections.tsx`; the embedded AI scene and localized use cases live in `CustomAISolutionsShowcase.tsx`; SFactory's visual workflow is in `SFactoryFlowMap.tsx`.
- CTA copy is passed from `getHomepage(locale)`, but the Strapi fetch in `frontend/src/lib/api/queries.ts` is currently commented out and the function returns `MOCK_HOMEPAGE`. Do not describe the homepage as currently CMS-driven.
- Most section copy is a local `{ vi, en }` object in `HomeIndustrialSections.tsx`; hero copy is passed from `page.tsx`; shared modal text and CTA fallback use `next-intl` messages.
- The SYSTEM MAP is intentionally hidden. Do not restore it as part of an unrelated section change.
- Enterprise AI is temporarily not mounted while its section is unfinished. Keep its component files separate and do not link to the hidden `#nd-enterprise-ai` anchor from homepage navigation or the AI use-case card.
- The 2026 refresh uses the content mapping in `../../docs/homepage-2026-refresh/CONTENT_MAP.md`. The customer/partner section remains mounted; the unfinished Enterprise AI section remains unmounted.

## Cinematic story ownership

- The industrial-orbit module owns rendering, scroll state, styling and fallback. factory-story-config and cinematic-story-config own chapter and image data.
- Seven chapter photographs and one exterior transition live under frontend/public/images/cinematic/. See [hero.md](sections/hero.md).
- One ScrollTrigger drives the globe, industrial photo orbit and copy. Reduced motion uses static articles.
- The seven hero chapters stay intact and their destinations point to retained sections. Detailed business content remains below the hero; the AI section's `#nd-ai-solutions` anchor is now in the former integration slot.
- The Blender/R3F component, model, and poster are retained as a recoverable baseline but are not imported by the active homepage route.
- When a chapter, image mapping, or fallback changes, update the hero brief, browser checks, this file, and `../../docs/homepage-2026-refresh/PROGRESS.md`.

## How to use and update these briefs

Each brief records purpose/audience, the current message and locale source, implementation and assets, interaction behavior, and review constraints. Treat current copy as the approved baseline unless the user requests editorial changes. When code changes alter a section's source, content, interaction, or assets, update its brief and this index if its anchor or render order changes.
