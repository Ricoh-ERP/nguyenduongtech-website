# 05 — Art direction, visual asset and SVG motion prompts

## Design language

Use the live ND SYSTEM homepage light industrial style: navy `#102a43`, deep blue `#173a54`, muted text `#536b7d`, teal `#087e89`, cyan `#168eae`, light surfaces `#e9f2f7`, `#eef4f8`, `#f7fafc`, border `#d3e0e9`. These values are observed in existing code; test contrast at final sizes and adjust locally if needed. Technical labels can use existing mono alias but not for long prose. Verify Tailwind font aliases. New section: generous readable spacing, thin technical rules, square/2–6px corners, high-contrast text, technical diagrams and realistic work context. One dark navy focal diagram is acceptable inside the light shell, not a dark global redesign. Avoid purple SaaS gradients, neon, glowing brain, floating robot, ornamental particles, glassmorphism, generic stock imagery, randomly scattered bento cards, and endless scroll effects. Motion communicates data flow, evidence linkage or state changes only.

## Existing asset inventory (verify visual, license and actual files locally)

| Path under `frontend/public` | Observed size | Suggested usage |
|---|---:|---|
| `industries/server-infrastructure.webp` | 222,950 B | Optional deployment context image; inspect content before use; no claim of actual ND customer server |
| `industries/ot-integration.webp` | 123,218 B | Existing industrial integration story; optional small supporting photo |
| `industries/smart-workstation.webp` | 129,462 B | Existing smart workstation; optionally contextual ops case |
| `industries/traceprint-line.webp` | 144,020 B | Existing industry image; avoid redundant reuse near current collage |
| `sfactory/smart-factory-floor.webp` | 156,190 B | Optional manufacturing context; no proof of AI deployment |
| `hero/nd-system-factory-overview-poster.webp` | 575,944 B | Existing hero, leave unchanged |
| `hero/nd-system-factory-overview.mp4` | 7,347,660 B | Existing hero video, do not duplicate or add video for this feature |

The existence and sizes are verified from GitHub tree; image pixels and usage rights were not verified. Do not re-use company/partner photos as enterprise AI case studies. Existing images in current AI section retain their explicit disclaimer. Never hotlink unknown images or lift competitors' UI screenshots. Do not generate imagery with real customer logo or identifiable confidential data.

## New asset manifest and generation briefs

Create only assets actually used. Prefer original SVG + HTML workbench to a raster screenshot for the interactive demo. Any generated photo must be illustrative, realistic, accessible alt text, licensed for commercial site use, tracked in `ASSET_MANIFEST.md` (source/tool, prompt, date, license, dimensions, byte size, crop, alt VI/EN, owner). Store self-contained optimized WebP under `frontend/public/enterprise-ai/`. No runtime image generation, external URL, local machine paths, or user-specific caches. Use Next Image `sizes`, width/height and lazy loading below fold. Optional photos can be omitted when diagram tells story better. Proposed budgets: 100–180 KB per WebP after inspection, no more than 350 KB total new raster above demo; preserve visual fidelity, measure actual sizes.

| Name | Type / target | Art direction prompt |
|---|---|---|
| `private-ai-infrastructure.webp` | Optional, 1200x800 | Photorealistic private enterprise server room in a modern Vietnamese manufacturing facility, realistic rack hardware and cable management, restrained blue/teal palette, daylight-neutral industrial photography, no logos, no people unless relevant, no text, no invented security badges, eye-level composition, landscape. |
| `executive-decision.webp` | Optional, 1200x800 | Vietnamese enterprise leadership team in a practical industrial office, reviewing a printed report and screen together, candid professional atmosphere, natural proportions and hands, balanced daylight, no legible private data or company logo, no glowing AI hologram, calm navy/teal palette, editorial documentary style. |
| `knowledge-pipeline.svg` | Required original vector or TSX inline SVG | Precisely labeled document stacks, ERP/database cylinders, validated ingestion and policy gates, vector/metrics lanes, private inference core, answer/strategy outputs. Architectural technical drawing, orthogonal connectors, readable silhouettes, original geometry. |
| `deployment-topology.svg` | Required original vector or TSX inline SVG | Customer boundary, identity gateway, internal application server, model/embedding server, storage, audit; controlled external arrow only for hybrid. Distinct profiles, no tiny rack details at mobile. |
| `enterprise-ai-poster.svg` | Optional static fallback | Same final topology at a static view; accessible HTML summary accompanies it. No decorative artwork that introduces unverified capabilities. |

If image generation tools such as Recraft or Blender are available locally, use them only if asset output quality, rights and weight can be verified. Recraft-style vector generation can provide a base illustration, but reconstruct semantic nodes and paths in SVG so states are controllable; convert text labels to localized HTML/SVG rather than generating text into images. Blender/Three.js is not required; only evaluate a lightweight pre-rendered diagram if it conveys something materially better and does not hurt performance. Do not add WebGL solely for effect.

## SVG icon system

Reuse Lucide React (already in manifest). Verify actual icon exports in installed version via TS build; select equivalents if named export changed. Outline stroke 1.6–2px, 24x24 viewBox, `currentColor`, consistent cap/join, no mixed icon families. Use 20–24px for controls, 28–36px for capability art. Decorative icons aria-hidden; icon-only control accessible label. Never download or redraw unauthorized logos.

| Purpose | Candidate Lucide names |
|---|---|
| Documents / PDF / DOCX | FileText, Files, FileSearch |
| Excel / sales data | FileSpreadsheet, Table2, ChartNoAxesCombined |
| Data source | Database, HardDrive, Layers |
| Ingestion / refresh | UploadCloud, ScanLine, RefreshCw, ListChecks |
| RAG / retrieval | Search, Network, BookOpen, Quote |
| Model / agent | BrainCircuit, Cpu, Bot, Workflow |
| Source evidence | BookOpenCheck, ExternalLink, FileCheck, Link2 |
| Analytics / sales | ChartLine, ChartColumn, TrendingUp, TrendingDown |
| Strategy | Target, Compass, ListTodo, Flag, TriangleAlert |
| Departments | BriefcaseBusiness, Users, Factory, Warehouse, Wallet, Package |
| Infrastructure | Server, Cloud, Network, ShieldCheck, LockKeyhole, KeyRound, History |
| Controls | Play, Pause, RotateCcw, ChevronDown, ArrowRight, Info, CheckCircle2 |

Original SVG components: `EnterpriseDataFlow`, `KnowledgeEvidenceLink`, `PrivateDeploymentTopology`. Use scoped `useId()` for defs/masks/markers or stable prefix; verify React SSR and unique IDs across duplicated locale paths. `viewBox` desktop approx 960x520; mobile simplified vertical 360x560 with separate arrangement, do not scale desktop text below 12 CSS px. Use responsive HTML labels where possible. SVG `title`/`desc` and accessible summary; if decorative, aria-hidden and full textual equivalent. Use no external filters, embedded script, remote image, font path or unlicensed SVG. Ensure contrast and hit targets. For nodes with interactions, use actual HTML buttons outside/in accessible overlay, not hover-only SVG groups.

## Motion storyboard (GSAP + CSS / Framer Motion where justified)

Animation 1: Enterprise Data Flow, 7 seconds illustrative cycle, triggered when section visible and user allows motion. Build static complete graph first. Stages (timeline labels): 0–0.8 sources highlight and path reveals; 0.8–1.8 ingestion validates; 1.8–2.8 branch into RAG and metrics lanes, each path trace and small capped signal dots; 2.8–3.8 retrieval/index and calculation nodes light; 3.8–4.8 private core receives both; 4.8–5.8 evidence-backed response/analytics/strategy outputs; 5.8–7.0 pause on full graph. Explicit Replay/Pause if looping, no forced endless cycle. Make arrows directional and correct; governance rail stays visible throughout. Use GSAP DrawSVGPlugin if installed/export/license verified; otherwise stroke-dasharray/dashoffset. MotionPathPlugin optional for one or two signals, not dozens. Use `useGSAP` scoped to section ref, `gsap.matchMedia` for reduced motion/mobile, context cleanup on route change, intersection and visibility pause. Never bind GSAP and Motion to same property on same element. Do not scrub essential text opacity to 0; all readable even without JS. No global smooth-scroll or scroll hijacking.

Animation 2: Evidence demonstration. User selects question, highlights matching document, reveal answer and citation (150–250ms). Clicking citation opens actual sample text panel and highlights relevant excerpt. Use CSS transition or installed Framer Motion `AnimatePresence` for localized panel, no fake AI typing or artificial delay. Screen reader gets one concise status update, not per word. Reset returns default state. Keyboard focus remains on invoked control unless opening dialog.

Animation 3: Analytics workbench. On filter change, compute totals from fixture; chart updates in 200–350ms without hiding table; respect reduced motion. Trend line/bars use honest axis and units, no animated count from unrelated fake numbers. Show evidence drawer and breakdown. No endless chart wobble.

Animation 4: Strategy support. Sequential reveal of observation → source → hypothesis → proposed action on explicit selection; 150–250ms, no floating cards. Deployment profile transitions highlight active boundary and approved gateway; use SVG path opacity and CSS/GSAP state changes. Mobile: static topology and short state transitions; no pinning or horizontal scroll.

## Asset/visual gate

Create storyboard stills and screenshots for each key state; verify against actual website and real localized copy. At desktop and 390/320px: no tiny labels, clipping, horizontal overflow, contrast failure, misleading paths, unapproved imagery, excessive section height or duplicate motion. Check SVG accessibility, unique IDs, reduced motion, cleanup and hidden-tab pause. Provide evidence (files, screenshots, bytes, licenses). If optional photos unavailable or rights unclear, ship original vector and text; do not replace with placeholders or fabricate image generation success.
