# Frontend Domain Map (frontend/DOMAIN.md)

This document maps the page routing, component hierarchies, styling tokens, and i18n structures of the Next.js 15 frontend application.

---

## 1. Page Routing Tree

The frontend utilizes localized dynamic routes under `[locale]` Managed via `next-intl`:

```
src/app/
├── [locale]/
│   ├── layout.tsx            # Locale-aware root layout (Header/Footer wrapper)
│   ├── page.tsx              # Homepage: Dynamic B2B layer architecture
│   ├── about/
│   │   └── page.tsx          # About page: Corporate leadership, team profiles
│   ├── solutions/
│   │   ├── page.tsx          # Solutions grid: Ready-Made vs Custom Build
│   │   └── [slug]/
│   │       └── page.tsx      # Solutions details: Features, specs, and CTAs
│   ├── technology/
│   │   └── page.tsx          # Tech page: Core architecture stack details
│   ├── case-studies/
│   │   └── page.tsx          # Success stories: Results and metrics badges
│   ├── pricing/
│   │   └── page.tsx          # Pricing models: Tiers, options list
│   ├── contact/
│   │   └── page.tsx          # Contact: RFP InquiryForm submission
│   └── blog/
│       ├── page.tsx          # Blog home: News and insights cards
│       └── [slug]/
│           └── page.tsx      # Blog reader: Rich article text
```

---

## 2. Component Architecture Layout

```
src/components/
├── omnisync/                 # Core B2B components
│   ├── LayerArchitectureDiagram.tsx  # Dynamic 4-layer diagram (SVG/CSS)
│   ├── SolutionCard.tsx              # Double-variant solutions visual
│   ├── FeatureHighlight.tsx          # Highlight badges with custom icons
│   ├── MetricBadge.tsx               # Stats counter badge
│   ├── InquiryForm.tsx               # Multi-step contact form
│   ├── TechCapabilityBlock.tsx      # Tech specs grid
│   ├── BlogCard.tsx                  # Post list card
│   └── DemoBookingCTA.tsx            # Full-width grid visual booking CTA
├── chat-widget/              # Chatbot components
│   ├── ChatWidget.tsx                # Chat container panel
│   └── ChatLauncherButton.tsx        # Trigger badge
└── ui/                       # Design system primitives (Button, Input, Skeletons)
```

---

## 3. Design System Tokens

* **Fonts** (Imported via `next/font/google` in `layout.tsx`):
  * Headings: **Outfit** & **DM Sans**
  * Body text: **Plus Jakarta Sans**
  * Technical/Code: **JetBrains Mono**
* **CSS Custom Variables** (Defined in `src/app/globals.css`):
  * Primary Orange-Red: `--color-primary: #E8351A`
  * Secondary Navy-Black: `--color-secondary: #1A1A2E`
  * Neutral Warm Background: `--color-background: #F7F5F2`

---

## 4. Localization Strategy (i18n)

* **Translation Files**:
  * English: `locales/en.json`
  * Vietnamese: `locales/vi.json`
* **Configuration Files**:
  * `src/i18n/request.ts`: Loads language JSON bundle dynamically.
  * `src/middleware.ts`: Intercepts and redirects requests (e.g. redirects `/` to `/vi` to enforce locale routing).
  * `next.config.ts`: Wraps NextConfig with the `next-intl` routing plugin.

---

## 5. Design, Layout & Typography Standards

To preserve "Asian Enterprise Futurism" visual authority and consistency across all new and expanded pages, developers and agents must strictly follow these rules:

### A. Core Theme & Visual Language
* **Sovereign Color Palette**:
  * Main Brand Accent: `#E8351A` (Vibrant Asian Orange-Red). Used sparingly for highlights, CTA buttons, and active status indicators.
  * Secondary / Deep Accent: `#1A1A2E` (Navy-black, opacity-backed ambient glows).
  * Text / Neutral Light: `#F7F5F2` (Warm off-white) or `text-white`.
  * Background Canvas: `#0D0D0D` (Pure deep black).
  * Cards Surface: `#121212/40` or `#121212/30` backdrop-blur-md with subtle 1px grid borders (`border-white/5` or `border-white/10`).
* **Design Accents**: Strict architectural grid lines, subtle radial glows (`bg-[#E8351A]/10` with high blur), and rounded-sm (2px to 4px) corners.

### B. Typography Hierarchy & Font Families
* **Heading Typography**: Use `Outfit` or `DM Sans`. Render headings with `font-black` or `font-extrabold`, and tight tracking (`tracking-tight`).
* **Body Typography**: Use `Plus Jakarta Sans` with `font-light` or `font-normal` weight to maintain readability against dark backgrounds.
* **Technical & Metrics labels**: Always use `JetBrains Mono` (`font-mono`) with uppercase and wide tracking (`tracking-wider` or `tracking-widest`).

### C. Responsive Font Scaling
Headings must downscale smoothly across viewport breakpoints to maintain visual authority without wrapping awkwardly:

| Level | Desktop | Tablet (`md:`) | Mobile | Tailwind Classes |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero)** | 60px / 3.75rem | 48px / 3rem | 36px / 2.25rem | `text-4xl sm:text-5xl lg:text-6xl font-black` |
| **H2 (Section)**| 36px / 2.25rem | 30px / 1.875rem | 24px / 1.5rem | `text-2xl sm:text-3xl font-black` |
| **H3 (Sub-card)**| 20px / 1.25rem | 18px / 1.125rem | 16px / 1rem | `text-base sm:text-lg font-bold` |
| **Body (Lead)** | 18px / 1.125rem | 16px / 1rem | 15px / 0.937rem | `text-sm sm:text-base font-light text-gray-400` |
| **Body (Micro)** | 14px / 0.875rem | 13px / 0.812rem | 12px / 0.75rem | `text-xs sm:text-sm font-light text-gray-400` |

### D. Section Layout & Spacing
* **Max Width Bounds**: Main page content sheets must fit within a container limit to avoid excessively long lines:
  * Standard pages: `max-w-4xl mx-auto px-4` (896px width for high narrative density).
  * Homepage / Portal lists: `max-w-6xl mx-auto px-4` (1152px width for multi-column structures).
* **Vertical Spacing**:
  * Outer section gaps: Use `space-y-24` or `space-y-32` on the main page wrapper.
  * Internal section padding: Use `py-20` (80px) or `py-24` (96px).
  * Grid card gutters: Use `gap-6` or `gap-8` to ensure breathing room.

### E. Reusable Component Patterns
* **SVG Grid Pattern**:
  ```tsx
  <svg className="w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_top_center,white,transparent)]">
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M.5 40V.5H40" fill="none" /></pattern>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
  ```
* **Badge Container**:
  ```tsx
  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#E8351A]/10 border border-[#E8351A]/20 text-[#E8351A] text-xs font-mono font-bold uppercase tracking-wider">
    <Icon className="w-3.5 h-3.5" />
    <span>Label copy</span>
  </div>
  ```
* **Milestone Tick**:
  ```tsx
  <div className="relative border-l border-white/10 pl-6 ml-4">
    <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0D0D0D] border border-[#E8351A]" />
  </div>
  ```

