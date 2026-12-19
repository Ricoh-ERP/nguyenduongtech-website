# SFactory — Smart Factory Suite (`sfactory`)

## Purpose and audience

Explain how the smart factory solution suite connects shop-floor operations (OT) with management systems (IT) for manufacturing leaders and operations teams.

## Current content

The section presents five modules: APS (planning), WMS (warehouse), MES (execution), QMS (quality), and AES (assets/energy). Bilingual labels and descriptions are defined in the `modules` array in `HomeIndustrialSections.tsx` and passed to `SFactoryFlowMap`.

## Implementation and interaction

- Section markup and content: `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`.
- Animated workflow: `SFactoryFlowMap.tsx` uses inline SVG, `@gsap/react`, GSAP, and ScrollTrigger. Its 12-second GSAP cycle is the single clock for both the conceptual plan/supply/execute/verify/maintain motion and the active stage selection.
- Responsive stage presentation: below 660px, show five compact acronym controls and one vertically stacked active module panel. At 660–1059px, show five labeled controls and one two-column panel with the illustration beside the content. At 1060px and above, retain the established desktop card layouts (two columns in the intermediate range and five columns at wider desktop sizes).
- Selecting a stage seeks the shared GSAP timeline to that stage’s beat and resumes the same cycle. Arrow keys, Home, and End navigate the five controls; selection remains React state across viewport changes. Under reduced motion, automatic motion stops while direct stage selection stays available.
- The flow-map heading stays concise (`Sfactory / Bản đồ vận hành`). Do not add visible illustrative/live-data disclaimers, OT↔IT captions, route legends, or a second summary of the route beneath the cards.
- Each stage card uses its custom SVG scene as the primary visual, with one centered functional label directly beneath it. Do not repeat a stage number/acronym above the illustration or add a separate Lucide icon plus numbered stage label. Keep the module acronym/action, capability name, and concise detail in the card body.
- `IndustrialProcessMotion.tsx` also coordinates scroll reveals for process elements within the larger section tree.

## Review constraints

- The flow map is an illustration, not a live factory connection or telemetry dashboard. Do not present animated packets, statuses, or values as measured production data.
- Preserve module relationships and VI/EN parity. Follow reduced-motion behavior and mobile interaction affordances already in the flow map.
- Keep the approved desktop section composition intact when addressing mobile layout.
- Browser QA for the compact panel layout: `cd frontend && npm run test:sfactory-responsive:browser`. Screenshots and viewport report are stored under `docs/homepage-2026-refresh/evidence/sfactory-responsive/`.
