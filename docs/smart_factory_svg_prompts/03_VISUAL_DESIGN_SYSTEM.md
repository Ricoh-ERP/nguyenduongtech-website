# Phase 3 — Art direction, composition, and visual system

## Primary reference
`reference/factory-seven-layers.png` illustrates a tall **7-floor exploded isometric factory** in a bright blue industrial interior, cyan energy/data links, dark-cyan slab edges, orange/blue machines, miniature human workers, data and enterprise dashboards. Match this **visual hierarchy**, not its AI-generated illegible lettering.

## Compositional rules
- Wide 16:9 desktop scene; one central tower with 7 floating/stacked diamond-oriented floor plates; reference layout has selectors aligned on the left, and the tower centered/right. Keep background subtle for contrast.
- Floors each have believable thickness: top parallelogram and two visible side facets; edge trim plus understated cyan luminous insets.
- Consistent isometric axes: define global unit vectors, e.g. `u=(0.866,0.5)` and `v=(-0.866,0.5)` in local SVG coordinates; adjust per camera orientation only if all geometry follows it.
- Physical actors look like tiny three-quarter/isometric equipment illustrations: top plane + left/right side faceted surfaces, mechanical highlights, knobs, rails, feet, screens and status lamps.
- Use visual depth: contact shadows, limited soft glow, layered heights, dark underside, long cables, perspective consistent with scene; no flat UI cards standing in for machines.

## Suggested color tokens (adapt to existing brand if needed)
```css
--sf-bg: #eaf7ff;
--sf-floor-top: #d7f3fc;
--sf-floor-front: #08678a;
--sf-floor-right: #0a425d;
--sf-cyan: #15d5f4;
--sf-cyan-strong: #00aaf2;
--sf-orange: #ff8d24;
--sf-machine-light: #dcecf2;
--sf-machine-shadow: #638da3;
--sf-ink: #083b54;
--sf-success: #33c58a;
--sf-warning: #f3b548;
--sf-data: #69f2ff;
```
- Tone down neon relative to the reference; prioritize readability and manufacturing credibility.
- Details at 100% zoom: robot elbow/wrist joints, grippers, conveyor rollers, CNC windows, floor grids, rack beams, worker limbs, chart lines, server vents.
- Each floor should contain 3–7 visually different named visual groups, with a focal hero actor + secondary actors.

## Responsive art direction
- Desktop: full scene, left-side selectable floor list, compact inspector/legend.
- Tablet: reduce floor list width, maintain tower composition, allow scene fit to viewport.
- Mobile: focus-first scene with horizontal floor tabs, panel below; avoid unreadably shrinking all seven floors. Provide accessible static text summary.
- UI labels and charts: React HTML overlay for lengthy copy, SVG for short signs and tiny telemetry. Do not bake important words into an image.

## Negative examples
No bare platforms + colored labels; no random floating wireframe blocks; no one-image background; no monotonically identical floors; no 3D assets pasted as `<image>`; no permanently pulsing everything; no illegible fake metrics.

## Review
Capture screenshots, compare silhouette, floor density, palette, characters, machine plausibility and legibility to the PNG; document discrepancies and iterate.
