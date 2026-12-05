# Current-state repository audit (2026-12-05)

## Verified baseline
GitHub repository `Ricoh-ERP/nguyenduongtech-website`; `main` SHA `a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5`; feature SHA `a95b7a1af6d849478e127569ad798caf940eac87`. The feature tree contains the original prompt pack, production-style evidence, and current enterprise AI source. Current user screenshot is 1054 × 904. It shows three cards, dashed horizontal tiers, tiny file glyphs and long diagonal lines. It is not itself proof of runtime timing.

## Exact code observations
All line references refer to the audited feature SHA, not a future local revision. Base path `frontend/src/app/[locale]/components/enterprise-ai/`.

| Code location | Actual implementation | Consequence / v3 requirement |
|---|---|---|
| `EnterpriseAISection.tsx:62`, `EnterpriseDataFlow.tsx` | Section embeds map via alias | Preserve section and public interface `locale`; isolate changes |
| `EnterpriseRequestSystemMap.tsx:31–36,51–89` | 3 lanes (quality, analytics, unknown), 1.5 s arrival interval; shared colors; route times .24/.3/.72/.26 | Four requests/two bounded workers, separate events and stable identity |
| `:193–231` | request/response absolute overlays in 52px region; line-clamp-2; 8–11px; request hidden during processing, response timed out | stable question/answer slots, full readable text and results persist |
| `:233–246` | 44px node icon and 11–12px labels | cards/functional blocks with state and meaningful labels |
| `:284–351` | center-to-center polyline and full-board overlay; side rail paths, diagonal index links; no explicit obstacle routing in this function | port-to-port orthogonal graph, explicit direction, separate responsive rendering |
| `:352–402` | mutable queue and direct DOM state; one global selected file | reducer tracks queue, workers, per-request states and selected evidence; focus selection drives view |
| `:403–430` | `Math.random()` shuffle, 24 icons pulse .07s, scan travels across first row; source selected directly from lane's preset ID | deterministic candidate ranks; simulate index search, not scan every file; selection from explicit candidate trace |
| `:457–591` | `repeat:-1`, shared packet/branch packet and beams; `dispatchAt = max(arrivalAt + .1, previousComplete)`; queued at arrival prior to gateway travel; two concurrent branches only within one request; answer hidden after 1.2s | admission after gateway, independent worker slots, per-request packets, persistent answers, finite playback |
| `:597–625` | hard-coded three request description, status text; local tooltip | derive totals/labels from scenario; focus-aware evidence explorer |
| `:688–795` | ResizeObserver, rebuild on geometry revision, GSAP cleanup, offscreen and hidden-tab pause, reduced motion listener | preserve good behaviors and reconstruct same time on resize; do not restart or lose active state |
| `:845–944` | dashed tier UI, `grid-cols-3` requester layout even 320px; 24 files compressed to one row at xl; per-file button hover/focus/tap | responsive purposeful views, 6x4 / 4x6 / compact filtered library, accessible inspector |
| `demo-data.ts` + `demo-data.fixture.json` | 24 synthetic documents (23 current, 1 archived); 9 question definitions; typed format/category/version/page/section/excerpt; monthly VND million records | use existing fixture as authoritative; scenario metadata extends, does not duplicate answer text |

QA evidence mismatch: `docs/nd-enterprise-ai/evidence/after/vi-rag-redesign-qa.json` reports 5 requests, 28 edges and static height approx 868px desktop and 2334px at 390; current source has 3 requests and six tiers. Treat these as historical reported results, not proof for current commit/runtime. Older evidence also mentions production; this audit did not verify that deployment. Run fresh tests tied to exact commit/build and record both failures and fixes.

The source has a small fixture inconsistency: `MNT-CNC-11-v2` carries version `1`; not used in v3 default. Record it separately, do not silently change unrelated data. Spreadsheet evidence currently uses page/section fields; do not invent cell/sheet metadata without adding an explicit synthetic fixture field and documenting it.

## Preserve
Brand palette and existing `EnterpriseDemo`, `EnterpriseOutcomes`, `PrivateDeployment`, CTA, shared modal and existing synthetic-only boundaries. Existing custom SVGs, current-vs-archived distinction, safe fallback and GSAP lifecycle are useful building blocks. Don't copy machine-specific absolute asset paths, don't rewrite unrelated homepage routes. `frontend/package.json` already contains Next 15.4.11, React 19, Tailwind 3.4, GSAP 3.15, `@gsap/react`, Framer Motion, Lucide, Radix. Recheck lockfile and runtime before editing.
