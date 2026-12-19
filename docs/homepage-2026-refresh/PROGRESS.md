# Homepage 2026 Refresh — Progress

## ND-Build Studio content and layout · 2026-12-14 · production

Replaced the old four-step discovery/spec/build/integration panel in `#custom-software` with the supplied HTML's four propositions: AI-accelerated SDLC, cost focus, ND-IoT/AI/ERP API reuse, and governed build-to-deploy. The source's 40–60% and 2–4 week claim remains per user direction. Kept Vietnamese/English copy, the `#contact` CTA, and the section anchor. The new image-and-open-stage layout uses the local Vietnamese manufacturing photo with a drawn SVG route; it does not imply customer deployment or live data. GSAP/ScrollTrigger animates the route and stage markers with reverse scroll and a reduced-motion static state. No dependency or video was added.

Stitch concept: [ND-Build Studio desktop screen](https://stitch.withgoogle.com/projects/10091345789481301825/screens/19dd7e8343ae451b809b419c8aff3ac8). Production was built from the current worktree through `scripts/deploy-production.sh`; container health is `healthy`, internal `/vi` and `/en` both returned 200, and public `https://nguyenduongtech.com/vi` and `/en` smoke checks passed. Deployed image ID: `sha256:6fac87ae3a55c9bc6e0e17d0d365b23d684897b7a54bd7e277d9c5e299332f9f`. Rollback tag: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261214-183243`.

TypeScript and scoped ESLint passed. Live server-rendered HTML contains the new section text and claims. The original local photo returns 200; Next image optimizer formats/widths returned 200 after one initial cold request logged `Input Buffer is empty`. Browser screenshot review was unavailable because Playwright and Chrome DevTools could not find `/opt/google/chrome/chrome`; no rendered screenshot or browser-level animation verification is claimed. The production script deployed the full current worktree, including pre-existing local changes outside this section; no reset, commit, or push was performed.

## AI Power · 2026-12-14 · deployed to production

The processor replaces the white octahedron and separate AI caption. Its face and red microchip markers use reusable canvas textures. The first beam ends in Vietnam. A geographic sweep activates 48 illustrative sites, each flashing red once and then settling to teal. Portrait and landscape share one progress resolver. Orbital images use a foreground pass after clearing depth. Desktop travel increased from six to eight viewport heights and mobile from four to 5.5, preserving original chapter spacing. Deployed to https://nguyenduongtech.com/vi through the existing frontend Compose service. Image vanhoadotbui2628/ai_enterprise_frontend:1.0.0 is healthy behind NetBird port 18443. Rollback image retained as nd-system-website:pre-ai-power-v2-20261214123846.

[Processor](evidence/orbit-power/vi-1440-0.1488.jpg) · [Mobile](evidence/orbit-power/vi-390-0.1543.jpg) · [Propagation](evidence/orbit-power/vi-1440-0.3315.jpg) · [Foreground overlap](evidence/orbit-power/vi-1440-0.5725.jpg) · [193-frame preview](evidence/orbit-power/preview.mp4) · [Interaction](evidence/orbit-power/interaction.json) · [Site pixel checks](evidence/orbit-power/sites.json) · [Fallback](evidence/orbit-power/fallback.json) · [Browser matrix](evidence/orbit-power/report.json).

Use the build and test commands below with port 3461. Also run `node --experimental-strip-types tests/orbit-sites.mjs` at the frontend root to sample the projected site coordinates. All 48 mobile samples had at least 37 red pixels in the 10 × 10 target area. Seven unit tests, scoped ESLint, type-check and optimized build passed. Seven fallback articles remained visible with disabled JavaScript, reduced motion, unavailable WebGL and forced context loss. The SwiftShader rAF sample was 35.5 callbacks per second. The 18 fps video combines ordered screenshots. Production returned HTTP 200 for VI and EN. The live route and isolated candidate shared bundle page-240357ecc1dde61c.js. Playwright reported no page or console errors at 1440, 390, and 1280px. The 48-site red-pixel check passed on the live route with a minimum of 37 pixels in each projected 10 × 10 mobile sample. Production screenshots are in [production evidence](evidence/orbit-power/production/). Physical GPU frame rate and real mobile hardware remain unverified.

Chromium passed 120 checkpoints across eight widths in VI and EN, with 76 screenshots and no recorded console or page errors.

## Industrial orbit · 2026-12-14 · local preview

Working tree based on `e266409`. The new hero wraps the existing bilingual HomeHero, retains the seven business anchors and uses the exterior as a brief lead-in. The photographic and Blender versions remain unmounted. No production release or package install.

A single Three.js scene receives normalized GSAP progress. Direct scene updates avoid a second renderer or React state updates per frame. The land surface uses [Natural Earth II](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-2/). The 48 lights are illustrative. Neither site coordinates nor the industrial scenes represent customer installations. The active Blender session was inspected for connectivity only. No external editor, generated film or MCP bridge is required at runtime.

Review exposed text/photo overlap on desktop and narrow screens. The revised composition reserves the left column and measures the mobile introduction. The initial browser trace also exposed early requests for all seven fallback images, so the pre-hydration motion layout now suppresses those images in scripting-enabled browsers.

Reproduce from frontend with an isolated Next build and Chromium. Capture requires FFmpeg.

```sh
npm run test:cinematic-story
npm run type-check
npx eslint 'src/app/*/components/industrial-orbit/*.{ts,tsx}' 'src/app/*/page.tsx' tests/{cinematic-story.test,orbit-browser,orbit-capture}.mjs
NEXT_DIST_DIR=.next-orbit npm run build
NEXT_DIST_DIR=.next-orbit npm start -- -p 3459
# Separate terminal
HOMEPAGE_FACTORY_URL=http://localhost:3460 npm run test:cinematic-story:browser
node tests/orbit-capture.mjs
```

[Desktop opening](evidence/orbit/vi-1440-0.jpg) · [Illumination](evidence/orbit/vi-1440-0.17.jpg) · [Mobile orbit](evidence/orbit/vi-390-0.38.jpg) · [English](evidence/orbit/en-1440-0.735.jpg) · [Playback preview](evidence/orbit/preview.mp4) · [Browser matrix](evidence/orbit/report.json) · [Fallback and metrics](evidence/orbit/fallback.json).

Verification on the local optimized build at port 3460 passed five unit tests, TypeScript, scoped ESLint, the production build and the browser suite. Chromium 156 exercised 80 checkpoints across both locales at 320, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. The full seven stops and reverse jumps were captured at 390 and 1440. The other widths received opening and first supporting chapter checks. The two CTA destinations now measure intervening sections before navigation because offscreen placeholder heights previously sent the AI link above its destination. [Keyboard, pause and CTA observations](evidence/orbit/interaction.json) include two identical stationary crops 800 ms apart.

The fallback probe counted seven visible articles for JS off, WebGL unavailable, reduced motion and forced context loss. Initial hero image requests went from seven photos and two map files to the two relief files alone at 1100px. The 97-frame MP4 is an ordered viewport sample encoded at 12 fps. Chromium used SwiftShader and measured 35.4 requestAnimationFrame callbacks per second during a 40-step scroll sample. This does not certify physical desktop or mobile GPU targets. No physical device, Safari or Spector GPU frame trace was tested. Next warned about multiple lockfiles and stale Browserslist data. The isolated preview uses next start with a standalone-output warning.

## Previous status

**The previous 2026 homepage and Blender story were deployed to production on 2026-12-08.** The seven-chapter cinematic photo replacement was later deployed to the active frontend runtime on 2026-12-08; the prior Blender implementation remains unmounted but recoverable.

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

- Target: `https://nguyenduongtech.com`. The active Compose project is `nd-system-website` and the production configuration is `docker-compose.yml` with `.env`. The unused legacy `docker-compose.prod.yml` and `.env.production` were removed during CMS environment cleanup.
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

## Cinematic photo story replacement — local verification — 2026-12-08

This follow-up replaces the mounted seven-chapter Blender hero with a pinned, image-driven industrial story, using the supplied photos in `frontend/public/images/cinematic/`. It is a local worktree change; production remains on the previously deployed Blender story.

- Baseline for this follow-up: branch `main`, HEAD `e266409`. The existing worktree contained unrelated user files and older evidence; they were left intact. The supplied `nd-system-2026 (1).html`, cinematic image directory, old videos, Blender model/poster, and geometry evidence were not deleted or rewritten.
- `page.tsx` mounts `CinematicFactoryExperience.tsx` with the existing `HomeHero.tsx` copy. The unmounted `HomepageFactoryExperience.tsx` remains recoverable. No Three.js/R3F/WebGL canvas is mounted by the cinematic story; no dependency was added.
- Chapter map: Master Image (overview), `03-manufacturing`, `02-factory-interior`, `05-print-station`, `04-warehouse`, `06-control-center`, `07-connected-ecosystem`. `01-factory-exterior.png` is intentionally not used. Existing business anchors, localized chapter copy, hero CTA destinations, shared header, and following homepage sections remain in place.
- One GSAP/ScrollTrigger timeline pins the photographic stage across six viewport-height intervals. It owns the masked ND reveal, camera zoom/pan, chapter wipes, copy transitions, and reversible scroll progress. Mobile uses per-scene crop positions without rebuilding the timeline. In-flight chapter navigation resolves against the resized viewport.
- Future images use a transparent data placeholder until the scene approaches, then Next Image serves optimized WebP. Reduced-motion presentation uses the same seven scene nodes in normal document flow, with static crop and no pin. A shared `useMobileAnimation.ts` change defers media-query-driven MotionDiv changes until after hydration; without it, `prefers-reduced-motion` produced React hydration error #418 on the existing homepage.
- `next.config.ts` accepts `NEXT_DIST_DIR` for an isolated production build. The local preview used `.next-cinematic-story`, ignored by git, so builds did not overwrite `.next` used by other running servers. The build's generated `tsconfig.json` include change was restored afterward.

### Verification

- `NEXT_DIST_DIR=.next-cinematic-story npm run build` — passed, including Next.js type validation and static generation. Existing notices remain: multiple root/frontend lockfiles and stale `caniuse-lite` data.
- `npm run type-check` — passed.
- Scoped ESLint for the cinematic component/config, hero, route, hydration-safe media hook, and cinematic tests — passed. `git diff --check` — passed.
- `npm run test:cinematic-story` — 4/4 passed (chapter/anchor mapping, seven full-resolution assets, responsive crop/motion bounds, and preservation of the recoverable Blender baseline).
- `npm run test:homepage-factory` — 4/4 passed; the previously shipped Blender asset contract remains intact.
- `HOMEPAGE_FACTORY_URL=http://127.0.0.1:3426 npm run test:cinematic-story:browser` — 16/16 checks passed in Chromium production preview. Covers all seven VI chapter stops with settled copy, reverse navigation, desktop→tablet→mobile resize retaining chapter identity, 320px overflow, EN chapter 6, reduced-motion static content, no Canvas, and image format/loading. Captured page and console errors: zero.
- Browser network evidence: only 2 cinematic source images requested at the opening; all 14 observed cinematic optimizer responses across VI/EN returned `image/webp` with HTTP 200.
- Tested viewports: desktop 1440×900, tablet 820×900, mobile 390×844, and narrow 320×740. Browser zoom at 200% and physical-device/GPU performance were not run.
- Local production preview remains at `http://127.0.0.1:3426/vi` and `/en` for review. It is not a production rollout.

### Evidence

- [Browser report](evidence/cinematic-factory/browser-report.json)
- [VI overview at 1440×900](evidence/cinematic-factory/screenshots/01-overview-vi-desktop.png)
- [Chapter 2 — production operations](evidence/cinematic-factory/screenshots/02-operations-vi.png)
- [Chapter 3 — workflow software](evidence/cinematic-factory/screenshots/03-workflow-vi.png)
- [Chapter 4 — traceability](evidence/cinematic-factory/screenshots/04-traceability-vi.png)
- [Chapter 5 — connected equipment](evidence/cinematic-factory/screenshots/05-connected-vi.png)
- [Chapter 6 — business intelligence](evidence/cinematic-factory/screenshots/06-intelligence-vi.png)
- [Chapter 7 — delivery partners](evidence/cinematic-factory/screenshots/07-partners-vi.png)
- [EN chapter 6](evidence/cinematic-factory/screenshots/en-intelligence-desktop.png)
- [390px mobile crop](evidence/cinematic-factory/screenshots/mobile-390.png) · [reduced-motion static view](evidence/cinematic-factory/screenshots/reduced-motion-static-390.png)

- At the time of this local verification, no production deploy, commit, merge, or push had been performed. See the subsequent runtime build and production smoke below.

## Cinematic Docker runtime build — local only — 2026-12-08

- Built `nd-system-website:cinematic-local-20261208` from the current worktree using the existing frontend Dockerfile. Image ID: `sha256:ff31b014e34f77862dfbcfbf2e9a70259c3dd2d1f05d692cbea54a01947a4f73`.
- Started isolated container `nd-system-cinematic-local` on `127.0.0.1:18445`; the existing production frontend container and Compose services were not changed. Runtime uses placeholder credentials and email is disabled.
- Local runtime smoke passed: VI and EN routes return 200; all seven scenes mount; chapter navigation works; resize to 390px retains chapter state without horizontal overflow; cinematic optimizer responses returned WebP. There were 0 page errors and 0 non-chat console errors.
- The separate existing chat integration logged a WebSocket handshake 403 at `wss://neurosus.com/socket.io/` and its connection-closed follow-up; this is outside the cinematic runtime change. Report: [runtime smoke report](evidence/cinematic-factory/runtime-smoke-report.json). Captures: [runtime desktop overview](evidence/cinematic-factory/screenshots/runtime-overview-vi-1440.png), [runtime operations chapter](evidence/cinematic-factory/screenshots/runtime-operations-vi-1440.png), [runtime mobile](evidence/cinematic-factory/screenshots/runtime-mobile-390.png).
- Initial Docker `npm ci` attempt hit a transient `ECONNRESET`; retry using host networking completed. The build reported existing dependency audit findings and stale Browserslist data; dependencies were not changed.
- This is a local runtime build only. No production rollout, commit, merge, or push was performed.

## Cinematic photo story production runtime — 2026-12-08

- Rebuilt the active Compose `frontend` image from the current worktree with the existing `.env` build settings. Deployed image ID: `sha256:a61166c1f8cb73fae6fa1a8bd784649adcbcf1bb257ad7f893228ff9533f13b0`.
- Before replacement, retained the previous production image as `vanhoadotbui2628/ai_enterprise_frontend:rollback-cinematic-photo-20261208-before-deploy` (`sha256:b165d4fd5a5ea575f98f3d61cc05f97efa5c2d061ca338acfa90a1b50bfdf8f2`). New container `00f5a0e02e1fd7484c534288cb33a2ad9d50399acf8cbf42419b92a867c8c141` is healthy at `100.109.54.207:18443`.
- Recreated only the frontend service with `docker compose --env-file .env up -d --no-deps --pull never frontend`. CMS and Postgres were not restarted.
- NetBird and public HTTPS checks passed for `/vi` and `/en` (200). Public HTML contains the cinematic story root. Chromium 156 browser smoke passed on `https://nguyenduongtech.com`: seven scenes, VI title, chapter navigation, mobile resize at 390px without overflow, EN route, and optimized WebP images. There were 0 page errors and 0 application console errors.
- An existing Cloudflare Insights script remains blocked by the site's Content Security Policy; it does not affect the cinematic experience. Evidence: [production smoke report](evidence/cinematic-factory/production/smoke-report.json), [VI desktop](evidence/cinematic-factory/production/screenshots/vi-desktop-1440.png), [operations chapter](evidence/cinematic-factory/production/screenshots/vi-operations-1440.png), and [mobile](evidence/cinematic-factory/production/screenshots/vi-mobile-390.png).
- This rollout used the current uncommitted worktree. No commit, merge, or push was performed.

## Responsive typography scale — local implementation and QA — 2026-12-08

- Baseline audit of the live site at 1440px sampled 226 text elements: median 12px, p10 10px, 70 under 12px, and 156 under 14px. This was the basis for the user request; production was not modified during this typography follow-up.
- Added a shared fluid type scale to `frontend/src/app/globals.css` and exposed it as Tailwind defaults and semantic `site-*` tokens in `frontend/tailwind.config.ts`. Existing font families, weights, copy, color themes, and component hierarchy are preserved. Body/supporting text now resolves to about 15–17px across viewports; section/page titles use fluid 26–40px / 38–64px ranges. Metadata retains compact 12–13px sizing, and the desktop homepage menu is explicitly 14px.
- Replaced the small fixed Tailwind pixel-size classes in UI source with semantic tokens. Standard `text-xs` through `text-7xl` utilities now use fluid viewport-aware sizes too. No `text-[Npx]` font utility remains in TS/TSX source.
- Typography guidance was added to `.agent/homepage/UI_DESIGN_SYSTEM.md` and token ownership to `.agent/homepage/TECH_STACK.md`.
- Responsive QA found email wrapping and transformed cinematic imagery extending beyond the 1024px layout by up to 13px. The footer email now wraps within its column, and the story clips horizontal image bleed without changing its vertical scroll flow.
- Header QA found that pointer hover could open the desktop dropdown immediately before the click handler toggled it closed. Pointer hover, first click, keyboard Enter, Escape dismissal, and non-mouse pointer behavior now have separate handling.

### Verification

- `cd frontend && npm run type-check` — passed.
- `cd frontend && npm run test:cinematic-story`, `npm run test:homepage-factory`, and `npm run test:request-flow` — 21/21 existing tests passed.
- `cd frontend && npx eslint <changed frontend TS/TSX files> tests/site-typography-browser.mjs` — no lint errors; 26 existing `no-explicit-any` warnings in older service components remain.
- `NEXT_DIST_DIR=.next-type-scale npm run build` — production build passed. Existing warnings remain for duplicate root/frontend lockfiles and stale Browserslist data. The generated `tsconfig.json` include change was restored after the build.
- `SITE_TYPOGRAPHY_URL=http://127.0.0.1:3427 npm run test:site-typography:browser` — passed in Chromium 156. Checks 9 active route types in VI and EN at 1440px and 390px (36 route/viewport checks), then checks homepage widths 1920, 1440, 1280, 1024, 820, 768, 720, 430, 390, 360, and 320px, plus reduced-motion widths 1920, 1440, 1024, 820, 390, and 320px. All rendered document widths match their viewport; there are no page errors, application console errors, or `ERR_NETWORK_CHANGED` console messages. Two desktop-menu cases (1440px and 1024px) each passed hover open, click-after-hover, keyboard Enter open, and Escape dismissal; all four options remained visible without causing overflow. The report records 23 expected `net::ERR_ABORTED` Next.js route-prefetch requests (`?_rsc=`) interrupted by rapid test navigation; none resulted in a page or console error. At 1440px the homepage title measured 64.8px and desktop nav 14px; 390px title measured 30.42px. The 720px layout is used as an effective-width check for a 1440px viewport at 200% zoom, not as a literal browser zoom test.
- Screenshots and machine-readable measurements: [VI desktop](evidence/typography/vi-homepage-desktop-1440.png), [VI mobile](evidence/typography/vi-homepage-mobile-390.png), [EN desktop](evidence/typography/en-homepage-desktop-1440.png), [EN mobile](evidence/typography/en-homepage-mobile-390.png), [VI SFactory desktop](evidence/typography/vi-sfactory-1440.png), [VI SFactory mobile](evidence/typography/vi-sfactory-390.png), and [browser report](evidence/typography/browser-report.json).
- The typography changes remain local in this worktree; no production deployment, commit, merge, or push was requested or performed. The local production preview is available at `http://127.0.0.1:3427/vi` and `/en`.

## Responsive typography production runtime — 2026-12-08

- Built the updated frontend from this worktree with `docker compose --env-file .env build frontend`. The build completed successfully; the existing dependency audit, duplicate lockfile, and stale Browserslist notices remain.
- Kept the previous frontend image for rollback as `vanhoadotbui2628/ai_enterprise_frontend:rollback-type-scale-20261208-before-deploy` (`sha256:a61166c1f8cb73fae6fa1a8bd784649adcbcf1bb257ad7f893228ff9533f13b0`). Deployed image: `sha256:ee71696052abf900d9691f878119dd846bda646a66ba375167ceb7b4bb730d2b`; active container: `bc55fb1bc4d0c067173d93a3e100acf1571b8bce6dad120453c7eff295e066ab`, healthy on `100.109.54.207:18443`.
- Recreated only the frontend with `docker compose --env-file .env up -d --no-deps --pull never frontend`. Strapi and Postgres remained running and healthy.
- Direct NetBird and public HTTPS checks returned 200 for `/vi` and `/en`. Production Chromium 156 smoke passed in VI/EN at 1440px and VI at 1024px and 390px: no horizontal overflow, page errors, or application console errors. At 1440px the homepage heading measured 64.8px and navigation 14px; at 390px the heading measured 30.42px. Hover, click-after-hover, and Escape dismissal passed for both wide and compact factory dropdowns.
- Cloudflare Insights continues to emit a CSP-blocked external script warning; it is separate from application errors and did not affect page rendering or interaction.
- Evidence: [production browser report](evidence/typography/production/browser-report.json), [VI desktop](evidence/typography/production/vi-1440.png), [EN desktop](evidence/typography/production/en-1440.png), [VI compact desktop](evidence/typography/production/vi-1024.png), and [VI mobile](evidence/typography/production/vi-390.png).
- No commit, push, merge, or production changes to CMS/Postgres were made.

## Floating contact and AI launcher color pass — 2026-12-08

- Added bespoke multicolor inline SVGs for the call, email, and OMNISYNC AI actions. The homepage launcher palette now distinguishes emerald phone, amber email, and indigo/cyan AI; button size, placement, open/close behavior, and contact destinations are unchanged.
- `npm run type-check`, scoped ESLint for the three changed components, and `git diff --check` passed.
- Built `frontend` with `docker compose --env-file .env build --quiet frontend`. Kept the previous deployed image as `vanhoadotbui2628/ai_enterprise_frontend:rollback-contact-actions-20261208` (`sha256:ee71696052abf900d9691f878119dd846bda646a66ba375167ceb7b4bb730d2b`). New image ID: `sha256:98dcea7f5bb8147e6d6bd3a88ceb3bd5e851e88df77fe8fcf70dc46cc2f114e4`.
- Recreated only `ai_enterprise_frontend`; it is healthy on `100.109.54.207:18443`. CMS and Postgres were not restarted.
- Production browser QA used Chromium 156 against the direct NetBird runtime at 1440×900 and 390×844. Both returned 200, kept `documentWidth === viewportWidth`, and showed the phone, email, and AI launchers with distinct multicolor SVGs. The AI launcher opened the chat panel, whose close control dismissed it. There were no page errors. Public `/vi` and `/en` HTTP checks also returned 200.
- Evidence: [desktop](evidence/contact-actions/production/vi-1440.png), [mobile](evidence/contact-actions/production/vi-390.png), [open chat on mobile](evidence/contact-actions/production/chat-open-mobile.png), and [browser report](evidence/contact-actions/production/browser-report.json).
- Cloudflare Insights remains blocked by the existing public-site CSP policy. No commit, push, or merge was made.

## Industry software showcase refresh — local — 2026-12-08

- Audited the live React implementation against the supplied nd-system-2026 (1).html. The previous component gave Logistics five detailed stages but reduced Manufacturing and Construction to summaries. The source defines a five-stage factory sequence (APS → Production WMS → MES → QMS → AES), a five-stage Logistics sequence (WMS → YMS → TMS → Fleet/Cold Chain → e-POD), and two Construction capabilities (ND-Vision AI → ND-IoT/2D Map).
- Replaced the unequal summaries with one localized, image-led process navigator. Each industry keeps its full stage count and core business copy; one stage is detailed at a time. The visible process order, active-stage detail, capability tags, keyboard arrows/Home/End, and three existing downstream anchors remain available. The shared ERP/API line appears once per selected industry.
- Added three locally optimized photographs in frontend/public/images/software-ecosystem/ (WebP, quality 82, total about 452 KB). The page labels them as illustrative; it does not imply customer deployment, endorsement or live telemetry. Source authors, URLs, license summary and rejected branded candidate are recorded in [IMAGE_SOURCES.md](evidence/software-ecosystem-refresh/IMAGE_SOURCES.md).
- GSAP animates the image reveal, active copy and process rule. Autoplay advances at a 7-second cadence only while the section and document are visible. Manual stage/industry input pauses for 10 seconds, then advances to the following stage. Offscreen, hidden-tab and reduced-motion states pause progression; reduced-motion users keep static content and manual selection.
- Updated the section owner brief and shortened the section lead while preserving manufacturing/logistics/construction scope and ERP/IoT integration intent.

### Verification

- From frontend/: npm run type-check — passed.
- Scoped ESLint on SoftwareEcosystemShowcase.tsx, HomeIndustrialSections.tsx and software-ecosystem-browser.mjs — passed. node --check and git diff --check — passed.
- From frontend/: NEXT_DIST_DIR=.next-software-ecosystem-refresh npm run build — passed. Existing notices: both root and frontend lockfiles are present, and Browserslist/caniuse-lite data is stale. The generated frontend/tsconfig.json change was restored after build.
- The local production preview at http://127.0.0.1:3430/vi and /en passed the software-ecosystem browser suite in Chromium 156: 13 behavior checks and 10 responsive widths (1920, 1440, 1280, 1024, 820, 768, 430, 390, 360 and 320px). Coverage includes all 12 industry stages, EN/VI content, industry and stage keyboard control, image loads, the 7-second autoplay interval, 10-second manual pause, hidden-tab/offscreen pause, reduced motion, the legacy ND-IoT anchor, combined integration section and compact equipment section. No page or console errors were recorded.
- At 1440px, optimized image responses rendered at 835×556 (warehouse) and 835×470 (factory/construction) for the 58vw desktop slot. The 390px mobile viewport kept document width equal to viewport width; the stepper scrolled inside its own region.
- Browser report and captures: [report](evidence/software-ecosystem-refresh/browser-report.json), [Logistics 1440px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-overview-1440.png), [Manufacturing 1440px](evidence/software-ecosystem-refresh/screenshots/vi-manufacturing-overview-1440.png), [Construction 1440px](evidence/software-ecosystem-refresh/screenshots/vi-construction-overview-1440.png), [mobile 390px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-mobile-390.png), [English Fleet stage](evidence/software-ecosystem-refresh/screenshots/en-logistics-fleet-1440.png), and [English Construction map stage](evidence/software-ecosystem-refresh/screenshots/en-construction-map-1440.png).
- This is a local implementation and preview only. Production was not rebuilt or deployed; no commit, merge or push was performed.

## Industry software production runtime — 2026-12-08

- Built the current frontend source with docker compose build frontend. New image ID: sha256:2d6e34e4e0d0482070d13c0d2f1aabd95dbb4c024dab33d707e590b93152fc06. Kept the prior deployed image as vanhoadotbui2628/ai_enterprise_frontend:rollback-industry-software-20261208-before-deploy (sha256:efc2c509fe0fb6411f25e529e2f5f439fe789ad3e3ed27a592fd4bcda47a0103).
- Recreated only ai_enterprise_frontend with docker compose up -d --no-deps --pull never frontend. The frontend is healthy on 100.109.54.207:18443. Strapi and Postgres remained healthy and were not restarted.
- Public HTTPS checks passed for /vi and /en (200). The industry WebP asset returned 200 with image/webp content type. Production Chromium smoke passed four checks: default Logistics and image decode, Construction stage 2 selection, responsive 390px layout with no document overflow, and localized English Logistics content. No page errors or application console errors were recorded.
- The Construction second-stage photo was explicitly decoded and inspected in the live container before capturing its production screenshot; its optimized response rendered at 835×470. Evidence: [production smoke report](evidence/software-ecosystem-refresh/production/smoke-report.json), [Logistics desktop](evidence/software-ecosystem-refresh/production/screenshots/vi-logistics-1440.png), [Construction second stage](evidence/software-ecosystem-refresh/production/screenshots/vi-construction-map-1440.png), [mobile](evidence/software-ecosystem-refresh/production/screenshots/vi-mobile-390.png), and [English Logistics](evidence/software-ecosystem-refresh/production/screenshots/en-logistics-1440.png).
- Docker dependency installation reported 22 npm audit findings (11 moderate, 9 high, 2 critical); this section added no dependency. No commit, merge or push was performed.

## Logistics software content and integration consolidation — local — 2026-12-08

- Reviewed the supplied `nd-system-2026 (1).html` software vertical content, with focus on its WMS, YMS, TMS, Fleet/Cold Chain, and e-POD stages. Kept SFactory/manufacturing and ND-Site/construction as concise summaries while adding an accessible industry tab group defaulting to Logistics.
- Added the five-stage bilingual Logistics showcase in `frontend/src/app/[locale]/components/SoftwareEcosystemShowcase.tsx`, with aligned SVG route paths, restrained GSAP route drawing and marker reveals, keyboard-operable tabs, and a visible note that the flow is illustrative rather than live telemetry.
- Consolidated the former IT–IoT service and ND-IoT platform sections into one image-led three-stage IT–OT–ND-IoT flow: shop-floor connectivity, edge normalization, and business application integration. Preserved `#dich-vu-si` and retained `#nd-iot-platform` on the Edge stage. Reduced the equipment section to four icon-and-copy categories and removed model/vendor lists; updated its footer entry labels.
- Updated `.agent/homepage/README.md`, the software, integration, ND-IoT anchor and equipment briefs, and `CONTENT_MAP.md` to match the new content owner, behavior, and anchor structure.

### Verification

- `cd frontend && npm run type-check` — passed.
- Scoped ESLint for `HomeIndustrialSections.tsx`, `SoftwareEcosystemShowcase.tsx`, `Footer.tsx`, and `tests/software-ecosystem-browser.mjs` — passed; `git diff --check` — passed.
- `NEXT_DIST_DIR=.next-logistics-refresh npm run build` — production-mode build passed. Existing duplicate root/frontend lockfile and stale Browserslist warnings remain. The build-generated `frontend/tsconfig.json` include change was restored after verification.
- `SOFTWARE_ECOSYSTEM_URL=http://127.0.0.1:3429 npm run test:software-ecosystem:browser` — passed in Chromium 156: seven behavior checks and nine viewport checks (1440, 1280, 1024, 820, 768, 430, 390, 360, and 320px). Checks covered five VI/EN stages, keyboard tab changes, the legacy ND-IoT anchor, the three combined integration stages, four compact equipment categories, reduced motion, and completed GSAP route drawing. No page or console errors were recorded.
- Browser captures and JSON report are in [software logistics evidence](evidence/software-logistics/): [VI desktop](evidence/software-logistics/vi-logistics-desktop-1440.png), [EN desktop](evidence/software-logistics/en-logistics-desktop-1440.png), [VI mobile overview](evidence/software-logistics/vi-logistics-mobile-390.png), [mobile stage detail](evidence/software-logistics/vi-logistics-mobile-stages-390.png), [combined IT–OT–ND-IoT](evidence/software-logistics/vi-it-ot-nd-iot-desktop-1440.png), [compact equipment](evidence/software-logistics/vi-equipment-summary-desktop-1440.png), and [browser report](evidence/software-logistics/browser-report.json).
- This change remains a local implementation and preview. Production was not rebuilt or deployed; no commit, merge, or push was made.

## Logistics homepage production runtime — 2026-12-08

- Built the current frontend source directly with `frontend/Dockerfile` for `linux/amd64`, passing the active `.env` public build arguments, and deployed image `vanhoadotbui2628/ai_enterprise_frontend:1.0.0` (`sha256:efc2c509fe0fb6411f25e529e2f5f439fe789ad3e3ed27a592fd4bcda47a0103`). The previous runtime image is retained as `rollback-logistics-20261208-before-deploy`.
- Recreated only `ai_enterprise_frontend` via Compose `up --no-deps`; CMS and Postgres remained healthy and were not restarted. The frontend is healthy on `100.109.54.207:18443`.
- Runtime checks returned HTTP 200 for VI and EN from both the NetBird endpoint and `https://nguyenduongtech.com`. The rendered public HTML includes the Logistics content (`ND-WMS`) and the current bilingual page titles.
- Browser MCP visual inspection was unavailable because its configured Chrome executable is absent (`/opt/google/chrome/chrome`). This deployment was verified through container health and live HTTP/SSR content checks; no browser screenshot was captured for this deploy. No commit, push, merge, or subsequent code changes were made.

## Embedded AI solutions refresh — production — 2026-12-08

- Reworked only the `nd-ai-solutions` feature area into a bilingual, image-led industrial AI section. The supplied `nd-system-2026 (1).html` remains the content source: AI Vision/operational data, private business knowledge, and workflow automation remain the three core capabilities; the ND-Copilot, ND-AgentFlow, and ND-Vision AI + IoT packages remain in the same section with the existing `#contact` destination.
- Added a local factory control-room image with an original SVG workflow route, three keyboard-operable capability selectors, four industry photos with concise captions, explicit illustrative-image/data-flow disclaimers, and three compact package illustrations. The photos and workflow are illustrative and do not imply a live connection or deployment at pictured organizations. GSAP/ScrollTrigger draws the visible route once; Framer Motion provides restrained package hover/focus movement. Reduced-motion disables the route draw and movement.
- Updated the section owner brief at `.agent/homepage/sections/custom-ai.md` with content ownership, interaction, accessibility and review constraints.
- Production build: `docker compose --env-file .env build frontend` passed. Recreated only `ai_enterprise_frontend`; CMS and Postgres were not recreated. New image ID: `sha256:ff77c9e83dd49678fad82bfd9ac18df3388bd28e21e729eb4d44008cc26913a1`. The previous image is retained as `vanhoadotbui2628/ai_enterprise_frontend:rollback-custom-ai-20261208-before-deploy` (`sha256:2d6e34e4e0d0482070d13c0d2f1aabd95dbb4c024dab33d707e590b93152fc06`). Frontend healthcheck is `healthy` on `100.109.54.207:18443`.
- `npm run build`, `npm run type-check`, scoped ESLint on `CustomAISolutionsShowcase.tsx` and `HomeIndustrialSections.tsx`, and `git diff --check` passed. Existing warnings: duplicate root/frontend lockfiles and stale `caniuse-lite` data. No dependencies were added.
- Local Chromium browser verification passed in VI/EN at 1440×1000 and 390×844: 3 package links resolve to `#contact`, 3 capability selectors with one active state, all 4 industry captions, all 5 images loaded, visible hover response, keyboard focus changes selection, no horizontal overflow, and no page/console errors. A reduced-motion run confirmed static route styling and loaded imagery.
- Production Chromium verification passed on the NetBird frontend at the same locale/viewport pairs, including package count/targets, industry captions, image loading, keyboard selection, hover, and reduced motion. Public HTTPS smoke returned 200 for `https://nguyenduongtech.com/vi` and `/en`, with the new localized headings/package content present. No page/console errors or mobile overflow were recorded.
- Evidence: [local browser report](evidence/custom-ai-section/local/browser-report.json), [local VI desktop](evidence/custom-ai-section/local/vi-desktop-1440-section.png), [local VI packages](evidence/custom-ai-section/local/vi-desktop-1440-packages.png), [local VI mobile](evidence/custom-ai-section/local/vi-mobile-390-section.png), [production browser report](evidence/custom-ai-section/production/browser-report.json), [production VI flow](evidence/custom-ai-section/production/screenshots/vi-flow-1440.png), [production VI packages](evidence/custom-ai-section/production/screenshots/vi-packages-1440.png), [production VI mobile](evidence/custom-ai-section/production/screenshots/vi-section-390.png), and [production EN packages](evidence/custom-ai-section/production/screenshots/en-packages-1440.png).
- No commit, merge, or push was performed.

## Industry software showcase — compact overlay and animated SVG stepper — production — 2026-12-14

- Reduced the image overlay to the active step title, subtitle, “Khám phá / Explore” action and capability badges. Removed the leading icon/acronym from the overlay. The content is right-aligned at the top-right; a compact pale gradient protects text and fades into the full-bleed photograph. The action sits directly below the subtitle.
- Replaced the square Lucide step tiles with twelve original inline SVG scene icons sized at 56px. The navigator labels use larger responsive text. GSAP loops a meaningful part of the selected icon only (clock hand, box transfer, conveyor, quality mark, gear, dock vehicle, route scan, wheels, delivery mark, camera scan or map pin); the loop is scoped to the React lifecycle and omitted for reduced motion. The connector rule sits below the icon drawings so it does not cross them.
- Added `scripts/deploy-production.sh` as the standard explicit production path. It builds only `frontend`, stores the prior image as a timestamped rollback tag, recreates only the frontend, waits for Docker health, smoke-checks `/vi` and `/en` inside the container, and can verify a public hostname using `PRODUCTION_SMOKE_URL`. Documented this in `AGENT_SKILL.md` for future deployment requests.
- `cd frontend && npm run type-check` — passed. Scoped ESLint for `SoftwareEcosystemShowcase.tsx`, `SoftwareStageIcon.tsx` and `software-ecosystem-browser.mjs` — passed. `bash -n scripts/deploy-production.sh` and scoped `git diff --check` — passed.
- Production deployment ran with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. New frontend image: `sha256:59f4c97bad0814a8822e78b124ad79b3a36a811cf18623f257880fbfb3252d01`; previous image retained as `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261214-153203`. Frontend health is `healthy` on `100.109.54.207:18443`; `/vi` and `/en` passed both container and public-domain HTTP checks. CMS and Postgres were not restarted.
- Chromium 156 browser suite passed on production: 14 behavior checks, 10 responsive viewport widths (1920px to 320px), zero page/console errors. The checks include overlay alignment/fade, concise CTA, 56px borderless SVG, active warehouse transfer movement, reduced-motion static behavior, all industry steps, the five distinct logistics photos, keyboard navigation and autoplay lifecycle.
- Evidence: [production browser report](evidence/software-ecosystem-refresh/browser-report.json), [overlay and WMS SVG at desktop](evidence/software-ecosystem-refresh/screenshots/vi-logistics-stage-0-1440.png), [mobile overlay](evidence/software-ecosystem-refresh/screenshots/vi-logistics-mobile-390.png), and [logistics process stage screenshots](evidence/software-ecosystem-refresh/screenshots/).
- No commit, merge, or push was performed.

## Industry software showcase — logistics presentation refresh — production — 2026-12-14

- Simplified the “Giải pháp phần mềm chuyên biệt theo lĩnh vực” view: removed the current-stage caption/count, stage numbering from the detail and navigator labels, suite/industry badges, image tags, and visible photo/scope disclaimers. The active logistics photo now fills the scene, with the selected step content overlaid on the right on desktop and in the responsive lower overlay on mobile.
- Added a distinct locally served WebP photograph for each of the five logistics stages (WMS, YMS, TMS, Fleet/Cold Chain and e-POD). The YMS image uses a wide crop of Mathias Reding’s warehouse/forklift photo. Photo sources and license notes are in [IMAGE_SOURCES.md](evidence/software-ecosystem-refresh/IMAGE_SOURCES.md).
- Browser coverage now asserts that those five step images are distinct and that the removed labels and `05 / e-POD` style repeated numbers are not rendered. Stage selection, keyboard behavior, autoplay lifecycle and all industry content remain available.
- `cd frontend && npm run type-check` — passed. Scoped ESLint for `SoftwareEcosystemShowcase.tsx` and `software-ecosystem-browser.mjs` — passed. `docker compose build frontend` — passed; built frontend image ID `sha256:30fb4b07c96009af8f07444bd0d551dbb4f8aa97675cae3af10bb7490794c6b8`.
- Preserved the prior frontend image as `nd-system-website:pre-software-ecosystem-refresh-20261214`. Recreated only `ai_enterprise_frontend`; it is healthy on `100.109.54.207:18443`. Strapi and Postgres remained healthy and were not restarted.
- Production Chromium 156 browser suite passed: 13 behavior checks and 10 viewport widths from 1920px to 320px. This includes VI/EN content, five unique logistics images, removed-copy assertions, keyboard navigation, autoplay/reduced motion and zero page/console errors. Public HTTPS returned 200 for `/vi` and `/en`; NetBird `/vi` returned 200; the YMS WebP returned 200 with `image/webp`.
- Evidence: [production browser report](evidence/software-ecosystem-refresh/browser-report.json), [YMS desktop stage](evidence/software-ecosystem-refresh/screenshots/vi-logistics-stage-1-1440.png), [logistics mobile](evidence/software-ecosystem-refresh/screenshots/vi-logistics-mobile-390.png), and [all five logistics stage screenshots](evidence/software-ecosystem-refresh/screenshots/).
- No commit, merge, or push was performed.

## Industry software showcase — Manufacturing and Construction stage photography — production — 2026-12-14

- Root cause: all five Manufacturing stages and both Construction stages omitted the optional `image` property, so the active panel reused each industry's overview image. Logistics already had dedicated stage imagery.
- Researched Pexels photos against each operation and downloaded them into `frontend/public/images/software-ecosystem/`; runtime uses local WebP assets only. Manufacturing maps planning, material storage/line feeding, shop-floor execution, dimensional quality inspection and equipment maintenance to separate images. Construction maps PPE/site safety and mobile field information to separate images.
- Added localized illustrative alt text and per-image crop positions to all seven steps. The asset source/author rationale and license notes are in [IMAGE_SOURCES.md](evidence/software-ecosystem-refresh/IMAGE_SOURCES.md).
- Extended the Playwright browser suite to assert a unique decoded image path for every stage across all three industries and capture each Manufacturing/Construction step at desktop width.
- `cd frontend && npm run type-check`, scoped ESLint on `SoftwareEcosystemShowcase.tsx` and `software-ecosystem-browser.mjs`, `node --check`, and `git diff --check` passed. `NEXT_DIST_DIR=.next-stage-photography npm run build` passed; existing warnings remain for duplicate lockfiles and stale Browserslist data.
- Local production-preview browser QA passed 14 behavior checks across 10 widths (320–1920px), including unique decoded image paths for every Manufacturing, Logistics and Construction step, VI/EN copy, keyboard controls, autoplay/reduced-motion behavior and zero page/application-console errors. Candidate evidence is in [candidate report](evidence/software-ecosystem-refresh/candidate/browser-report.json).
- Deployed using `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. New frontend image: `sha256:45a3a269ca7929e263868f183af08cc09a2356609e451639d8d39376cda5f0e2`; retained rollback: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261214-154807`. The frontend is healthy; the deploy script returned HTTP 200 for `/vi` and `/en` both inside the container and through the public domain. CMS and Postgres were not restarted.
- Production Chromium 156 QA passed all 14 behavior checks and 10 responsive widths. It confirmed each stage switches to a distinct loaded photo, no horizontal overflow, no page errors and no application console errors. Five known Cloudflare Insights CSP-block messages are separately recorded as external warnings in the [production browser report](evidence/software-ecosystem-refresh/browser-report.json); this pre-existing site-policy warning does not block the application.
- All seven new direct asset URLs returned HTTP 200 `image/webp` on `https://nguyenduongtech.com`; combined optimized size is about 1.46 MiB. Production screenshots: [manufacturing planning](evidence/software-ecosystem-refresh/screenshots/vi-manufacturing-overview-1440.png), [materials and line feeding](evidence/software-ecosystem-refresh/screenshots/vi-manufacturing-stage-1-1440.png), [shop-floor execution](evidence/software-ecosystem-refresh/screenshots/vi-manufacturing-stage-2-1440.png), [quality inspection](evidence/software-ecosystem-refresh/screenshots/vi-manufacturing-stage-3-1440.png), [maintenance](evidence/software-ecosystem-refresh/screenshots/vi-manufacturing-stage-4-1440.png), [construction safety](evidence/software-ecosystem-refresh/screenshots/vi-construction-overview-1440.png), and [construction field map](evidence/software-ecosystem-refresh/screenshots/vi-construction-stage-1-1440.png).
- No commit, merge or push was performed. The local preview was stopped after verification.

## Embedded AI replaces the former integration section — production — 2026-12-15

- Replaced the “Từ thiết bị hiện trường đến hệ thống nghiệp vụ” section at its existing page position with the single `#nd-ai-solutions` section. It follows TracePrint and precedes Smart Workstation; the later duplicate AI section was removed. AI Vision/data, private business knowledge, workflow automation, four industry contexts, three deployment packages, and On-premise/Private Cloud copy remain localized and concise.
- Kept the existing control-room photograph and SVG route. GSAP draws the route and moves one packet along that exact path on section entry; selecting or keyboard-focusing a capability activates a brief matching SVG node pulse. Reduced-motion leaves the packet hidden and keeps the diagram static.
- Removed the obsolete IT–IoT top-level navigation item and ND-IoT submenu destination. Redirected the logistics showcase to the AI use cases and hardware links to `#thiet-bi-co-loi`. Retired `#dich-vu-si` and `#nd-iot-platform`; the cinematic connected chapter now points to the retained equipment section. Updated homepage/section briefs and navigation tests.
- `npm run type-check`, scoped ESLint, `npm run test:cinematic-story`, `npm run test:homepage-factory`, local `npm run build` with isolated `NEXT_DIST_DIR=.next-ai-section`, and the Chromium software/AI suite passed. Browser coverage reports 14 behavior checks and 10 software breakpoints, plus seven AI section widths from 1024px through 320px. VI/EN heading and content, three selectable capabilities, four industry contexts, three package links, zero retired anchors, packet movement, equipment content, reduced motion, and zero page/application-console errors were verified.
- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. New frontend image: `sha256:4a087ad4620b21160071601a32b2f553d07220eb7ed43fb0b4b200ff2fe9a3ff`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-023427`. Only the frontend service was recreated; the new container is healthy. The script returned HTTP 200 for `/vi` and `/en` inside the container and through the public domain. Public HTML checks confirmed the new localized AI heading and absence of the old integration-section heading in both locales.
- Production Chromium passed the same 14 behavior checks and 10 software breakpoints, plus seven AI widths (1024px to 320px). It recorded zero page errors and zero application console errors. Cloudflare Insights was blocked six times by the existing CSP and recorded separately as an external warning. A test wait was made condition-based after the first production run showed that the page entrance animation can outlast a fixed 300ms delay; the rerun passed.
- The isolated local preview ran on port 3430 and was stopped after QA. Build warnings were limited to duplicate package lockfiles and stale Browserslist data. Next.js added the isolated build folder to `tsconfig.json`; that generated change was reverted after the local build. The deployment builds from the current workspace snapshot, which still contains other uncommitted user changes; no commit or push was performed.
- Local evidence: [browser report](evidence/embedded-ai-replacement/local/browser-report.json), [VI desktop section](evidence/embedded-ai-replacement/local/screenshots/vi-embedded-ai-desktop-1440.png), [VI animated packet](evidence/embedded-ai-replacement/local/screenshots/vi-embedded-ai-data-flow-1440.png), [EN desktop](evidence/embedded-ai-replacement/local/screenshots/en-embedded-ai-desktop-1440.png), [EN mobile](evidence/embedded-ai-replacement/local/screenshots/en-embedded-ai-mobile-390.png), and [reduced-motion view](evidence/embedded-ai-replacement/local/screenshots/vi-embedded-ai-reduced-motion-1440.png). Production evidence: [browser report](evidence/embedded-ai-replacement/production/browser-report.json), [VI desktop section](evidence/embedded-ai-replacement/production/screenshots/vi-embedded-ai-desktop-1440.png), [VI animated packet](evidence/embedded-ai-replacement/production/screenshots/vi-embedded-ai-data-flow-1440.png), [EN desktop](evidence/embedded-ai-replacement/production/screenshots/en-embedded-ai-desktop-1440.png), [EN mobile](evidence/embedded-ai-replacement/production/screenshots/en-embedded-ai-mobile-390.png), and [reduced-motion view](evidence/embedded-ai-replacement/production/screenshots/vi-embedded-ai-reduced-motion-1440.png).

## Embedded AI diagram and card cleanup — local — 2026-12-15

- Removed the requested workflow caption, image/data disclaimer, ND SYSTEM · AI CORE footer, SVG step subtitles, right-panel numbers and icons, industry-card subtitles and disclaimer, and the 01—03 / 01—04 counters. Increased the VISION / PRIVATE AI / WORKFLOW SVG labels, industry titles, and right-panel badges.
- Changed the diagram to a repeating Vision → Private AI → Workflow → Vision sequence. The packet is sampled from the rendered SVG path, and a moving dash stream animates on that same route. The cycle pauses while the capability list has pointer or keyboard focus, and both line and packet motion pause offscreen. Reduced-motion keeps the diagram static.
- `npm run type-check`, scoped ESLint for `CustomAISolutionsShowcase.tsx` and `software-ecosystem-browser.mjs`, `node --check`, `git diff --check`, and `NEXT_DIST_DIR=.next-ai-animation npm run build` passed. Existing build notices remain for duplicate lockfiles and stale Browserslist data; the build-generated `tsconfig.json` change was restored.
- Local Chromium run passed 14 behavior checks, 10 general responsive widths and 7 AI-section widths. It verified the full repeating 1→2→3→1 cycle, route packet centerline error of 0 SVG units at the sampled checkpoint, visible line-stream movement, copy removal, reduced motion, VI/EN and zero page/console errors. A prior browser attempt recorded transient `ERR_NETWORK_CHANGED`; the final complete rerun passed with no errors.
- Evidence: [browser report](evidence/embedded-ai-animation-refresh/local/browser-report.json), [VI animated desktop](evidence/embedded-ai-animation-refresh/local/screenshots/vi-embedded-ai-data-flow-1440.png), [VI desktop](evidence/embedded-ai-animation-refresh/local/screenshots/vi-embedded-ai-desktop-1440.png), [EN desktop](evidence/embedded-ai-animation-refresh/local/screenshots/en-embedded-ai-desktop-1440.png), and [EN mobile](evidence/embedded-ai-animation-refresh/local/screenshots/en-embedded-ai-mobile-390.png).
- Local verification completed before deployment. The production update is recorded below; no commit, merge or push was performed.

## Embedded AI diagram and card cleanup — production — 2026-12-15

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:dc0588714c790928adc881e6173e7468adb6cdd8e891a626bdaaa5e3e17578c4`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-032753`.
- Only the frontend container was recreated. It is healthy on `100.109.54.207:18443`; container and public-domain smoke checks returned HTTP 200 for `/vi` and `/en`.
- Production Chromium passed 14 behavior checks, 10 general responsive widths and 7 AI-section widths. Route cycle, centerline packet placement, moving line stream, copy removal, reduced-motion behavior, VI/EN and mobile layout passed. There were no page or application-console errors. Six Cloudflare Insights CSP blocks were recorded separately as external warnings.
- Production evidence: [browser report](evidence/embedded-ai-animation-refresh/production/browser-report.json), [VI animated desktop](evidence/embedded-ai-animation-refresh/production/screenshots/vi-embedded-ai-data-flow-1440.png), [VI desktop](evidence/embedded-ai-animation-refresh/production/screenshots/vi-embedded-ai-desktop-1440.png), [EN desktop](evidence/embedded-ai-animation-refresh/production/screenshots/en-embedded-ai-desktop-1440.png), and [EN mobile](evidence/embedded-ai-animation-refresh/production/screenshots/en-embedded-ai-mobile-390.png).
- No commit, merge or push was performed.

## AI package pricing cards — local verification — 2026-12-15

- Reworked the three AI delivery pathways into responsive pricing cards with scoped investment labels (“Báo giá theo phạm vi” / “Quoted by scope”), compact timing/scope labels, feature lists, and aligned consultation CTAs. Kept all three existing package identities and avoided invented prices.
- Featured ND-AgentFlow as “GÓI NỔI BẬT” / “FEATURED”. Its card has a continuous SVG perimeter beam, a restrained glow pulse, and an inbound/outbound packet exchange. GSAP tweening now updates the SVG `cx` attribute from numeric proxy values; Chromium inspection confirmed the packet moves along the visible connector. GSAP/ScrollTrigger pause the animation offscreen, Framer Motion provides card hover/focus lift, and reduced-motion keeps animated packets hidden.
- No dependencies added. Updated the homepage agent brief and extended the existing software ecosystem browser suite with localized pricing, card, motion, offscreen, reduced-motion, and mobile assertions.

### Verification

- `NEXT_DIST_DIR=.next-ai-pricing npm run build` — passed. Existing notices: duplicate root/frontend lockfiles and stale Browserslist data. Restored the build-generated `frontend/tsconfig.json` change.
- `npm run type-check`, scoped ESLint for `CustomAISolutionsShowcase.tsx` and `software-ecosystem-browser.mjs`, and `git diff --check` — passed.
- Local production preview at `http://127.0.0.1:3431`: Chromium suite passed 15 behavior checks, 10 general responsive widths (1920–320px), and 7 AI widths (1024–320px). VI/EN package copy, all three cards, AgentFlow featured state, packet movement, animated perimeter/glow, offscreen pause, reduced motion, and no horizontal overflow passed. No page or application console errors.
- Evidence: [browser report](evidence/ai-package-pricing/local/browser-report.json), [VI featured cards at 1440px](evidence/ai-package-pricing/local/screenshots/vi-ai-pricing-featured-1440.png), and [EN mobile at 390px](evidence/ai-package-pricing/local/screenshots/en-ai-pricing-mobile-390.png).
- `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh` deployed the frontend image `sha256:b700348d99ede97df5bbd5caa5e3995da296ed40c8226c2c6c876b620c99a9bc`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-042933`. Only the frontend service was recreated. It reports healthy and `/vi`, `/en` returned HTTP 200 inside the container and through the public domain.
- Production Chromium suite passed the same 15 behavior checks, 10 responsive widths and 7 AI widths as local. Pricing-card presence/localization, featured AgentFlow, packet motion, offscreen pause, reduced motion, mobile layout, and zero page/application-console errors passed. Six Cloudflare Insights CSP blocks were separately recorded as external warnings.
- Production evidence: [browser report](evidence/ai-package-pricing/production/browser-report.json), [VI featured cards at 1440px](evidence/ai-package-pricing/production/screenshots/vi-ai-pricing-featured-1440.png), and [EN mobile at 390px](evidence/ai-package-pricing/production/screenshots/en-ai-pricing-mobile-390.png).
- The production script built the current workspace snapshot, which contained unrelated pre-existing uncommitted homepage/application edits. No commit, merge or push was performed.

## AI package cards — text-led refinement — local — 2026-12-15

- Removed the three package SVG illustrations, the featured card's moving perimeter beam/packet loop, and the arrow icon from its CTA. AgentFlow remains visually distinct with a static teal tint and border.
- Increased card title, body, price, feature, and CTA type sizes. Reflowed the investment label above the quote so “Báo giá theo phạm vi” stays on one line. Added 32px of explicit spacing before each CTA, and removed the delivery caveat below the cards.
- Replaced heavy check icons with a thin outlined mark. On card hover, a second stroke draws the checks in order with a short per-item delay; reduced-motion sets transitions to zero duration.
- `npm run type-check`, scoped ESLint, `git diff --check`, and `NEXT_DIST_DIR=.next-ai-pricing-clean2 npm run build` passed. Manually rendered and inspected VI desktop, AgentFlow hover, and mobile previews: [desktop](evidence/ai-package-pricing/clean-local/desktop.png), [hover](evidence/ai-package-pricing/clean-local/hover.png), [mobile](evidence/ai-package-pricing/clean-local/mobile.png). Automated browser suite was not run for this iteration.
- At the time of this local verification, production still had the prior pricing-card variant. The subsequent deployment is recorded below.

## AI package cards — production rollout — 2026-12-15

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:94b034b2d0239d9b16daa65a60140f1a6bdbdadbc6e49951a6ba493c01ac8c55`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-051107`.
- Only the frontend container was recreated. It reports healthy. Deployment script checks passed for `/vi` and `/en` inside the container and through the public domain.
- Public HTML confirmed three localized scoped-price labels and three consultation CTAs in both VI and EN; the removed delivery caveat is absent. Automated browser suite was not run for this rollout.

## AI package checklist implementation tour — local — 2026-12-15

- Added a localized implementation tour to the three pricing packages. Each of the nine checklist rows selects an adjacent popup with a local industrial photograph and a concise implementation explanation derived from the corresponding AI section in `nd-system-2026 (1).html`.
- Desktop card hover tours its three items once, at two seconds per item. Hover or keyboard focus on a specific row pauses the tour at that row. The popup uses Floating UI collision-aware placement and safe hover transfer; a single SVG connector is recalculated from the actual row/popup rectangles. Touch opens a persistent detail with previous/next/close controls. Escape and outside press dismiss; explicit close restores focus without reopening. Reduced-motion skips timed advancement and removes entrance motion.
- Added `@floating-ui/react` as a direct dependency. No API, runtime service, storage, or remote image was added. `frontend/tests/ai-package-tour-browser.mjs` covers the bilingual copy/image mapping, connector geometry, auto/manual/touch interactions, close/Escape, and no-overflow layouts.
- `npm run type-check`, scoped ESLint, and `NEXT_DIST_DIR=.next-ai-package-tour npm run build` passed. Next.js produced the existing duplicate-lockfile and stale Browserslist notices. Its temporary `tsconfig.json` include edit was removed after the build.
- Local production-preview Chromium passed 24 behavior/source checks, 19 geometry samples, and 12 locale/viewport samples. Maximum measured connector endpoint error: 0.734 CSS px (acceptance <=1 CSS px). No page or browser console errors. The local production preview was inspected at desktop and mobile sizes.
- Follow-up keyboard QA found and fixed an Escape-dismiss race: restoring focus to the active checklist item no longer reopens the popup. Rebuilt production preview, type-check, and scoped ESLint passed; the complete local browser suite passed again with 24 checks, 19 geometry samples, 12 responsive samples, and a maximum connector error of 0 CSS px. Popup geometry is allowed to settle before measurement, and the assertion now enforces <=1 CSS px.
- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:016efad0640c1867f06433539bf211fe1bc5cec383c960b81ab5a0b6636eced7`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-133626`. Only the frontend was recreated; it is healthy. The script passed `/vi` and `/en` checks inside the container and through the public domain.
- After fixing the Escape focus-return race, rebuilt and redeployed the same frontend-only scope. Current image: `sha256:a471f52d1fbd76d5ced9c766037c489d0cbbbfbff2055e217fe8fbcdbb975ecd`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-134903`. Container health is `healthy`; `/vi` and `/en` each returned HTTP 200 inside the container and the public smoke check passed.
- Initial post-deploy Chromium attempts encountered transient `net::ERR_NETWORK_CHANGED`. A subsequent full run against production passed: 24 checks, 19 geometry samples, 12 responsive samples, with maximum connector endpoint error 0.015625 CSS px and no page or console errors. Cloudflare Insights CSP and intermittent network-change messages are retained as external warnings in the report. Evidence: [production JSON report](evidence/ai-package-tour/production/report.json) and [production screenshots](evidence/ai-package-tour/production/screenshots/).
- Evidence: [local JSON report](evidence/ai-package-tour/local/report.json), [VI desktop tour](evidence/ai-package-tour/local/screenshots/vi-tour-private-rag-1440.png), [VI touch tour](evidence/ai-package-tour/local/screenshots/vi-touch-tour-390.png), [VI card layout](evidence/ai-package-tour/local/screenshots/vi-pricing-1440.png), and the remaining locale/viewport captures in [screenshots](evidence/ai-package-tour/local/screenshots/).

## AI package tour — three independent popups — local — 2026-12-15

- Replaced the one-popup slide tour with three separate image-led popups visible at once for the active pricing plan. Desktop uses a zigzag placement around that plan (1 and 3 on one side, 2 on the other); below 1280px the popups stack below the active plan. At 500px and below, the stack reserves 88px on the right to keep clear of the fixed contact controls.
- Each connector is independently drawn from the measured checklist-label span to its matching popup boundary. Desktop popups and the connector SVG are portaled to `body`, avoiding fixed-position drift from transformed ancestors. Resize/scroll recomputes popup and line positions. Hover/focus highlights the related popup; touch opens the same three-panel list. Escape/outside press/close dismiss the group, and reduced motion disables entrance and dash motion.
- Browser suite was extended for simultaneous popup persistence, all nine VI/EN copy and local-image mappings, the exact SVG endpoint geometry, 14 responsive samples, touch, keyboard, outside-dismiss, reduced motion, and no horizontal overflow. A flaky breakpoint assertion that depended on pointer position was changed to explicit keyboard focus for deterministic responsive measurement.

### Verification

- `NEXT_DIST_DIR=.next-ai-package-tour-multi npm run build` — passed. Existing notices: multiple root/frontend lockfiles and stale Browserslist data. Restored Next.js's generated `frontend/tsconfig.json` include change.
- `npm run type-check`, scoped ESLint for `AIPackagePricingTour.tsx` and `ai-package-tour-browser.mjs`, and `git diff --check` — passed.
- Local standalone production preview at `http://127.0.0.1:18445`: Chromium passed 25 checks, 61 connector geometry samples and 14 locale/viewport samples (1440, 1280, 1024, 768, 390, 360, 320px for VI and EN). Maximum connector endpoint error: 0 CSS px. No page errors, application-console errors, or external warnings.
- Evidence: [JSON browser report](evidence/ai-package-tour/local/multi-popover/report.json), [VI desktop zigzag](evidence/ai-package-tour/local/multi-popover/screenshots/vi-three-popups-1440.png), [VI mobile stack](evidence/ai-package-tour/local/multi-popover/screenshots/vi-three-popups-mobile-stack-390.png), and remaining viewport captures in [screenshots](evidence/ai-package-tour/local/multi-popover/screenshots/).
- Initial status: local only; no commit, merge, or push was performed. Production remained on the prior single-popup implementation until the rollout below.

## AI package tour — three independent popups — production — 2026-12-18

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:4b435da0dd21d5a86e4bc8f1abe6b9b9dc1a33c958ed1d9fe0545b402a68ad96`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-021116`.
- Only the frontend service was recreated. Container health is `healthy` on `100.109.54.207:18443`; `/vi` and `/en` returned HTTP 200 inside the container and through the public domain.
- Production Chromium passed 25 checks, 61 connector geometry samples and 14 VI/EN responsive samples at 1440/1280/1024/768/390/360/320px. Maximum connector endpoint error: 0 CSS px. No page or application-console errors. Two Cloudflare Insights CSP blocks were recorded separately as external warnings.
- Evidence: [production JSON report](evidence/ai-package-tour/production/multi-popover/report.json), [VI desktop zigzag](evidence/ai-package-tour/production/multi-popover/screenshots/vi-three-popups-1440.png), [VI mobile stack](evidence/ai-package-tour/production/multi-popover/screenshots/vi-three-popups-mobile-stack-390.png), and remaining captures in [screenshots](evidence/ai-package-tour/production/multi-popover/screenshots/).

## AI package popup headers — local refinement — 2026-12-18

- Removed the “Mục 01/02/03” / “Item 01/02/03” eyebrow and X close button from each implementation popup. Kept the feature title, description, photo, and checklist connector.
- Updated the browser-test interactions to dismiss desktop panels with Escape and touch panels by tapping the active checklist again. The test source was updated but not run for this small refinement.
- Built and deployed after the annotation cleanup and mobile-hover change using `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Image: `sha256:e661cc0b9247fa3e1c2392c51b3932bfcd1620d2eb8cdeef9dafdbde4c10f0ff`; rollback: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-022048`. Container health is `healthy`, and `/vi` and `/en` returned HTTP 200 in the container and through the public domain.
- The deployment script's production smoke checks passed. The browser suite was not rerun against this deployment.

## AI package tour — disable mobile hover — local source update — 2026-12-18

- Popup hover activation is now limited to fine-pointer devices at widths >=768px. Mobile/tablet-width pointer hover will not open annotation popups. Explicit checklist taps and keyboard focus remain available; resizing a desktop hover state into the compact layout closes that hover tour.
- Added a browser assertion for pointer hover at 390px and updated the section guidance. The browser suite and production build were not run for this source-only change; production has not been updated.

## Software-by-industry imagery — research and replacement — local — 2026-12-18

- Audited all 12 active stage images in “Giải pháp phần mềm chuyên biệt theo lĩnh vực”. The previous set mixed unrelated stock scenes (for example a street courier for TMS and a small repair workshop for factory maintenance) with varied color/lighting.
- Researched current Vietnam industrial/logistics cues from Frasers Property's planned SPX cross-dock in Yên Mỹ, Nippon Express Dinh Vu Logistics Center in Hải Phòng, Gemadept distribution centers, and Binh Dang's Vietnam factory photography. Applied high-rack warehousing, dock/yard movement, visible line work, real equipment scale and documentary framing. Reference details and links are in `evidence/software-ecosystem-refresh/IMAGE_SOURCES.md`.
- Generated 12 original photorealistic illustrative assets with the built-in image generation tool, one per step: five manufacturing, five logistics and two construction. All use a consistent bright industrial treatment with steel-blue shadows, restrained safety-yellow accents and the active work subject to the left of the text overlay. No logos or readable UI text are present.
- Converted the assets to local WebP at up to 1600px / quality 82; total asset size is about 1.7 MB. Stored under `frontend/public/images/software-ecosystem/operations/`. Each step keeps a unique image and stage-specific alt text no longer asserts a specific location or real deployment.
- Updated the bilingual browser test to require the new local path and meaningful alt text while retaining per-step image uniqueness assertions. Updated the homepage section brief and image-source research notes.
- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:7f80187bf4e9f65d9e19632b533fbe288b5b351217e8637174a34446cd20f750`; rollback: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-024314`. Container health is `healthy`; `/vi` and `/en` returned HTTP 200 in-container and through the public domain.
- Production asset smoke check returned HTTP 200 with `image/webp` for all 12 new image URLs. The software-ecosystem browser suite was not rerun for this rollout. No commit, merge or push was performed.

## CMS environment cleanup — production — 2026-12-15

- Removed Strapi/PostgreSQL/preview keys from root `.env`, `frontend/.env.local`, and both tracked env examples. Removed the unused stale `.env.production` and `docker-compose.prod.yml`; the active Compose file now describes only the frontend and passes no CMS variables.
- Removed the Strapi token build args and image host/CSP allowances. Runtime validation no longer requires CMS settings. Contact, promotion, and business inquiry submissions now use server-side email routes; the inquiry form no longer exposes a CMS token. Removed the CMS env inspection and webhook endpoints.
- `npm run type-check`, scoped ESLint, and `docker compose --env-file .env -f docker-compose.yml config --services` passed. Production deployment passed; the frontend is healthy and `/vi` plus `/en` return HTTP 200 inside the container and on the public domain.
- Live container inspection confirmed no `STRAPI_*`, `NEXT_PUBLIC_STRAPI_*`, `POSTGRES_*`, `DATABASE_*`, or preview-secret variables. The retained environment covers the frontend port, public site/reCAPTCHA/chat settings, and SMTP/email delivery.
- Current image: `sha256:a9416797e3ec55b2217996f86064bd77e274773906e24d3d3b973a57bb3bbbb7`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261215-141407`.
- Limitation: legacy CMS types and dormant compatibility helpers remain in the source tree; their exported environment values are empty and no CMS configuration is injected. The removed tracked production Compose file contained credentials in repository history; deleting it from the current tree does not remove those historical blobs, so rotate any still-active credentials.

## Software-by-industry mobile and tablet layout — local — 2026-12-18

- Kept the approved desktop order and styling at 1060px and above. At 660–1059px, the full five-step process navigator appears before the image, fits without horizontal scrolling, reduces SVG size to 40px, and reserves space for the fixed contact rail. At widths below 660px, the navigator becomes a compact progress rail with a visible active title and five directly selectable acronym controls; full stage titles remain accessible to assistive technology.
- Narrow-screen photos keep their source focal position in an approximately 1.55:1 frame, capped at 520px on tablet. Active detail content moves below the photo with a 64px right safe area so text and capability chips do not sit beneath the fixed contact controls. The existing shared React state, autoplay cadence, GSAP progress and active-icon loop remain in place.
- Updated the section brief, responsive browser assertions and screenshots for 660, 820, 1024, 1280, 1440 and 390px. The responsive suite also exercises 1920, 1060, 1059, 768, 430, 360 and 320px, direct selection of all five mobile steps, the changing active title and keyboard End navigation.

### Verification

- `npm run type-check`, scoped ESLint, `node --check tests/software-ecosystem-browser.mjs`, and `git diff --check` passed.
- `NEXT_DIST_DIR=.next-software-ecosystem-responsive npm run build` passed. Next.js reported the existing duplicate root/frontend lockfiles and stale Browserslist data. Its generated `frontend/tsconfig.json` change was restored afterward.
- Local production preview used `http://127.0.0.1:3432`. The software section's VI/EN content, all industry step counts, keyboard navigation, desktop overlay geometry, and 13 viewport layouts passed. The measured document width equals the viewport at every tested width; stage navigation has no horizontal scroll; the active detail panel and controls retain the contact-rail inset. Page and console errors were empty.
- The encompassing browser script then stopped in a later, unrelated AI-package assertion: the featured option expected `href="#contact"` but received no `href`. This check is outside the software section; see the failure and successful responsive metrics in [browser report](evidence/software-ecosystem-refresh/browser-report.json).
- Preview captures: [mobile navigator](evidence/software-ecosystem-refresh/screenshots/vi-logistics-mobile-390.png), [mobile stage detail](evidence/software-ecosystem-refresh/screenshots/vi-logistics-detail-mobile-390.png), [tablet at 660px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-layout-660.png), [tablet at 820px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-layout-820.png), [tablet at 1024px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-layout-1024.png), and [desktop at 1440px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-layout-1440.png).
- No production deployment, commit, merge, or push was performed.

## Software-by-industry mobile stepper refinement — production — 2026-12-18

- Mobile (<660px) now shows only the five stage controls; the duplicate `01 / 05` and active-title row is removed. SVGs are 40px, and the mobile image no longer runs the image-opening clip-path/zoom transition.
- Mobile autoplay advances every 2 seconds. A user selection resets the autoplay clock and waits 5 seconds before advancing again. Tablet/desktop keep their existing 7-second interval and 10-second manual pause. Reduced-motion, hidden-tab and offscreen pauses remain active.
- Updated the section instructions and existing browser assertions to reflect the mobile control, icon-size and cadence contracts. `npm run type-check`, scoped ESLint, and `git diff --check` passed. The full browser suite was not run in this deployment.
- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:956d84a6e8df2766e85e521afbbc4ca76d327c12b802afb29723f0912858f6f1`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-032726`. Container health is `healthy`; `/vi` and `/en` returned HTTP 200 in-container and through the public domain.

## Software-by-industry continuous cross-tab sequence — local — 2026-12-18

- Reordered the industry selector to Manufacturing → Construction → Logistics, centered the tab group and its wrapping labels, and made Manufacturing the initial selection.
- Fixed the one-shot timer by rescheduling after each stage state change. The 1.5-second autoplay now advances through the five Manufacturing stages, two Construction stages, and five Logistics stages, then loops to Manufacturing. Clicking a tab or stage pauses the same sequence for 5 seconds and resumes from that selection. Reduced-motion, offscreen and hidden-tab pauses remain.
- Updated the bilingual section browser contract for the new order, centered wrapping labels, 1.5-second cadence, manual pause, and all 12 cross-tab transitions. Section guidance now describes the same behavior.
- `npm run type-check`, scoped ESLint, `node --check tests/software-ecosystem-browser.mjs`, `git diff --check`, and `NEXT_DIST_DIR=.next-software-industry-cycle npm run build` passed. The local browser run traversed the software section checks, including responsive sizes and the full 12-step loop. Desktop and mobile captures: [1440px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-layout-1440.png) and [390px](evidence/software-ecosystem-refresh/screenshots/vi-logistics-mobile-390.png). The encompassing browser run later stopped at the unrelated AI package assertion in `software-ecosystem-browser.mjs` (`featured option` expected `href="#contact"`, received `null`, line 428). No production deploy, commit, merge or push was performed.

## Software-by-industry continuous cross-tab sequence — production — 2026-12-18

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:51a095686d21a62f38c52a02fd53e1236926c3b5ddb3811d09e83dea6e5f7d8d`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-035946`.
- Frontend container is `healthy`; `/vi` and `/en` returned HTTP 200 in-container and through the public domain.

## SFactory mobile/tablet responsive layout — local — 2026-12-18

- Replaced the narrow-screen five-card swipe/grid with five direct module controls and one active panel. Below 660px the panel stacks its SVG above the copy and uses compact acronym controls; 660–1059px shows labeled controls and a two-column illustration/content panel. At 1060px and above the existing desktop card layouts remain intact.
- The existing 12-second GSAP timeline is the only clock for both motion and active-panel changes. Autoplay advances through APS → WMS → MES → QMS → AES and wraps; selecting a step seeks that shared timeline to its beat and resumes. Keyboard arrows, Home, and End work; reduced motion stops autoplay but retains manual selection. Selected stage state survives viewport changes.
- Added the responsive browser suite `frontend/tests/sfactory-responsive-browser.mjs` and package command `npm run test:sfactory-responsive:browser`.

### Verification

- `npm run type-check`, scoped ESLint, `node --check tests/sfactory-responsive-browser.mjs`, `git diff --check`, and `NEXT_DIST_DIR=.next-sfactory-responsive npm run build` passed. The build reported existing duplicate lockfiles and stale Browserslist data; Next.js's generated `frontend/tsconfig.json` include change was restored afterward.
- Local production browser QA passed in VI and EN, including keyboard navigation, manual selection, the full automatic loop and wraparound, reduced-motion selection, and 12 viewport widths from 320px through 1440px. Narrow layouts show exactly one active panel, desktop retains all five cards, responsive state persists, document width matches viewport width, and there are no page errors or application console errors.
- The browser report separately records the shared homepage ChatSocket timeout to `wss://neurosus.com/socket.io/` as an external integration warning; it did not affect the SFactory checks. No SFactory asset/font load failures occurred in the passing run.
- Evidence: [browser report](evidence/sfactory-responsive/browser-report.json), [mobile 390px](evidence/sfactory-responsive/screenshots/vi-layout-390.png), [tablet 660px](evidence/sfactory-responsive/screenshots/vi-layout-660.png), [tablet 768px](evidence/sfactory-responsive/screenshots/vi-layout-768.png), [tablet 1024px](evidence/sfactory-responsive/screenshots/vi-layout-1024.png), and [desktop 1440px](evidence/sfactory-responsive/screenshots/vi-layout-1440.png). The remaining viewport screenshots are in the same folder.
- This is a local implementation and verification only. Production was not deployed.

## SFactory mobile/tablet responsive layout — production — 2026-12-18

- Deployed the frontend with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. The frontend container is healthy; `/vi` and `/en` returned HTTP 200 in-container and through the public domain.
- Production image: `sha256:05106eab2904b48e801ee72ffeb19f4f981acf97c1721ff86bc9355f6ac54c90`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-043111`.
- The browser suite passed against `https://nguyenduongtech.com` in both locales and all 12 widths, including the automatic stage loop and responsive panel arrangement. No page errors or application console errors were found. The report separates expected canceled image requests during viewport changes from external Cloudflare CSP and ChatSocket warnings.
- Evidence: [production browser report](evidence/sfactory-responsive/production/browser-report.json) and [production screenshots](evidence/sfactory-responsive/production/screenshots/).

## TracePrint mobile pinned image carousel — local — 2026-12-18

- Replaced the long mobile-only vertical TracePrint details with a pinned image-card viewport under 660px. Scroll scrubs a 5-stage sequence with outgoing cards rotating and leaving left as the next industrial image/card moves forward. The foreground card, active title and rail state stay synchronized throughout the handoff. The five-stage rail supports direct selection, and the same timeline reverses naturally when scrolling upward.
- Kept the existing desktop/tablet two-column section at widths >=660px. Before enhancement and when `prefers-reduced-motion` is enabled, the five cards remain readable in regular document flow. Reused existing local barcode and OT images; added three optimized illustrative AI-generated WebP assets for RFID, laser marking and verification. These are illustrative factory scenes, not customer-site photography.
- Resolved a pinning interaction with global `content-visibility:auto`: while the mobile ScrollTrigger matchMedia setup is active, the enclosing section is temporarily measurable (`content-visibility:visible`) and its prior inline value is restored on teardown. The animation uses the existing GSAP stack; no package was added. Research references: [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) for pin/scrub/labels/snap/refresh and the open-source [scroll-effects recipe](https://github.com/johnpolacek/animaxxing-skills/blob/main/skills/animaxxing/references/recipes/scroll-effects.md) for pinned card-stack patterns.

### Verification

- `npm run type-check`, scoped ESLint on the changed TSX/test files, and `npm run test:traceprint-mobile:browser` passed against the local production-mode standalone preview at `http://127.0.0.1:3461`. Existing production build was used; no app source changed after it was generated.
- Playwright: 10 content/interaction assertions and 11 viewport checks passed. Tested VI/EN, five correct image/title mappings, scroll forward/back, rotated-card handoff, reduced-motion fallback, 320/360/390/430/659px mobile, and preserved 660/820/1024/1060/1280/1440px tablet/desktop presentation. No page errors, app console errors, or horizontal overflow. The homepage's existing `wss://neurosus.com/socket.io/` timeout appeared as an external warning and is unrelated to this section.
- Evidence: [browser report](evidence/traceprint-mobile/browser-report.json), [mobile stage 1](evidence/traceprint-mobile/screenshots/vi-stage-01.png), [card handoff](evidence/traceprint-mobile/screenshots/vi-transition-02-03.png), [320px](evidence/traceprint-mobile/screenshots/vi-layout-320.png), and [desktop 1440px](evidence/traceprint-mobile/screenshots/vi-desktop-1440.png). All five per-stage captures and tablet captures are in `evidence/traceprint-mobile/screenshots/`.
- Initial implementation was verified in local production preview before the production rollout below.

## TracePrint mobile pinned image carousel — production — 2026-12-18

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Image: `sha256:6878c4508789605340bce5562fdedf39d7f2bf8793fb92f122af3d21c5b741cd`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-065910`.
- The frontend container is healthy. The deployment script verified `/vi` and `/en` inside the container and through `https://nguyenduongtech.com` with HTTP 200.
- The TracePrint browser suite then passed against production: 10 interaction/content checks and 11 viewport checks, including all five image/title mappings, foreground/title synchronization during card handoff, reverse scroll, reduced-motion fallback and preserved tablet/desktop layouts. No page errors or application console errors. External warnings were Cloudflare Insights blocked by the current CSP and the existing ChatSocket timeout to `wss://neurosus.com/socket.io/`; neither is part of the TracePrint carousel.
- Production browser report and captures: [browser report](evidence/traceprint-mobile/browser-report.json), [390px card handoff](evidence/traceprint-mobile/screenshots/vi-transition-02-03.png), [1440px desktop](evidence/traceprint-mobile/screenshots/vi-desktop-1440.png), and all stage/viewport screenshots in `evidence/traceprint-mobile/screenshots/`.

## TracePrint zig-zag card deck and lower viewport gap — local — 2026-12-18

- Increased the mobile pinned viewport cap from 510px to 620px while preserving the short-screen clamp. On a 390×844 viewport, the scene now occupies y=88–708 and the unused lower area is 136px (previously 246px). Copy and step controls were given a safe inset for the floating contact rail.
- Replaced the single same-angle card stack with five visible layered cards: alternating ±4° rotation, alternating ±12px horizontal position, 9px vertical offset per layer, and progressively reduced scale/opacity. On scroll, the foreground card moves left as all remaining cards advance one depth; reverse scrolling restores the previous deck. Step/title state follows the promoted foreground card.
- Removed the no-op final tween; the last card label is aligned inside the final incoming card's settling tween to avoid an empty tail while keeping direct final-step selection inside the pin.
- `NEXT_DIST_DIR=.next-traceprint-deck npm run build`, `npm run type-check`, scoped ESLint and `npm run test:traceprint-mobile:browser` passed. Playwright verified the five alternating layer poses, card deal handoff, stage identity, reverse scroll, contact rail clearance and reduced gap at 320×568, 360/390/430/659×844; desktop/tablet layout remained unchanged at 660/820/1024/1060/1280/1440px. No page errors, app console errors or horizontal overflow. External `ERR_NETWORK_CHANGED`/ChatSocket notices were isolated from the component.
- Evidence: local browser report `evidence/traceprint-mobile/deck-local/browser-report.json`, [390px deck](evidence/traceprint-mobile/deck-local/screenshots/vi-stage-01.png), [scroll handoff](evidence/traceprint-mobile/deck-local/screenshots/vi-transition-02-03.png), [390px layout](evidence/traceprint-mobile/deck-local/screenshots/vi-layout-390.png), and [320px layout](evidence/traceprint-mobile/deck-local/screenshots/vi-layout-320.png).

## TracePrint zig-zag card deck and lower viewport gap — production — 2026-12-18

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Image: `sha256:047bbcc2e0729bc66fe6cc6ce7c95c6e83d40601f6895465032a4f5a651662bb`; rollback: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-072154`.
- Frontend container is healthy; `/vi` and `/en` returned HTTP 200 inside the container and through `https://nguyenduongtech.com`.
- Production Playwright passed 11 checks across 11 viewport configurations, including the 390px bottom-gap target, the visible five-card alternating deck, scroll/reverse, contact rail clearance, reduced motion and preserved tablet/desktop view. Page errors and application console errors were empty. External warnings were Cloudflare Insights blocked by the current CSP and the existing ChatSocket timeout.
- Evidence: [production browser report](evidence/traceprint-mobile/deck-production/browser-report.json), [390px stack](evidence/traceprint-mobile/deck-production/screenshots/vi-stage-01.png), [scroll handoff](evidence/traceprint-mobile/deck-production/screenshots/vi-transition-02-03.png), [390px layout](evidence/traceprint-mobile/deck-production/screenshots/vi-layout-390.png), and [desktop 1440px](evidence/traceprint-mobile/deck-production/screenshots/vi-desktop-1440.png).

## TracePrint mobile frame and step controls — local — 2026-12-18

- Removed the mobile-only outer frame and visible `TRACEPRINT` / `01 / 05 · title` header; retained the individual image-card border, stage number on the card, and screen-reader stage announcement.
- Centered the five number buttons below the card with 8px gaps and centered the progress track to match. Desktop and tablet layout remain unchanged.
- `NEXT_DIST_DIR=.next-traceprint-controls npm run build`, `npm run type-check`, scoped ESLint, `node --check tests/traceprint-mobile-browser.mjs`, and `git diff --check` passed. Playwright passed 12 browser checks across 11 viewport configurations, with no page or application console errors or horizontal overflow. The existing shared ChatSocket timeout was external to TracePrint.
- Evidence: [browser report](evidence/traceprint-mobile/controls-local/browser-report.json), [390px mobile](evidence/traceprint-mobile/controls-local/screenshots/vi-stage-01.png), [320px controls](evidence/traceprint-mobile/controls-local/screenshots/vi-layout-320.png), and [1440px desktop](evidence/traceprint-mobile/controls-local/screenshots/vi-desktop-1440.png).
- Local verification completed before the production rollout recorded below.

## TracePrint mobile frame and step controls — production — 2026-12-18

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:a080cba7e3ac7637ef5cda00da766f0d6db484ed3412fecc08d2b3d136a70603`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-074057`.
- The frontend container is healthy; `/vi` and `/en` returned HTTP 200 both inside the container and through the public domain.
- Production browser verification passed 12 checks across 11 viewport configurations. Page errors and application console errors were empty. External warnings were the existing Cloudflare Insights CSP block and ChatSocket timeout.
- Evidence: [browser report](evidence/traceprint-mobile/controls-production/browser-report.json), [390px mobile](evidence/traceprint-mobile/controls-production/screenshots/vi-stage-01.png), [320px controls](evidence/traceprint-mobile/controls-production/screenshots/vi-layout-320.png), and [1440px desktop](evidence/traceprint-mobile/controls-production/screenshots/vi-desktop-1440.png).

## TracePrint section-bounded mobile card scroll — local — 2026-12-18

- Production repro at 390×844 showed the fixed-duration ScrollTrigger pin releasing immediately after card 5 arrived. The scene reverted to normal flow and moved upward while TracePrint still occupied the viewport; the prior browser suite did not assert this release boundary.
- Replaced auto pin spacing with a sticky viewport inside an explicit TracePrint runway. The original 3.2-viewport card transitions are followed by a 0.65-viewport hold on card 5. Runway height and ScrollTrigger end are recalculated from the viewport/scene geometry on resize. At the runway boundary the scene exits with its section, leaving the next AI section unobstructed. Step-number navigation, snap labels, reverse scrolling, and the reduced-motion static layout remain.
- `NEXT_DIST_DIR=.next-traceprint-bounded npm run build`, `npm run type-check`, scoped ESLint, `node --check tests/traceprint-mobile-browser.mjs`, and `git diff --check` passed. Local Playwright passed 15 checks across 11 viewport configurations, including natural page scroll, all card stages, the card-5 hold, bounded section release, reverse selection, reduced motion and unchanged desktop/tablet. No page/application console errors; external ChatSocket timeout was isolated.
- Evidence: [production issue before the fix, 390×844](evidence/traceprint-mobile/bounded-local/production-before-release.png), [browser report](evidence/traceprint-mobile/bounded-local/browser-report.json), [card 5 held in place](evidence/traceprint-mobile/bounded-local/screenshots/vi-stage-05-hold.png), [section release](evidence/traceprint-mobile/bounded-local/screenshots/vi-section-release.png), and [card handoff](evidence/traceprint-mobile/bounded-local/screenshots/vi-transition-02-03.png).
- Local verification completed before the production rollout recorded below.

## TracePrint section-bounded mobile card scroll — production — 2026-12-18

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:19a98478c2bdd5bd528ac9774e03bd0b96069790a0c41596faa84ad4b5d152ed`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-082149`.
- The container is healthy; `/vi` and `/en` returned HTTP 200 in-container and through the public domain.
- Production browser QA passed 15 checks across 11 viewport configurations, including natural scrolling, the five cards, final hold, section-bounded release, reverse selection, reduced motion and desktop/tablet preservation. Page errors and application console errors were empty. External warnings were Cloudflare Insights blocked by CSP and the existing ChatSocket timeout.
- Evidence: [production browser report](evidence/traceprint-mobile/bounded-production/browser-report.json), [card 5 hold](evidence/traceprint-mobile/bounded-production/screenshots/vi-stage-05-hold.png), [section release](evidence/traceprint-mobile/bounded-production/screenshots/vi-section-release.png), and [desktop 1440px](evidence/traceprint-mobile/bounded-production/screenshots/vi-desktop-1440.png).

## Software ecosystem mobile image-source correction — local — 2026-12-18

- Confirmed the right-side fade/softness was baked into five source images; mobile has no image blur/filter rule. Replaced `manufacturing-line-feeding.webp` (ND-WMS · PROD), `manufacturing-quality-inspection.webp` (QMS), `manufacturing-preventive-maintenance.webp` (AES), `logistics-warehouse-control.webp` (WMS) and `logistics-proof-of-delivery.webp` (e-POD) with full-frame, sharp industrial scenes. All five remain 1600×900 WebP assets at the same paths, so desktop rendering and selection logic are unchanged. Updated alt text and image art-direction notes.
- Added mobile browser assertions for each target at 390×844: exact local asset, successful image decode, `object-fit: cover` and no CSS filter. `npm run type-check`, scoped ESLint and the production build passed. The targeted browser assertions passed for all five images, with no page or console errors. The broader browser suite also passed the software section checks and all 13 responsive widths before stopping at the unrelated AI pricing assertion (`href="#contact"`, received `null`).
- Evidence: [mobile browser report](evidence/software-ecosystem-image-refresh/browser-report.json), [ND-WMS · PROD](evidence/software-ecosystem-image-refresh/screenshots/vi-manufacturing-wms-prod-image-mobile-390.png), [QMS](evidence/software-ecosystem-image-refresh/screenshots/vi-manufacturing-qms-image-mobile-390.png), [AES](evidence/software-ecosystem-image-refresh/screenshots/vi-manufacturing-aes-image-mobile-390.png), [WMS](evidence/software-ecosystem-image-refresh/screenshots/vi-logistics-wms-image-mobile-390.png), and [e-POD](evidence/software-ecosystem-image-refresh/screenshots/vi-logistics-epod-image-mobile-390.png). Local verification only; production was not deployed.

## Software ecosystem mobile image-source correction — production — 2026-12-18

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:3cd3403aabc4aa6bcab9c91b4ade7b5cbf1a0ed587285f2f89bb948eece659f0`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261218-085715`.
- Frontend container is `healthy`; `/vi` and `/en` returned HTTP 200 inside the container and through the public domain. Production Playwright loaded all five refreshed images at 390×844 and verified the matching local path, image decode, `object-fit: cover`, and no CSS filter. No browser page errors occurred. The existing Cloudflare CSP block and `wss://neurosus.com/socket.io/` ChatSocket timeout were recorded as external console warnings.
- Evidence: [production browser report](evidence/software-ecosystem-image-refresh/production/browser-report.json) and [mobile screenshots](evidence/software-ecosystem-image-refresh/production/screenshots/). Production deployment completed; no commit, merge or push was performed.

## AI package pricing checklist tour disabled on mobile — local — 2026-12-19

- Disabled annotation-tour activation below 768px for pointer hover, checklist click/tap and keyboard focus. An open tour now closes when the viewport is resized below 768px. Tablet and desktop popup behavior remains available.
- Extended `frontend/tests/ai-package-tour-browser.mjs` to assert no popup or connector is rendered on mobile, checklist `aria-expanded` remains false, touch behaves the same, and resizing an open desktop tour closes it.
- `npm run type-check`, scoped ESLint, `node --check tests/ai-package-tour-browser.mjs`, `git diff --check`, and `NEXT_DIST_DIR=.next-ai-package-tour-mobile-off npm run build` passed. The local production-preview suite passed 29 checks, 61 connector geometry samples with 0px maximum error, and 14 locale/viewport samples. Page and application console errors were empty; four external `ERR_NETWORK_CHANGED` notices were isolated.
- Evidence: [local browser report](evidence/ai-package-tour/mobile-no-popup/local/report.json), [390px mobile view](evidence/ai-package-tour/mobile-no-popup/local/screenshots/vi-no-tour-mobile-390.png), and [touch view](evidence/ai-package-tour/mobile-no-popup/local/screenshots/vi-no-tour-touch-390.png). This change is local only; production was not deployed.

## AI package pricing checklist tour disabled on mobile — production — 2026-12-19

- Deployed with `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. Frontend image: `sha256:8a1a86f3c2bfa5c9b3e5dd7de058cdec424739c9d7e3827ba75ab66618620477`; rollback image: `vanhoadotbui2628/ai_enterprise_frontend:rollback-20261219-012153`.
- Frontend container is `healthy`; `/vi` and `/en` returned HTTP 200 inside the container and through the public domain. Production browser suite passed 29 checks, 61 connector geometry samples with 0px maximum error, and 14 locale/viewport samples. Popup and connector overlays remained absent for mobile hover/click/tap/focus, including after resizing an open desktop tour below 768px. Desktop/tablet behavior remained available. No page or application-console errors; two external warnings were isolated.
- Evidence: [production browser report](evidence/ai-package-tour/mobile-no-popup/production/report.json), [390px no-popup view](evidence/ai-package-tour/mobile-no-popup/production/screenshots/vi-no-tour-mobile-390.png), [touch no-popup view](evidence/ai-package-tour/mobile-no-popup/production/screenshots/vi-no-tour-touch-390.png), and [desktop tour](evidence/ai-package-tour/mobile-no-popup/production/screenshots/vi-three-popups-1440.png). Production deployment completed; no commit, merge or push was performed.
