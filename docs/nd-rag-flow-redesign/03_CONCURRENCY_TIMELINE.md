# Deterministic playback and bounded concurrency

Use seconds on a **simulated clock**, never “AI response time” or hardware performance. `fixtures/scenario-v3.json` is canonical. Arrival gaps 0.8s are intentional, to make queue and overlap visible. All four question cards are visible before animation. Card statuses remain observable and accessible.

## Default schedule
2 active request slots, FIFO by enqueue timestamp (tie by order), no preemption, release on delivered response. Ingress 0.5s per request, including ACK/queue arrival. Each RAG job lasts 8.7s after admission, analytics 4.2s, unsupported 5.5s. Start time computed, not hard-coded separately from fixture; expected absolute times are assertions.

| ID | Submit | Enqueue | Dispatch | Wait | Deliver | Outcome |
|---|---:|---:|---:|---:|---:|---:|---|
| R01 | 0.0 | 0.5 | 0.5 | 0.0 | 9.2 | Grounded QA |
| R02 | 0.8 | 1.3 | 1.3 | 0.0 | 5.5 | Calculated Q2 |
| R03 | 1.6 | 2.1 | 5.5 | 3.4 | 14.2 | Grounded OPS |
| R04 | 2.4 | 2.9 | 9.2 | 6.3 | 14.7 | Abstention |

At 3.0s: 2 running / 2 waiting. At 5.5s R02 returns and R03 starts, at 9.2s R01 returns and R04 starts. No more than 2 active at any time. End 14.7s + optional 0.3s settle then stop. Results persist indefinitely until reset/replay. No auto-clear, no infinite repeat. Make completion obvious, not a spinner forever. A user can replay at 0.5×/1×/1.5× (timeScale; labels refer to demo only), pause, previous/next logical event or stage; progress bar uses exact time not fake progress. Default 1× desktop; tablet same; mobile manual/step default. “Theo dõi yêu cầu / Follow request” changes selected ID without changing simulation order. Speed and selection do not reset state. Respect reduced motion (no moving tokens, no autoplay); step control still operates discrete state, default static all-case outcome summary.

## Per-job phase durations (relative to dispatch)
RAG: intent/permission 0.00–0.65; parallel retrieval 0.65–2.65 (semantic and keyword start together; actual simulated results can finish at 2.15/2.45, keep branch results visible until join); RRF 2.65–3.45; rerank 3.45–4.45; context/gate 4.45–5.15; synthesis 5.15–6.85; verify 6.85–7.75; return 7.75–8.70.

Analytics: intent/permission 0–0.65; deterministic query 0.65–2.0; summarize 2.0–2.7; verify 2.7–3.25; return 3.25–4.2. Display Q2 filter and calculation, not fake SQL execution.

Abstain: intent/permission 0–0.65; parallel retrieval 0.65–2.65; RRF 2.65–3.45; rerank 3.45–4.00; insufficient context + abstain 4.00–4.30; verify abstention 4.30–4.55; return 4.55–5.50. Keep “insufficient evidence” visible after delivery; no synthesis animation and no claim of accurate answer. For legibility, inspector has persistent evidence and event history even when some phases are short.

## Engine contract
- Build an ordered event array from arrivals, simulated 0.5s ingress, sorted queue and slots. Use integer milliseconds; sort tie groups by completion/release, enqueue, dispatch, stage with deterministic order; derive post-event state atomically. Events: SUBMIT, ENQUEUE, DISPATCH, PHASE_BEGIN/END, CANDIDATES_READY, FUSED, RERANKED, CONTEXT_READY/INSUFFICIENT, VERIFY, DELIVER. Do not double dispatch if two events share time. Simultaneous enqueues tie by request order.
- State = requests map (phase/status/arrived/enqueued/dispatched/delivered/response), FIFO IDs, worker slots, branch status/candidates per ID, evidence per ID. `stateAt(t)` reduces events up to t; geometry and visual animation NEVER determine status. Invariant `submitted = sending + waiting + active + terminal`, excluding scheduled; `waiting ∩ active = ∅`, each request gets one terminal result, correct requester. Return releases slot exactly at DELIVER.
- The physical presentation can use short motion along an edge (~300–600ms when distance permits); do not accelerate every edge arbitrarily. Stage dwell in table is for explanation. Preserve current phase through resizing; no random shuffles. If a stage finishes, its state stays in event history. Current request can be highlighted, other request routes subdued but remain visible. Per-request labels R01/R02/R03/R04 distinguish colors; avoid ambiguous overlapping tokens by offset/stacked count badges on common rails.
- Prefer one master clock plus pure event sampling, one GSAP controller for effects. A stage/seek/replay/pause/visibility event uses same state; no competing setTimeout chains or GSAP callbacks that alter business state. No frame-level React state updates: update at event boundaries / throttled readouts; SVG refs can update transforms locally. Paused means exact clock and all motion frozen. Hidden/scroll-off pauses but explicit user pause persists. When done no animation CPU loop.

## Optional modes
Default four-request mode is mandatory and only acceptance scope. A one-request inspection mode can be implemented if time allows, using same engine with selected ID and capacity 1; do not introduce more requests before the four-case flow works. Do not make visitors type or upload data; no extra network. Optional burst mode should be a follow-up, not needed for v3.
