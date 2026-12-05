# 01 — Repository audit and discovery prompt

## Verified baseline (source read, not live browser)

Repository `Ricoh-ERP/nguyenduongtech-website`, main commit `a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5`. Source links in 10. Main homepage is not CMS-driven: `frontend/src/lib/api/queries.ts:193` returns `MOCK_HOMEPAGE`; Strapi fetch is commented out. `page.tsx` passes hardcoded bilingual hero copy and only passes CMS-shaped CTA fields; `HomeIndustrialSections.tsx` owns the main localized content and markup. The system map is intentionally hidden. The site identifies ND SYSTEM / Công ty TNHH Giải pháp Nguyễn Dương. Public URL from locale metadata: `https://nguyenduongtech.com/`; live page could not be accessed during preparation, so do not assert actual rendered or deployed state.

| Current order | Anchor | Offering and source evidence |
|---|---|---|
| 1 | `gioi-thieu` | Industrial System Integrator hero, OT hardware to IT APIs; Sfactory and TracePrint CTAs. `HomeHero.tsx`, `HeroMedia.tsx` |
| 2 | `sfactory` | APS planning, MES execution/OEE, WMS, QMS, AES maintenance/energy; `SFactoryFlowMap.tsx` |
| 3 | `traceprint` | barcode/QR, RFID EPC, DPM laser, OT integration and verification |
| 4 | `dich-vu-si` | core network/WLAN, Auto-ID, IPC/gateway, AGV/AMR, Edge Analytics/Data Lake, Andon/traceability |
| 5 | `nd-iot-platform` | ND IoT Edge Plug, on-prem Hub Enterprise, cloud Hub Smart Infra |
| 6 | `nd-smart-station` | Test, Binding, AI Vision and Warranty stations |
| 7 | `nd-ai-solutions` | AI Vision (PPE/AQC/OCR), AI Agent (process and dispatch), AI LLM (private knowledge, report analytics) |
| NEW | `nd-enterprise-ai` | Dedicated private knowledge and decision intelligence; link from #nd-ai-solutions |
| 8 | `thiet-bi-co-loi` | server, RFID/printers, AGV/robot, cameras and sensors |
| 9 | `doi-tac` | references, contextual customer/partner photos and links |
| 10 | `why-choose-us` | hardware, integration, support capabilities |
| 11 | `contact` | demo booking modal CTA |

### Findings on current AI section

`HomeIndustrialSections.tsx` lines 105–119 define AI categories; lines 333–371 render a four-image industry collage and three compact content rows. Existing text sizes often 8–13px. No dedicated self-host story, evidence inspector, analytics demonstration, decision workflow, or detailed business outcomes. Current disclaimer explicitly says industry photos do not prove AI deployment at pictured organizations; preserve it. Do not treat legacy `HomeSolutions.tsx` and `HomeCapabilities.tsx` as currently rendered homepage sections just because they exist.

### Current stack and integration owners

`frontend/package.json`: Next 15.4.11, React/ReactDOM ^19.0.0, TS ^5, Tailwind 3.4.19, next-intl ^4.13.0, GSAP ^3.15.0, @gsap/react ^2.1.2, framer-motion ^12.38.0, Three ^0.183.2, R3F ^9.5.0, Drei ^10.7.7, lucide-react ^1.8.0, Radix, Embla, Zod, React Hook Form. Strapi 5.40.0 as described in `.agent/homepage/TECH_STACK.md`. Existing `IndustrialProcessMotion.tsx` uses GSAP `useGSAP`, `ScrollTrigger`, scoped selectors and matchMedia. `PerformanceAnimation` uses CSS + intersection observer, mobile simplification. Reuse only as appropriate; test reduced motion rather than assume it works for all paths.

- `frontend/src/app/[locale]/page.tsx`: root composition; homepage metadata. Contains machine-specific asset-copy attempts using absolute `/Users/...` paths; do not rely on them or add new runtime asset copying. Separate existing portability issue from scope.
- `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`: section shell and most content. Extract only new feature, keep minimal diff here. No massive component rewrite.
- `frontend/src/components/omnisync/HomepageNavigation.tsx`: desktop compact/wide and mobile render; existing `#nd-ai-solutions` link. Extend to two AI sub-items or an accessible direct entry and preserve old link. Existing dropdown handles hover, keyboard focus, Escape and delayed close.
- `frontend/src/components/omnisync/Footer.tsx`: homepage-specific industrial footer; add link, no global dark footer redesign. Non-home footer has legacy Hanoi copy; unrelated issue to record, not fix without scope.
- `frontend/src/components/omnisync/HomepageInquiryModal.tsx`: browser event `nd-system:open-inquiry`; helper currently has no arguments; hash `#contact` and allowed `track` values `ready-made`, `custom-build`, `partnership`, `other`.
- `InquiryForm.tsx`: currently uses public Strapi URL and `NEXT_PUBLIC_STRAPI_API_TOKEN` in browser; inspect public token permissions and report any overbroad token risk, do not expose token value. Existing Strapi contact-inquiry enum supports only the four tracks. Reuse `custom-build` with optional project description context, or narrowly extend helper safely; no new enum/CMS schema unless explicitly approved. Do not claim form security merely because a modal works.
- `.agent/homepage/README.md` / `SHARED_UI.md` / `TECH_STACK.md` / `sections/custom-ai.md`: update brief, anchors/order, content ownership, media, accessibility and tests. New `sections/enterprise-ai.md` recommended.
- `ai-enterprices.md` describes older OMNISYNC transformation and previous dental template; its dark palette/product list and mock case studies are not current homepage requirements.

## Agent execution prompt

Record local HEAD, tree status, tracked files, existing tests and package lock manager; diff against baseline. Inspect actual header and locale messages, all anchors and CSS font aliases, local images and file sizes, existing next/image config, CSP and viewport behavior. Read relevant repo documentation, then run local app safely using existing environment instructions. Do not modify production config. Capture `before-home-vi/en-desktop.png`, `before-ai-vi/en-390.png`, menu and inquiry snapshots. Measure section height, viewport overflow, page network, baseline JS transfer and Lighthouse/lab metrics using consistent conditions. Confirm whether any new design in current checkout supersedes this audit. Produce a concise audit table: observed / issue / proposed action / regression risk / evidence. Use exact paths and commit in report. Gate: audit is complete when all target owners and interactions are confirmed; if runtime unavailable, mark visual baseline BLOCKED, not passed.
