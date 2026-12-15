"use client";
import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { cinematicChapters } from "../cinematic-story-config";
import { resolveStoryState, ease } from "./story";
import styles from "./orbit.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function IndustrialOrbitExperience({
  locale,
  children,
}: {
  locale: string;
  children: ReactNode;
}) {
  const en = locale.startsWith("en");
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  useGSAP(
    () => {
      const section = root.current!;
      const canvas = section.querySelector("canvas")!;
      const copies = Array.from(section.querySelectorAll("article"));
      // The global content-visibility rule gives unseen sections an estimated
      // 500px height. Measure only the path to a business anchor before the
      // browser or Next Link calculates its scroll destination.
      let release = () => {};
      const measureDestination = (event: MouseEvent) => {
        if (
          !(event.target instanceof Element) ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
        if (!link || link.closest("nav")) return;
        const destination = document.getElementById(link.hash.slice(1));
        const main = section.closest("main");
        if (!destination || !main) return;
        release();
        const measured: HTMLElement[] = [];
        for (const el of main.querySelectorAll<HTMLElement>("section")) {
          if (el === destination) break;
          if (section.contains(el) || el.style.contentVisibility) continue;
          el.style.contentVisibility = "visible";
          measured.push(el);
        }
        let frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => release());
        });
        release = () => {
          cancelAnimationFrame(frame);
          measured.forEach((el) =>
            el.style.removeProperty("content-visibility"),
          );
          release = () => {};
        };
      };
      section.addEventListener("click", measureDestination, true);
      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference) and (min-height: 620px)",
        () => {
          let dead = false;
          let scene:
            | ReturnType<typeof import("./scene").createScene>
            | undefined;
          const restore = () => {
            dead = true;
            trigger.current?.kill();
            trigger.current = null;
            scene?.dispose();
            scene = undefined;
            canvas.removeEventListener("webglcontextlost", restore);
            section.dataset.cinematicStatic = "true";
            delete section.dataset.ready;
            copies.forEach((el) => {
              el.inert = false;
              el.style.removeProperty("opacity");
              el.style.removeProperty("transform");
            });
          };
          if (!canvas.getContext("webgl2", { alpha: true, antialias: false })) {
            restore();
            return;
          }
          section.dataset.cinematicStatic = "false";
          canvas.addEventListener("webglcontextlost", restore);
          const paint = (p: number) => {
            const { chapter, orbit, outro } = resolveStoryState(
              p,
              section.clientWidth < 900,
            );
            section.dataset.cinematicChapterIndex = String(chapter);
            section.style.setProperty("--progress", String(p));
            copies.forEach((el, i) => {
              const offset = i === 0 ? Math.min(0, -orbit) : i - orbit;
              const active = i === chapter;
              if (el.inert === active) el.inert = !active;
              el.style.opacity = String(
                active
                  ? (1 - ease((Math.abs(offset) - 0.13) / 0.37)) *
                      (1 - outro * 0.08)
                  : 0,
              );
              el.style.transform = "translateY(" + offset * 18 + "px)";
            });
            scene?.paint(p);
          };
          paint(0);
          trigger.current = ScrollTrigger.create({
            trigger: section,
            start: () =>
              "top top+=" +
              getComputedStyle(section).getPropertyValue("--header").trim(),
            end: "bottom bottom",
            onUpdate: (t) => paint(t.progress),
            onRefresh: (t) => paint(t.progress),
          });
          import("./scene")
            .then(({ createScene }) => {
              if (dead) return;
              scene = createScene(canvas, restore, () => {
                section.dataset.ready = "true";
              });
              paint(trigger.current?.progress ?? 0);
            })
            .catch(restore);
          return restore;
        },
      );
      if (!section.dataset.cinematicStatic)
        section.dataset.cinematicStatic = "true";
      return () => {
        section.removeEventListener("click", measureDestination, true);
        release();
        media.revert();
      };
    },
    { scope: root },
  );
  return (
    <section
      ref={root}
      id="gioi-thieu"
      className={styles.story}
      data-cinematic-story="true"
      aria-label={en ? "Industrial AI journey" : "Hành trình AI công nghiệp"}
    >
      <div className={styles.stage}>
        <div className={styles.poster} />
        <canvas aria-hidden="true" />
        {cinematicChapters.map(({ chapter, image, altEn, altVi }, i) => (
          <article key={chapter.id} data-cinematic-scene-id={chapter.id}>
            <Image
              loading="lazy"
              src={image}
              width={1200}
              height={675}
              sizes="(max-width: 899px) 100vw, 52vw"
              alt={en ? altEn : altVi}
            />
            {i === 0 ? (
              children
            ) : (
              <div>
                <h2>{en ? chapter.en : chapter.vi}</h2>
                <p>{en ? chapter.summaryEn : chapter.summaryVi}</p>
                <a href={"#" + chapter.anchor}>
                  {en ? "Explore solution" : "Khám phá giải pháp"} →
                </a>
              </div>
            )}
          </article>
        ))}
        <footer>
          <a href="#software">{en ? "Skip story" : "Bỏ qua trình diễn"} ↓</a>
        </footer>
      </div>
    </section>
  );
}
