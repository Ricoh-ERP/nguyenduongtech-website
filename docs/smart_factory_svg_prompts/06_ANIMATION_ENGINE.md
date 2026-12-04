# Phase 6 — GSAP/CSS animation choreography

## Responsibilities
- **GSAP**: scene transitions, camera focus, floor hover emphasis, coordinated one-shot choreography, robot joints, walking waypoints and product movement. Use `gsap.timeline` rather than scattered timeouts.
- **ScrollTrigger**: activation/progress for the pinned or scroll-driven experience; `scrub`, `snap` only when useful; create/cleanup inside `useGSAP`.
- **CSS keyframes**: simple inexpensive continuous LED breathing, indicator sweep, line dash offset, data twinkle; pause via explicit classes/CSS variables, not every frame with React state.
- **React**: route selection and user intent, not 60FPS frame-by-frame `setState` loops.

## Required behavior
- Intro: camera begins with all 7 floors shown; reveal connectors/small signals unobtrusively.
- L1: CNC spindle → conveyor moves item → worker inspection → sensor confirmation.
- L2: PLC receives instruction → robot picks part → gripper closes → places on moving conveyor → AGV drives path → PLC status updates.
- L3: machine readings travel through IoT gateway → SCADA screen updates → alarm acknowledges.
- L4: inbound pallet → rack assignment → quality station → maintenance / energy status update.
- L5: sequencing bars reorder and resource availability highlights.
- L6: ERP operational metric aggregates and a budget/chart updates.
- L7: packets converge into Data Lake → server LEDs glow → analytic dashboard reveals recommendation.

## Timing and animation principles
- Believable mechanical motion: robot joint sequence with joint-angle limits, distinct accelerate/cruise/decelerate, brief dwell at pick/place; no rubber stretching.
- Product movement must align with conveyor belt direction and gripper contact; do not teleport an object halfway through a transfer.
- Layer ambient cycles should be low-energy (5–12 sec) and **only focused layer** may use higher activity; overview still feels alive.
- Use stable seed/config for simulated data so screenshots/visual regression are repeatable.
- Set `transformOrigin`/`svgOrigin` explicitly for articulated groups, validate pivot behavior in browser.
- Native `requestAnimationFrame` is unnecessary except a single highly justified motion path controller; GSAP ticker and timelines normally suffice.

## React lifecycle example
```tsx
'use client';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FactoryAnimationRoot() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const ctxTarget = root.current;
    if (!ctxTarget) return;
    const robot = ctxTarget.querySelector('[data-robot-shoulder]');
    if (!robot) return;
    gsap.to(robot, { rotation: 16, svgOrigin: '500 540', duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }, { scope: root });
  return <div ref={root}>{/* factory SVG here */}</div>;
}
```
The example pivot is illustrative only; use actual per-robot geometry pivots and avoid animation on non-existent selectors. Use `contextSafe` for GSAP work created by handlers after hook initialization.

## Pause/reduced motion
Pause/restart GSAP timelines plus CSS animation; ensure pause does not reset actor positions unexpectedly. For reduced motion, bypass infinite movement and show stable illustrated states. Do not rely solely on `gsap.globalTimeline.pause()` if page has other unrelated GSAP content: control only factory-owned timelines.
