# OMNISYNC AI — Codebase Transformation Prompt

## Agent: Senior Full-Stack Engineer + Product Designer

### Mission: Convert a dental clinic Next.js/Strapi codebase into an enterprise B2B AI solutions platform

---

## CONTEXT & BACKGROUND

You are taking over a working codebase originally built for a dental clinic SaaS product (Next.js 14 frontend + Strapi CMS backend). Your job is to completely repurpose it — content, structure, design system, and data models — into a polished enterprise B2B platform for **OMNISYNC AI**, a Vietnamese AI technology company that delivers AI-Centric operating systems and multi-layer integration solutions for enterprises.

This is NOT a reskin. This is a full product transformation. The dental-specific terminology, schemas, UI patterns, and workflows must be completely replaced with enterprise AI product logic.

---

## COMPANY OVERVIEW: OMNISYNC AI

**Company:** OMNISYNC AI (under Nguyễn Dương Solutions LLC)
**Tagline:** _"Next-Generation AI Operating System & Multi-Layer Integration Solutions"_
**Positioning:** AI is not a standalone feature — AI is the central nucleus around which all business operations are structured.
**Market:** Vietnamese enterprises seeking to deploy AI systems (Computer Vision, AI Assistants, Workflow Automation)
**Business Model:** Project-based (custom builds) + SaaS (recurring license) + Pay-per-use

---

## PRODUCT ARCHITECTURE TO ENCODE

OMNISYNC AI operates on a **4-Layer AI-Centric Stack**. Every UI pattern, content type, and data model must reflect this:

```
GOVERNANCE LAYER    →  Human-in-the-loop, Permission & Audit, Security Guardrails
WORKFLOW LAYER      →  Rule Engine, API Integration, Alert & Ticket
AI LAYER            →  Computer Vision, NLP/LLM Agent, Predictive Model
DATA LAYER          →  ERP/CRM/MES/WMS, Camera/IoT, Data Lake
```

---

## TWO PRODUCT TRACKS (Strapi Content Types)

### TRACK 01 — READY-MADE SOLUTIONS ("Giải Pháp Có Sẵn")

_Goal: deploy fast, minimize cost_

| Product            | Description                                                                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **VisionGuard AI** | Real-time multi-camera AI for construction site HSE: worker tracking, PPE compliance, danger zone intrusion, hazard alerts, floor map dashboard |
| **OmniFlow AI**    | Livestream commerce automation: order closing, shipping reconciliation, agent commission tracking                                               |
| **DentaMind AI**   | Dental clinic AI assistant: image triage, 24/7 patient consultation, CRM lead capture, human handoff                                            |

### TRACK 02 — CUSTOM SOLUTIONS ("Giải Pháp May Đo")

_Goal: deep customization, proprietary model training_

- Proprietary algorithm training on client's private data
- Full-stack development: Web + Mobile + Cloud/IoT infrastructure
- Legacy system integration: ERP, CRM, MES embedding

---

## TECHNOLOGY CAPABILITIES (Content for "Năng Lực Công Nghệ" section)

1. **Application & Operations** — Modern UI/UX, iOS/Android apps, internal automation portals
2. **AI, IoT & Connectivity** — Real-time video stream processing, smart warehouse scanners, sensor fusion to central server
3. **Cloud & Security** — Flexible deployment on leading Cloud providers or On-Premise, enterprise-grade data security

---

## BUSINESS MODEL DETAILS (for Pricing/Partnership pages)

| Model                 | Use Case                                               |
| --------------------- | ------------------------------------------------------ |
| Project-based         | Custom builds, one-time delivery                       |
| SaaS (monthly/annual) | Ready-made products like VisionGuard, OmniFlow         |
| Pay-per-use           | Outcome-based billing tied to real performance metrics |

**Long-term commitment promise:** OMNISYNC continuously retrains and upgrades AI models aligned with the client's growth cycles — not a one-time handoff.

---

## DESIGN SYSTEM SPECIFICATION

### Brand Identity

- **Primary color:** `#E8351A` (OMNISYNC orange-red)
- **Secondary accent:** `#1A1A2E` (deep navy-black)
- **Surface:** `#F7F5F2` (warm off-white)
- **Dark card background:** `#0D0D0D`
- **Success/Active:** `#00C896`

### Typography Rules

- Headlines: Bold, tight tracking — use a strong geometric sans (e.g. `DM Sans`, `Syne`, or `Cabinet Grotesk`)
- Body: Clean, legible — `Plus Jakarta Sans` or `Figtree`
- Code/technical labels: `JetBrains Mono` or `IBM Plex Mono`
- AVOID: Inter, Roboto, Arial, generic system fonts

### Visual Language

- Dark cards on light backgrounds (dual-tone contrast)
- Architectural diagrams rendered as layered SVG blocks (the 4-layer stack)
- Icon style: sharp-edged, minimal line icons with orange accent fills
- Photography/imagery: industrial construction sites, AI dashboards, tech handshakes
- Animations: subtle entry reveals on scroll, not decorative chaos

---

## NEXT.JS FRONTEND — PAGES TO BUILD/REPLACE

### Replace All Dental-Specific Routes With:

```
/                        → Homepage (hero + 4-layer diagram + product cards + CTA)
/about                   → About OMNISYNC AI (philosophy, team, mission)
/solutions               → Solutions overview (Track 01 + Track 02)
/solutions/visionguard   → VisionGuard AI detail page
/solutions/omniflow      → OmniFlow AI detail page
/solutions/dentamind     → DentaMind AI detail page (keep as B2B product, not clinic website)
/solutions/custom        → Custom AI development service page
/technology              → 4-Layer architecture deep-dive
/case-studies            → Client results (placeholder with realistic dummy data)
/pricing                 → Business model overview + contact CTA
/contact                 → Lead generation form (project inquiry)
/blog                    → Strapi-powered thought leadership articles
```

### Homepage Sections (in order):

1. **Hero** — Full-width, dark overlay. Headline: "AI Is Not a Feature. AI Is the Operating System." CTA: "Explore Solutions" + "Book a Demo"
2. **Social proof bar** — Logos or stats (e.g. "86 cameras deployed / 94% safety score / 3 industries")
3. **Philosophy section** — AI-Centric 4-layer diagram (interactive SVG)
4. **Solutions grid** — Cards for VisionGuard, OmniFlow, DentaMind + "Custom Build"
5. **Technology capabilities** — 3-column feature block
6. **Partnership CTA** — "We don't hand off. We grow with you." + booking button
7. **Footer** — Logo, nav links, company info

---

## STRAPI CMS — CONTENT TYPES TO CREATE

### Delete All Dental Content Types, Replace With:

```yaml
Solution:
  - name: String (required)
  - slug: UID (from name)
  - track: Enum [ready-made, custom]
  - tagline: String
  - description: RichText
  - hero_image: Media
  - features: Component (repeatable)
      - icon: String
      - title: String
      - body: Text
  - use_cases: Component (repeatable)
      - industry: String
      - problem: Text
      - outcome: Text
  - demo_video_url: String
  - published: Boolean

CaseStudy:
  - client_name: String
  - industry: String
  - solution_used: Relation → Solution
  - challenge: RichText
  - approach: RichText
  - results: Component (repeatable)
      - metric: String
      - value: String
      - unit: String
  - published_at: DateTime

BlogPost:
  - title: String
  - slug: UID
  - author: String
  - category: Enum [computer-vision, nlp-llm, workflow, governance, industry-insight]
  - cover_image: Media
  - body: RichText
  - seo_description: Text
  - published_at: DateTime

ContactInquiry:
  - company_name: String (required)
  - contact_person: String (required)
  - email: Email (required)
  - phone: String
  - industry: String
  - inquiry_type: Enum [ready-made, custom-build, partnership, other]
  - project_description: Text
  - budget_range: Enum [under-50M, 50M-200M, 200M-500M, above-500M] (VND)
  - submitted_at: DateTime

TeamMember:
  - name: String
  - role: String
  - bio: Text
  - avatar: Media
  - linkedin_url: String
  - order: Integer
```

---

## COMPONENT LIBRARY — KEY COMPONENTS TO BUILD

```tsx
// 1. LayerArchitectureDiagram
// Interactive 4-layer SVG stack. On hover, each layer expands to show sub-items.
// Props: activeLayer?: 'data' | 'ai' | 'workflow' | 'governance'

// 2. SolutionCard
// Props: name, track, tagline, icon, slug, featuredImage
// Two variants: light (Track 01) and dark (Track 02)

// 3. FeatureHighlight
// Icon + title + body. Used in solution detail pages.

// 4. MetricBadge
// For case studies: large number + unit + label. Animated count-up on scroll.

// 5. InquiryForm
// Multi-step form: Step 1 (company info) → Step 2 (project details) → Step 3 (confirm)
// Submits to Strapi ContactInquiry collection via REST API

// 6. TechCapabilityBlock
// 3-column grid. Each column: icon + heading + body paragraph.

// 7. BlogCard
// Thumbnail + category tag + title + author + date

// 8. DemoBookingCTA
// Full-width banner. Headline + supporting text + primary button ("Book a Demo")
// Background: dark with subtle grid pattern texture
```

---

## API INTEGRATION NOTES

### Strapi API Endpoints to Wire Up (Next.js → Strapi):

```
GET  /api/solutions?populate=*                    → Solutions listing page
GET  /api/solutions?filters[slug][$eq]={slug}     → Solution detail page
GET  /api/case-studies?populate=*&sort=publishedAt:desc → Case studies page
GET  /api/blog-posts?populate=*&sort=publishedAt:desc   → Blog listing
GET  /api/blog-posts?filters[slug][$eq]={slug}    → Blog post detail
POST /api/contact-inquiries                        → Lead form submission
```

### Environment Variables Needed:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your_token_here
NEXT_PUBLIC_SITE_URL=https://omnisyncai.com
```

---

## SEO & METADATA

For every page, implement Next.js 14 `generateMetadata()` with:

- **Default title pattern:** `{Page Title} | OMNISYNC AI`
- **Default description:** "OMNISYNC AI delivers next-generation AI operating systems and multi-layer enterprise integration solutions — Computer Vision, AI Assistants, and intelligent workflow automation."
- **OG image:** Auto-generate with solution name + OMNISYNC branding
- **Structured data:** `Organization`, `SoftwareApplication` schema for solution pages

---

## LOCALIZATION REQUIREMENT

The codebase must support **Vietnamese (vi) as primary language** and **English (en) as secondary**.

- Use `next-intl` or `next-i18next`
- All UI strings externalized to `/locales/vi/*.json` and `/locales/en/*.json`
- Language switcher in navbar (flag icon + language code)
- Strapi content types should have i18n plugin enabled for `Solution`, `BlogPost`, `CaseStudy`

---

## PERFORMANCE & TECHNICAL STANDARDS

- All solution and blog pages use **Next.js Static Site Generation (SSG)** with `generateStaticParams`
- Images served via `next/image` with WebP format + lazy loading
- Lighthouse score target: **≥ 90 on Performance, Accessibility, SEO**
- No layout shift (CLS < 0.1) — all images must have defined `width` and `height`
- Form submissions use **optimistic UI** with toast notifications
- Error states, loading skeletons, and empty states required for all data-fetching components

---

## DELIVERABLES CHECKLIST

The agent must produce the following:

- [ ] Updated `app/` directory structure with all new routes
- [ ] New global design system (`globals.css` with CSS variables, typography scale)
- [ ] All 8 components listed above, fully implemented
- [ ] Updated Strapi schema files (`/src/api/*/content-types/*/schema.json`)
- [ ] Strapi seed script with realistic dummy data for all content types
- [ ] Updated `next.config.js` with i18n, image domain, and env setup
- [ ] `README.md` with full setup instructions, env variables, and deployment guide
- [ ] `.env.example` file

---

## WHAT TO PRESERVE FROM THE DENTAL CODEBASE

- Next.js 14 app router structure and file conventions
- Strapi v4 setup, authentication middleware, and admin panel config
- Any existing `tailwind.config.js` — extend it, don't replace
- Deployment config (Dockerfile, CI/CD if present)
- Authentication flow if used for admin/client portal

---

## TONE & COPY DIRECTION

All English copy must sound:

- **Authoritative** — we are the infrastructure layer, not an app vendor
- **Precise** — name the exact technology (Computer Vision, NLP, LLM, IoT, MES)
- **Enterprise-grade** — speak to CTOs and Operations Directors, not general consumers
- **Outcome-driven** — lead with business results (safety score, cost reduction, lead conversion), not features

Avoid: buzzword soup without substance, vague "AI-powered everything" claims, consumer-app language.

---

_End of transformation brief. Build it like a founding engineer who owns the product._
