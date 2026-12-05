# Product narrative and technically correct request lifecycle

The buyer should understand: staff ask in parallel; the system authenticates and dispatches; authorized current sources are retrieved; validated excerpts or deterministic numbers underpin an answer; no evidence means no guess. This is an illustrative local simulation, not a real search engine or security enforcement. No unsupported claims of a real SLA or scalability.

## Target graph (logical, not physical deployment)

```text
4 requester cards (ID, role, question, status, result)
          | individual ingress + ACK; ID retained
[API Gateway / identify + validate] -> [FIFO waiting + 2 worker slots]
          | admitted worker: intent + permission scope
          +--------------------------+----------------------+
          | RAG                     | structured analytics |
          v                         v                      |
[authorized current index]      [read-only sample CSV]    |
  | dense semantic | BM25       [deterministic compute]    |
  +------ parallel retrieval ----+ (RAG branches only)     |
          v                         v                      |
[RRF dedupe -> rerank -> top-k/context]   [explain metrics] |
          | evidence sufficient?                           |
          + yes: grounded synthesis                        |
          + no: abstain, explain missing evidence           |
          +-------------------------> [validate] <---------+
                                           |
                              [gateway response router]
                                           |
                         answer to matching requestId/user
```

Separate ingestion conceptual mini-strip: authorized file → extraction/OCR where needed → chunk + metadata → lexical/embedding indexes → indexed library. It is pre-run; do not animate re-indexing every question. Search is against the index, not files physically opened one after another. Index metadata must keep document ID, version, chunk/excerpt, provenance, access scope. Archival/version exclusion and ACL filtering are before candidate exposure; validate again before response. Don't show real unauthorized document names/excerpts in an actual product; all displayed documents here are explicitly fictitious and only generic exclusion counts are needed. An allowed but irrelevant candidate can be removed during rerank, distinct from an ACL-filtered record.

## Request and identity
States: `scheduled → sending → acknowledged/queued → processing(stage) → verifying → returning → completed|abstained|failed`. Queue means **waiting**, not currently running. A worker slot is logical end-to-end admission (not a physical GPU or a claim about an LLM scheduler); release only when response delivered. A user may request again only via replay/selected scenario. Acknowledge instantly in UI when user operates control; the illustrative ingress is 0.5s.

Four default cases use existing fixture, not new fabricated customer stories:
- R01 Quality operator / Vận hành QA, question `qc`. RAG uses `SOP-QC-07-v2` page 4 §3. Archived v1 never retrieved as eligible, shown as archived only.
- R02 Plant manager / Quản lý nhà máy. Q2 revenue and gross margin via deterministic structured data (`demoData.monthly`, source `sales-monthly.csv` illustrative name). Q2 revenue 3,300 million VND, COGS 2,475 million, gross profit 825 million, gross margin 25%. Use `demo-metrics.mjs` (confirm signature); compute rather than hard-code answer; show formula and Q2 period. No document scan.
- R03 Production supervisor / Điều hành sản xuất, `ops`, RAG cites `OPS-03-v1` page 2 §2, preserve excerpt and answer in fixture.
- R04 Employee / Nhân viên, `unknown` holiday bonus. Related HR leave policy may be an allowed low-relevance candidate; evidence gate rejects as irrelevant to bonus. No answer amount, no citation, no green “OK” suggesting a substantive answer. State `abstained`, with explicit “Không đủ căn cứ / Insufficient evidence”; verification confirms no unsupported claim, not answer factuality.

## Two different kinds of parallelism
1. Multiple requests admitted into limited independent worker slots; queue FIFO admission but completions may be out of order (R02 finishes before R01). Do not imply strict FIFO response ordering or actual system throughput.
2. Within a RAG request, vector search and BM25 start together; await both ranked results before RRF. RRF merges ranked candidates using ranks, dedup by chunk ID; optional deterministic illustrative rerank after fusion, then select top context; evidence gate can refuse. Do not combine analytics into RRF or use LLM for arithmetic.

## Verification and response
For RAG, use selected fixture source only if current and allowed, answer claim supported by excerpt, citation matches doc ID/version/page/section. For structured route, recompute numbers against fixture rows/period and verify units. For abstention, verify no sufficient evidence, present safe refusal; not source confirmation. Response packet follows dedicated return bus and ends at matching requester ID; show ACK receipt and full result there. Results are not removed by other requests. Technical details available in inspector; surface plain-language explanation first.

## Production distinction
Real systems may implement separate worker pools, dynamic/continuous batching, token budgets, per-tenant rate limits, cancellation, timeouts, retry with idempotency, source permission checks, confidence evaluation and audit. Those are conceptual only; v3 simulates a fixed two-slot policy for education. Do not implement real backend or advertise a fixed limit. Add simulation badge and a brief note that actual latency/concurrency depend on model, data, hardware and workload.
