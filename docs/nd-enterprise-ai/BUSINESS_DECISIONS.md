# Business decisions — ND Enterprise AI

Status: implementation defaults; public brand approval remains a release gate.
Positioning: custom enterprise AI integration and decision support, not a deployed public SaaS product.

## Business value and audience

The offer extends ND SYSTEM's existing OT-to-IT integration context: authorized factory/enterprise events and records flow through approved applications and governed data layers, then support evidence-linked knowledge retrieval, deterministic analytics, and human-reviewed decisions. It should also make sense to departments outside manufacturing that work with approved policies, reports, and structured business data.

| Audience | Decision supported | Example value | Boundary shown in the site |
|---|---|---|---|
| CEO/COO | What should be prioritized next? | Review performance evidence, risks, options, owner, and follow-up KPI | Recommendations are drafts; leaders approve actions |
| Sales/Finance | Which product, period, or cost line changed? | Compare revenue, COGS, margin, and product mix | Metrics come from validated definitions; causes remain unknown without evidence |
| Operations/Quality | Which procedure or operational trend needs attention? | Find current SOP evidence and summarize approved downtime/quality data | Not a real-time safety control; engineering validates action |
| HR/Knowledge | What does an approved policy or SOP say? | Cited answer with version and page/section | Retrieval is permission-scoped in a real service; no personnel decision automation |
| CIO/IT/Security | Where can data and model services run? | Compare on-premise, private-cloud, and hybrid boundaries | Controls are designed and tested per project; no absolute privacy claim |

## Capabilities and buyer journey

Explain seven capability groups: authorized knowledge onboarding; private RAG Q&A with citations and abstention; document summarization/comparison; governed analytics on structured metrics; evidence-aware strategy support; approved human-confirmed workflow agents; and private deployment/governance. Onboarding must distinguish document retrieval from structured-data ingestion. Uploading a document does not train model weights.

Buyer path: identify department/data owner → define allowed questions and metric baselines → choose data sources and hosting boundary → prototype with sanitized data → evaluate quality and access controls → pilot/UAT → controlled rollout and maintenance. The website only explains this path and invites a consultation; it does not perform the service.

## Eight sample customer questions

1. Which current SOP governs a nonconforming product, and where is the approval step?
2. What does the current leave policy require, and which version is cited?
3. What should the weekly production review compare and record?
4. Which products or channels account for the change in net sales this quarter?
5. How did gross margin change versus the previous period, using which COGS definition?
6. Which inventory items have aging risk relative to approved demand data?
7. What evidence supports an operational priority, and what additional data is missing?
8. Can the document store, embeddings, model, logs, and backups stay within an approved private boundary?

These are illustrative questions, not evidence of live connectors or answers from a customer system.

## Scope and claims policy

In scope: localized homepage content, original diagrams, deterministic synthetic RAG/analytics/strategy states, a selectable deployment explanation, existing consultation-modal conversion, accessibility, performance, and evidence documentation. Out of scope: uploads, authentication, inference, live AI APIs, vector databases, customer ERP/CRM/MES/WMS connections, live data, autonomous actions, real ROI, published pricing/SLA, production deployment, database/CMS changes, or a new detail route.

Allowed claims describe proposed capabilities, architecture options, and measurable evaluation targets. Do not claim customer deployment, accuracy percentages, guaranteed ROI, unrestricted automation, absolute security, predictive certainty, autonomous accounting/HR/safety actions, or market facts without approved sources. Clearly label every example figure and document as synthetic. Separate observed data, inference, and external hypotheses.

## Proposed service levels (not price or SLA commitments)

- **AI Knowledge:** private corpus, grounded Q&A, citations, document analysis, and permission policy; agree on search-time, citation, and answer-quality benchmarks.
- **AI Business Intelligence:** knowledge plus governed metric data, dashboard summaries, and scenario review; agree on reconciliation, freshness, and human-validation criteria.
- **AI Enterprise Integration:** approved workflow agents and system integrations with deployment, operations, security, training, and monitoring plans; agree on workflow acceptance, recovery, access, adoption, and TCO criteria.

## Synthetic demo truth

`docs/nd-enterprise-ai-prompts/fixtures/demo-data.json` is the cross-demo reference: documents `SOP-QC-07 v2`, `HR-02 v3`, `OPS-03 v1`, an archived QC v1 excluded from current answers, and six 2026 monthly rows. Initial Q&A selects QC; the unsupported bonus question must abstain. All financial values are synthetic VND millions as of 2026-06-30.

| Period | Revenue | COGS | Gross profit | Margin |
|---|---:|---:|---:|---:|
| Q1 | 3,000 | 2,100 | 900 | 30.0% |
| Q2 | 3,300 | 2,475 | 825 | 25.0% |
| H1 | 6,300 | 4,575 | 1,725 | 27.4% |

Q2 vs Q1: revenue +10.0%, gross profit −8.3%, gross margin −5.0 percentage points. Product A contributes +300 to the revenue difference; this alone does not explain why. The strategy view must label input-cost/price-pressure explanations as hypotheses and show missing evidence, owner, horizon, KPI, prerequisite, and review risk.
