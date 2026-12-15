"use client";

import { useEffect, useState } from "react";

/**
 * useMobileAnimation
 *
 * Returns flags to simplify/disable animations on mobile devices.
 * - `isMobile`: true on screens < 768px
 * - `prefersReduced`: true if the OS has "Reduce Motion" enabled
 * - `shouldSimplify`: true if either — use this to strip expensive animations
 *
 * SSR-safe: starts with false (desktop assumption) so SSR HTML matches the
 * initial client render — avoids Next.js hydration mismatch.
 * useEffect then reads the real viewport and updates once after hydration.
 *
 * For above-fold LCP content (e.g. VideoHero h1) do NOT use this hook at all —
 * render those elements as plain HTML with no initial opacity:0.
 *
 * Usage:
 *   const { shouldSimplify } = useMobileAnimation()
 *   <MotionDiv ...> — on mobile switches to plain <div> after hydration
 */
export function useMobileAnimation() {
  // Keep media preferences false through SSR and the first browser render.
  // A synchronous reduced-motion read can make MotionDiv render a plain div
  // while the server rendered motion.div, causing React hydration error #418.
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMobile = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    const updateReduced = (event: MediaQueryListEvent) => setPrefersReduced(event.matches);

    setIsMobile(mobileQuery.matches);
    setPrefersReduced(reducedQuery.matches);
    mobileQuery.addEventListener("change", updateMobile);
    reducedQuery.addEventListener("change", updateReduced);
    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      reducedQuery.removeEventListener("change", updateReduced);
    };
  }, []);

  return {
    isMobile,
    prefersReduced,
    shouldSimplify: isMobile || prefersReduced,
  };
}
