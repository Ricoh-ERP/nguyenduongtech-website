"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircuitBoard, Fingerprint, Printer, Radio, ScanLine } from "lucide-react";
import styles from "./TracePrintMobileExperience.module.css";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type TracePrintStep = {
  badge: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

const stepIcons = [Printer, Radio, ScanLine, CircuitBoard, Fingerprint];
const triggerId = "traceprint-mobile-scroll";

const activeCardPose = {
  x: 0,
  y: 0,
  rotation: 0,
  scale: 1,
  autoAlpha: 1,
  zIndex: 12,
};

function getStackedCardPose(depth: number) {
  const isRightLean = depth % 2 === 1;
  return {
    x: isRightLean ? 12 : -12,
    y: depth * 9,
    rotation: isRightLean ? 4 : -4,
    scale: 1 - depth * 0.025,
    autoAlpha: 1 - depth * 0.12,
    zIndex: 12 - depth,
  };
}

export default function TracePrintMobileExperience({
  locale,
  steps,
}: {
  locale: string;
  steps: TracePrintStep[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const isVi = !locale.startsWith("en");

  useGSAP(() => {
    const root = rootRef.current;
    const runway = root?.querySelector<HTMLElement>("[data-traceprint-runway]");
    const scene = root?.querySelector<HTMLElement>("[data-traceprint-viewport]");
    const section = root?.closest<HTMLElement>("#traceprint");
    const cards = root ? gsap.utils.toArray<HTMLElement>("[data-traceprint-card]", root) : [];
    if (!root || !runway || !scene || !section || cards.length !== steps.length) return;

    const media = gsap.matchMedia();
    media.add("(max-width: 659px) and (prefers-reduced-motion: no-preference)", () => {
      const previousContentVisibility = section.style.contentVisibility;
      const previousRunwayHeight = runway.style.height;
      section.style.contentVisibility = "visible";
      root.dataset.enhanced = "true";
      runway.dataset.enhanced = "true";
      scene.dataset.enhanced = "true";

      const transitionScrollDistance = () => Math.round(window.innerHeight * 3.2);
      const holdScrollDistance = () => Math.round(window.innerHeight * 0.65);
      const updateRunway = () => {
        const sceneHeight = Math.ceil(scene.getBoundingClientRect().height);
        const totalDistance = transitionScrollDistance() + holdScrollDistance();
        const nextHeight = `${sceneHeight + totalDistance}px`;
        if (runway.style.height !== nextHeight) runway.style.height = nextHeight;
        runway.dataset.traceprintScrollDistance = String(totalDistance);
      };
      updateRunway();

      const activateStep = (index: number) => {
        setActiveStep((previous) => previous === index ? previous : index);
        cards.forEach((card, cardIndex) => {
          card.setAttribute("aria-hidden", String(cardIndex !== index));
          card.dataset.traceprintActive = String(cardIndex === index);
        });
      };
      activateStep(0);
      const stageActivationTimes = cards.map((_, index) => {
        if (index === 0) return 0;
        // The incoming card becomes the foreground layer 0.08 timeline units after its transition starts.
        return index - 1 + 0.06 + 0.08;
      });
      const activateAtTimelineTime = (time: number) => {
        let active = 0;
        for (let index = 1; index < stageActivationTimes.length; index += 1) {
          if (time >= stageActivationTimes[index]) active = index;
        }
        activateStep(active);
      };

      gsap.set(cards, { transformOrigin: "50% 50%", force3D: true });
      cards.forEach((card, index) => {
        gsap.set(card, index === 0 ? activeCardPose : getStackedCardPose(index));
      });

      const timeline = gsap.timeline({
        onUpdate: () => {
          activateAtTimelineTime(timeline.time());
        },
      });

      timeline.to(cards[0], { scale: 1, duration: 0.06, ease: "none" }, 0);
      for (let index = 0; index < cards.length - 1; index += 1) {
        const current = cards[index];
        const next = cards[index + 1];
        const phaseStart = index + 0.06;
        timeline.addLabel(`stage-${index}`, phaseStart);
        timeline.to(current, {
          xPercent: -126,
          y: 18,
          rotation: -12,
          scale: 0.92,
          autoAlpha: 0,
          duration: 0.62,
          ease: "power2.in",
        }, phaseStart);
        timeline.to(next, {
          ...activeCardPose,
          duration: 0.64,
          ease: "power3.out",
        }, phaseStart + 0.08);
        timeline.set(next, { zIndex: activeCardPose.zIndex }, phaseStart + 0.08);

        for (let followingIndex = index + 2; followingIndex < cards.length; followingIndex += 1) {
          const newDepth = followingIndex - index - 1;
          timeline.to(cards[followingIndex], {
            ...getStackedCardPose(newDepth),
            duration: 0.5,
            ease: "power1.out",
          }, phaseStart + 0.08);
        }
        timeline.set(current, { zIndex: 1 }, phaseStart + 0.58);
      }
      const transitionDuration = timeline.duration();
      const holdDuration = transitionDuration * (holdScrollDistance() / transitionScrollDistance());
      timeline.addLabel(`stage-${cards.length - 1}`, transitionDuration);
      timeline.addLabel("stage-5-hold", transitionDuration);
      timeline.to({}, { duration: holdDuration, ease: "none" });
      timeline.addLabel("section-release", timeline.duration());

      ScrollTrigger.create({
        id: triggerId,
        trigger: runway,
        start: "top top+=88",
        end: () => `+=${runway.dataset.traceprintScrollDistance ?? 0}`,
        animation: timeline,
        scrub: 0.42,
        invalidateOnRefresh: true,
        snap: {
          snapTo: "labels",
          inertia: false,
          duration: { min: 0.14, max: 0.34 },
          delay: 0.2,
          ease: "power1.inOut",
        },
      });

      let refreshFrame = 0;
      const onResize = () => {
        cancelAnimationFrame(refreshFrame);
        refreshFrame = requestAnimationFrame(() => {
          updateRunway();
          ScrollTrigger.refresh();
        });
      };
      window.addEventListener("resize", onResize, { passive: true });
      const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
      resizeObserver?.observe(scene);
      resizeObserver?.observe(section);

      let isActive = true;
      void document.fonts.ready.then(() => {
        if (isActive) ScrollTrigger.refresh();
      });

      return () => {
        isActive = false;
        cancelAnimationFrame(refreshFrame);
        resizeObserver?.disconnect();
        window.removeEventListener("resize", onResize);
        root.dataset.enhanced = "false";
        runway.dataset.enhanced = "false";
        delete runway.dataset.traceprintScrollDistance;
        scene.dataset.enhanced = "false";
        runway.style.height = previousRunwayHeight;
        section.style.contentVisibility = previousContentVisibility;
        cards.forEach((card) => {
          card.removeAttribute("aria-hidden");
          delete card.dataset.traceprintActive;
        });
        setActiveStep(0);
      };
    });

    return () => media.revert();
  }, { scope: rootRef, dependencies: [steps.length] });

  const jumpToStep = (index: number) => {
    const trigger = ScrollTrigger.getById(triggerId);
    if (trigger) {
      const previousBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, trigger.labelToScroll(`stage-${index}`) + 2);
      document.documentElement.style.scrollBehavior = previousBehavior;
    } else {
      rootRef.current?.querySelector<HTMLElement>(`[data-traceprint-stage-index="${index}"]`)?.scrollIntoView({ behavior: "auto", block: "center" });
    }
  };

  return (
    <div ref={rootRef} className={styles.mobileExperience} data-traceprint-mobile>
      <div className={styles.runway} data-traceprint-runway data-enhanced="false">
        <div className={styles.viewport} data-traceprint-viewport data-enhanced="false" aria-label={isVi ? "Quy trình TracePrint theo từng công đoạn" : "TracePrint workflow stages"}>
          <span className="sr-only" aria-live="polite" aria-atomic="true" data-traceprint-current>
            {String(activeStep + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")} · {steps[activeStep]?.title}
          </span>

          <div className={styles.cardStack}>
            {steps.map((step, index) => {
              const Icon = stepIcons[index] ?? ScanLine;
              return (
                <article
                  key={step.title}
                  className={styles.stageCard}
                  data-traceprint-card
                  data-traceprint-stage-index={index}
                >
                  <div className={styles.visual}>
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(max-width: 659px) 100vw, 1px"
                      priority={index === 0}
                      className={styles.image}
                    />
                    <div className={styles.imageShade} aria-hidden="true" />
                    <div className={styles.imageMeta}>
                      <span className={styles.iconBox}><Icon aria-hidden="true" /></span>
                      <span>{step.badge}</span>
                    </div>
                    <span className={styles.imageIndex}>{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className={styles.copy}>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <nav className={styles.stepRail} aria-label={isVi ? "Chọn công đoạn TracePrint" : "Choose a TracePrint stage"}>
            <div className={styles.railTrack} aria-hidden="true">
              <span style={{ width: `${(activeStep / Math.max(steps.length - 1, 1)) * 100}%` }} />
            </div>
            {steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                className={`${styles.railButton} ${activeStep === index ? styles.railButtonActive : ""}`}
                aria-label={`${String(index + 1).padStart(2, "0")}: ${step.title}`}
                aria-current={activeStep === index ? "step" : undefined}
                onClick={() => jumpToStep(index)}
                data-traceprint-nav-index={index}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
