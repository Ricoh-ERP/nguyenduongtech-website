# Homepage 2026 Content Map

## Source and guardrails

- Content source: the user-provided, untracked `nd-system-2026 (1).html` in the repository root. Do not edit or replace that source file.
- Rendering target: the existing Next.js App Router homepage at `frontend/src/app/[locale]/page.tsx`, with current components in `frontend/src/app/[locale]/components/`.
- Copy should be transferred from the HTML's VI/EN dictionary into localized React data. Do not copy its Tailwind CDN, inline event handlers, or embedded browser scripts.
- Preserve the light industrial palette and readable copy. The current cinematic photos are AI-generated illustrations, not live factory data or verified customer sites.

## Agreed information architecture

| Chapter | 2026 HTML source | Existing homepage content to map in | Treatment |
|---|---|---|---|
| 1. Factory systems | Hero and `software` | SFactory APS/WMS/MES/QMS/AES; Smart Workstation | Hero copy follows the HTML. A three-vertical software overview routes to manufacturing, logistics, or construction. One shared photo stage opens on the connected factory; SFactory details remain in the normal page flow. |
| 2. Build to fit | `custom-software` | ND-Build Studio custom software | The section now follows the supplied 2026 HTML's four propositions: AI-accelerated SDLC, cost focus, reuse of ND-IoT/AI/ERP cores, and controlled build-to-deploy. It preserves the source's 40–60% and 2–4 week claim per the user's instruction. |
| 3. AI in workflows | `ai-solutions` | Existing custom AI Vision/Agent/LLM use cases | Existing use cases remain and are aligned to manufacturing/logistics; three localized AI deployment pathways are added. The control-center photograph is illustrative and does not imply a live AI service. |
| 4. Connected operations | `traceprint`, `nd-smart-station`, `thiet-bi-co-loi` | TracePrint, modular workstations, and compact deployment equipment; logistics details in `software` | Keep identification/marking detail and the four equipment categories. The standalone IT–OT–ND-IoT integration section is retired. The Logistics tab carries five WMS/YMS/TMS/Fleet/e-POD stages from the HTML. |
| 5. Customers and partners | `clients` | Current featured customer/partner logos and imagery | Preserve the existing customer/partner section and verified content. The story closes on the connected factory ecosystem. |
| 6. Delivery confidence and CTA | HTML trust pillars and existing `why-choose-us` / `contact` | Current capabilities, demo booking modal, form routing | Keep existing inquiry modal and tracking contract; use the HTML trust content where it does not duplicate verified current claims. |

## Existing section disposition

- `#sfactory`, `#traceprint`, `#nd-smart-station`, `#nd-ai-solutions`, `#thiet-bi-co-loi`, `#doi-tac`, `#why-choose-us`, and `#contact` are the active navigation anchors. The former `#dich-vu-si` and `#nd-iot-platform` anchors are retired.
- Keep the current customer/partner content as requested.
- Do not render `EnterpriseAISection` / “Biến dữ liệu doanh nghiệp thành năng lực ra quyết định” while it is unfinished. Keep its source component separate for later work; do not mix it into the cinematic story.
- Keep shared header, language selection, contact modal, floating contact, and chat behavior unchanged.

## Seven-chapter cinematic image mapping

1. **Connected factory / overview:** Master Image. Keep the existing hero headline, description, and two CTA destinations.
2. **Production operations:** 03-manufacturing. Focus the industrial robot, CNC work cell, and product movement.
3. **Software around workflows:** 02-factory-interior. Keep the operator and work cell visible while introducing the existing workflow copy.
4. **Traceability at the line:** 05-print-station. Focus the operator, printer, and label applied to the package.
5. **IT · IoT · equipment:** 04-warehouse. Frame the forklift/AGV, conveyor, racks, and operator.
6. **AI in business workflows:** 06-control-center. Focus the operations team, dashboards, and visible factory beyond.
7. **Delivery with partners:** 07-connected-ecosystem. Close on the integrated floor and operations center.

01-factory-exterior.png is omitted from this sequence because the master image is the chosen opening overview and the six remaining frames better support the current chapter content. Use restrained per-scene focal points, responsive mobile crops, and no more than 12% zoom. Transitions derive from one reversible GSAP ScrollTrigger timeline; chapter copy and controls remain semantic HTML.

## Current implementation status

- HomeHero and HomeIndustrialSections retain their existing content and route order. CinematicFactoryExperience now mounts the full-width photo story; HomepageFactoryExperience remains unmounted as a recoverable Blender/R3F baseline.
- The Enterprise AI component remains in source but is not mounted on the homepage; its homepage navigation/footer/card entry points were removed.
- The supplied HTML's software vertical overview and ND-Build Studio workflow are represented in localized React sections; three AI deployment pathways were added.
- The `software` section defaults to an accessible Logistics tab with five detailed stages from the supplied HTML; manufacturing and construction stay concise summary tabs. See `SoftwareEcosystemShowcase.tsx`.
- The former IT–IoT and ND-IoT blocks are no longer mounted. The embedded AI section at `#nd-ai-solutions` occupies the former integration section's position; connectivity hardware remains discoverable under `#thiet-bi-co-loi`.
- The original Blender GLB and poster remain available under frontend/public/ for the preserved recovery baseline. Current chapter photos are under frontend/public/images/cinematic/.
- Current QA evidence and limitations are in `PROGRESS.md`; the 52-site research remains in `RESEARCH_52_SITES.md`.
