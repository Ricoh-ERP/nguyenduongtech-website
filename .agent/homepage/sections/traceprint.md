# TracePrint & Edge Printing/Marking (`traceprint`)

## Purpose and audience

Show manufacturing and quality teams how product identification can connect MES/WMS data to label printing, RFID encoding, direct marking, verification, and trace records.

## Current content and implementation

- Content and section markup live in `HomeIndustrialSections.tsx`; the `traceFeatures` array has five stages: barcode/QR labels, RFID print/encode, laser DataMatrix, OT hardware connection, and verify/trace log.
- The visual is a two-column editorial panel: Vietnamese industry image on the left and numbered workflow on the right.
- Image: `/industries/traceprint-line.webp`. The caption marks it as illustrative and not a specific factory.
- `[data-gsap-process]` and `[data-gsap-step]` enable the shared GSAP scroll reveal.

## Review constraints

- Keep the sequence clear and preserve the distinction between printing/marking, encoding, inspection, and trace logging.
- Do not imply a specific customer deployment or guaranteed duplicate-prevention outcome without approved evidence.
- Preserve the illustrative-image disclaimer, responsive image sizing, and VI/EN copy.

## Mobile pinned image workflow — local preview — 2026-12-18

- Below 660px, the original vertical detail list is replaced by a single pinned viewport. Five manufacturing stages are layered in one card stack; scroll scrubs a repeated handoff where the current image-card rotates and exits left while the next image-card advances from the stack. Active title/nav state switches with the card that is promoted to the foreground. ScrollTrigger labels and five rail buttons provide direct stage navigation; reverse scrolling restores the prior stage.
- At 660px and above, the original desktop/tablet markup and arrangement remain visible. Under `prefers-reduced-motion: reduce`, or before client enhancement, all five mobile cards remain in normal document flow.
- The canonical assets are `/industries/traceprint-line.webp`, `/images/traceprint/rfid-encode.webp`, `/images/traceprint/laser-datamatrix.webp`, `/industries/ot-integration.webp`, and `/images/traceprint/trace-verification.webp`. Three step-specific images were created as illustrative AI-generated factory scenes and optimized to local WebP; they are not photographs of a named Vietnamese customer or proof of deployment. The existing first and fourth images are reused for barcode/QR and OT connection.
- ScrollTrigger pinning needs the section to be measurable. During the mobile motion media-query lifetime, the component temporarily sets the enclosing section's inline `content-visibility` to `visible`, then restores its previous value during GSAP match-media cleanup. This avoids fixed pinning being constrained by the site's `content-visibility: auto` section optimization.
- Motion reference: GSAP's official [ScrollTrigger pin, scrub, labels/snap and refresh documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) and the open-source [scroll-effects recipe](https://github.com/johnpolacek/animaxxing-skills/blob/main/skills/animaxxing/references/recipes/scroll-effects.md) informed the single scrubbed timeline, labeled stages, responsive setup and static fallback. No UI package or runtime dependency was added.

### Local verification

- `npm run type-check`, scoped ESLint, and `npm run test:traceprint-mobile:browser` passed against the local production-mode standalone build at `http://127.0.0.1:3461`.
- Playwright verified five distinct stage titles/images in VI and EN, forward/reverse selection, the overlapping rotated-card handoff, reduced-motion fallback, no horizontal overflow at 320/360/390/430/659px, and the preserved existing view at 660/820/1024/1060/1280/1440px. Result: 10 interaction/content checks and 11 viewport checks; no page errors or application console errors. The existing homepage ChatSocket timeout to `wss://neurosus.com/socket.io/` is recorded separately as an external integration warning.
- Evidence: [browser report](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/browser-report.json), [mobile stage 1](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/screenshots/vi-stage-01.png), [card handoff](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/screenshots/vi-transition-02-03.png), [320px layout](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/screenshots/vi-layout-320.png), and [desktop 1440px](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/screenshots/vi-desktop-1440.png).
- Production rollout on 2026-12-18: image `sha256:6878c4508789605340bce5562fdedf39d7f2bf8793fb92f122af3d21c5b741cd`; rollback image `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-065910`. Container health and public `/vi` + `/en` smoke checks passed. The same browser suite passed against production. It reported only external Cloudflare Insights CSP and existing ChatSocket timeout warnings; page errors and application console errors were empty.

## Zig-zag card deck and mobile viewport height — 2026-12-18

- At standard mobile heights, the pinned viewport is capped at 620px. At 390×844 it starts below the 88px header and leaves about 136px below; short screens retain the compact existing height. Copy and step controls reserve the fixed contact rail's safe area.
- All five cards stay visible as a stack. Cards behind the active card use alternating ±4° rotation, alternating ±12px horizontal offset, 9px per-layer vertical offset, and decreasing scale/opacity. Scrolling deals the foreground card left while every remaining card shifts one stack depth forward; the same scrubbed timeline reverses to insert the cards again. The active title and rail follow the foreground card.
- Removed the no-op final tween. The final step label is inside the final card's settling tween, so direct selection remains pinned and there is no extra empty animation tail.
- Desktop/tablet markup is untouched. No package or runtime dependency was added.
- Local production-mode build, TypeScript, scoped ESLint and Playwright passed. The browser assertions cover alternating transform signs, five visible layers, outgoing/incoming card motion, label/card identity, contact-rail clearance, bottom gap, reverse selection, reduced motion, and no horizontal overflow. Evidence is recorded in `evidence/traceprint-mobile/deck-local/`.
- Production rollout on 2026-12-18: image `sha256:047bbcc2e0729bc66fe6cc6ce7c95c6e83d40601f6895465032a4f5a651662bb`; rollback image `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-072154`. Container health and public VI/EN checks passed. The 11-check browser suite also passed on production, with no page or app console errors; Cloudflare Insights CSP and existing ChatSocket timeout notices were external.

## Mobile viewport chrome and step controls — local — 2026-12-18

- Removed the mobile-only outer viewport frame and visible `TRACEPRINT` / `01 / 05 · title` line. The individual image card border and image-level stage number remain.
- Centered the five stage-number buttons beneath the card with 8px gaps and a matching 152px progress track. The live stage label remains screen-reader-only; the selected button keeps `aria-current`.
- Verified in local production preview: 12 browser checks, 11 viewports, no horizontal overflow or app/page errors. Desktop/tablet remain the same two-column workflow; production verification is recorded below.

## Mobile viewport chrome and step controls — production — 2026-12-18

- Deployed frontend image `sha256:a080cba7e3ac7637ef5cda00da766f0d6db484ed3412fecc08d2b3d136a70603`; rollback image `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-074057`.
- Container health passed; `/vi` and `/en` returned HTTP 200 inside the container and through `https://nguyenduongtech.com`.
- Production Playwright passed 12 checks across 11 viewport configurations. No page or application console errors. The existing Cloudflare Insights CSP block and ChatSocket timeout were external warnings.
- Evidence: [browser report](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/controls-production/browser-report.json) and [production screenshots](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/controls-production/screenshots/).

## Section-bounded card scroll — local — 2026-12-18

- Production repro at 390×844 confirmed the old fixed `3.2 × viewport` pin ended as soon as the card timeline finished. The viewport returned to normal flow, so card 5 moved up while the TracePrint section remained visible. Existing tests covered stage transitions but not the final hold and release boundary.
- Replaced ScrollTrigger's auto-growing pin spacer with a section-owned sticky runway. The existing 3.2-viewport card sequence is followed by a 0.65-viewport card-5 hold. The runway is sized from the sticky viewport and scroll distance, recalculated on resize/section geometry changes, and releases at its own lower boundary. The final card remains in the section flow and clears the following AI section. Direct stage navigation still targets timeline labels; reverse scrubbing and the reduced-motion fallback remain supported.
- Local production build and verification passed: TypeScript, scoped ESLint, `node --check`, and `npm run test:traceprint-mobile:browser` (15 interaction/content checks and 11 viewport configurations). Tested natural scroll from page top, all five stages, card-5 hold, bounded release, reverse navigation, reduced motion, and desktop/tablet preservation. No page or application console errors; only the existing external ChatSocket timeout occurred.
- Evidence: [production issue before the fix, 390×844](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-local/production-before-release.png), [browser report](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-local/browser-report.json), [card 5 hold](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-local/screenshots/vi-stage-05-hold.png), [section release](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-local/screenshots/vi-section-release.png), and [card handoff](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-local/screenshots/vi-transition-02-03.png).
- Production deployment on 2026-12-18: image `sha256:19a98478c2bdd5bd528ac9774e03bd0b96069790a0c41596faa84ad4b5d152ed`; rollback image `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-082149`. Container health and public VI/EN smoke checks passed. Production browser QA passed the same 15 checks across 11 viewport configurations; no page/application console errors. Cloudflare Insights CSP and the existing ChatSocket timeout remained external warnings.
- Production evidence: [browser report](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-production/browser-report.json), [card 5 hold](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-production/screenshots/vi-stage-05-hold.png), and [section release](../../../docs/homepage-2026-refresh/evidence/traceprint-mobile/bounded-production/screenshots/vi-section-release.png).
