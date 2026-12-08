# Homepage 2026 Content Map

## Source and guardrails

- Content source: the user-provided, untracked `nd-system-2026 (1).html` in the repository root. Do not edit or replace that source file.
- Rendering target: the existing Next.js App Router homepage at `frontend/src/app/[locale]/page.tsx`, with current components in `frontend/src/app/[locale]/components/`.
- Copy should be transferred from the HTML's VI/EN dictionary into localized React data. Do not copy its Tailwind CDN, inline event handlers, or embedded browser scripts.
- Preserve the light industrial palette and readable copy. The future 3D scene is an illustrative presentation, not live factory data.

## Agreed information architecture

| Chapter | 2026 HTML source | Existing homepage content to map in | Treatment |
|---|---|---|---|
| 1. Factory systems | Hero and `software` | SFactory APS/WMS/MES/QMS/AES; Smart Workstation | Hero copy follows the HTML. A three-vertical software overview routes to manufacturing, logistics, or construction. One shared Blender scene opens on the CNC/robot cell; SFactory focuses the same scene on the machine station. |
| 2. Build to fit | `custom-software` | Existing development/integration capabilities where relevant | ND-Build Studio has a localized four-stage workflow based on the HTML: discovery, specification/prototype, governed development, integration/delivery. No performance claims are added. |
| 3. AI in workflows | `ai-solutions` | Existing custom AI Vision/Agent/LLM use cases | Existing use cases remain and are aligned to manufacturing/logistics; three localized AI deployment pathways are added. The scene frames the edge gateway as an illustrative compute layer, not a live AI service. |
| 4. Connected operations | `iot-integration` | ND-IoT tiers, IT–IoT services, TracePrint, core equipment | The shared camera moves through the marking portal, edge cabinet, and AGV/warehouse area as the existing section anchors scroll. |
| 5. Customers and partners | `clients` | Current featured customer/partner logos and imagery | Preserve the existing customer/partner section and verified content. The story camera returns to the full factory overview. |
| 6. Delivery confidence and CTA | HTML trust pillars and existing `why-choose-us` / `contact` | Current capabilities, demo booking modal, form routing | Keep existing inquiry modal and tracking contract; use the HTML trust content where it does not duplicate verified current claims. |

## Existing section disposition

- `#sfactory`, `#traceprint`, `#dich-vu-si`, `#nd-iot-platform`, `#nd-smart-station`, `#nd-ai-solutions`, `#thiet-bi-co-loi`, `#doi-tac`, `#why-choose-us`, and `#contact` remain stable navigation anchors. The redesigned narrative may group these anchors within larger scroll chapters.
- Keep the current customer/partner content as requested.
- Do not render `EnterpriseAISection` / “Biến dữ liệu doanh nghiệp thành năng lực ra quyết định” while it is unfinished. Keep its source component separate for later work; do not mix it into the 3D story.
- Keep shared header, language selection, contact modal, floating contact, and chat behavior unchanged.

## Scroll story mapping for the shared 3D scene

1. **Orientation:** the camera opens on the CNC/robot production cell; hero copy and existing CTAs stay in HTML.
2. **Business software:** the camera moves to the primary CNC station; HTML explains the 2026 vertical software offer and existing SFactory modules.
3. **Custom build:** camera follows the information path from a specific workflow to a custom software/system module.
4. **AI:** a business process is shown receiving AI assistance/vision analysis, without invented metrics or artificial real-time telemetry.
5. **IT–IoT and traceability:** camera follows a product through identification/marking and edge data collection toward the platform layer.
6. **Equipment and delivery:** show the edge gateway and AGV, then return to the full factory view for current partner/customer evidence. The booking CTA remains in the existing full-width section after the story rail.

Scroll transitions must reverse cleanly. Scene state is derived from a single chapter/progress source; section copy and controls remain available if WebGL is unavailable.

## Current implementation status

- `HomeHero` and `HomeIndustrialSections` sit inside `HomepageFactoryExperience`; a single desktop Canvas follows seven story chapters.
- The Enterprise AI component remains in source but is not mounted on the homepage; its homepage navigation/footer/card entry points were removed.
- The supplied HTML's software vertical overview and ND-Build Studio workflow are represented in localized React sections; three AI deployment pathways were added.
- The original Blender GLB and same-scene poster are in `frontend/public/models/` and `frontend/public/hero/`. Its authored geometry and node contract are recorded in `frontend/public/models/asset-manifest.json`.
- Current QA evidence and limitations are in `PROGRESS.md`; the 52-site research remains in `RESEARCH_52_SITES.md`.
