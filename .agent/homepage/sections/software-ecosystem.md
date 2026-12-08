# Software Ecosystem (`software`)

## Purpose and audience

Help manufacturing, logistics, and construction buyers identify the relevant product family before entering the detailed capability sections.

## Content and implementation

- Source copy: `nd-system-2026 (1).html`, localized React data `softwareSuites` in `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`.
- The three rows summarize manufacturing software (APS/MES/WMS/QMS/AES), logistics operations (WMS/YMS/TMS/Fleet/e-POD), and ND-Site (Vision AI/IoT/site map).
- Manufacturing links to `#sfactory`; logistics links to IT–IoT integration; construction links to the AI use-case section.
- Hero primary CTA and the header Software link resolve to `#software`.

## Design and review constraints

- This is a routing overview; detailed capabilities remain in their existing sections.
- Flows are explanatory, not live telemetry. Keep the disclaimer visible.
- Preserve the light industrial palette and ruled layout; avoid three generic rounded cards.
- Keep all rows readable and free of horizontal page overflow at 320px and above.
