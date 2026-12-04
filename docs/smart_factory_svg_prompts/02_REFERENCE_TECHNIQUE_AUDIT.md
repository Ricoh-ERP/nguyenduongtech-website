# Phase 2 — Reconstruct the supplied SVG animation technique

Use `reference/pasted-svg-animation.html` as a **technical pattern reference**, not as a license for copying all markup or unrelated visual styling. Analyze:

1. Inline `<svg viewBox="0 0 1000 750">` with nested `<g>`, `<path>`, `<rect>`, `<ellipse>`, `<text>`, `<defs>`, `<clipPath>`.
2. Isometric projection encoded by `transform="matrix(0.866 0.5 -0.866 0.5 ...)"` in the equipment map, not WebGL or physical perspective rendering.
3. CSS class-driven animations, such as `*_rec`, `*_ring`, `*_pulse`, `*_trend`, `*_bar`, with `animation-delay` for staggered repeating events.
4. JS-driven SVG positions visible as `transform="matrix(...)"` and `data-svg-origin` attributes; this strongly resembles GSAP transforms but cannot prove the actual runtime source bundle.
5. Multiple `data-solution-image` siblings stacked with `absolute inset-0.5`, switching `opacity`, `visibility`. Existing solution buttons use `aria-pressed`, and a progressbar reflects scroll progress.
6. SVG element-level tracking overlays (`data-box-tracking`) that appear/disappear as moving boxes pass through the scan zone.
7. The source has a `data-paused` CSS selector and CSS class names whose actual stylesheet is not included, so **do not claim exact animation durations/easings from the HTML alone**.

## Implementation adaptation
- Preserve the strongest ideas: inline vectors, reusable nested SVG groups, mask/clipping where essential, timeline staggers, animated paths, CSS variables, scene selection and progress indicator.
- For the new **seven-floor factory**, keep **one full stack SVG** and seven `<g>` floors, rather than seven unrelated full-screen scenes. During focused view, optionally layer detail inside the same SVG and use a camera transform.
- SVG outlines are geometry (illustration), not browser 3D. Build fake depth via isometric facets, shadows, tiny architectural props, faceted cabinets and highlights.
- Favor declarative JSX for geometry, controlled GSAP for timelines, CSS for simple indicator motion. Do not use uncontrolled React rerenders at 60 FPS.

## Deliverable
Produce an audit note in the repo identifying what is factual in the pasted HTML versus what is your implementation choice. Reuse pattern—not exact copied SVG artwork.
