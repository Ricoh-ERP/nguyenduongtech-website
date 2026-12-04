# Phase 5 — Design and implement reusable original SVG actors

## Build library first
Every actor is a **small, original, layered SVG component** with a stable local `g` transform, named semantic subgroups, fixed pivot hierarchy and dynamic attributes only when useful. Require shape facets, not just an icon.

### Isometric actor inventory
1. `IndustrialRobotArm`: orange base, shoulder, upper/lower arm, elbow, wrist, twin-finger gripper, shadow, optional gripped part. Group hierarchy `[base -> shoulder -> elbow -> wrist -> gripper]` with rotations around local SVG pivot points. Define **separate transform wrappers** for outer placement and inner joint animation.
2. `Conveyor`: rail-side geometry, repeated rollers, belt surface, product slots, optical sensor, emergency stop. Animate item positions along belt; rollers offset a repeating stripe pattern without teleport jumps.
3. `CncMachine`: enclosure, doors, glazed chamber, control screen, spindle carriage, metal part, tiny cutting-light/strobe; door opening is occasional and safe.
4. `Agv`: four-wheel pallet cart, beacon, path shadow and payload. It follows an SVG path with GSAP MotionPath **only if legally available in the installed GSAP version**, otherwise implement using native `SVGPathElement.getPointAtLength()` and GSAP tween progress. No new plugin requirement.
5. `PlcCabinet`: orange/gray industrial enclosure with PLC modules, I/O terminals, cable ports, LEDs.
6. `IndustrialWorker`: body silhouette, helmet, safety vest, legs, arms, device/tool; use 2–4 articulated limbs and looped walk phases; don't pretend this is anatomical mocap.
7. `WarehouseRack`, `Pallet`, `Forklift`: full multilevel shelf, box stacks, wheels, moving mast; use component reuse and avoid uncontrolled node counts.
8. `ControlConsole`, `WallMonitor`, `ChartScreen`, `ServerRack`, `DeskAndChair`, `DataLakeNode`.
9. `DataConduit` & `Packet`: cables and animated packets traveling through paths; differentiate physical material flow from information flow.

## JSX SVG semantics and pitfall checklist
- Use React SVG prop camelCase: `strokeWidth`, `fillRule`, `clipPath`, `transformOrigin` where appropriate, `vectorEffect="non-scaling-stroke"` sparingly.
- Prefer React `useId()` sanitized into valid stable IDs for gradients, masks and clip paths; never reuse an ID across component instances.
- React events on **transparent but visible hit polygons** or surrounding HTML buttons; minimum touch target 44 CSS px for layer selectors.
- Accessibility: content is described by adjacent floor navigation; decorative actor geometry `aria-hidden` to avoid screen-reader noise.
- Top-level layer `<g data-floor="L#">` only moves as a whole during stacking/focus; actor nested `<g data-actor>` handles local motion.
- Do not mix CSS transform and GSAP transform on the same node. Separate placement and animated wrappers.
- Reusable actor components accept `x`, `y`, `scale`, `variant`, `state`, `idPrefix`; use typed props.
- Design original vectors; don't import unlicensed SVG sprites, copy brand UI, or embed external cross-origin images.

## Minimal actor quality gate
At screenshot scale each machine must read as a real recognizable object; the robot arm must have articulated joints, conveyor must have identifiable belts/rollers, forklift a mast/forks, warehouse a multi-level rack, and operator recognizable helmet/body posture. If not, iterate geometry before adding more movement.
