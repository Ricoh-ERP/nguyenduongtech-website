"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { cinematicChapters } from "./cinematic-story-config";
import styles from "./cinematic-factory.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CHAPTER_COUNT = cinematicChapters.length;
const LAST_CHAPTER_INDEX = CHAPTER_COUNT - 1;
const STORY_TRIGGER_ID = "homepage-cinematic-factory-story";
const IMAGE_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3C/svg%3E";

type Props = {
  locale: string;
  children: ReactNode;
};

function useMotionPreferences() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(reducedQuery.matches);

    update();
    reducedQuery.addEventListener("change", update);
    return () => {
      reducedQuery.removeEventListener("change", update);
    };
  }, []);

  return reduced;
}

function ChapterCopy({
  index,
  locale,
  children,
}: {
  index: number;
  locale: string;
  children?: ReactNode;
}) {
  const isEnglish = locale.startsWith("en");
  const { chapter } = cinematicChapters[index];

  if (index === 0) return children;

  return (
    <div className={styles.chapterCopy}>
      <p className={styles.chapterEyebrow}>
        {String(index + 1).padStart(2, "0")} / {String(CHAPTER_COUNT).padStart(2, "0")}
        <span>{isEnglish ? "INDUSTRIAL SYSTEMS" : "HỆ SINH THÁI CÔNG NGHIỆP"}</span>
      </p>
      <h2 className={styles.chapterTitle}>{isEnglish ? chapter.en : chapter.vi}</h2>
      <p className={styles.chapterDescription}>
        {isEnglish ? chapter.summaryEn : chapter.summaryVi}
      </p>
    </div>
  );
}

function SceneImage({
  index,
  locale,
  priority = false,
  loaded = true,
}: {
  index: number;
  locale: string;
  priority?: boolean;
  loaded?: boolean;
}) {
  const scene = cinematicChapters[index];

  return (
    <Image
      src={loaded ? scene.image : IMAGE_PLACEHOLDER}
      alt=""
      fill
      sizes="100vw"
      quality={82}
      priority={priority && loaded}
      loading={priority && loaded ? "eager" : "lazy"}
      aria-hidden="true"
      className={styles.photo}
      style={
        {
          "--photo-position-desktop": scene.desktop.objectPosition,
          "--photo-position-mobile": scene.mobile.objectPosition,
        } as CSSProperties
      }
      data-cinematic-image-source={scene.chapter.id}
      data-cinematic-image-alt={locale.startsWith("en") ? scene.altEn : scene.altVi}
      data-cinematic-image-loaded={loaded}
    />
  );
}

export default function CinematicFactoryExperience({ locale, children }: Props) {
  const isEnglish = locale.startsWith("en");
  const reduced = useMotionPreferences();
  const maskId = "cinematic-word-mask-" + useId().replace(/:/g, "");
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const navigationTargetRef = useRef<number | null>(null);
  const navigationTimerRef = useRef<number | null>(null);
  const loadedThroughRef = useRef(1);
  const [activeChapter, setActiveChapter] = useState(0);
  const [loadedThrough, setLoadedThrough] = useState(1);

  useEffect(() => {
    if (!reduced) return;
    loadedThroughRef.current = LAST_CHAPTER_INDEX;
    setLoadedThrough(LAST_CHAPTER_INDEX);
  }, [reduced]);

  const updateImageWindow = useCallback((chapterPosition: number) => {
    const segment = Math.floor(chapterPosition);
    const segmentProgress = chapterPosition - segment;
    const nextImageIndex = Math.min(
      LAST_CHAPTER_INDEX,
      segment + (segmentProgress > 0.62 ? 2 : 1),
    );

    if (nextImageIndex > loadedThroughRef.current) {
      loadedThroughRef.current = nextImageIndex;
      setLoadedThrough(nextImageIndex);
    }
  }, []);

  useGSAP(
    () => {
      const root = rootRef.current;
      const stage = stageRef.current;
      if (
        !root ||
        !stage ||
        reduced ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) return;

      const sceneLayers = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-cinematic-scene]"),
      );
      const mediaPlanes = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-cinematic-plane]"),
      );
      const copySlides = gsap.utils.toArray<HTMLElement>(
        root.querySelectorAll("[data-cinematic-copy]"),
      );
      const wordReveal = root.querySelector<SVGSVGElement>("[data-cinematic-word-reveal]");

      cinematicChapters.forEach((scene, index) => {
        const frame = scene.desktop;
        const plane = mediaPlanes[index];
        if (plane) {
          gsap.set(plane, {
            scale: frame.scaleFrom,
            xPercent: frame.panFrom.x,
            yPercent: frame.panFrom.y,
            transformOrigin: frame.origin,
          });
        }
      });

      gsap.set(sceneLayers, {
        autoAlpha: 0,
        clipPath: "inset(0 0 0 0)",
      });
      gsap.set(sceneLayers[0], { autoAlpha: 1 });
      gsap.set(copySlides, { autoAlpha: 0, y: 18 });
      gsap.set(copySlides[0], { autoAlpha: 1, y: 0 });
      if (wordReveal) gsap.set(wordReveal, { autoAlpha: 1 });

      const setPosition = (trigger: ScrollTrigger) => {
        const chapterPosition = trigger.progress * LAST_CHAPTER_INDEX;
        const nearestChapter = Math.min(
          LAST_CHAPTER_INDEX,
          Math.max(0, Math.round(chapterPosition)),
        );
        setActiveChapter((current) =>
          current === nearestChapter ? current : nearestChapter,
        );
        updateImageWindow(chapterPosition);
      };

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          id: STORY_TRIGGER_ID,
          trigger: root,
          pin: stage,
          pinSpacing: true,
          start: () => {
            const offset = getComputedStyle(root)
              .getPropertyValue("--header-offset")
              .trim();
            return "top top+=" + (offset || "76px");
          },
          end: () => "+=" + Math.round(window.innerHeight * LAST_CHAPTER_INDEX),
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: setPosition,
          onRefresh: setPosition,
        },
      });

      if (wordReveal) {
        timeline.to(wordReveal, { autoAlpha: 0, duration: 0.3 }, 0.12);
      }

      cinematicChapters.forEach((scene, index) => {
        const frame = scene.desktop;
        const plane = mediaPlanes[index];

        if (plane) {
          timeline.to(
            plane,
            {
              scale: frame.scaleTo,
              xPercent: frame.panTo.x,
              yPercent: frame.panTo.y,
              duration: 1,
            },
            index === LAST_CHAPTER_INDEX ? LAST_CHAPTER_INDEX - 1 : index,
          );
        }

        if (index < LAST_CHAPTER_INDEX) {
          const nextLayer = sceneLayers[index + 1];
          const currentLayer = sceneLayers[index];
          const currentCopy = copySlides[index];
          const nextCopy = copySlides[index + 1];
          const transitionStart = index + 0.82;

          timeline.fromTo(
            nextLayer,
            { autoAlpha: 1, clipPath: "inset(0 100% 0 0)", immediateRender: false },
            {
              autoAlpha: 1,
              clipPath: "inset(0 0% 0 0)",
              duration: 0.18,
            },
            transitionStart,
          );
          timeline.to(currentLayer, { autoAlpha: 0, duration: 0.18 }, transitionStart);
          timeline.to(
            currentCopy,
            { autoAlpha: 0, y: -14, duration: 0.15 },
            transitionStart,
          );
          timeline.fromTo(
            nextCopy,
            { autoAlpha: 0, y: 18, immediateRender: false },
            { autoAlpha: 1, y: 0, duration: 0.155 },
            transitionStart + 0.025,
          );
        }
      });

      // ScrollTrigger owns resize/orientation refreshes. A second manual refresh
      // can race with an in-flight chapter navigation and restore stale progress.
    },
    {
      scope: rootRef,
      dependencies: [reduced, updateImageWindow],
      revertOnUpdate: true,
    },
  );

  useEffect(() => {
    const clearNavigationTarget = () => {
      navigationTargetRef.current = null;
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current);
        navigationTimerRef.current = null;
      }
    };

    const settleNavigationAfterResize = () => {
      const targetIndex = navigationTargetRef.current;
      const root = rootRef.current;
      if (targetIndex === null || !root) return;

      const offset = Number.parseFloat(
        getComputedStyle(root).getPropertyValue("--header-offset"),
      );
      const documentTop = root.getBoundingClientRect().top + window.scrollY;
      const storyStart = documentTop - (Number.isFinite(offset) ? offset : 76);

      window.scrollTo({
        top: storyStart + targetIndex * window.innerHeight,
        behavior: "instant",
      });
      clearNavigationTarget();
    };

    window.addEventListener("scrollend", clearNavigationTarget);
    window.addEventListener("resize", settleNavigationAfterResize);
    window.addEventListener("orientationchange", settleNavigationAfterResize);
    return () => {
      window.removeEventListener("scrollend", clearNavigationTarget);
      window.removeEventListener("resize", settleNavigationAfterResize);
      window.removeEventListener("orientationchange", settleNavigationAfterResize);
      clearNavigationTarget();
    };
  }, []);

  const navigateToChapter = useCallback(
    (index: number) => {
      const root = rootRef.current;
      if (!root) return;
      const offset = Number.parseFloat(
        getComputedStyle(root).getPropertyValue("--header-offset"),
      );
      const documentTop = root.getBoundingClientRect().top + window.scrollY;
      const start = documentTop - (Number.isFinite(offset) ? offset : 76);
      const end = start + window.innerHeight * LAST_CHAPTER_INDEX;
      navigationTargetRef.current = index;
      if (navigationTimerRef.current !== null) {
        window.clearTimeout(navigationTimerRef.current);
      }
      window.scrollTo({
        top: start + (index / LAST_CHAPTER_INDEX) * (end - start),
        behavior: reduced ? "auto" : "smooth",
      });
      navigationTimerRef.current = window.setTimeout(() => {
        navigationTargetRef.current = null;
        navigationTimerRef.current = null;
      }, 4000);
    },
    [reduced],
  );

  const handleChapterLink = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, index: number) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      navigateToChapter(index);
    },
    [navigateToChapter],
  );

  return (
    <>
      <section
        id="gioi-thieu"
        ref={rootRef}
        className={styles.story}
        aria-label={isEnglish ? "A seven chapter factory story" : "Câu chuyện nhà máy qua bảy chương"}
        data-cinematic-chapter-index={activeChapter}
        data-cinematic-story="true"
        data-cinematic-static={reduced ? "true" : undefined}
      >
        <div ref={stageRef} className={styles.stage} data-cinematic-stage="true">
          <div className={styles.sceneStack} aria-live="polite">
            {cinematicChapters.map((scene, index) => (
              <article
                key={scene.chapter.id}
                className={styles.sceneLayer}
                data-cinematic-scene={index}
                data-cinematic-scene-id={scene.chapter.id}
                data-cinematic-static-chapter={index}
                style={{ zIndex: index + 1 }}
              >
                <div className={styles.mediaPlane} data-cinematic-plane={index}>
                  <SceneImage
                    index={index}
                    locale={locale}
                    priority={index === 0}
                    loaded={index <= loadedThrough}
                  />
                </div>
                <div className={styles.photoWash} aria-hidden="true" />
                {index === 0 && (
                  <svg
                    className={styles.wordReveal}
                    data-cinematic-word-reveal
                    viewBox="0 0 1000 700"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <defs>
                      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="700">
                        <rect width="1000" height="700" fill="white" />
                        <text
                          x="500"
                          y="555"
                          textAnchor="middle"
                          fill="black"
                          fontFamily="Inter, Arial, sans-serif"
                          fontSize="650"
                          fontWeight="900"
                          letterSpacing="-48"
                          textLength="910"
                          lengthAdjust="spacingAndGlyphs"
                        >
                          ND
                        </text>
                      </mask>
                    </defs>
                    <rect width="1000" height="700" fill="#eaf3f8" mask={"url(#" + maskId + ")"} />
                  </svg>
                )}
                <div className={styles.chapterWash} aria-hidden="true" />
                <div
                  className={styles.copySlide}
                  data-cinematic-copy={index}
                  aria-hidden={!reduced && activeChapter !== index}
                  inert={!reduced && activeChapter !== index}
                >
                  <ChapterCopy index={index} locale={locale}>
                    {index === 0 ? children : undefined}
                  </ChapterCopy>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.storyHud} aria-hidden="true">
            <span>ND SYSTEM</span>
            <span>{isEnglish ? "INDUSTRIAL SYSTEMS" : "HỆ SINH THÁI CÔNG NGHIỆP"}</span>
          </div>
          <p className={styles.imageNote}>
            {isEnglish
              ? "Illustrative industrial photography · not a customer facility"
              : "Hình ảnh công nghiệp minh họa · không phải địa điểm khách hàng"}
          </p>

          <nav
            className={styles.chapterNav}
            aria-label={isEnglish ? "Factory story chapters" : "Các chương trải nghiệm nhà máy"}
          >
            {cinematicChapters.map((scene, index) => (
              <a
                key={scene.chapter.id}
                href={"#" + scene.chapter.anchor}
                className={activeChapter === index ? styles.chapterActive : styles.chapterButton}
                onClick={(event) => handleChapterLink(event, index)}
                aria-current={activeChapter === index ? "step" : undefined}
                aria-label={
                  index + 1 + ": " + (isEnglish ? scene.chapter.en : scene.chapter.vi)
                }
                data-cinematic-chapter={index}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      </section>

      <noscript>
        <div className={styles.noScriptStory}>
          {cinematicChapters.map((scene, index) => (
            <section key={scene.chapter.id}>
              <p>{String(index + 1).padStart(2, "0")} / {CHAPTER_COUNT}</p>
              <h2>{isEnglish ? scene.chapter.en : scene.chapter.vi}</h2>
              <p>{isEnglish ? scene.chapter.summaryEn : scene.chapter.summaryVi}</p>
            </section>
          ))}
        </div>
      </noscript>
    </>
  );
}
