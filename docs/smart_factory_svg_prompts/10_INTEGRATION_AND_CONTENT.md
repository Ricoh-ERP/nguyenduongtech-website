# Phase 10 — Integrate into the existing Next.js frontend

## Agent task
Identify appropriate existing homepage section/route and mount `<SmartFactoryExperience />` there. Preserve existing layout/nav/footer; no new mini-site, separate SPA or arbitrary route rewrite unless requested.

## Content mapping (must match 7 layers)
- `L1`: Equipment, Machines, Robots, Sensors — physical work and material processing.
- `L2`: Automation, PLC, Robotics, Control — machine coordination and deterministic cycles.
- `L3`: SCADA & IoT — acquisition, signals and real-time monitoring.
- `L4`: Operations applications: MES, WMS, QMS, MMS, AES (production, warehouse, quality, maintenance, energy).
- `L5`: APS — advanced planning and scheduling.
- `L6`: ERP & Financial Performance — planning, finance and business operations.
- `L7`: Data Lake, BI & AI — analytics, optimization and intelligence.

Reference labels appear in Vietnamese, with English descriptors. Adapt localized copy to current website language; do not invent product features/metrics. Link layer content to existing system routes only if present.

## UI copy approach
Use semantic HTML to render headings, buttons, detailed descriptions; short title signs in SVG only when necessary. In overview do not overload scene with paragraph text. The image has labels on the left, but frontend should make them authentic searchable/selectable UI, not SVG text paragraphs.

## Integration tests
- Confirm client animation does not break SSR/hydration.
- Confirm no global CSS collisions and no unrelated GSAP timeline pause.
- Confirm clean teardown when navigating away/back.
- Confirm Next build and production route visually match dev.
- Document component API, the insertion point, commands to reproduce.
