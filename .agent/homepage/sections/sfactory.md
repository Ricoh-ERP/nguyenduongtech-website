# SFactory — Smart Factory Suite (`sfactory`)

## Purpose and audience

Explain how the smart factory solution suite connects shop-floor operations (OT) with management systems (IT) for manufacturing leaders and operations teams.

## Current content

The section presents five modules: APS (planning), WMS (warehouse), MES (execution), QMS (quality), and AES (assets/energy). Bilingual labels and descriptions are defined in the `modules` array in `HomeIndustrialSections.tsx` and passed to `SFactoryFlowMap`.

## Implementation and interaction

- Section markup and content: `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`.
- Animated workflow: `SFactoryFlowMap.tsx` uses inline SVG, `@gsap/react`, GSAP, and ScrollTrigger. It depicts a conceptual plan/supply/execute/verify/maintain sequence and includes responsive stage cards/swipe behavior.
- The flow-map heading stays concise (`Sfactory / Bản đồ vận hành`). Do not add visible illustrative/live-data disclaimers, OT↔IT captions, route legends, or a second summary of the route beneath the cards.
- Each stage card uses its custom SVG scene as the primary visual, with one centered functional label directly beneath it. Do not repeat a stage number/acronym above the illustration or add a separate Lucide icon plus numbered stage label. Keep the module acronym/action, capability name, and concise detail in the card body.
- `IndustrialProcessMotion.tsx` also coordinates scroll reveals for process elements within the larger section tree.

## Review constraints

- The flow map is an illustration, not a live factory connection or telemetry dashboard. Do not present animated packets, statuses, or values as measured production data.
- Preserve module relationships and VI/EN parity. Follow reduced-motion behavior and mobile interaction affordances already in the flow map.
- Keep the approved desktop section composition intact when addressing mobile layout.
