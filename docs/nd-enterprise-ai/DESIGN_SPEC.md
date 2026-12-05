# Enterprise AI homepage section — design and behavior spec

This records the implemented design gate for the marketing experience. It is a reference model, not a statement that an AI service is running for visitors.

## Layout

### Desktop (1440px+)

```text
┌──────────────────────────────────────────────────────────────────┐
│ Enterprise AI proposition            Value cues                  │
│ business outcomes + demo link                                   │
├──────────────────────────────────────────────────────────────────┤
│ 01 Requesters → 02 API Gateway / FIFO / query access             │
│ 03 Indexed knowledge shelf                                      │
│ 04 Vector search ──┐  +  Keyword/BM25 ──┴→ RRF → rerank         │
│ 05 Top-k context → private AI OR insufficient-evidence abstain    │
│ 06 Citation / groundedness check → response to original user     │
├──────────────────────────────────────────────────────────────────┤
│ Knowledge | deterministic analytics | human-reviewed decisions  │
├──────────────────────────────────────────────────────────────────┤
│ Workbench: questions | cited answer | source inspector            │
│ Workbench: metric chart + period/source | evidence summary        │
│ Workbench: observed facts | hypotheses | owner/KPI/review actions │
├──────────────────────────────────────────────────────────────────┤
│ CEO | Sales/Finance | Operations/Quality | HR/Knowledge            │
├──────────────────────────────────────────────────────────────────┤
│ On-prem | Private cloud | Controlled hybrid | security controls    │
├──────────────────────────────────────────────────────────────────┤
│ Consultation CTA                                                   │
└──────────────────────────────────────────────────────────────────┘
```

The section is inserted after `#nd-ai-solutions` and before `#thiet-bi-co-loi`. The responsive map is split into six top-to-bottom tiers. Each tier is enclosed by a dashed outline with a transparent background. Three representative requester paths converge on API Gateway and FIFO; color-coded ingress arrows expose the incoming direction. Requests arrive 1.5 seconds apart so the sequence can be read. The indexed file shelf feeds semantic/vector and keyword/BM25 retrieval in parallel. Candidate sets merge through RRF, are reranked, and are reduced to top‑k context before private answer synthesis. A dedicated final tier validates citation and groundedness before the response returns through the gateway to the originating user. Deterministic CSV analytics bypasses document RAG; insufficient evidence bypasses synthesis and abstains. One request packet splits into two retrieval signals, which rejoin before evidence selection. The 24-file shelf exposes adjacent hover/focus/touch details and scans its icons only while RAG processes. Only the current cited source receives a check. The analytics chart is a responsive SVG with viewBox `0 0 700 278`; the adjacent source table is the text equivalent.

### Mobile (320–767px)

```text
┌─────────────────────────────┐
│ Proposition + value cues    │
│ Responsive request/reply map│
├─────────────────────────────┤
│ Capability narrative        │
├─────────────────────────────┤
│ Workbench tabs (horizontal  │
│ scroll)                     │
│ Questions → answer → source │
│ Chart → source table        │
│ Evidence → draft actions    │
├─────────────────────────────┤
│ Outcome role selector       │
│ Deployment selector + SVG   │
│ Security controls           │
│ Consultation CTA            │
└─────────────────────────────┘
```

At 420px and below, each new feature sub-section reserves a right gutter for the existing fixed contact controls, so they do not cover the capability strip, question text, outcome view, deployment panel, or CTA. The rest of the homepage retains its existing layout.

## Demo state model

```mermaid
stateDiagram-v2
  [*] --> SampleLoaded
  SampleLoaded --> Knowledge: default tab
  Knowledge --> CitedAnswer: choose QC / HR / operations question
  Knowledge --> Abstain: choose unsupported bonus question
  SampleLoaded --> Empty: clear sample
  Empty --> SampleLoaded: load sample
  SampleLoaded --> Analytics: select analytics tab
  Analytics --> Q1: choose Q1
  Analytics --> Q2: choose Q2
  Analytics --> H1: choose H1
  Q1 --> SourceTable: expand monthly source
  Q2 --> SourceTable: expand monthly source
  H1 --> SourceTable: expand monthly source
  SampleLoaded --> Strategy: select strategy tab
  Strategy --> Analytics: follow metric evidence link
  SampleLoaded --> OnPrem: select deployment profile
  SampleLoaded --> PrivateCloud: select deployment profile
  SampleLoaded --> Hybrid: select deployment profile
```

Every answer, metric, table row, and strategy observation reads the same local synthetic fixture. Current citations are restricted to documents marked `current`; there is no file input, visitor question field, model call, enterprise-system request, or browser storage.

The request animation is illustrative, not a backend SLA or a live queue. The 1.5-second cadence staggers three representative requests for visibility; FIFO behavior is drawn separately because an API Gateway routes and throttles requests but does not itself guarantee FIFO processing. The RAG segment reflects the retrieve/rerank/relevant-context/generate sequence, then verifies the cited source before showing the response. References: [AWS API Gateway throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html), [Azure RAG retrieval guidance](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-information-retrieval), and [AWS RAG design guidance](https://docs.aws.amazon.com/prescriptive-guidance/latest/writing-best-practices-rag/understanding.html).

The strategy panel separately labels fixture observations, an interpretation, an unverified opportunity hypothesis, an unverified threat hypothesis, missing evidence, and human-review actions/owners. Product A's +300 VND million revenue change can motivate a mix/upsell review only after validating SKU margin and repeat-purchase evidence. COGS explanations remain possibilities, not causes established by this fixture.

## Analytics contract

- Source fixture: `docs/nd-enterprise-ai-prompts/fixtures/demo-data.json`.
- Monetary unit is synthetic VND million; as-of date is 2026-06-30.
- Q1: revenue 3,000; COGS 2,100; gross profit 900; margin 30.0%.
- Q2: revenue 3,300; COGS 2,475; gross profit 825; margin 25.0%.
- H1: revenue 6,300; COGS 4,575; gross profit 1,725; margin 27.4%.
- Q2 vs Q1: revenue +10.0%; gross profit −8.3%; gross margin −5.0 percentage points.
- Missing/zero denominators return `null` and display unavailable comparison instead of inventing a percentage.
- Product A's +300 contribution is presented as a decomposition, not a causal explanation.

## Copy and type scale

All visible product copy is localized in both Vietnamese and English in `EnterpriseAISection.tsx`, `EnterpriseDemo.tsx`, `EnterpriseOutcomes.tsx`, `PrivateDeployment.tsx`, and `enterprise-ai.copy.ts`. Keep “RAG” distinct from model training, calculations distinct from language-model interpretation, hypotheses distinct from facts, and proposed controls distinct from guarantees. User-entered lead form data is not submitted during QA.

The section follows the homepage Inter/JetBrains Mono system. Primary heading: 28–40px responsive; subsection heading: 14–24px; body: 12–15px; dense data labels: 9–12px. Micro-label colors were darkened during QA to meet text contrast on pale surfaces without changing the palette or overall visual language.

Measured text contrast ratios after that adjustment (WCAG AA normal-text threshold 4.5:1):

| Foreground / background | Ratio |
|---|---:|
| `#102a43` / white | 14.64:1 |
| `#536b7d` / white | 5.57:1 |
| `#536b7d` / inactive tab surface `#edf4f7` | 5.01:1 |
| `#076d77` / `#f1f6f8` | 5.57:1 |
| `#ffffff` / CTA `#087e89` | 4.82:1 |
| `#966a31` / hypothesis surface `#fcf8f1` | 4.51:1 |
| `#745d39` / hypothesis surface `#fcf8f1` | 5.89:1 |

Contrast was calculated from the rendered foreground/background hex colors. This does not replace a full automated accessibility scan or screen-reader audit; those are recorded as separate QA limitations if not available.

## RAG request and response sequence

The three-requester map follows the query-time evidence path used in retrieval-augmented generation. A request passes an access filter, then semantic/vector and lexical/BM25 searches fan out against the indexed corpus. Their candidate chunks merge with reciprocal-rank fusion, a reranker orders the candidates by query relevance, and only a bounded top‑k context proceeds to answer generation. Citation and groundedness checks run before a response returns. The archived SOP is visible in the warehouse and participates in the illustrative scan, but is never eligible as current evidence. Unsupported questions finish at the insufficient-evidence branch without synthesis. These are simulated UI states, not live search or measured retrieval telemetry.

Q2 revenue and gross margin follow a separate deterministic analytics branch backed by `sales-monthly.csv` in the synthetic fixture; they do not enter document RAG. The map exposes the selected source ID and page/section, but no model reasoning trace. Its answer examples and document IDs are fixture-derived, not customer content.

This separation reflects production retrieval guidance: combine broad vector/keyword recall, merge result sets, rerank for query-specific precision, and pass only a limited relevant context to generation. Reranking is a quality/latency trade-off and should be evaluated against representative queries. Authorization must constrain retrieval before content enters generation; citation and groundedness/relevance evaluation should be checked before an answer is returned. References: [Microsoft Azure retrieval and reranking](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-information-retrieval), [Amazon Bedrock retrieval and citations](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-retrieval.html), [Amazon Bedrock reranking](https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html), [AWS RAG data and retrieval security](https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/data-and-retrieval.html), and [Microsoft RAG evaluation metrics](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators?view=foundry).

The layered map uses scoped GSAP MotionPath timelines. Three role-specific request bubbles appear 1.5 seconds apart and three color-coded paths converge at API Gateway. Each of the six architecture tiers uses a dashed border and transparent background. FIFO admits one request at a time. At RAG retrieval, two colored signals run simultaneously through vector and keyword branches, merge at RRF, then continue through reranking, top‑k context, synthesis, and source checks. A scanner sweeps the 24 fixture documents and only the current cited source receives a green check. Analytics remains on its separate deterministic synthetic branch; missing evidence routes to abstention. The response traverses the gateway return path to the original requester. ScrollTrigger and document visibility pause the loop offscreen or in a hidden tab; controls support pause, resume, and replay. `prefers-reduced-motion: reduce` presents the same three Q&A examples and static architecture without animation. No scroll pinning, scroll hijack, live telemetry, or data request is used.

## Dependencies and fallbacks

Reuse existing GSAP/ScrollTrigger, Lucide, React, and native SVG/table semantics. Do not add a chart package or remote asset. If JavaScript is unavailable, server-rendered proposition copy, SVG topology, and default demo content still explain the offering; the interactive selectors degrade to their initial rendered state.
