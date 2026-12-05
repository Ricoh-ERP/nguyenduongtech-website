# Enterprise AI homepage section — design and behavior spec

This records the implemented design gate for the marketing experience. It is a reference model, not a statement that an AI service is running for visitors.

## Layout

### Desktop (1440px+)

```text
┌──────────────────────────────────────────────────────────────────┐
│ Enterprise AI proposition              Data-flow / governance SVG│
│ business outcomes + demo link                                   │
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

The section is inserted after `#nd-ai-solutions` and before `#thiet-bi-co-loi`. The data-flow panel uses two SVG compositions in one component: desktop viewBox `0 0 960 430`; compact viewBox `0 0 360 710`. Deployment topology uses desktop viewBox `0 0 900 360` and mobile viewBox `0 0 360 570`. The analytics chart is a responsive SVG with viewBox `0 0 700 278`; the adjacent source table is the text equivalent.

### Mobile (320–767px)

```text
┌─────────────────────────────┐
│ Proposition + value cues    │
│ Compact data-flow SVG       │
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

## Motion sequence

The data-flow SVG has one scoped GSAP timeline (about 5.5 seconds): source nodes → intake paths → retrieval/analytics → inference → output paths. ScrollTrigger starts it on entry and pauses it when the page hides or the section exits. Explicit pause/replay controls remain available. `gsap.matchMedia()` skips the timeline under `prefers-reduced-motion: reduce`; labels, paths, and the final topology remain statically readable. No scroll pinning or scroll hijack is used.

## Dependencies and fallbacks

Reuse existing GSAP/ScrollTrigger, Lucide, React, and native SVG/table semantics. Do not add a chart package or remote asset. If JavaScript is unavailable, server-rendered proposition copy, SVG topology, and default demo content still explain the offering; the interactive selectors degrade to their initial rendered state.
