# 10 — Sources, research references and decisions

## Repository audit sources

Retrieved through authorized GitHub connector on 2026-12-04, private repository `Ricoh-ERP/nguyenduongtech-website`, default `main`, head `a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5`. Read-only audit; no commits, branch, issue or PR created. Source links are for authorized repo users. Runtime, screenshots, asset pixels/licenses, npm install, build, QA and live deployment not verified during preparation. Public site `https://nguyenduongtech.com/vi` not accessible via research browser. Baseline local render mandatory.

- [Homepage composition](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/src/app/%5Blocale%5D/page.tsx)
- [HomeIndustrialSections (capabilities and actual AI section)](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/src/app/%5Blocale%5D/components/HomeIndustrialSections.tsx#L333-L371)
- [Homepage navigation](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/src/components/omnisync/HomepageNavigation.tsx)
- [Homepage inquiry modal](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/src/components/omnisync/HomepageInquiryModal.tsx) and [inquiry form](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/src/components/omnisync/InquiryForm.tsx)
- [Footer](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/src/components/omnisync/Footer.tsx)
- [Frontend manifest](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/package.json)
- [Mock getHomepage](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/frontend/src/lib/api/queries.ts#L193)
- [Homepage work guide](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/AGENT_SKILL.md), [.agent homepage map](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/.agent/homepage/README.md), [stack](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/.agent/homepage/TECH_STACK.md), [shared UI](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/.agent/homepage/SHARED_UI.md), [AI brief](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/.agent/homepage/sections/custom-ai.md)
- [Legacy AI transformation prompt](https://github.com/Ricoh-ERP/nguyenduongtech-website/blob/main/ai-enterprices.md) — historical, not current source of truth.

For reproducibility replace `/blob/main/` with `/blob/a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5/` when comparing audit snapshot. Verify latest HEAD locally; do not blindly restore audited code over current changes.

## Upstream research

Reviewed public docs/repositories 2026-12-04. No source code imported; proposed designs are original. Check exact licensed release and dependency compatibility when implementing.

| Topic | Source |
|---|---|
| GSAP, ScrollTrigger, React integration | https://github.com/greensock/GSAP ; https://gsap.com/docs/v3/Plugins/ScrollTrigger/ ; https://gsap.com/standard-license |
| Motion library | https://github.com/motiondivision/motion |
| Magic UI Animated Beam and license | https://v3.magicui.design/docs/components/animated-beam ; https://github.com/magicuidesign/magicui/blob/main/LICENSE.md |
| Interactive topology | https://github.com/xyflow/xyflow/tree/main/packages/react |
| SVG analytics | https://github.com/recharts/recharts ; https://recharts.github.io/ |
| Accessible component reference | https://github.com/shadcn-ui/ui |
| Motion primitives | https://github.com/ibelick/motion-primitives |
| Icons | https://github.com/lucide-icons/lucide |
| Browser/a11y QA | https://github.com/microsoft/playwright ; https://github.com/dequelabs/axe-core |
| RAG risk controls | https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html |
| Document access control | https://learn.microsoft.com/azure/search/search-document-level-access-overview |
| Document parsing | https://github.com/docling-project/docling |
| Vector search | https://github.com/pgvector/pgvector ; https://github.com/qdrant/qdrant |
| Model serving | https://github.com/vllm-project/vllm ; https://github.com/ollama/ollama (candidate, current details to verify) |

## Decisions and assumptions requiring review

| Decision | Rationale / status |
|---|---|
| Name ND Enterprise AI | Working commercial descriptor only; owner to approve |
| New adjacent anchor rather than replacing existing AI | Preserves Vision/Agent/LLM scope; new business offering distinct, backward-compatible |
| Marketing section and deterministic synthetic demo only | User asked to implement website information area; actual RAG platform is separate project. No claim that demo is a real AI backend. |
| VI/EN localized text and English agent prompts | Existing localized route; preserve style and allow Codex execution |
| Reuse GSAP, Motion and Lucide | Already in manifest; no unnecessary runtime library; optional chart package only after measurement |
| Original SVG and limited optional photos | More truthful and efficient than a generic AI hero or heavy WebGL; final asset production/licensing pending |
| `custom-build` inquiry track | Current enum accepts only ready-made/custom-build/partnership/other; avoid CMS migration |
| No pricing, partner deployment or performance metrics | No approved evidence supplied; sample values labeled synthetic |
| No dedicated solution detail route in first pass | Keeps scope focused and existing homepage navigation intact; revisit if stakeholder wants SEO/long-form service page |
| No production release | User requested prompt folder/strategy; code implementation, runtime tests and release remain for local Codex; UAT and brand approval outstanding |

No customer data, real sales data, proprietary documents or secrets included. Existing repo issues observed: mock homepage CMS, absolute workstation paths for asset copying, stale OMNISYNC/dental docs and components, possible public Strapi token scope issue requiring verification; not part of scoped refactor unless owner approves. Do not treat source reading as proof of a runtime defect or security breach. For actual AI service, need customer discovery, permission matrix, model/hardware benchmark, data lifecycle, acceptance tests and hosting approval.
