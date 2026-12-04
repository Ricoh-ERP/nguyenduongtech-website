# Layer L6 — ERP & Financial Performance

## Implementation prompt
Implement the entire **L6** floor as an original, richly detailed, **editable React inline SVG** isometric mini-scene. Visual target: `reference/factory-seven-layers.png`. Follow global design/scene/animation/a11y rules from documents `03`–`09`.

### Meaning and visual narrative
Visual story: business operations aggregate factory output into financial and executive decision support.

### Required illustrated objects
Meeting table with 3–5 seated workers, one presenting manager, two large KPI/finance displays, whiteboard, smaller desks and laptops, small task/approval visual.

### Physical layout and depth
- Position all assets on the top plane of the L6 floating floor, respecting shared isometric axes and layer camera framing.
- Include 3-dimensional faceting, shadows, equipment details, safe walking lanes, rails/cables as relevant.
- Make hero object visually readable at both overview and focus scale. Keep no more than ~3 competing focal points.
- Reuse primitives from `05_SVG_PRIMITIVES_AND_ACTORS.md`, enhancing them when necessary; maintain consistent style and sizing.

### Coordinated animation sequence
manufacturing metrics flow upward → profit/cost gauge updates → budget variance chart adjusts → meeting highlight → approved plan status.

### Interaction states
- **overview:** at least one looping micro-process visible, quiet and legible.
- **hover:** increase local floor outline + subtle emphasis on main active actor; no instant camera jump.
- **focused:** play a fully choreographed cycle, expose explanatory details via HTML panel, allow pause/resume.
- **reduced motion:** reveal meaningful static final state, no uncontrolled infinite actor motion.
- **not selected:** keep low activity or pause heavy loops without disappearing.

### Quality criteria
Make people and workspaces the visual hero; financial charts read as business monitors, not material conveyors.

### Implementation deliverables
1. `layers/L6*.tsx` floor component with semantic `data-floor="L6"` selection hierarchy.
2. Original SVG reusable actors as needed, with isolated pivot transforms.
3. GSAP timeline creator or hook belonging to this floor, cleanly disposed on unmount.
4. One stable demo data config, title/description in typed manifest.
5. Screenshots for overview and focus, visual notes, tests where appropriate.

### Acceptance check
- Not generic diagrams or boxes; distinct industrial semantics obvious without reading text.
- No clipping/occlusion errors or transform drift when camera animates.
- At least one cause-and-effect animation loop verified in browser.
