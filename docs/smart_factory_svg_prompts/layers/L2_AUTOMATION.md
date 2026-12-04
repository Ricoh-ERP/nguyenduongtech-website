# Layer L2 — PLC, Robotics & Control

## Implementation prompt
Implement the entire **L2** floor as an original, richly detailed, **editable React inline SVG** isometric mini-scene. Visual target: `reference/factory-seven-layers.png`. Follow global design/scene/animation/a11y rules from documents `03`–`09`.

### Meaning and visual narrative
Visual story: a PLC instructs two orange robot arms to sort and transfer components from a conveyor to an autonomous cart.

### Required illustrated objects
2 fully articulated 6-axis-like robot silhouettes with distinct shoulder/elbow/wrist groups, conveyor pair, 1 PLC cabinet with module LEDs/cables, 1 orange AGV with load, 1 technician, part bins, photoelectric sensors, floor safety markings.

### Physical layout and depth
- Position all assets on the top plane of the L2 floating floor, respecting shared isometric axes and layer camera framing.
- Include 3-dimensional faceting, shadows, equipment details, safe walking lanes, rails/cables as relevant.
- Make hero object visually readable at both overview and focus scale. Keep no more than ~3 competing focal points.
- Reuse primitives from `05_SVG_PRIMITIVES_AND_ACTORS.md`, enhancing them when necessary; maintain consistent style and sizing.

### Coordinated animation sequence
PLC READY → conveyor part arrives → optical detect → robot extends → gripper closes and lifts → robot deposits part → AGV departs → PLC cycle completes and repeats.

### Interaction states
- **overview:** at least one looping micro-process visible, quiet and legible.
- **hover:** increase local floor outline + subtle emphasis on main active actor; no instant camera jump.
- **focused:** play a fully choreographed cycle, expose explanatory details via HTML panel, allow pause/resume.
- **reduced motion:** reveal meaningful static final state, no uncontrolled infinite actor motion.
- **not selected:** keep low activity or pause heavy loops without disappearing.

### Quality criteria
This is the gold-standard visual PoC; show real pivots and coordinated contact, avoid arm segments sliding through one another; expose programmatic cycle states.

### Implementation deliverables
1. `layers/L2*.tsx` floor component with semantic `data-floor="L2"` selection hierarchy.
2. Original SVG reusable actors as needed, with isolated pivot transforms.
3. GSAP timeline creator or hook belonging to this floor, cleanly disposed on unmount.
4. One stable demo data config, title/description in typed manifest.
5. Screenshots for overview and focus, visual notes, tests where appropriate.

### Acceptance check
- Not generic diagrams or boxes; distinct industrial semantics obvious without reading text.
- No clipping/occlusion errors or transform drift when camera animates.
- At least one cause-and-effect animation loop verified in browser.
