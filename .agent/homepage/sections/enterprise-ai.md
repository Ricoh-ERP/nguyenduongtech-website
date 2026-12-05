# Enterprise AI (`nd-enterprise-ai`)

## Purpose and audience

Explain ND SYSTEM's proposed enterprise AI integration service to manufacturing leaders and enterprise teams. The business story connects authorized documents and structured OT/IT data to evidence-backed knowledge answers, deterministic analytics, human-reviewed strategy, and project-specific private deployment choices. This is marketing and lead generation, not a live AI product.

## Order and ownership

The section follows `#nd-ai-solutions` and precedes `#thiet-bi-co-loi`. Homepage composition remains in `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`; the scoped section and client islands are in `frontend/src/app/[locale]/components/enterprise-ai/`. Desktop/compact/mobile anchor navigation is in `HomepageNavigation.tsx`, homepage footer navigation is in `Footer.tsx`, and the consultation modal remains in the shared Omnisync components.

## Narrative and interactions

1. Private AI introduction and original data-flow diagram, with separate document/RAG and structured-metric lanes and a governance rail.
2. A visible synthetic-only workbench: cited knowledge questions, unsupported-question abstention, period-based deterministic analytics, and evidence-aware strategy support.
3. Selectable business views for executive, sales/finance, operations/quality, and HR/knowledge roles.
4. Selectable on-premise, private cloud, and controlled hybrid topologies; hybrid shows approved egress outside the internal boundary.
5. Consultation CTA opens the existing inquiry modal using `custom-build`.

The demo reads only `docs/nd-enterprise-ai-prompts/fixtures/demo-data.json`. It has no text composer, file input, model call, ERP connection, persistent visitor data, or upload simulation. It labels all documents and metrics as synthetic. Current-version citations include document version and page/section; archived documents are excluded. Analytics charts and tables share pure calculations in `demo-metrics.mjs`.

## Design and engineering constraints

- Match the light industrial homepage palette, Inter body/header typography, JetBrains Mono technical labels, and restrained square/near-square borders.
- SVGs are original inline code, have accessible titles/descriptions, and include compact mobile arrangements. HTML copy and source tables remain available without animation.
- GSAP data-flow timeline is scoped, pausable/replayable, motion-preference aware, and cleaned up on unmount. Existing dependencies only; no chart or graph package.
- Preserve existing Custom AI groups and the current contextual-imagery disclaimer. Never present imagery, fixture numbers, architecture drawings, or sample actions as customer evidence.
- No CMS/schema, API, model service, route, secret, global theme, or production deployment changes.

## QA entry points

Read `docs/nd-enterprise-ai/PROGRESS.md` for phase status, screenshots, commands, results, and limitations; `BUSINESS_DECISIONS.md` for buyer journeys and claims policy; `DEPENDENCY_DECISIONS.md` for package decisions; and `ASSET_MANIFEST.md` for SVG authorship/accessibility. Run pure metric tests from `frontend/src/app/[locale]` with `node --test components/enterprise-ai/demo-metrics.test.mjs`, then frontend lint, type-check, and production build. Browser acceptance must cover both locales, navigation and modal, knowledge citations/abstention, Q1/Q2/H1 calculations, strategy evidence, all deployment profiles, 320–1440px, 200% zoom, keyboard, reduced motion, and no demo network/storage activity.
