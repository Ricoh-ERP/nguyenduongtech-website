# Phase 12 — Concrete execution roadmap and stop conditions

## Milestone A: Foundation
Repo audit → install only needed libraries → design tokens → SVG platform/isometric helpers → 7-layer shell → minimal accessible navigation. Must visually show **7 distinct slabs** with correct geometry.

## Milestone B: L2 proof of quality
Build **detailed** robot arm, conveyor, PLC, AGV, technician and one full pick/place→transfer cycle. Demonstrate hover and focus, screenshot at 100%. The result must look like an operating mini factory, not a diagram. This is the reference quality for other layers.

## Milestone C: L1 and L3
CNC hardware, tools, parts, workstations and sensor effect → SCADA control center, IoT uplinks, live-like simulated readings. Validate continuity of material→signal storytelling.

## Milestone D: L4
Warehouse racks, forklift, quality inspection, MES/WMS/QMS/MMS/AES operational niches; test motion overlap and occlusion.

## Milestone E: L5–L7
Planning board and human operators → ERP meeting/finance room → server racks, Data Lake, analytics & AI visualization.

## Milestone F: polish/integration
Full stack overview, data conduits, scroll bottom→top, click nav synchronized, reduced motion, mobile layout, route integration.

## Milestone G: verification
Build, lint, browser test and screenshots, fix issues, produce implementation report.

## Agent operating procedure
Implement in milestones but **do not stop merely for a progress acknowledgment**. Proceed automatically unless blocked by a real technical constraint or missing permission. Preserve user files; do not delete/rebuild unrelated components. If blocked, implement every unblocked component and record exact reason + repro steps.

## Minimum report checklist
- [ ] Build status and commands
- [ ] 7 detailed SVG layer groups
- [ ] Robot, CNC, conveyor, workers, AGV, forklift and racks
- [ ] Animated SCADA → MES → APS → ERP → AI story
- [ ] Scroll and click selection consistent
- [ ] Animations pause and reduced motion
- [ ] Desktop/mobile visual screenshots and quality review
- [ ] Bugs fixed and limitations explicit
