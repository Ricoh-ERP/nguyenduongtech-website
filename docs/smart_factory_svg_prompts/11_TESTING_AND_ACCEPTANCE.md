# Phase 11 — End-to-end test matrix and visual acceptance

## Required automated tests
- Typecheck, lint, Next build.
- Playwright desktop screenshots for: overview (all 7), L1 focused, L2 working cycle, L4 storage/quality, L7 Data Lake, and post-back overview.
- Playwright mobile screenshots (390x844; optional 375x667) and tablet viewport (768x1024).
- Click each of 7 floor buttons and assert active state, correct title, correct scene `data-floor`, and focused view.
- Scroll through every floor from bottom to top and reverse; assert selection sync.
- Pause animation; verify movement stops after settling and resumes. Check reduced-motion media emulation.
- Repeated mount/unmount and rapid selection should not leave duplicate animation loops, errors, or stale scroll pinning.

## Visual QA comparison to supplied PNG
Score from 1–5, iterate until each item >=4 (or explain feasible compromise):
1. Seven floating layered floor plates are perceptually distinct.
2. Industrial isometric depth, coherent axes, believable stage lighting.
3. L1 has CNCs, sensor, assembly/workstation and moving conveyor.
4. L2 visibly has robot arms, PLC control, AGV, moving industrial transfer.
5. L3 shows monitors, telemetry flow and gateway hardware.
6. L4 reads as a real multi-function operation floor with racks and QA.
7. L5 shows clear planning board/timeline and planners.
8. L6 has human enterprise work area + KPI financial displays.
9. L7 depicts server racks/data lake, BI/AI analytics with moving connections.
10. Labels readable; focused content fits; no clipping or overlaps.
11. Motion appears causally coordinated rather than random.
12. Mobile remains understandable and navigable.

## Deliverable format
`IMPLEMENTATION_REPORT.md`: status per file/layer, screenshot paths, commands and outcomes, known deviations, license notes (if any), estimated SVG node count, profiled performance, and follow-up improvements. Attach images if tooling allows; never claim screenshots or test success without seeing output.
