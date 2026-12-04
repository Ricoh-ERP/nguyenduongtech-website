"use client";

import React, { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function IndustrialProcessMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll<HTMLElement>("[data-gsap-process]").forEach((process) => {
        const steps = gsap.utils.toArray<HTMLElement>("[data-gsap-step]", process);
        if (steps.length === 0) return;

        const timeline = gsap.timeline({ paused: true });
        steps.forEach((step, index) => {
          timeline.to(step, {
            backgroundColor: "#f1f8fa",
            borderColor: "#78aeb9",
            boxShadow: "0 3px 15px rgba(24, 101, 120, .09)",
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: "sine.inOut",
          }, index * 0.34);
        });

        ScrollTrigger.create({
          trigger: process,
          start: "top 82%",
          once: true,
          onEnter: () => timeline.play(0),
        });
        const rect = process.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) timeline.play(0);
      });
    });

    return () => media.revert();
  }, { scope: rootRef });

  return <div ref={rootRef} className="contents">{children}</div>;
}
