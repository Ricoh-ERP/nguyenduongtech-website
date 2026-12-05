# Enterprise AI (`nd-enterprise-ai`)

## Purpose and audience

Explain ND SYSTEM's proposed enterprise AI integration service to manufacturing leaders and enterprise teams. The business story connects authorized documents and structured OT/IT data to evidence-backed knowledge answers, deterministic analytics, human-reviewed strategy, and project-specific private deployment choices. This is marketing and lead generation, not a live AI product.

## Order and ownership

The section follows `#nd-ai-solutions` and precedes `#thiet-bi-co-loi`. Homepage composition remains in `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`; the scoped section and client islands are in `frontend/src/app/[locale]/components/enterprise-ai/`. Desktop/compact/mobile anchor navigation is in `HomepageNavigation.tsx`, homepage footer navigation is in `Footer.tsx`, and the consultation modal remains in the shared Omnisync components.

## Narrative and interactions

1. Private AI introduction and value cues sit above a responsive, six-tier vertical architecture map. Three representative requester paths converge on one API Gateway, then a FIFO queue and query/access filter. Each tier uses a dashed outline and a transparent background. Three color-coded paths make the requester-to-gateway direction explicit; requests arrive 1.5 seconds apart for visibility. The 24-file index feeds parallel semantic/vector and keyword/BM25 retrieval. Those candidate sets merge with RRF, are reranked, reduced to top‑k context, passed to answer synthesis, then checked for valid citations and groundedness in a dedicated final tier. A request forks into two animated retrieval signals that rejoin before synthesis; one request is processed at a time and the response returns through the gateway to its original requester. Q2 uses deterministic synthetic CSV analytics on a separate path. An unsupported question scans the corpus, finds no eligible source, skips synthesis, and abstains. The archived SOP is displayed but never selected.
2. A visible synthetic-only workbench: cited knowledge questions, unsupported-question abstention, period-based deterministic analytics, and evidence-aware strategy support.
3. Selectable business views for executive, sales/finance, operations/quality, and HR/knowledge roles.
4. Selectable on-premise, private cloud, and controlled hybrid topologies; hybrid shows approved egress outside the internal boundary.
5. Consultation CTA opens the existing inquiry modal using `custom-build`.

The demo reads a local synthetic fixture through `frontend/src/app/[locale]/components/enterprise-ai/demo-data.ts`. It has no text composer, file input, model call, ERP connection, persistent visitor data, or upload simulation. It labels all documents and metrics as synthetic. Current-version citations include document version and page/section; archived documents are excluded. Analytics charts and tables share pure calculations in `demo-metrics.mjs`.

## Design and engineering constraints

- Match the light industrial homepage palette, Inter body/header typography, JetBrains Mono technical labels, and restrained square/near-square borders.
- SVGs are original inline code. The system map measures responsive tier connectors and three requester-to-gateway paths; the core RAG route includes query preparation, indexed documents, vector search, RRF, rerank, top‑k context, synthesis and verification. A parallel keyword/BM25 route joins at RRF. Structured analytics bypasses document retrieval; the insufficient-evidence route bypasses synthesis. The warehouse contains 24 fixture files and must not imply live customer telemetry. Reduced-motion/static state shows all three questions, answers and citations plus every architecture tier and route.
- GSAP MotionPath moves one active request packet from its requester to the gateway and queue, then splits into two concurrent search signals (vector and keyword) that merge at RRF. The response travels back through the gateway and the originating user's route. Each RAG request scans the 24 file icons in varied order; only the current cited source receives a green check, while analytics and abstention leave no selected document. Analytics uses the bundled monthly fixture. Citation/groundedness verification precedes the response. Motion pauses offscreen or in a hidden tab and supports pause, resume, replay, and reduced-motion behavior.
- Reuse the installed GSAP MotionPathPlugin; no graph package, external animation plugin, or video asset is required.
- Preserve existing Custom AI groups and the current contextual-imagery disclaimer. Never present imagery, fixture numbers, architecture drawings, or sample actions as customer evidence.
- This follow-up is a frontend-only UI change: no CMS/schema, API, model service, secret, or global-theme changes. Production release is limited to the frontend after browser QA.

## QA entry points

Read `docs/nd-enterprise-ai/PROGRESS.md` for phase status, screenshots, commands, results, and limitations; `BUSINESS_DECISIONS.md` for buyer journeys and claims policy; `DEPENDENCY_DECISIONS.md` for package decisions; and `ASSET_MANIFEST.md` for SVG authorship/accessibility. Focused system-map acceptance runs with `node docs/nd-enterprise-ai/evidence/qa/rag-flow-qa.mjs`; the wider homepage browser suite is `browser-qa.mjs`. Preserve existing checks for both locales, navigation/modal, knowledge citations/abstention, Q1/Q2/H1 calculations, strategy evidence, deployment profiles, 320–1440px, keyboard, reduced motion, and no demo network/storage activity.
