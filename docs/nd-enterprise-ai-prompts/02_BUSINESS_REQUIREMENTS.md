# 02 — Business domain analysis and value proposition

## Product positioning

ND Enterprise AI (working name) is a custom enterprise AI integration service, not a public SaaS bot. It transforms the company's authorized documents and business data into searchable organizational knowledge, explainable analyses and decision support. It extends the existing industrial OT→IT data chain: physical events → ND-IoT / ERP / Sfactory (MES, WMS, QMS, AES) → curated business data → AI-assisted insights. The benefit is equally relevant to non-manufacturing teams with their own documents, sales and processes. Avoid marketing an unproven packaged product as already production-ready.

### Buyers, users, and jobs-to-be-done

| Buyer/user | Pain / decision | Inputs | Desired output and value | Guardrail |
|---|---|---|---|---|
| CEO/COO | Prioritize strategic action; reports are fragmented | Approved KPI snapshots, strategy plans, ops reports | Executive brief, SWOT evidence, risks, recommended priorities, owner and time horizon | Separate facts, inference and hypotheses; approval required |
| Sales director | Identify demand changes and retention risk | Sales lines, CRM, customer cohort, returns, pipeline | Revenue variance by period/product/channel; opportunities and follow-up ideas | Define revenue net/gross, currency, date and period; no inferred causes as fact |
| CFO | Understand cost and margin changes | Approved ledger, budget, forecast, cost data | Variance analysis, gross margin, budget sensitivity and cash scenarios | Read-only curated data; reconcile to authoritative totals; no autonomous accounting decisions |
| HR | Repeated employee policy questions and onboarding | Current handbook, training, SOP, permission-scoped policies | Cited answers, checklist and document references | No unauthorized personnel records; no hiring/firing automation |
| Production | Locate bottlenecks, repeat defects, SOP | MES/OEE, downtime, QMS, machine manuals | Downtime ranking, defect trend, maintenance/quality follow-up | Not a real-time safety control; validate with engineering |
| Warehouse | Stock imbalance, slow-moving items | WMS stock, inventory movements, sales | Inventory age and demand, replenishment candidates | No automatic stock adjustment or purchase orders by default |
| Quality/legal/procurement | Time-consuming comparison of docs | SOP versions, contracts, audit, PO | Clause diff, missing requirements, citations, review checklist | Authorized versions; professional review; not legal certification |
| CIO/IT/security | Exposure of data, uncontrolled tool use | Identity provider, access matrix, infra policies | Private hosting, audit, role-based retrieval, retention and export controls | Security design and testing are necessary; no absolute privacy claims |

## Seven capability groups

1. **Knowledge onboarding**: import PDF, DOCX, XLSX, CSV and approved source connectors (ERP/CRM/MES/WMS, document libraries, data warehouse). Validate ownership, MIME/size, malware, version, OCR quality, structure, duplicate policy. Track states queued, parsing, review required, indexed, failed, superseded, deleted. Set last sync; policy for refresh, source update, revocation and deletion. Structured files intended for calculations take a separate typed data pipeline.
2. **Private RAG assistant**: natural-language question in VI/EN, role-scoped retrieval, keyword + semantic search, rerank, response with source title, document version, page/section or row reference, snippet, date. If evidence missing or conflicting, say so; let people open the source subject to permission. Adding documents updates retrieval, not necessarily model weights. Knowledge base is not universal truth.
3. **Document intelligence**: summarize, extract fields, compare document versions, classify, surface inconsistencies and gaps. Show supporting excerpts and uncertainty; no irreversible modifications. Human review for legal, policy, safety or compliance outputs.
4. **Business analytics**: aggregate validated data using governed SQL/BI/metrics. Support revenue, growth, cost, gross margin, product/customer/channel mix, operations, quality, inventory. Filter by time, entity, currency, unit and permission. Show calculation, baseline, source, freshness, missing values. LLM explains computed results instead of inventing sums.
5. **Executive strategy**: structured SWOT, scenario analysis and actionable priorities. Distinguish internal strengths/weaknesses from external opportunities/threats. Internal data alone cannot verify market size, competitor behavior or external trends; require approved external sources or label as hypotheses. Each proposal needs evidence, assumptions, owner role, effort, expected effect as hypothesis, risk, KPI, horizon and validation step. No false precision or guaranteed predictions.
6. **Workflow agents**: prepare draft reports, create recommendations, route tasks or alerts and suggest follow-ups through approved tools; read-only defaults. Any write/approval must be authorized at execution time, scoped, audited and human-confirmed. No autonomous financial, employment or safety-critical actions.
7. **Private AI infrastructure and governance**: on-premise, private cloud or controlled hybrid, local inference where suitable; identity, access, document/data isolation, encryption, backups, audit, retention, observability and incident response. Self-hosting requires model, embeddings, parsing, logs, stores and egress to be considered, not just a local chat UI.

## Business flow and service levels

Discover department/data owners → define permitted questions and KPI baselines → select data sources and deployment boundaries → prototype with sanitized corpus → evaluate with real users and test security → pilot → UAT → controlled rollout and maintenance. Deploy progressively rather than promising to ingest everything on day one.

| Proposed service level | Deliverables | Success criteria to agree with customer |
|---|---|---|
| AI Knowledge | private corpus, ingestion, grounded Q&A, source view, document analysis, role policies | search time, citation correctness, answer quality on benchmark; permission tests |
| AI Business Intelligence | Knowledge plus structured-data connector, metric layer, dashboards, executive summaries and scenario review | numerical reconciliation, time to insight, data freshness, human validation |
| AI Enterprise Integration | approved agents, cross-system integrations, deployment/ops/security plan, training, monitoring | workflow acceptance, recovery test, access control, user adoption and TCO |

Not published pricing or committed SLA. Commercial discovery: number of sources/pages/rows and refresh interval, concurrent users, model-language quality, latency/throughput, GPU availability, hosting/data residency, identity/access controls, integrations, maintenance, offline needs and approved evaluation criteria.

## Outcome framework (not promises)

- Time saved = (baseline average minutes − AI-assisted average minutes) × completed tasks / 60. Compare equal task types with quality review. For a simple illustrative scenario, 100 weekly searches × (8−3) minutes / 60 = 8.33 hours/week; not a customer result, not a revenue guarantee.
- Search effectiveness: correct citation coverage and task success, not merely response count. Track insufficient-evidence handling and false answers separately.
- Analytics: source reconciliation rate, report turnaround, freshness and percentage of outputs reviewed by data owner.
- Strategy: decisions with supporting evidence, hypotheses tested, actions reviewed and KPI change; avoid causal attribution without study.
- Cost: hardware/licensing/operations + ingestion/refresh + maintenance/security + evaluation + model compute; compare alternative hosted deployment with equivalent workloads.

## Website scope vs actual service

In scope: B2B content and a deterministic illustrative experience with synthetic documents/data, references, charts, strategy and deployment diagrams. In scope: consultation routing, bilingual copy, assets, QA. Out of scope: real uploads, authentication, inference, vector DB, customer ERP connections, live data, automatic financial recommendations, real ROI, production AI deployment. If user later commissions the real product, use 04 as a discovery architecture, then create a separate system and security/operational acceptance plan.

## Agent task / business gate

Before coding, write `BUSINESS_DECISIONS.md` with the above mapping to current ND offerings, product positioning, buyer journey, exact scope, service tiers, 8 sample customer questions, evidence requirements and claims policy. Check public-facing copy with the product owner where needed. For reversible decisions (working name, section placement, demo fixtures) proceed with documented defaults; unknown legal claims, partner proof, pricing and production readiness must remain unclaimed. Gate: every section in 03 serves a specific business problem, every demo output has a defined source, and every benefit is framed as a capability or measurable target, not a guaranteed result.
