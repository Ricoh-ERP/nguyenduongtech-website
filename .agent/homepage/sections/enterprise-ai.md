# Enterprise AI (`nd-enterprise-ai`)

## Purpose and audience

Explain ND SYSTEM's proposed enterprise AI integration service to manufacturing leaders and enterprise teams. The business story connects authorized documents and structured OT/IT data to evidence-backed knowledge answers, deterministic analytics, human-reviewed strategy, and project-specific private deployment choices. This is marketing and lead generation, not a live AI product.

## Order, ownership, and integration

The section follows `#nd-ai-solutions` and precedes `#thiet-bi-co-loi`. Homepage composition remains in `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`; the scoped section and client islands are in `frontend/src/app/[locale]/components/enterprise-ai/`. The request simulator renderer is `EnterpriseAISection.tsx` → `EnterpriseDataFlow.tsx` → `EnterpriseRequestSystemMap.tsx` → `request-flow/RequestFlowSimulator.tsx`. Desktop/compact/mobile anchor navigation is in `HomepageNavigation.tsx`, footer navigation is in `Footer.tsx`, and the inquiry modal remains in shared Omnisync components.

## Request-to-answer simulator v3

`request-flow/scenario-v3.json` is the deterministic, synthetic-only contract, mirrored from `docs/nd-rag-flow-redesign/fixtures/scenario-v3.json`. The pure schedule/retrieval/state engine is `request-flow/engine.mjs`; React reads canonical `stateAt(t)` snapshots while GSAP/MotionPath animates presentation.

- Four request cards retain requester ID, request ID, original question, status, and delivered answer. Requests arrive at 0, 0.8, 1.6, and 2.4 seconds; each 0.5-second gateway ingress must complete before FIFO admission. Two simulated worker slots bound concurrency. R03 and R04 wait 3.4 and 6.3 seconds; the completion order is R02, R01, R03, R04. These values are scenario timing only, not service latency or capacity claims.
- RAG requests filter current fixture records to the request's illustrative scope and run semantic and keyword/BM25 candidate lookup in parallel. Deterministic reciprocal-rank fusion, fixture-based reranking, selected evidence, citation verification, and response routing preserve the same request identity. Analytics R02 reads the monthly fixture through `demo-metrics.mjs` and bypasses document retrieval. R04 rejects an unsupported bonus question; it does not synthesize or fabricate a citation.
- The indexed library has 24 sample records, one archived revision, rank markers, an on-demand full mobile view, and an accessible Radix source inspector. The candidate set comes from the fixture; the visualization does not scan, train on, or connect to a live document store.
- Controls include play/pause, deterministic stage stepping, replay, 0.5×/1×/1.5× speed, and progress. The desktop/tablet sequence may autoplay once when visible; mobile starts paused and only runs on explicit play. Offscreen and hidden-tab playback pauses. Reduced motion seeks to the final inspectable outcome and still allows manual steps; server HTML and `<noscript>` expose a readable static story.
- Desktop (simulator width ≥1060px) uses the directional SVG operations map and a three-column operations workspace. Tablet (660–1059px) uses two-by-two request cards and readable process groups rather than a scaled desktop diagram; its document library switches to two columns through 850px simulator width so version IDs remain legible. Mobile (<660px) uses a vertical process stepper, relevant document tiles with an expand-all control, and a single selected response inspector; request cards switch to one column at ≤300px simulator width (typically 320–360px viewport) for readability. Request selection is the card itself; answers remain on the original cards when focus changes.

## Remaining business areas and data boundaries

The rest of the Enterprise AI section includes the synthetic workbench, period-based deterministic analytics, evidence-aware strategy support, private-deployment topologies, and the consultation CTA. The simulator reads bundled fixture data only. It has no text composer, customer document upload, model call, ERP connection, persistent visitor state, or live plant telemetry. Documents, permissions, timing, metrics, outputs, and architecture actions must stay explicitly illustrative.

## Design and engineering constraints

- Match the light industrial homepage palette, Inter body/header typography, JetBrains Mono technical labels, and restrained square/near-square borders.
- Keep process direction explicit and accurately distinguish ingress, queue admission, bounded workers, parallel retrieval, structured analytics, evidence/abstention, verification, and return to the original requester. Do not reintroduce random corpus scanning, disappearing answers, multiple queues, unsupported answer bubbles, or a single global completion state.
- Reuse existing GSAP `MotionPathPlugin`, React, Lucide, Tailwind, and Radix Dialog. Node's built-in test runner covers the pure engine. Workspace-root Playwright is used for browser QA. Do not add dependencies, APIs, storage, assets, or live services for this simulator without a scoped architecture review.
- Preserve other homepage sections, the existing Custom AI groups, inquiry behavior, and contextual-imagery disclaimer. The v3 simulator is deployed as a deterministic, fixture-based homepage demonstration; it is not a live AI service. Require explicit user authorization before any future production deployment, merge, or push.

## QA entry points

Read `docs/nd-rag-flow-redesign/` for the approved business flow, fixture, layout, timing, and acceptance contract. Run `cd frontend && npm run test:request-flow`, `npm run test:request-flow:browser` (with the local production server at port 3044 or `ND_REQUEST_FLOW_URL` set to another local port), `npm run type-check`, and scoped ESLint. Screenshots and JSON browser evidence are under `docs/nd-enterprise-ai/evidence/v3/2026-12-05-a95b7a1/after/`; status and limitations are recorded in `docs/nd-enterprise-ai/PROGRESS.md`. The older production evidence in `evidence/after/` is historical and describes superseded v2 maps.
