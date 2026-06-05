# OMNISYNC AI Code Conventions (CLAUDE.md)

This document defines the core tech stack, code style conventions, import order guidelines, and forbidden patterns for the OMNISYNC AI platform.

---

## 🏗️ Technology Stack

* **Frontend**: Next.js 15.4.11 (App Router), React 19, TypeScript 5, Tailwind CSS 4.
* **Backend**: Strapi v5 (TypeScript core, headless CMS mode).
* **Database**: PostgreSQL (Production) / SQLite (Local Dev).
* **Networking**: REST API (Strapi to Next.js), Native WebSocket mimicking Socket.IO v4 Engine.IO protocol (Next.js to Chat Server).

---

## 🎨 Coding Conventions & Naming Rules

### File & Folder Naming
* **React Components**: Use `PascalCase.tsx` (e.g., `SolutionCard.tsx`).
* **Utility Modules**: Use `camelCase.ts` (e.g., `queries.ts`, `transformers.ts`).
* **Stylesheets**: Use `kebab-case.css` (e.g., `globals.css`).

### Exports & Imports
* **React Components**: Always use **named exports** instead of default exports to prevent import renaming drift.
  ```tsx
  // ✅ Correct
  export function FeatureHighlight() {}
  
  // ❌ Avoid
  export default function FeatureHighlight() {}
  ```
* **Import Ordering**:
  1. React core, hooks, and Next.js APIs.
  2. External dependencies and UI icon primitives (e.g., lucide-react).
  3. Local components and structures.
  4. Stylesheets and static assets.

---

## ⚡ React & Performance Animation Rules

### Server vs. Client Components
* **Server Components (Default)**: Use for data fetching, static layout wrappers, and above-the-fold blocks. Keep these free of state/effect hooks.
* **Client Components**: Opt-in using `'use client'` at the very top of the file. Use only for user interactive widgets, events, and React state.

### Compositor-Thread Animation Budget (CRITICAL)
JavaScript animation libraries (Framer Motion, etc.) run on the browser's Main Thread, causing lag on mobile.
1. **Always use `PerformanceAnimation` wrapper** (`/src/components/ui/PerformanceAnimation.tsx`) for entry animations (fade, scale, slide). It performs transitions on the compositor thread.
2. **Never animate layout dimensions** (`width`, `height`, `margin`, `padding`). Animate only `transform` and `opacity` to avoid layout thrashing (CLS).
3. **Accordions**: Use pure CSS max-height transitions or `grid-template-rows: 0fr -> 1fr` transitions.

---

## 🚨 Forbidden Patterns

* **No publicationState Parameter**: Never use `publicationState=preview` in Strapi queries. **Use `status=draft` or `status=published`.**
* **No Inline JS Animations**: Avoid heavy JS-driven animations on the homepage LCP area.
* **No Unhandled Promises**: Wrap all API client fetches in strict try-catch blocks with descriptive error logs and state fallbacks.
