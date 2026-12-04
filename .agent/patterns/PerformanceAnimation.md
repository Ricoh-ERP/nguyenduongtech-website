# PerformanceAnimation Pattern

`frontend/src/components/ui/PerformanceAnimation.tsx` is a client component for a small set of CSS-keyframe effects defined in global styles. It supports fade, scale, slide, menu-open, and lightweight float/slide presets, optional in-view triggering, and simplification on devices identified by `useMobileAnimation`.

Use it for simple entrance effects where the existing wrapper fits. Check the current component for supported presets and reduced/simplified behavior before relying on a specific detail.

## Homepage motion is separate

The homepage's process reveals and SFactory workflow use GSAP, `@gsap/react`, and ScrollTrigger in `IndustrialProcessMotion.tsx` and `SFactoryFlowMap.tsx`. Preserve their reduced-motion handling and avoid attaching competing animations to the same targets. Do not replace these orchestrated interactions with `PerformanceAnimation` without an explicit design change.
