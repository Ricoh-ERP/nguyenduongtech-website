# ND Enterprise AI — Request-to-Grounded-Answer Simulator v3

**Implementation handoff | 2026-12-05 | English engineering prompts, Vietnamese/English UI**

Target: redesign only the current “Từ yêu cầu đến câu trả lời có căn cứ” interactive system map within `#nd-enterprise-ai`. This is a local, deterministic, synthetic homepage demonstration—not a deployed RAG backend, load test or live dashboard.

Audited branch: `feat/nd-enterprise-ai-homepage`, commit `a95b7a1af6d849478e127569ad798caf940eac87`. `main` was still `a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5` when checked. Do not start on main and lose the feature. Re-check current local branch/commit, dirty worktree, instructions and runtime before modifying anything.

## Read in order

| File | Purpose |
|---|---|
| [00_MASTER_PROMPT.md](00_MASTER_PROMPT.md) | Execution contract, scope, gates |
| [01_CURRENT_STATE_AUDIT.md](01_CURRENT_STATE_AUDIT.md) | Source-level findings and exact integration points |
| [02_BUSINESS_FLOW_AND_RAG.md](02_BUSINESS_FLOW_AND_RAG.md) | Correct architecture, request identity, security, retrieval and verification |
| [03_CONCURRENCY_TIMELINE.md](03_CONCURRENCY_TIMELINE.md) | Four requests, two workers, timing, queues and deterministic scheduling |
| [04_INDEXED_KNOWLEDGE_DESIGN.md](04_INDEXED_KNOWLEDGE_DESIGN.md) | Visual warehouse, candidates, RRF, rerank, excerpts, exclusions |
| [05_LAYOUT_UI_RESPONSIVE.md](05_LAYOUT_UI_RESPONSIVE.md) | Desktop/tablet/mobile composition, copy and visual rules |
| [06_SVG_MOTION_ENGINE.md](06_SVG_MOTION_ENGINE.md) | Geometry, motion, playback, accessible fallback and performance |
| [07_IMPLEMENTATION_AND_QA.md](07_IMPLEMENTATION_AND_QA.md) | Engineering steps and mandatory measurable acceptance tests |
| [08_RESEARCH_AND_DECISIONS.md](08_RESEARCH_AND_DECISIONS.md) | Public technical references and tradeoffs |
| [fixtures/scenario-v3.json](fixtures/scenario-v3.json) | Single deterministic schedule and synthetic retrieval candidate contract |
| [reference/current-user-screenshot.png](reference/current-user-screenshot.png) | User-provided design to supersede |
| [reference/desktop-wireframe.svg](reference/desktop-wireframe.svg) | Original proposed desktop composition, static design reference |

Extract ZIP at repository root, preserving `docs/nd-rag-flow-redesign/`. Tell Codex: “Read README and execute 00_MASTER_PROMPT.md; read all supporting specs and fixture; implement and verify, not another plan.” The old enterprise AI prompts remain historical context. For this map only, the v3 spec takes precedence over old three-request/FIFO/random-scan requirements. No push, merge, or production deployment without explicit authorization.

The design decisions (four requests, two simulated slots, 14.7 s run, one autoplay only) are illustrative defaults proposed for clarity and not real performance promises. The screenshot and branch were reviewed; no browser execution or deployment was performed when preparing this pack.
