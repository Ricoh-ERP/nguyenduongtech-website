# Homepage Agent Map

This is the entry point for understanding or improving the localized ND System homepage. Read this index, then open only the section brief or shared guide relevant to the task.

## Render order and section briefs

| Order | Section / anchor | Business purpose | Brief |
|---|---|---|---|
| 1 | Hero · `gioi-thieu` | Introduce ND System's factory IT/IoT integration offer and route visitors to SFactory or TracePrint | [hero.md](sections/hero.md) |
| 2 | SFactory · `sfactory` | Present the smart factory solution suite and operational flow across APS, WMS, MES, QMS, AES | [sfactory.md](sections/sfactory.md) |
| 3 | TracePrint · `traceprint` | Explain product identification, edge printing/marking, verification, and trace logs | [traceprint.md](sections/traceprint.md) |
| 4 | IT–IoT integration · `dich-vu-si` | Describe six deployment and system-integration capabilities | [it-iot-integration.md](sections/it-iot-integration.md) |
| 5 | ND-IoT · `nd-iot-platform` | Explain the Edge, on-premise, and cloud platform tiers | [nd-iot-platform.md](sections/nd-iot-platform.md) |
| 6 | Smart Workstation · `nd-smart-station` | Present modular station solutions for test, binding, vision, and warranty workflows | [smart-workstation.md](sections/smart-workstation.md) |
| 7 | Custom AI · `nd-ai-solutions` | Group AI capabilities into Vision, Agent, and LLM use cases | [custom-ai.md](sections/custom-ai.md) |
| 8 | Enterprise AI · `nd-enterprise-ai` | Explain private enterprise knowledge, governed analytics, decision support, and deployment options using a synthetic interactive demo | [enterprise-ai.md](sections/enterprise-ai.md) |
| 9 | Core equipment · `thiet-bi-co-loi` | Show hardware categories supporting industrial integration | [core-equipment.md](sections/core-equipment.md) |
| 10 | Customers & partners · `doi-tac` | Show industry references with company links, photos, and logos | [customers-partners.md](sections/customers-partners.md) |
| 11 | Capabilities · `why-choose-us` | Explain delivery strengths and support positioning | [capabilities.md](sections/capabilities.md) |
| 12 | Demo booking CTA · `contact` | Invite a consultation and open the inquiry form modal | [demo-cta.md](sections/demo-cta.md) |

The shared header, dropdown navigation, inquiry modal, footer, floating contact actions, and chat are covered in [shared UI](SHARED_UI.md). The implementation stack and cross-section guardrails are in [tech stack and conventions](TECH_STACK.md).

## Source of truth and current architecture

- The page composition is `frontend/src/app/[locale]/page.tsx`; global homepage shell and shared controls are in `frontend/src/app/[locale]/layout.tsx`.
- The hero is implemented by `HomeHero.tsx` and `HeroMedia.tsx`. Sections 2–10 are currently localized inline data and JSX in `HomeIndustrialSections.tsx`; SFactory's visual workflow is in `SFactoryFlowMap.tsx`.
- CTA copy is passed from `getHomepage(locale)`, but the Strapi fetch in `frontend/src/lib/api/queries.ts` is currently commented out and the function returns `MOCK_HOMEPAGE`. Do not describe the homepage as currently CMS-driven.
- Most section copy is a local `{ vi, en }` object in `HomeIndustrialSections.tsx`; hero copy is passed from `page.tsx`; shared modal text and CTA fallback use `next-intl` messages.
- The SYSTEM MAP is intentionally hidden. Do not restore it as part of an unrelated section change.

## How to use and update these briefs

Each brief records purpose/audience, the current message and locale source, implementation and assets, interaction behavior, and review constraints. Treat current copy as the approved baseline unless the user requests editorial changes. When code changes alter a section's source, content, interaction, or assets, update its brief and this index if its anchor or render order changes.
