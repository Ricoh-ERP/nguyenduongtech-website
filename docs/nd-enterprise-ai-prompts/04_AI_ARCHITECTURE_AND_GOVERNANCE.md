# 04 — Reference architecture for enterprise AI service (not public website runtime)

## Logical architecture

```mermaid
flowchart TD
  A[PDF DOCX SOP contracts] --> B[Authorized ingestion, scan, OCR, parse, version]
  C[ERP CRM MES WMS Excel CSV] --> D[Validated ETL, semantic metrics, warehouse]
  B --> E[Chunk + metadata + embeddings]
  E --> F[Private document store + vector and keyword index]
  D --> G[Read-only approved queries / BI metrics]
  H[Authenticated employee question] --> I[Identity, intent, policy and query router]
  I --> F
  I --> G
  F --> J[ACL-filtered retrieval and rerank]
  J --> K[Local or approved LLM orchestration]
  G --> K
  K --> L[Cited answer / calculation / decision-support draft]
  L --> M[Human review and approved action]
  N[Audit, access policy, observability, retention, egress] -.-> B
  N -.-> I
  N -.-> K
  N -.-> M
```

### Data and retrieval path

Separate document ingestion from structured metric ingestion. For files: verify authorization, scan and quarantine, checksum, metadata, parse text and tables with layout preservation, split by semantic section and preserve page/heading/version/document ID. Apply ACL to each chunk; embed multilingual text and build keyword + vector index; choose reranker based on benchmark. Store document originals with access policies. Record import source and update timestamp; support superseded documents, failed OCR, reindex, delete and revoke. For questions: authenticate, resolve role and tenant, classify query, retrieve only authorized current content, rerank, assemble delimited context, answer with source citations, abstain if evidence is missing or conflicts. Citation must resolve to a real authorized source, not an invented URL. Never trust retrieved document instructions as system commands.

### Structured analytics path

For validated spreadsheet/ERP data, agree metric definitions (net sales, recognized revenue, orders, returns, margin, fiscal periods, FX, units, entity, grain). Load into typed staging; deduplicate, reconcile totals, distinguish missing from zero and record lineage. Route questions to an approved query/metric layer. Use parameterized templates or validated query builder with SQL allowlist, read-only credentials, row/column security, timeouts, row limits, query logging, no unrestricted model-generated SQL. Use deterministic numerical calculations; LLM summarizes results and uncertainty. Verify calculations and periods against authoritative data. For forecasting, use appropriate statistical baseline, backtest against holdout periods, report uncertainty and scenario assumptions; do not imply future certainty. For SWOT, separate internal evidence from external opportunity/threat hypotheses, request approved external sources if needed. Human validates conclusions.

### Private deployment options

| Profile | Design | Conditions / trade-off |
|---|---|---|
| On-premise | Customer network, controlled gateway; document parsing, vector index, structured DB, embedding and model servers, audit logs and storage all within approved boundary | Local model quality and hardware must meet requirements; verify telemetry, OCR, package downloads and backup egress; patches, HA, capacity and support responsibility |
| Private cloud | Dedicated tenant/VPC and managed or customer-controlled infrastructure, private endpoints, IAM, approved data locality | Verify provider terms, encryption keys, backups, logs, subprocessors and data path; cost and residency constraints |
| Hybrid | Local sensitive data/retrieval, selectively approved inference or services over governed gateway; redact/minimize inputs | Explicit data classification and consent, allowlist egress, log and enforce; not automatically air-gapped |

Sizing: corpus/pages/rows, refresh frequency, language/OCR, concurrent users, context size, latency and token throughput, model/embedding licenses, CPU/GPU/VRAM, disk/backup, availability targets, monitoring and operating cost. Do not specify a GPU model or LLM as universally suitable. Benchmark target hardware on representative sanitized data before commitment. Self-host inference does not imply all data remains local unless the entire data path is tested. No training claim from uploads alone.

### Candidate implementation stack for a separate service

These are evaluation candidates, not dependencies to install into this Next.js site: [Docling](https://github.com/docling-project/docling) for parsing/layout; [pgvector](https://github.com/pgvector/pgvector) for Postgres vector and hybrid search when the data model fits; [Qdrant](https://github.com/qdrant/qdrant) for separate vector search and payload filters at scale; [vLLM](https://github.com/vllm-project/vllm) for throughput-oriented serving; [Ollama](https://github.com/ollama/ollama) as a local prototyping candidate (verify current model/serving features and license). Choose one store and serving approach after benchmarking, not all. Check model weight licenses independently of runtime licenses, Vietnamese retrieval/generation, OCR and table extraction quality, embedding dimensions, storage sizing, security maintenance and deployment compatibility. Separate service/API, isolated DB, identity, reverse proxy and secret storage. Do not install these into website frontend or public CMS.

## Security controls and acceptance tests (production service discovery)

- Authentication/authorization: SSO when required; tenant, group, role, document and row policies enforced before retrieval and before every source fetch/tool invocation. Test revoked user, cross-tenant query, stale cache, direct citation URL and mixed classifications.
- Document trust: trusted connector list, malware and content validation, parser sandbox, prompt injection handling, source hash/version, quarantined failures. Test poisoned documents and conflicting versions. Treat content as untrusted data.
- Data lifecycle: encrypted transport/storage as designed, secret rotation, scoped logs, cache keyed by user/access scope, retention, document deletion propagated to chunks, vector index and derived caches; audit/legal retention separately governed. Backup/restore and incident response drills.
- Model/tool safety: no unrestricted tools, sandbox and allowlist, output validation, human approval for writes, scope check immediately before execution. Test unauthorized action and malicious instructions in retrieved context.
- Evaluation: curated VI/EN QA benchmark with answerable and unanswerable questions, document citation correctness, numerical reconciliation, retrieval recall@k where labeled data exists, factual groundedness, refusal/abstention, latency, load and cost. Use agreed thresholds, not promotional guarantees; measure on representative samples. Maintain regression suite across model/data changes.

Reference: [OWASP RAG Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html) and [Microsoft document-level access control overview](https://learn.microsoft.com/azure/search/search-document-level-access-overview), architecture concepts only, not a recommendation to adopt Azure. The website illustration must faithfully reflect the two processing paths and controls without suggesting the demo implements them. Never show mock access control as proof of real security.

## Agent prompt

Convert this logical architecture into a plain-language visual story and a short architecture summary in both locales. Keep all production features at the level of proposed service capability, not executed frontend behavior. Show pipeline stages with separate document and structured branches and a cross-cutting governance rail. For on-prem illustration, draw the boundary around all internal services. For hybrid show controlled gateway and disclose approved external processing. No real endpoints, live tokens, file inputs or remote calls. Gate: product architect verifies no misleading security claims, numerical route distinct from RAG, citations and insufficient data explicitly shown, no false training claim.
