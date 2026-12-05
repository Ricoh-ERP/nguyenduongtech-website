# Repository and homepage audit

Audit date: 2026-12-04

Baseline commit: `a3e7d023e59257024e843f8f1d5cbf86ad5bcfb5`

Implementation branch: `feat/nd-enterprise-ai-homepage`

## Repository instructions and state

- Read `AGENT_SKILL.md`, `.agent/README.md`, `.agent/homepage/README.md`, `.agent/homepage/TECH_STACK.md`, `.agent/homepage/SHARED_UI.md`, and `.agent/homepage/sections/custom-ai.md`. No `AGENTS.md` was found under the repository parent.
- The supplied `docs/nd-enterprise-ai-prompts/` and `frontend/.next-homepage-rework-stale/` were untracked at discovery. They are user-provided prompt material and generated cache respectively; preserve both and do not include the cache in feature changes.
- `http://127.0.0.1:3001/vi` is Memgraph Lab (HTTP 200), not this website. The website runtime responds at `http://100.109.54.207:18443/vi` with Next.js headers and the ND SYSTEM homepage. A direct browser tool initially failed because Chrome was absent at `/opt/google/chrome/chrome`; Playwright 1.64.1 is already present in the workspace root and its Chromium browser was installed into the user cache for local visual inspection, without changing package manifests.

## Actual homepage owners and order

`frontend/src/app/[locale]/page.tsx` composes the home route and localized metadata. `HomeIndustrialSections.tsx` owns the localized industrial sections, wrapped by `IndustrialProcessMotion.tsx`. Current anchors in order are `gioi-thieu`, `sfactory`, `traceprint`, `dich-vu-si`, `nd-iot-platform`, `nd-smart-station`, `nd-ai-solutions`, `thiet-bi-co-loi`, `doi-tac`, and `why-choose-us`; `DemoBookingCTA` exposes `contact` afterward. SYSTEM MAP remains intentionally hidden.

The existing AI section contains Vision, Agent, and LLM examples with a four-image Vietnam industry context grid and disclaimer that imagery does not prove deployment at pictured organizations. It has no knowledge citations, computed analytics, strategy evidence workflow, or private-deployment explanation. Preserve all three AI groups, their image disclaimer, and existing surrounding sections.

## Shared integration points

- `HomepageNavigation.tsx` owns desktop wide/compact and mobile section navigation. Existing AI navigation targets `#nd-ai-solutions`; current accessible dropdown behavior includes pointer, focus, delayed close, Escape, and focus return.
- `Footer.tsx` branches between an industrial light homepage footer and a legacy non-home footer. Add the feature link only to the homepage branch.
- `HomepageInquiryModal.tsx` receives `nd-system:open-inquiry` and opens from `#contact`; valid `track` values include `custom-build`. `InquiryForm.tsx` currently initializes its selected type only at mount; the feature must safely update the selection when an opening event supplies a track without altering entered fields.
- `getHomepage()` returns mock homepage data. No CMS migration is needed. The top-level metadata already centers manufacturing digitalization and mentions AI transformation.

## Stack, assets, and visual system

- Frontend: Next.js 15.4.11, React 19, TypeScript 5, Tailwind 3.4.19, `next-intl` 4.13.x.
- Existing UI/motion: GSAP 3.15.0, `@gsap/react` 2.1.2, Framer Motion 12.38.x, Lucide 1.8.0, Radix Dialog 1.1.15. Use existing packages only.
- Use the established light industrial palette (navy `#102a43`, blue `#173a54`, teal `#087e89`, cyan `#168eae`, pale blue/white surfaces), existing frame widths, Inter/JetBrains Mono, and restrained 2–6px corner treatment. Do not change global theme or approved desktop areas.
- Relevant local illustrative assets include `industries/server-infrastructure.webp`, `industries/ot-integration.webp`, and `sfactory/smart-factory-floor.webp`. The new feature can use original inline SVG instead; do not reuse partner images as AI case studies.
- No frontend test script or direct frontend Playwright dependency is present. Node 22.22.0 and workspace-root Playwright 1.64.1 are available. Keep test tooling out of the frontend runtime bundle.

## Baseline evidence

The local Next.js route returned HTTP 200 during discovery. Before-change screenshots were then captured from that runtime for both locales at 1440, 1024, 390, and 320px, including the current Custom AI section and full homepage at 1440px. The reviewed files are in `docs/nd-enterprise-ai/evidence/before/` (`vi-ai-*`, `en-ai-*`, `vi-home-1440-full.jpg`, `en-home-1440-full.jpg`). At the tested widths, the existing route had no horizontal overflow. The capture shows the current AI Vision/Agent/LLM cards with Vietnam industry-context imagery and the fixed contact rail; the new Enterprise AI workbench was absent as expected. Baseline and after captures are compared in `PROGRESS.md`.

The live discovery runtime is read-only and was not changed. All feature implementation/browser evidence is built and served locally on a dedicated development port; no production or shared runtime deployment was performed.
