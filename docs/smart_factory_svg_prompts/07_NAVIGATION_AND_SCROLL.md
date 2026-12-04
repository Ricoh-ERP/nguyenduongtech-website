# Phase 7 — Seven-floor user interaction and scroll camera

## UX
- Initial mode: overview with all 7 levels visible, readable silhouette.
- Left side displays 7 accessible floor-selection buttons with floor names/short descriptors, arranged top L7 → bottom L1 to match PNG; active state highlighted. Add a small progress indication for scroll.
- Hover: subtle local outline, actor activity rises slightly, tooltip only if valuable. Do not trigger deep camera zoom on hover.
- Click/tap/Enter/Space: select floor, animate camera to target, suppress unrelated layer detail and open a readable info panel; `Back to overview` restores full stack.
- Scroll: supports overview → L1 → L2 → … → L7 or an explicitly documented mapping; user's reference prioritizes **bottom to top** progression. Scrubbing backwards must work.
- One viewport presentation: pin the factory stage if consistent with existing page; use a 7-step timeline with enough virtual scroll. On mobile use non-pinned selection if pinning harms usability.
- On focused floor, zoom without cropping robots/people/labels, and dim rather than remove surrounding floors if focus readability allows.

## Race handling
Keep explicit state: `selectionOrigin`, `isProgrammaticScroll`, `isTransitioning`, and an epoch/tween ownership strategy. When a floor button is clicked while ScrollTrigger owns the stage, **scroll to that floor's scroll anchor** so scroll and camera remain synchronized. Avoid separate fighting camera timelines. Cancel prior tweens when navigating rapidly. Support browser back if the existing site's routing semantics require it but do not insert redundant history entries by default.

## Coordinate model
- All geometry in global SVG coordinates; camera group transform `translate+scale` centers selected floor's computed bounding box within the content pane.
- Calculate camera fit based on target **focus bounding boxes** from scene configuration, not DOM measurement during every scroll frame.
- Use `gsap.to(cameraRef.current,{x,y,scale,transformOrigin:'0 0'})`, verify SVG transform compatibility. Alternative: animate `viewBox` only if tested cleanly and legible; do not mix both without a clear reason.
- `ScrollTrigger.refresh()` after significant layout/asset/font changes; clean it up on unmount.

## Focus content per floor
Show 3–5 facts describing its specific process and links to actual app routes if such routes exist. Never invent available MES/ERP integrations. External navigational actions are optional and must be real.

## Testing interactions
Rapidly click L3→L7→L2; reverse scroll L7→L1; press Escape while focused; scroll when focus came from keyboard; resize mid-transition; test touch drag/scroll behavior. All must settle into one stable floor/overview state.
