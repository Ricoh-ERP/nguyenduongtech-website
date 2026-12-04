# Phase 8 — Accessibility and responsive behavior

## Keyboard / screen reader
- `<svg role="img" aria-labelledby="sf-title sf-desc">` with useful `<title>` and `<desc>`; high-level descriptive content rendered in accessible HTML outside SVG.
- Seven **real buttons** in HTML for floor selection (`aria-current` or `aria-pressed`, not both without purpose), proper focus ring; Escape closes focus, Return to Overview button.
- Buttons work with Tab, Enter and Space; provide focus notices without noisy live updates every animation frame.
- Global Play/Pause animation button for moving content lasting over 5 seconds; reduced-motion semantics respected.
- Information conveyed by alarm/status colors must also use text/icon; never depend only on orange/green.
- Unique IDs for SVG masks and clip paths; labels outside complicated vector groups.

## Motion
- `matchMedia('(prefers-reduced-motion: reduce)')` through a mounted-safe hook or CSS. Reduced motion mode freezes ambient actors, removes zoom sweeps and data particles, and uses instantaneous/fade state changes where essential.
- Explicitly avoid rapid flashing (>3 flashes/s), excessive bloom/strobe and uncontrolled continuous swaying of entire view.

## Breakpoints
- >=1280: horizontal split (left selector ~22–28%, central scene), text inspector on focus; scene keeps sensible 16:9-ish fit.
- 768–1279: compact selector; preserve full tower without tiny labels.
- <768: horizontally scrollable floor chips, focused scene by default or an overview preview, text panel below; prevent horizontal page overflow and tiny tap targets.
- Use `ResizeObserver` if necessary to adjust layout, not 60 FPS resize rendering.

## Accessibility acceptance
Check keyboard-only navigation, screen reader grouping, 200% zoom, color contrast for UI text, touch targets, reduced motion and no information loss when animations are disabled.

References: https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion ; https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
