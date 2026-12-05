# ND Enterprise AI — homepage implementation prompt pack

Prepared: 2026-12-04 | Repository: Ricoh-ERP/nguyenduongtech-website | audited main commit: `a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5`.

This pack is a product specification and a set of English implementation prompts for a coding agent (Codex). Website content must be professionally localized in Vietnamese and English. It is not a deployed AI platform, a verified case study, a brand approval, or a production release. The proposed name is **ND Enterprise AI / AI doanh nghiệp**; confirm branding before public launch.

## Read in order

| File | Purpose |
|---|---|
| `00_MASTER_PROMPT.md` | Paste into Codex; orchestration, checkpoints, constraints, completion rules. |
| `01_REPOSITORY_AUDIT.md` | Evidence-based baseline; revalidate against current checkout. |
| `02_BUSINESS_REQUIREMENTS.md` | Business domain, buyers, user journeys, capabilities, scope, benefits, measurable outcomes. |
| `03_INFORMATION_ARCHITECTURE_COPY.md` | Homepage layout, localized copy, lead conversion and IA. |
| `04_AI_ARCHITECTURE_AND_GOVERNANCE.md` | Technical service architecture, RAG vs analytics, on-prem deployment, security, service limitations. |
| `05_VISUAL_ASSETS_AND_SVG.md` | Art direction, existing images, generation briefs, SVG icon map, storyboard, layout and interaction specs. |
| `06_UI_LIBRARY_RESEARCH.md` | Evaluated GitHub packages and decision gates; integration recipes, license and compatibility checks. |
| `07_INTERACTIVE_DEMO_SPEC.md` | Offline synthetic knowledge, analytics and strategy demonstration; deterministic calculations, behavior and fallback. |
| `08_IMPLEMENTATION_PHASES.md` | Exact integration touchpoints, staged implementation prompts, subagent responsibility, regression scope. |
| `09_QA_ACCEPTANCE_RELEASE.md` | Acceptance matrix, browser tests, visual/performance evidence, release gate, rollback. |
| `10_SOURCES_AND_DECISIONS.md` | Audited sources, external research, assumptions and unresolved decisions. |
| `fixtures/demo-data.json` | Synthetic data only, shared cross-demo truth source; validate calculations before reuse. |

## Install the prompt pack into the repository (manual)

Extract the zip and copy the directory to `docs/nd-enterprise-ai-prompts/` in your local checkout. Do not overwrite existing `.agent` instructions. Open Codex in the repository root and paste the text of `00_MASTER_PROMPT.md`, or use:

```text
Read docs/nd-enterprise-ai-prompts/README.md and execute 00_MASTER_PROMPT.md.
Read the other files in order before implementation. Revalidate actual git HEAD,
respect local instructions, record decisions, implement in phases and run QA.
Do not deploy or build a production AI backend in the public marketing website.
```

Deliverables in the repository: scoped homepage components; localized content; self-contained assets and interactive demo; working navigation and inquiry flow; updated `.agent/homepage` briefs; test artifacts, implementation log, dependency report, and `PROGRESS.md` within the feature documentation directory.

Default approach: retain the current `#nd-ai-solutions` section and existing AI Vision / Agent / LLM content, then add a prominent adjacent `#nd-enterprise-ai` business area before `#thiet-bi-co-loi`. The current public-facing site was not accessible through the research browser, so local visual baseline screenshots are a mandatory first step. No GitHub writes were performed in preparing this pack.
