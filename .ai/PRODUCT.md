# OMNISYNC AI — Business & Product Domain

This document defines the business domain, product offering, and technical delivery architecture of **OMNISYNC AI** (operated by Nguyễn Dương Solutions LLC) for AI agents needing deep domain understanding of the platform.

---

## 1. Corporate Identity & Positioning

* **Company Name**: OMNISYNC AI (under parent entity **Nguyễn Dương Solutions LLC**)
* **Core Tagline**: *"Next-Generation AI Operating System & Multi-Layer Integration Solutions"*
* **Business Model**: 
  * **Project-based (Track 02)**: One-time milestone-based custom developments.
  * **SaaS Subscription (Track 01)**: Recurring monthly/annual licenses for ready-made products.
  * **Pay-per-use**: Outcome-driven pricing based on performance volume.
* **Target Audience**: Vietnamese & Regional Enterprises seeking high-signal operation automation and robust AI systems.
* **Key Positioning Statement**: *AI is not an isolated addon feature — it is the central operating system around which legacy enterprise systems are integrated.*

---

## 2. The 4-Layer AI-Centric Architecture Stack

Every component, route, schema, and API flow in the codebase maps to one of the following four functional layers:

```
┌────────────────────────────────────────────────────────────────────────┐
│ 4. GOVERNANCE LAYER (Human-in-the-loop, Permission & Audit, Security)  │
├────────────────────────────────────────────────────────────────────────┤
│ 3. WORKFLOW LAYER   (Rules engine, API integrations, Alerting & CRM)   │
├────────────────────────────────────────────────────────────────────────┤
│ 2. AI CORE LAYER    (Computer Vision, NLP/LLM Agents, Forecast Model)  │
├────────────────────────────────────────────────────────────────────────┤
│ 1. DATA LAYER       (Data Lake, Camera feeds, WMS/ERP/CRM data pools)  │
└────────────────────────────────────────────────────────────────────────┘
```

1. **Governance Layer (L4)**: Controls system compliance, safety guardrails, audit logging, and manual human overrides/handoffs.
2. **Workflow Layer (L3)**: Orchestrates business rules, translates AI classifications into operational events, sends alerts, and integrates with downstream communication platforms.
3. **AI Core Layer (L2)**: Processes raw media and text through specialized models (e.g., OpenCV, PyTorch, LLMs) to generate structural classification data.
4. **Data Infrastructure Layer (L1)**: Aggregates real-time streams (camera RTSP feeds, IoT sensor telemetry) and bridges traditional databases (ERP, CRM, WMS).

---

## 3. Product Offerings (Two Core Tracks)

### Track 01 — Packaged Solutions (Giải Pháp Có Sẵn)
*Designed for fast, cost-effective deployments with minimal customization overhead.*

* **VisionGuard AI**:
  * *Domain*: Real-time camera HSE (Health, Safety, and Environment) monitoring for industrial sites and civil construction.
  * *Features*: Worker tracking, PPE compliance checks (hard hats, safety vests), intrusion alerts, and floor map dashboards.
  * *Primary Outcomes*: Reductions in site safety incident rates and automated compliance logging.
* **OmniFlow AI**:
  * *Domain*: Livestream commerce workflow automation.
  * *Features*: Real-time comment analysis, order closing, automated customer messaging, and shipping commission tracking.
  * *Primary Outcomes*: Higher checkouts and reduced labor cost during live events.
* **DentaMind AI**:
  * *Domain*: Clinical/Dental assistant agent.
  * *Features*: Pre-screening patient triage (image uploads), 24/7 symptom consultation, CRM lead ingestion, and routing to human staff.
  * *Primary Outcomes*: Lower customer response wait times and higher booking conversions.

### Track 02 — Custom Solutions (Giải Pháp May Đo)
*Designed for enterprise clients needing specialized models and deep integration.*

* Proprietary custom model training on client-owned datasets.
* End-to-end full-stack systems spanning mobile, web, and custom IoT edge hardware.
* Direct legacy integration into systems like SAP ERP, Salesforce CRM, or warehouse MES/WMS.

---

## 4. Brand & Design System Bounds

To maintain the professional enterprise appearance:
* **Primary Branding Accent**: `#E8351A` (OMNISYNC signature red-orange).
* **Corporate Accents**: `#1A1A2E` (navy-black) on `#F7F5F2` (warm off-white) surfaces, with `#0D0D0D` (deep black) for high-contrast cards.
* **Typography Standards**:
  * *Headings & Body*: Professional readability (`Inter` font-family).
  * *Technical labels & numbers*: Monospace (`JetBrains Mono`).
  * *Default browser system fonts*: Strictly forbidden.
* **Animations**: Entrance transitions must be clean, minimal, and bound to the compositor thread using the `PerformanceAnimation` CSS wrapper to ensure stable 60fps rendering.
* **Code Cleanliness & Localization**:
  * *Mock Databases & Static Matrices*: Always isolate detailed product pages' data structures in `@/src/lib/constants/` or `@/src/lib/api/mockDb.ts` rather than hardcoding lists directly in component render code.
  * *Architecture Constants*: Leverage `ARCHITECTURE_LAYERS` in `@/src/lib/constants/architecture.ts` and `getArchitectureIcon` helper for rendering standard AI layers.
  * *Translations*: Always use localized labels in `locales/vi.json` and `locales/en.json` (e.g. `solutions_page` namespace) using next-intl.

---

## 5. Editorial Tone & Vocabulary Rules

When generating copy or interfaces:
* **Use Professional Terms**: Say *data fabric*, *inference server*, *computer vision model*, *HSE compliance*, or *commission reconciliation*. 
* **Avoid Consumer Buzzwords**: Do not use vague terms like "AI magic", "smart engine", or "AI-powered everything".
* **Lead with Business ROI**: Frame features around outcomes (e.g., *"reduced HSE compliance audit duration by 80%"* or *"reconciled 10,000 livestream checkouts automatically"*).
