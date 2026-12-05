# ND Enterprise AI asset manifest

All feature illustrations are authored as inline SVG in the website source. No remote image, stock image, customer logo, generated raster, or copied external SVG is used by this feature.

| Asset | Source | License/rights | Purpose and accessibility |
|---|---|---|---|
| Enterprise data-flow topology (desktop + compact mobile arrangement) | Original React SVG component in `frontend/src/app/[locale]/components/enterprise-ai/EnterpriseDataFlow.tsx` | Original work in this repository; no third-party paths | Illustrates separate document retrieval and structured metrics paths with a governance rail; contains localized labels, SVG title/description, and a readable HTML summary |
| Private deployment topology | Original React SVG component in `frontend/src/app/[locale]/components/enterprise-ai/PrivateDeployment.tsx` | Original work in this repository; no third-party paths | Changes boundary and approved egress description for on-premise, private cloud, or hybrid; includes localized labels and an HTML explanation |
| Synthetic analytics chart | Original SVG chart rendered from the local fixture and deterministic metric functions | Original code in this repository | Labels units, period, series, and selected month; accompanied by an accessible table |

SVG viewBoxes, rendered sizes, and final alt/accessibility behavior are verified in the feature QA record after implementation. The fixture is synthetic and bundled only as static demo data; no real document or visitor input is collected.
