# Homepage 2026 Refresh — Implementation Plan

## Goal and constraints

Translate the supplied 2026 HTML copy into the existing localized Next.js homepage and present its manufacturing/software/AI story through one shared industrial scene. Keep the approved light ice-blue/white palette and navy/teal typography. Preserve the customer/partner section, established section anchors, navigation, form modal, contact controls, chat integration, and all unrelated work. Keep “Biến dữ liệu doanh nghiệp thành năng lực ra quyết định” unmounted while that section is unfinished.

The 3D scene is an explanatory illustration, not a customer facility, real digital twin, telemetry view, or operational integration. Semantic HTML remains the source of business content and calls to action.

## Sequential phases and completion gates

### Phase 0 — Repository and business review

- Read repository instructions, existing homepage/agent docs, section composition, package manifests, visual system, localized copy, the user-provided HTML, and current local worktree status.
- Preserve all pre-existing modified and untracked content. Do not merge, push, or deploy.
- Use the existing 52-site review at RESEARCH_52_SITES.md; avoid repeating the whole inventory. Pull forward applicable industrial and 2026 scroll-story patterns.
- Gate: content map, page ownership, palette, branch state, and responsive constraints recorded.

### Phase 1 — Visual concept

- Use the existing Stitch project and light industrial design system to inspect a full-width, sticky hero stage with one central industrial scene and compact semantic copy overlays.
- Compare generated frames with the actual website. Treat a broken or incomplete AI-generated frame as a draft, never acceptance evidence.
- Gate: existing website tokens and actual rendered model—not generated mockup markup—set the production target.

### Phase 2 — Original industrial scene

- Build a separate named scene in connected Blender without editing the existing office scene.
- Include CNC cells, operator station, conveyor and products, robot, TracePrint portal/sensors, AGV, warehouse rack, edge cabinet, and platform details.
- Export one compact GLB with stable actor node names and a matching static render. Keep the visitor-visible scene explicitly illustrative.
- Gate: review Blender render, verify GLB size/nodes, and return the original office scene as the active scene.

### Phase 3 — Shared web experience

- Make HomepageFactoryExperience.tsx own the hero only; render one R3F Canvas and one shared model in a sticky full-width stage, followed by the existing detailed solution sections in normal flow.
- Drive seven reversible chapter stops from the hero's normalized scroll range. A passive scroll listener owns progress; GSAP smooths the camera and animates authored robot joints, conveyor rollers/products, beacon, and AGV. Pause actor loops and rendering offscreen; preserve the current chapter when responsive dimensions change.
- Keep the opening hero copy and CTAs in an overlay, add concise bilingual copy for the other six stops, and retain links to the matching detail-section anchors.
- Preserve the header, business sections, customer/partner content, existing anchors, inquiry modal, contact actions, chat, and full-width CTA.
- Below 1280px, under reduced motion, or on WebGL/model failure, keep the sticky stage and chapter copy with the same-scene poster instead of mounting a hidden Canvas.
- Gate: both locales render; no new runtime dependency, backend endpoint, customer claim, or fake telemetry.

### Phase 4 — Preview and acceptance

- Run type-check, scoped ESLint, and production build. Preview VI and EN locally.
- Inspect the full-width scene/copy overlay and all seven scroll stops at 1440px; inspect 1280/1024/tablet/mobile widths, chapter retention on resize, reduced motion, static fallback, and browser console.
- Verify anchor buttons, modal/CTA, customer content, hidden Enterprise AI, responsive overflow, WebGL model request and animation states. Capture stills and a short QA recording; review actual rendered evidence and record limitations.
- Use HyperFrames only for deterministic QA evidence if it can capture the real page without changing product UI. Do not create a marketing video.
- Gate: document actual results and any unmet acceptance items in PROGRESS.md.

### Phase 5 — Release

- Keep local changes on the existing branch. No commit, merge, push, production build publication, or deployment without explicit authorization.

## Tool roles

- Stitch: layout exploration and design-system reference, not production-code authority.
- Blender MCP: original 3D scene authoring and review, leaving the existing office scene intact.
- GSAP / @gsap/react: scoped scene actor motion and reversible hero-scroll-derived camera progression.
- HyperFrames and Video Shotcraft: short evidence capture only if usable for actual QA; no promotional video scope.
- GitHub MCP: read-only repository/base-branch review; no remote writes.
- Playwright/Chrome browser: local production-preview checks, screenshots, and page-error review.

## Acceptance status

Track each phase in PROGRESS.md. Keep implementation status distinct from browser-verified acceptance; do not mark full acceptance while a required viewport or interaction remains unreviewed.
