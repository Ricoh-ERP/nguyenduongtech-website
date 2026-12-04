# Implementation examples — adapt, do not copy blindly

## Geometry helper
```ts
export type IsoPoint = { x: number; z: number; h?: number };
export function projectIso(p: IsoPoint, origin={x:0,y:0}, scale=1) {
  const c=Math.sqrt(3)/2;
  return {
    x: origin.x + (p.x-p.z)*c*scale,
    y: origin.y + (p.x+p.z)*0.5*scale - (p.h ?? 0)*scale,
  };
}
```

## Layer manifest
```ts
export type FloorId = 'L1'|'L2'|'L3'|'L4'|'L5'|'L6'|'L7';
export const FLOORS = [
  {id:'L1',title:'Machines, Robots & Sensors',center:{x:800,y:965}},
  {id:'L2',title:'PLC & Automation',center:{x:800,y:830}},
  {id:'L3',title:'SCADA & IoT',center:{x:800,y:695}},
  {id:'L4',title:'Manufacturing Applications',center:{x:800,y:560}},
  {id:'L5',title:'APS',center:{x:800,y:425}},
  {id:'L6',title:'ERP & Financial Performance',center:{x:800,y:290}},
  {id:'L7',title:'Data Lake, BI & AI',center:{x:800,y:155}},
] as const;
```
These positions are **initial sketches**; tune after actual browser screenshot review. For a 1600×1100 viewBox and 7 floors, scale objects so they visibly fit; reference image proportions must be respected.

## SVG floor shell skeleton
```tsx
import { useId } from 'react';
export function IsometricFloor({children}:{children:React.ReactNode}) {
  const clipId=`sf-floor-${useId().replaceAll(':','')}`;
  return <g>
    <defs><clipPath id={clipId}><polygon points="0,0 250,-145 500,0 250,145" /></clipPath></defs>
    <polygon points="0,0 250,145 250,161 0,16" fill="var(--sf-floor-front)" />
    <polygon points="250,145 500,0 500,16 250,161" fill="var(--sf-floor-right)" />
    <polygon points="0,0 250,-145 500,0 250,145" fill="var(--sf-floor-top)" stroke="var(--sf-cyan)" strokeWidth="3" />
    <g clipPath={`url(#${clipId})`}>{children}</g>
  </g>;
}
```
**Note:** If tall people/machines are clipped by the floor-plane clip path, remove that clip on actors. Clip only patterns, conduits or floor texture—not standing equipment.

## Rendering and selectors
```tsx
<div className="smart-factory">
  <nav aria-label="Factory layers">{/* 7 HTML buttons */}</nav>
  <div className="smart-factory__stage">
    <svg viewBox="0 0 1600 1100" role="img" aria-labelledby="sf-title sf-desc">
      <title id="sf-title">Seven-layer smart factory</title>
      <desc id="sf-desc">Interactive isometric factory from machines to AI.</desc>
      <g data-scene-camera>{/* connectors and 7 independent floor groups */}</g>
    </svg>
  </div>
</div>
```

## GSAP scroll ownership
```tsx
useGSAP(() => {
  if (!root.current) return;
  const camera = root.current.querySelector('[data-scene-camera]');
  if (!camera) return;
  const tl = gsap.timeline({
    scrollTrigger: { trigger: root.current, start: 'top top', end: '+=4200', pin: true, scrub: 0.7 },
  });
  // Add seven labeled focus positions in bottom-to-top order.
  // Nav clicks MUST scroll to the matching progress anchor, not fight this timeline.
  return () => { tl.kill(); };
}, {scope: root});
```
**Note:** ScrollTrigger usually owns its timeline cleanup when context reverts; avoid double-killing shared timeline instances. Choose one pattern and test Strict Mode. Account for sticky site headers before pinning.
