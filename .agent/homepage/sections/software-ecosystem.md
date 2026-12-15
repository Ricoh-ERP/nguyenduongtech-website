# Software Ecosystem (software)

## Purpose and audience

Help manufacturing, logistics and construction buyers quickly map their operating work to the relevant ND product suite. The section is an explanatory capability walkthrough, not a live operations dashboard.

## Content source and business sequence

- The approved content source is nd-system-2026 (1).html, section #software.
- UI and bilingual capability data are owned by frontend/src/app/[locale]/components/SoftwareEcosystemShowcase.tsx.
- The section shell and localized heading are in frontend/src/app/[locale]/components/HomeIndustrialSections.tsx.
- Preserve the source sequence and essential capabilities:
  - Manufacturing (5): APS planning → ND-WMS Production/material issue and WIP → MES execution/OEE/Andon → QMS IQC/IPQC/OQC and serial/lot traceability → AES preventive maintenance and energy.
  - Logistics (5): WMS locations, RFID/PDA, Wave/Zone Picking and FIFO/FEFO → YMS yard/dock appointments → TMS routing, consolidation and 3PL dispatch → Fleet GPS/fuel/cold-chain IoT → e-POD, waybill OCR and freight reconciliation.
  - Construction (2): ND-Vision AI for PPE, hazard zones, incident detection and gate ANPR/FaceID → ND-IoT and 2D map for crane/load/wind/machine hours and BLE/RFID workforce location.
- Keep two-way API/ERP integration available for SAP, Oracle, Odoo and internal ERP.

## Layout, assets and interaction

- Three localized industry tabs control one shared experience. Logistics is the default. The industry title and intro stay above a full-bleed stage photo. The active detail sits at the top-right of the image; keep it compact and align its content right. Use a pale industrial color gradient that stays opaque behind the words and fades into the photo around the content instead of a wide solid card. On mobile keep it inside the image's top-right region without covering the whole scene.
- Each Manufacturing and Construction step selects its own locally served image; all five Manufacturing stages and both Construction stages have distinct photos. Logistics keeps a distinct photo for each of its five stages, with WMS showing coffee warehouse handling in Lâm Đồng. The full set now uses photographs captured in Vietnamese industrial, logistics and construction settings. Do not place stage counts, industry suite badges, photo captions or a second process label over the image.
- Keep only the active stage title, subtitle, concise “Khám phá / Explore” action and capability chips in the detail overlay. Do not place the acronym, a decorative icon, stage number, or general process status inside that overlay.
- A stage navigator below the image is keyboard-operable with arrows, Home and End. It uses original inline SVGs, acronyms and readable titles without square icon tiles or repeated stage numbers/counts. Animate the active SVG's meaningful part in a clean loop (schedule hand, material transfer, conveyor flow, inspection mark, equipment/vehicle movement, route scan, or map pulse); keep inactive SVGs still. Use GSAP through `useGSAP` and disable the loop for reduced-motion users. It contains five, five and two stages, respectively. On narrow viewports the stepper scrolls horizontally inside its own region; the page itself must not overflow.
- Original icon paths and their visual variants live in `frontend/src/app/[locale]/components/SoftwareStageIcon.tsx`; stage selection and GSAP lifecycle live in `SoftwareEcosystemShowcase.tsx`.
- The stepper progress rule and stage/detail transitions use GSAP with ScrollTrigger for the initial in-view reveal. The route is explanatory and is not connected to operational telemetry.
- Autoplay advances every 7 seconds only while the component is visible in the viewport, the document is visible, and reduced motion is not requested. User selection pauses the clock for 10 seconds, then resumes at the next stage. Hidden tab and offscreen states pause; reduced-motion users retain manual navigation with no automatic progression.
- Every photo is a locally served WebP in frontend/public/images/software-ecosystem/. See [image sources and license notes](../../../docs/homepage-2026-refresh/evidence/software-ecosystem-refresh/IMAGE_SOURCES.md). Photos are illustrative and do not depict ND customers, deployments, live data or endorsements.

## Navigation contracts

- Manufacturing → #sfactory
- Logistics → #nd-ai-solutions (OCR, inventory analysis, and dispatch use cases)
- Construction → #nd-ai-solutions
- The former IT–OT integration section has been removed; hardware/infrastructure navigation targets #thiet-bi-co-loi.
- The section id remains #software; homepage hero CTA and header Software link continue to target it.

## Design and review constraints

- Keep the existing light industrial visual system: ice-blue surfaces, navy text, restrained teal accents, strong real photography, slim square edges and minimal rounding.
- Do not restore a three-card industry grid or repeat the same ERP integration badge under each stage.
- Keep the core operational facts above while trimming repeated explanations. Do not imply that photos are customer case studies or that displayed data is live. The rendered panel has no photo disclaimer text or additional process caption.
- When changing stage imagery, the default industry, content sequence, section anchors, animation timing or breakpoint behavior, update the bilingual browser test and docs/homepage-2026-refresh/PROGRESS.md. The browser test asserts every step changes to a distinct locally served image.

## Verification

Run from frontend/:

- npm run type-check
- npx eslint 'src/app/[locale]/components/SoftwareEcosystemShowcase.tsx' 'src/app/[locale]/components/HomeIndustrialSections.tsx' tests/software-ecosystem-browser.mjs
- NEXT_DIST_DIR=.next-software-ecosystem-refresh npm run build
- With local production preview at port 3430: SOFTWARE_ECOSYSTEM_URL=http://127.0.0.1:3430 npm run test:software-ecosystem:browser

Browser evidence belongs in docs/homepage-2026-refresh/evidence/software-ecosystem-refresh/.

Production deployment is handled by `./scripts/deploy-production.sh`; see `AGENT_SKILL.md` for rollback and health-check behavior.
