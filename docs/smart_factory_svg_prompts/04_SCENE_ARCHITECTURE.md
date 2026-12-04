# Phase 4 — Production code architecture and isometric SVG scene

## Component plan (align paths to repo)
```text
src/components/smart-factory/
  SmartFactoryExperience.tsx       # client entry, interaction wiring
  FactoryViewport.tsx             # responsive SVG, zoom transform
  FactoryScene.tsx                # one SVG, 7 floor groups
  FactoryFloor.tsx                # platform shell, clipping, layering
  FactoryBackground.tsx           # simplified workshop background
  FactoryConnectors.tsx           # L1→L7 data conduit network
  FactoryController.ts            # intent/state reducer or Zustand only if already used
  FactoryAnimation.tsx            # GSAP ownership + scene timelines
  components/
    IsometricFloor.tsx RobotArm.tsx CncMachine.tsx Conveyor.tsx
    Agv.tsx Worker.tsx PlcCabinet.tsx WarehouseRack.tsx
    Forklift.tsx MachineConsole.tsx Monitor.tsx ServerRack.tsx
    DataParticle.tsx IsoDesk.tsx ChartScreen.tsx
  layers/L1Machines.tsx ... L7AI.tsx
  ui/LayerNavigator.tsx LayerDetails.tsx AnimationControls.tsx
  data/floorContent.ts
  styles/smart-factory.css
  tests/smart-factory.spec.ts
```

## Scene hierarchy
```tsx
<svg viewBox="0 0 1600 1100" role="img" aria-labelledby={titleId}>
  <defs>/* gradients, clip paths, shadows (unique IDs) */</defs>
  <title id={titleId}>Seven-layer smart factory</title>
  <g data-scene-camera>
    <FactoryBackground />
    <FactoryConnectors />
    <g data-floor="L1"><L1Machines /></g>
    ...
    <g data-floor="L7"><L7AI /></g>
  </g>
</svg>
```
**Important:** SVG painter order: render rear cables/background first, then floors/actors ordered in correct perceived depth. Floors can be rendered bottom-to-top if they do not overlap, but test visually. Give floor-specific unique `clipPath` IDs and isolate animated actor transforms.

## Isometric math and floor geometry
- Use conceptual floor coordinates `(x,z,height)` mapped to SVG with a single deterministic helper: `screenX = ox + (x-z)*cos(30°)*scale`; `screenY = oy + (x+z)*sin(30°)*scale - height*verticalScale`. Keep a single unit convention and be explicit about what is up.
- Floor top uses four corners projected from same `(x,z)` grid at constant `height`; front/right facets extend vertically `thickness` pixels. Implement as reusable SVG polygons; do not approximate with CSS skew on heterogeneous children.
- Actor footprints use projected anchor points; local actor geometry is drawn as 2D vectors with isometric facets. Sort/offset anchors to avoid occlusion, especially workers near machines.
- Set 7 floor center positions and vertical spacing in one config; camera fit should account for the entire tower AND navigation margins.
- Build connectors as continuous multi-segment SVG paths located behind floor faces and actors, with cyan pulses along paths.

## State model
`mode: 'overview' | 'focused' | 'transitioning'`, `selectedFloor: L1..L7 | null`, `hoveredFloor`, `isPaused`, `reducedMotion`, `interactionSource: 'scroll' | 'click' | 'keyboard'`. Keep one source of truth. Do not run competing scroll and click camera tweens; see `07`.

## SSR/client boundary
- Keep page SEO text and static surrounding layout server-rendered where possible.
- Make animation orchestration a client component; avoid `window`/`document` outside effects or browser-safe guards.
- `useGSAP` + scoped root ref + cleanup/revert for route changes and Strict Mode.

## Data
- All page copy in typed floor manifest (`id`, `title`, `subtitle`, `description`, `topics`, `heroActor`), not scattered strings inside JSX.
- Actor motion parameters in named config, not implicit magic numbers.
