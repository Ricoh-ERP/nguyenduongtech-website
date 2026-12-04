# Homepage Route Components

The current homepage is composed by `../page.tsx`. For business context, content sources, section order, anchors, responsive constraints, and review criteria, start at [`.agent/homepage/README.md`](../../../../../.agent/homepage/README.md).

## Current components

- `HomeHero.tsx`: localized hero layout and links to SFactory and TracePrint.
- `HeroMedia.tsx`: client-side hero video and poster fallback.
- `HomeIndustrialSections.tsx`: localized content and markup for SFactory, TracePrint, integration services, ND-IoT, Smart Workstation, AI, equipment, partners, and capabilities.
- `SFactoryFlowMap.tsx`: responsive SVG process illustration with GSAP/ScrollTrigger motion; illustrative rather than live telemetry.
- `IndustrialProcessMotion.tsx`: shared GSAP scroll-reveal behavior for marked process steps.

Older component names and descriptions from the former OMNISYNC homepage are obsolete. The SYSTEM MAP remains hidden.
