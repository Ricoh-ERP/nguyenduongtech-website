# ND-Build Studio (`custom-software`)

## Purpose and audience

Explain how ND-Build Studio develops custom enterprise software when packaged products do not cover a specialized workflow. The audience is manufacturing and logistics businesses evaluating an AI-assisted, governed software delivery approach.

## Content and implementation

- `HomeIndustrialSections.tsx` owns the section heading and intro.
- `BuildStudioExperience.tsx` owns the four localized content stages, one locally sourced image per stage, the two-step SVG route window, the GSAP timeline, and the bottom consultation offer/CTA.
- The four stages preserve the supplied HTML content: AI-accelerated SDLC (spec/prototype, coding, generated tests, 40–60% and 2–4 week claim), cost focus through automation of repetitive code, reuse of ND-IoT Hub / ND-AI Core® / ND-ERP Connect APIs, and controlled delivery through short sprints, Auto-QA/security scans, and On-premise/Private Cloud CI/CD.
- The four local images map to the stages: Vietnamese warehouse planning (`manufacturing-aps.webp`), a Ho Chi Minh City production line (`industry-manufacturing.webp`), Vietnamese warehouse operations (`manufacturing-wms.webp`), and Bình Dương product inspection (`manufacturing-qms.webp`). They are illustrative and do not represent an ND SYSTEM customer, deployment, or live system.
- The bottom offer and CTA keep the existing `#contact` route and offer workflow discovery plus a POC architecture proposal.

## Design, motion, and review constraints

- Keep the light industrial palette, squared editorial layout, fine borders, navy text, and teal process accents. The layout pairs one industrial image with an open four-stage process list instead of four equal cards.
- Desktop uses an image-and-process split; tablet and mobile stack the image above the four-step list. Keep copy visible without hover and preserve readable font sizes.
- At tablet/mobile widths the image uses a 5:3 frame; at wide desktop it shares the grid row height with the right-side content. The SVG uses a full-frame 1000×1000 viewBox with `preserveAspectRatio="none"`; marker centers are positioned as percentages sampled from the same visible paths, preventing SVG letterboxing when the row grows taller.
- The split begins at 1280px with a 60/40 grid using `minmax(0, …)` tracks. Both columns are clipped to their own bounds; the right-side rows flex to fill available desktop height, while narrower viewports stack the image and text.
- A single scoped GSAP timeline keeps exactly two numbered stage nodes visible on the left route. On transitions, the first node exits left, the second moves into its place along the full-width curve, and the next node enters from the right. Stage 04 resets directly to stage 01. The left image and right-side copy update with the active stage. ScrollTrigger pauses the loop offscreen; the free-discovery offer and its icon use a restrained repeating accent while visible.
- Reduced-motion users receive a static first-step image and the 01–02 pair. No JS or motion is required to read the four stages or use the bottom CTA.
- No new runtime dependency or video asset is required. Do not imply live telemetry or guarantee the supplied timing claim beyond its source copy.
