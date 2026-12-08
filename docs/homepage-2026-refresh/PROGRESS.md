# Homepage 2026 Refresh — Progress

## Status

**Implemented, verified locally, and deployed to production on 2026-12-08.** The 2026 content refresh and integrated factory scroll story are live at `https://nguyenduongtech.com`. The frontend container is healthy. Browser, build, asset, responsive, fallback, motion, and production smoke checks pass; the measured production caveats are an existing blocked Cloudflare Insights script under the current CSP and the existing chat socket DNS failure.

## Repository baseline and preservation

- Branch: `main`; local HEAD at start: `0e5d027c5e4451da0d5cc7b2ada0633f91ba9db2` (local branch was ahead of origin at inspection).
- The supplied, untracked `nd-system-2026 (1).html` remains unchanged and was used as the content source.
- Existing unrelated dirty and untracked work—including Enterprise AI geometry evidence and `.next-homepage-rework-stale/`—was preserved. No cleanup or reset was run.
- No merge, push, or commit was performed. Production was built from the current worktree and rolled out through the active frontend Compose service after explicit deployment authorization.

## Business, content, and design findings

- Read repository and homepage instructions, section ownership docs, localized homepage composition, navigation, inquiry modal, chat, assets, dependencies, current UI, and the source HTML before implementation.
- The site direction remains a light industrial interface: ice-blue and cool-white surfaces, navy text, teal/cyan actions, fine structural rules, and restrained radius. The scene is a visual guide to the service story, not customer telemetry.
- `.agent/homepage/UI_DESIGN_SYSTEM.md` records the visual system and responsive/scene rules. `.agent/homepage/README.md`, `TECH_STACK.md`, and section briefs describe ownership and implementation conventions.
- `CONTENT_MAP.md` maps supplied copy to existing homepage sections and anchors. `RESEARCH_52_SITES.md` records a 52-site review: 46 homepages opened directly and six reviewed through secondary company/source profiles where direct access was unavailable, including current industrial and 2026 visual patterns.
- Updated the bilingual hero's left copy from the supplied source while keeping the existing hero background/video. The 2026 software vertical and ND-Build Studio content are represented in localized React sections. Existing customer/partner content and links remain.
- “Biến dữ liệu doanh nghiệp thành năng lực ra quyết định” / Enterprise AI remains unmounted while unfinished; its source is retained separately.
- Shared navigation, contact controls, inquiry modal, chat, and established section anchors were preserved. No backend/API or production telemetry was introduced.
- Stitch project `10091345789481301825` supplied a layout concept and design tokens; the concept was checked against the rendered implementation and is not treated as production code.

## Factory experience implementation

- Added one original Blender-authored industrial GLB at `frontend/public/models/nd-system-factory.glb` (about 3.1 MB, 348 meshes), a matching static poster at `frontend/public/hero/nd-system-factory-poster.webp` (about 55 KB), and `frontend/public/models/asset-manifest.json` with the asset/node contract. The existing office Blender scene was left unchanged.
- `HomepageFactoryExperience.tsx` wraps existing semantic homepage content in a single shared React Three Fiber Canvas on desktop. One model follows seven business chapters: connected factory, operations, workflow software, traceability, IT/IoT, AI workflows, and delivery/customer evidence.
- `factory-story-config.ts` owns chapter focus names and the ordered heading/anchor map. The browser test confirms the GLTFLoader runtime names in the shipped GLB.
- `@gsap/react` and GSAP animate robot joints, AGV movement, product flow, conveyor rollers, and beacons. The camera is smoothed from the same progress value as the active chapter. Scene rendering and actor timelines pause when its rail is offscreen.
- Chapter navigation aligns the first section heading to the viewport center. A passive scroll listener, resize listener, and ResizeObserver own geometry. Browser QA found that refreshing ScrollTrigger during smooth navigation injected competing scroll operations; the factory story no longer uses ScrollTrigger for scroll geometry. Existing GSAP/ScrollTrigger usage elsewhere in the homepage is unchanged.
- One desktop Canvas mounts at widths `>=1280px`; the server-rendered poster and ordinary semantic content are used below that breakpoint, for reduced motion, without JavaScript, and when WebGL/model loading fails. Chapter controls are keyboard-operable buttons and expose the active step with `aria-current`.

## Verification and measured results

- `cd frontend && npm run type-check` — passed.
- `cd frontend && npx eslint 'src/app/[locale]/components/HomepageFactoryExperience.tsx' 'src/app/[locale]/components/factory-story-config.ts' tests/homepage-factory-assets.test.mjs tests/homepage-factory-browser.mjs` — passed.
- `cd frontend && npm run test:homepage-factory` — 3/3 asset/configuration tests passed (node emits a non-failing module-type warning for the TypeScript fixture import).
- `cd frontend && npm run build` — passed. Next.js reports the existing multiple-lockfile and stale `caniuse-lite` notices; production compilation and static generation complete.
- `HOMEPAGE_FACTORY_URL=http://127.0.0.1:3424 npm run test:homepage-factory:browser` — latest production-browser run is recorded in `evidence/factory-story-browser-report.json`: 25/25 checks passed, zero uncaught page errors, zero console errors, and zero factory application errors. An earlier run did log an intermittent DNS failure from the existing `wss://neurosus.com/socket.io/` chat client; it did not recur in the final run and was not changed here.
- Browser checks cover VI and EN desktop at 1440px, chapter navigation through all seven anchors, heading/active-label alignment, observable canvas motion over 2.2 seconds, camera framing change on the same Canvas, desktop → tablet → desktop resize, and no horizontal overflow at 1280, 1279, 1024, 820, 768, 720, 430, 390, 360, and 320px. The 1280px desktop threshold and 1279px poster fallback were both verified.
- No-JavaScript poster and reduced-motion static scene checks passed. The GLB request returned successfully and the browser created WebGL2.
- Separate local interaction smoke: the homepage “Đăng ký ngay” CTA opens the Radix “Yêu Cầu Giải Pháp AI” dialog with no page errors; screenshot and JSON are in `evidence/factory-story-final/contact-modal-vi.png` and `contact-modal-smoke.json`.
- Independent read-only QA reviewed the report and VI desktop, chapter 2, chapter 7, and 430px screenshots. QA found no apparent clipping and confirmed visual consistency with the light industrial theme.
- Chapter 1 is at the top of the document; the first heading cannot be centered because scroll position is clamped to `0`. The test checks that the heading is visible and page remains at the top. At a desktop-to-tablet resize, scroll position is preserved while active chapter recalculates from the new viewport center (chapter 7→6); restoring desktop returns the chapter to 7. This is the intended single-source position mapping, not a retained manual selection.
- The actual Chromium interaction recording was compressed and checked with HyperFrames `measure probe`: H.264 MP4, 1280×800, 24 fps, 9.292 sec, 223 frames, about 520 KB, no audio.
- Local production preview: `http://127.0.0.1:3424/vi` and `/en` (server remains active for review).

### Evidence

- Main browser report: `evidence/factory-story-browser-report.json`.
- Final desktop/chapter/responsive/fallback stills and motion-frame comparisons: `evidence/factory-story-final/`.
- Short browser review clip: `evidence/video/factory-story-final-review.mp4`; captured from the actual local production page, with navigation through chapters 2, 4, and 7. HyperFrames probe output is recorded in `evidence/video/hyperframes-probe.json`.
- Earlier content evidence: `evidence/homepage-vi-desktop.png`, `homepage-en-desktop.png`, `homepage-vi-mobile.png`, `software-vi-desktop.png`, `build-studio-vi-desktop.png`, `build-studio-vi-mobile-viewport.png`, `custom-ai-vi-desktop.png`, and `customers-partners-vi-desktop.png`.

## Limitations and release gate

- The Blender scene is an authored visual illustration, not a connected digital twin, live machine integration, or production data display. The GLB is in the repository; the editable Blender project file is not part of this delivery.
- QA used a production-mode local preview with SwiftShader WebGL2. It does not characterize physical GPU performance or a production CDN/network. Browser zoom at 200% was not separately verified.
- At widths below 1280px the interactive Canvas is intentionally replaced by the poster; the content remains available in the page flow.
- No merge, push, or commit was performed. The preview process at port `3424` is left running for local review.

## Production deployment — 2026-12-08

- Target: `https://nguyenduongtech.com`. The active Compose project is `nd-system-website` and the active source of production configuration is `docker-compose.yml` with the existing `.env`; the stale `docker-compose.prod.yml` and `.env.production` were not used.
- Built and recreated only the `frontend` service with `docker compose --env-file .env build frontend` and `docker compose --env-file .env up -d --no-deps --pull never frontend`. CMS and Postgres remained healthy and were not restarted.
- Frontend container `ai_enterprise_frontend` is healthy on the existing binding. Deployed image ID: `sha256:4b530bb847b739b9d9683ec16ada20d82aa62b3aebe793b9999af626742491a1`.
- Rollback image tag retained: `vanhoadotbui2628/ai_enterprise_frontend:rollback-homepage-20261208` (previous image ID `sha256:afac2de9b2b3b9b8733354859aa46a2bde291625c8fbd463c03de42f2ee5a8fe`).
- Live endpoint checks: `/vi` 200, `/en` 200, `/models/nd-system-factory.glb` 200 (`model/gltf-binary`, 3,168,504 bytes), and `/hero/nd-system-factory-poster.webp` 200 (`image/webp`, 55,188 bytes).
- Production Chromium smoke passed at desktop 1440px and mobile 430px: one desktop canvas with WebGL2, expected hero, GLB request 200; mobile uses poster with no canvas and has no horizontal overflow; chapter navigation works; no uncaught page errors. Report: `evidence/production-final/smoke-report.json`; screenshots: `evidence/production-final/`.
- One console warning remains: `static.cloudflareinsights.com` is blocked by the site CSP. This is an external analytics beacon and did not affect homepage rendering or the 3D experience. No page errors were observed.
- Docker emitted existing stale `caniuse-lite` and npm audit notices (22 findings: 11 moderate, 9 high, 2 critical); dependencies were not changed as part of this deployment.
- Added `.next-homepage-rework-stale/` to `frontend/.dockerignore` to keep an unrelated 489 MB stale workspace directory out of the build context; the directory itself was preserved. This made the build context approximately 29.53 KB.
- Deployment was built directly from the current worktree. No commit, merge, push, or deployment of CMS/database services was performed.

## Integrated hero scroll-story follow-up — 2026-12-08

This follow-up implements the requested direction to make the factory model part of the hero's scroll narrative rather than a separate right-side 3D area. It was first verified locally, then deployed to the active frontend runtime after the user requested a runtime build. Existing homepage sections remain outside the pinned story and keep their established anchors and behavior.

- `HomepageFactoryExperience.tsx` owns one full-width sticky stage over seven hero scroll stops. Page scroll selects the camera and copy chapter; GSAP smooths the camera and animates the existing robot, AGV, cartons, rollers, and beacons. The hero intro keeps its approved bilingual copy, CTAs, and destinations; six short chapter summaries link to existing business sections.
- The hero uses one desktop Canvas at widths `>=1280px`. Narrow screens, reduced motion, no-JS, and WebGL/model failure retain the same chapter copy and static fallback without measuring or mounting a hidden Canvas.
- A browser screenshot review found the original poster's opaque gray backdrop and a chapter panel that filled excess height on phones. The fallback now uses `/hero/nd-system-factory-poster-cutout.webp` (113,958 bytes), a transparent-background edit of the same Blender render. Chapter surface styling now wraps only the text, removing the oversized blank part of the panel.
- Updated the model manifest and homepage hero/design-system docs to match the implemented poster asset and layout ownership.

### Local verification

- `cd frontend && npm run type-check` — passed after the final layout and asset changes.
- `cd frontend && npx eslint 'src/app/[locale]/components/HomeHero.tsx' 'src/app/[locale]/components/HomepageFactoryExperience.tsx' 'src/app/[locale]/components/factory-story-config.ts' tests/homepage-factory-assets.test.mjs tests/homepage-factory-browser.mjs` — passed.
- `cd frontend && npm run test:homepage-factory` — 4/4 poster alpha/manifest, GLB, actor, and bilingual anchor tests passed.
- `cd frontend && npm run build` — production build passed. Existing notices remain: root and frontend lockfiles are both present, and `caniuse-lite` data is old.
- `HOMEPAGE_FACTORY_URL=http://127.0.0.1:3425 npm run test:homepage-factory:browser` — 28/28 checks passed on Chromium 156 / SwiftShader WebGL2; 0 uncaught page errors and 0 application console errors. The two console errors are the existing chat socket's `wss://neurosus.com/socket.io/` DNS failure and its connection-closed follow-up; chat configuration was outside this hero change.
- Browser coverage includes VI/EN, the 1440px WebGL stage and visible actor motion, all seven chapter stops, reverse navigation and keyboard activation, responsive widths 1280/1279/1024/820/768/720/430/390/360/320px, desktop↔tablet state retention, no-JS fallback, and reduced motion. The GLB is only mounted on desktop widths `>=1280px`.
- Evidence report: [browser report](evidence/factory-story-hero-scroll-browser-report.json). Still images: [Vietnamese desktop overview](evidence/factory-story-hero-scroll-final/overview-vi-1440.png), [chapter 2](evidence/factory-story-hero-scroll-final/chapter-02-vi.png), [430px mobile chapter](evidence/factory-story-hero-scroll-final/responsive-430.png), and [320px mobile](evidence/factory-story-hero-scroll-final/responsive-320.png). Browser recording: [scroll-story WebM](evidence/video/page%4058ff1f93e620dc00aaf3e444b52e09ad.webm).
- Post-build local smoke at 430px verified `/vi` title, poster load (200), no Canvas at mobile width, no horizontal overflow, and no page errors; screenshot: [mobile overview](evidence/factory-story-hero-scroll-final/overview-mobile-430.png).
- The prior 200% browser-zoom check was not repeated for this follow-up. A physical-device GPU performance pass was not run; the browser suite used SwiftShader.

### Local preview status

- Local production preview remains available at `http://127.0.0.1:3425/vi` and `/en`; the existing preview on port `3424` was not touched.
- No commit, push, or merge was performed for this follow-up.

## Runtime rebuild and production smoke — 2026-12-08

- Built with `docker compose --env-file .env build frontend`; the frontend image completed successfully. Build output included the existing multiple-lockfile and stale `caniuse-lite` notices.
- Retained the previous image as `vanhoadotbui2628/ai_enterprise_frontend:rollback-factory-scroll-20261208` (`sha256:4b530bb847b739b9d9683ec16ada20d82aa62b3aebe793b9999af626742491a1`). New image ID: `sha256:b165d4fd5a5ea575f98f3d61cc05f97efa5c2d061ca338acfa90a1b50bfdf8f2`.
- Recreated only the frontend with `docker compose --env-file .env up -d --no-deps --pull never frontend`. The active container is `e29910d0a710c3fc03716ac54b38851d0a6b6e6cd50ae8ad7576b805f177c29e`, healthy on `100.109.54.207:18443`. Strapi and Postgres were not restarted and remained healthy.
- HTTP checks passed: NetBird `/vi` 200; public `/vi` and `/en` 200; public GLB and transparent poster 200.
- Production Chromium smoke passed at desktop 1440px and mobile 430px: desktop has one WebGL2 canvas and no horizontal overflow; mobile has the poster, no Canvas, and no overflow. Chapter navigation was also exercised on desktop and mobile. There were 0 uncaught page errors.
- Production console still reports Cloudflare Insights blocked by the existing CSP and `wss://neurosus.com/socket.io/` failing DNS, plus the chat connection-closed follow-up. These are existing integrations outside the hero changes.
- Evidence: [production smoke report](evidence/factory-story-hero-scroll-production/smoke-report.json), [settled desktop screenshot](evidence/factory-story-hero-scroll-production/vi-desktop-settled-1440.png), and [mobile screenshot](evidence/factory-story-hero-scroll-production/vi-mobile-430.png).
- No commit, push, or merge was performed.
