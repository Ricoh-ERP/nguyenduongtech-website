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
