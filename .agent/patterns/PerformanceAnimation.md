# PerformanceAnimation Pattern

This pattern defines how to implement smooth, compositor-thread entrance transitions instead of using heavy main-thread JavaScript animation libraries (like Framer Motion).

---

## 📦 Usage Pattern

Wrap above-the-fold content blocks or entrance lists with `PerformanceAnimation`:

```tsx
import { PerformanceAnimation } from "@/src/components/ui/PerformanceAnimation";

export function HeroSection() {
  return (
    <section className="hero-container">
      {/* 1. Animate Hero Heading */}
      <PerformanceAnimation preset="slide-up" delay={0.1}>
        <h1>OMNISYNC AI Operating System</h1>
      </PerformanceAnimation>

      {/* 2. Animate Hero Tagline */}
      <PerformanceAnimation preset="fade-in" delay={0.3}>
        <p>Enterprise governance and workflow orchestration layers.</p>
      </PerformanceAnimation>

      {/* 3. Animate Hero Action Button */}
      <PerformanceAnimation preset="scale-in" delay={0.5}>
        <button className="btn-primary">Book Demo</button>
      </PerformanceAnimation>
    </section>
  );
}
```

---

## ⚡ Presets Available

* `fade-in`: Transitions opacity from `0` to `1`.
* `scale-in`: Opacity from `0` to `1` combined with scale from `0.95` to `1`.
* `slide-up`: Opacity from `0` to `1` combined with translateY from `20px` to `0`.
* `menu-open`: Opacity from `0` to `1` combined with scaleY from `0.9` to `1` (for dropdown menus).
