"use client";

import React, {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import Image from "next/image";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, useGLTF, useProgress } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  Box3,
  Group,
  MathUtils,
  Object3D,
  PerspectiveCamera,
  Vector3,
} from "three";
import { factoryChapters } from "./factory-story-config";
import styles from "./factory-story.module.css";

gsap.registerPlugin(useGSAP);

const MODEL_URL = "/models/nd-system-factory.glb";
const POSTER_URL = "/hero/nd-system-factory-poster-cutout.webp";
const chapters = factoryChapters;

type Props = {
  locale: string;
  children: ReactNode;
};

type CameraFrame = { position: Vector3; target: Vector3 };

function useExperienceMode() {
  const [mode, setMode] = useState({ desktop: false, reduced: false });

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () =>
      setMode({ desktop: desktopQuery.matches, reduced: reducedQuery.matches });
    update();
    desktopQuery.addEventListener("change", update);
    reducedQuery.addEventListener("change", update);
    return () => {
      desktopQuery.removeEventListener("change", update);
      reducedQuery.removeEventListener("change", update);
    };
  }, []);

  return mode;
}

function SceneLoader({ locale }: { locale: string }) {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className={styles.loader} role="status">
        <span className={styles.loaderMark} />
        {locale.startsWith("en") ? "Loading factory model" : "Đang tải mô hình nhà máy"}
        <span className={styles.loaderPercent}>{Math.round(progress)}%</span>
      </div>
    </Html>
  );
}

function SceneGuard({
  children,
  onError,
}: {
  children: ReactNode;
  onError: () => void;
}) {
  return <SceneErrorBoundary onError={onError}>{children}</SceneErrorBoundary>;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function FactoryScene({
  progressRef,
  active,
  onLoaded,
}: {
  progressRef: React.MutableRefObject<number>;
  active: boolean;
  onLoaded: () => void;
}) {
  const source = useGLTF(MODEL_URL);
  const model = useMemo(() => source.scene.clone(true), [source.scene]);
  const modelRoot = useRef<Group>(null);
  const animationTimeline = useRef<gsap.core.Animation[]>([]);
  const [cameraFrames, setCameraFrames] = useState<CameraFrame[]>([]);
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const target = useMemo(() => new Vector3(), []);

  useEffect(() => {
    const root = modelRoot.current;
    if (!root || !(camera instanceof PerspectiveCamera)) return;

    root.updateMatrixWorld(true);
    const fullBounds = new Box3().setFromObject(root);
    const direction = new Vector3(0.72, 0.63, 0.92).normalize();
    const verticalFov = MathUtils.degToRad(camera.fov);
    const horizontalFov =
      2 * Math.atan(Math.tan(verticalFov / 2) * Math.max(size.width / size.height, 0.35));

    const nextFrames = chapters.map((chapter) => {
      const bounds = new Box3();
      if (chapter.focus.length === 0) {
        bounds.copy(fullBounds);
      } else {
        for (const objectName of chapter.focus) {
          const object = root.getObjectByName(objectName);
          if (object) bounds.union(new Box3().setFromObject(object));
        }
        if (bounds.isEmpty()) bounds.copy(fullBounds);
      }

      const center = bounds.getCenter(new Vector3());
      const dimensions = bounds.getSize(new Vector3());
      const distance = Math.max(
        dimensions.y * 0.58 / Math.tan(verticalFov / 2),
        dimensions.x * 0.58 / Math.tan(horizontalFov / 2),
        dimensions.z * 0.68 / Math.tan(verticalFov / 2),
        7,
      ) * 1.22;

      return {
        target: center,
        position: center.clone().addScaledVector(direction, distance),
      };
    });

    setCameraFrames(nextFrames);
    onLoaded();
  }, [camera, model, onLoaded, size.height, size.width]);

  useFrame(() => {
    if (cameraFrames.length !== chapters.length) return;
    const progress = MathUtils.clamp(progressRef.current, 0, chapters.length - 1);
    const fromIndex = Math.min(Math.floor(progress), chapters.length - 1);
    const toIndex = Math.min(fromIndex + 1, chapters.length - 1);
    const blend = MathUtils.smoothstep(progress - fromIndex, 0, 1);
    const from = cameraFrames[fromIndex];
    const to = cameraFrames[toIndex];

    camera.position.lerpVectors(from.position, to.position, blend);
    target.lerpVectors(from.target, to.target, blend);
    camera.lookAt(target);
  });

  useGSAP(
    () => {
      const root = modelRoot.current;
      if (!root) return;

      const animations: gsap.core.Animation[] = [];
      const robot = gsap.timeline({ repeat: -1, defaults: { ease: "sine.inOut" } });
      animations.push(robot);

      const shoulder = root.getObjectByName("motion_robot_shoulder");
      const elbow = root.getObjectByName("motion_robot_elbow");
      const wrist = root.getObjectByName("motion_robot_wrist");
      const agv = root.getObjectByName("motion_agv_root");

      if (shoulder) {
        robot
          .to(shoulder.rotation, { y: -0.16, duration: 1.8 })
          .to(shoulder.rotation, { y: 0.12, duration: 1.6 })
          .to(shoulder.rotation, { y: 0, duration: 1.4 });
      }
      if (elbow) {
        robot
          .to(elbow.rotation, { z: 0.18, duration: 1.8 }, 0.25)
          .to(elbow.rotation, { z: -0.12, duration: 1.6 }, 2.05)
          .to(elbow.rotation, { z: 0, duration: 1.4 }, 3.65);
      }
      if (wrist) {
        robot
          .to(wrist.rotation, { z: -0.22, duration: 1.3 }, 0.8)
          .to(wrist.rotation, { z: 0.16, duration: 1.5 }, 2.4)
          .to(wrist.rotation, { z: 0, duration: 1.2 }, 4.1);
      }
      if (agv) {
        const startX = agv.position.x;
        const vehicle = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.4 });
        vehicle.to(agv.position, { x: startX + 0.7, duration: 6, ease: "sine.inOut" });
        animations.push(vehicle);
      }

      const products = [1, 2, 3]
        .map((index) => root.getObjectByName("motion_product_0" + index))
        .filter((object): object is Object3D => object instanceof Object3D);

      products.forEach((product, index) => {
        const startX = product.position.x;
        const flow = gsap.timeline({ repeat: -1, delay: index * 2.2 });
        flow
          .to(product.position, { x: startX + 3.65, duration: 10, ease: "none" })
          .set(product, { visible: false })
          .set(product.position, { x: startX - 0.7 })
          .set(product, { visible: true });
        animations.push(flow);
      });

      const rollers = root.children.filter((object) => object.name.startsWith("Conveyor_roller"));
      if (rollers.length) {
        animations.push(
          gsap.to(rollers.map((roller) => roller.rotation), {
            z: "+=6.283",
            duration: 2.4,
            repeat: -1,
            ease: "none",
            stagger: { each: 0.025 },
          }),
        );
      }

      const beacons = root.children.filter((object) => object.name.startsWith("Cell_beacon_lens"));
      if (beacons.length) {
        animations.push(
          gsap.to(beacons.map((beacon) => beacon.scale), {
            x: 1.18,
            y: 1.18,
            z: 1.18,
            duration: 0.65,
            yoyo: true,
            repeat: -1,
            stagger: 0.24,
          }),
        );
      }

      animationTimeline.current = animations;
      animations.forEach((animation) => animation.paused(!active));
      return () => {
        animationTimeline.current = [];
      };
    },
    { dependencies: [model], revertOnUpdate: true },
  );

  useEffect(() => {
    animationTimeline.current.forEach((animation) => animation.paused(!active));
  }, [active]);

  return (
    <>
      <ambientLight intensity={1.05} />
      <hemisphereLight args={["#eaf6fb", "#7c98a5", 1.3]} />
      <directionalLight position={[8, 14, 10]} intensity={3.2} color="#fff4df" />
      <directionalLight position={[-9, 8, -8]} intensity={1.7} color="#9be8f4" />
      <group ref={modelRoot} scale={0.68}>
        <primitive object={model} />
      </group>
    </>
  );
}

function StaticScene({ locale, visible }: { locale: string; visible: boolean }) {
  return (
    <Image
      src={POSTER_URL}
      alt={
        visible
          ? locale.startsWith("en")
            ? "Original 3D illustration of an industrial floor with CNC machines, conveyor, robot, operator, warehouse and edge cabinet"
            : "Mô hình 3D minh họa nhà máy với máy CNC, băng chuyền, robot, người vận hành, kho và tủ edge"
          : ""
      }
      fill
      sizes="100vw"
      priority
      aria-hidden={!visible}
      className={`${styles.poster} ${visible ? "" : styles.posterHidden}`}
    />
  );
}

export default function HomepageFactoryExperience({ locale, children }: Props) {
  const isEnglish = locale.startsWith("en");
  const mode = useExperienceMode();
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const motionRef = useRef({ progress: 0 });
  const [activeChapter, setActiveChapter] = useState(0);
  const [sceneVisible, setSceneVisible] = useState(true);
  const [sceneFailed, setSceneFailed] = useState(false);
  const [sceneLoaded, setSceneLoaded] = useState(false);
  const showPoster = !mode.desktop || mode.reduced || sceneFailed || !sceneLoaded;
  const sceneState = sceneFailed
    ? "fallback"
    : mode.reduced
      ? "static"
      : mode.desktop
        ? sceneLoaded ? "ready" : "loading"
        : "poster";

  const reportLoaded = useCallback(() => setSceneLoaded(true), []);
  const reportFailed = useCallback(() => setSceneFailed(true), []);

  useGSAP(
    () => {
      const root = rootRef.current;
      const stage = stageRef.current;
      if (!root || !stage) return;

      const smoothProgress = gsap.quickTo(motionRef.current, "progress", {
        duration: mode.reduced ? 0 : 0.32,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => {
          progressRef.current = motionRef.current.progress;
        },
      });

      const update = () => {
        const rootTop = root.getBoundingClientRect().top + window.scrollY;
        const scrollDistance = Math.max(root.offsetHeight - stage.offsetHeight, 1);
        const normalized = MathUtils.clamp((window.scrollY - rootTop) / scrollDistance, 0, 1);
        const chapterProgress = normalized * (chapters.length - 1);
        smoothProgress(chapterProgress);
        progressRef.current = motionRef.current.progress;

        const nextChapter = Math.round(chapterProgress);
        setActiveChapter((current) => current === nextChapter ? current : nextChapter);
      };

      const refresh = () => update();
      const preserveChapterOnResize = () => {
        const currentBounds = root.getBoundingClientRect();
        if (currentBounds.bottom <= 0 || currentBounds.top >= window.innerHeight) {
          window.requestAnimationFrame(update);
          return;
        }
        const ratio = MathUtils.clamp(motionRef.current.progress / (chapters.length - 1), 0, 1);
        window.requestAnimationFrame(() => {
          const rootTop = root.getBoundingClientRect().top + window.scrollY;
          const scrollDistance = Math.max(root.offsetHeight - stage.offsetHeight, 0);
          window.scrollTo({ top: rootTop + scrollDistance * ratio, behavior: "auto" });
          update();
        });
      };
      update();
      const observer = new ResizeObserver(refresh);
      observer.observe(root);
      observer.observe(stage);
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", preserveChapterOnResize);
      window.addEventListener("load", refresh);

      return () => {
        observer.disconnect();
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", preserveChapterOnResize);
        window.removeEventListener("load", refresh);
      };
    },
    { scope: rootRef, dependencies: [mode.reduced], revertOnUpdate: true },
  );

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => setSceneVisible(entry.isIntersecting),
      { threshold: 0.01 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const navigateToChapter = useCallback((chapterIndex: number) => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;
    const top = root.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(root.offsetHeight - stage.offsetHeight, 0);
    const targetTop = top + travel * chapterIndex / Math.max(chapters.length - 1, 1);
    window.scrollTo({
      top: targetTop,
      behavior: mode.reduced ? "auto" : "smooth",
    });
  }, [mode.reduced]);

  const handleChapterLink = useCallback((event: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigateToChapter(index);
  }, [navigateToChapter]);

  return (
    <section
      ref={rootRef}
      className={styles.story}
      aria-label={isEnglish ? "A seven-step factory story" : "Trải nghiệm nhà máy qua bảy chương"}
      data-factory-chapter-index={activeChapter}
      data-factory-scene-state={sceneState}
      style={{ "--chapter-count": chapters.length } as React.CSSProperties}
    >
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.backdrop} aria-hidden="true">
          <Image
            src="/homepage_hero_bg.png"
            alt=""
            fill
            sizes="100vw"
            priority
            className={styles.backdropImage}
          />
          <div className={styles.backdropGrid} />
          <div className={styles.backdropWash} />
        </div>

        <div className={styles.sceneWindow}>
          <div className={styles.sceneGlow} aria-hidden="true" />
          <StaticScene locale={locale} visible={showPoster} />
          {mode.desktop && !mode.reduced && !sceneFailed && (
            <div className={styles.canvasHost} aria-hidden="true">
              <SceneGuard onError={reportFailed}>
                <Canvas
                  dpr={[1, 1.45]}
                  frameloop={sceneVisible ? "always" : "never"}
                  camera={{ position: [14, 14, 18], fov: 34, near: 0.1, far: 160 }}
                  gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
                  onCreated={({ gl, scene }) => {
                    gl.setClearColor(0x000000, 0);
                    scene.background = null;
                  }}
                >
                  <Suspense fallback={<SceneLoader locale={locale} />}>
                    <FactoryScene
                      progressRef={progressRef}
                      active={sceneVisible}
                      onLoaded={reportLoaded}
                    />
                  </Suspense>
                </Canvas>
              </SceneGuard>
            </div>
          )}
          {mode.desktop && mode.reduced && (
            <div className={styles.reducedNote}>
              {isEnglish ? "Static view · reduced motion" : "Ảnh tĩnh · chế độ giảm chuyển động"}
            </div>
          )}
          {mode.desktop && !sceneLoaded && !sceneFailed && !mode.reduced && (
            <span className={styles.loadLabel} aria-live="polite">
              {isEnglish ? "3D MODEL LOADING" : "MÔ HÌNH 3D ĐANG TẢI"}
            </span>
          )}
        </div>

        <div className={styles.frameTop} aria-hidden="true">
          <span>ND / FACTORY STORY</span>
          <span>3D · ILLUSTRATIVE</span>
        </div>
        <div className={styles.illustrationNote}>
          {isEnglish
            ? "Illustrative process model · no live factory data"
            : "Mô hình minh họa quy trình · không phải dữ liệu trực tiếp"}
        </div>

        <div className={styles.copyStack} aria-live="polite">
          <div
            className={`${styles.copySlide} ${activeChapter === 0 ? styles.copySlideActive : ""}`}
            aria-hidden={activeChapter !== 0}
            inert={activeChapter !== 0}
            data-factory-copy="0"
          >
            {children}
          </div>
          {chapters.slice(1).map((chapter, chapterOffset) => {
            const index = chapterOffset + 1;
            const active = activeChapter === index;
            return (
              <div
                key={chapter.id}
                className={`${styles.copySlide} ${styles.chapterPanel} ${active ? styles.copySlideActive : ""}`}
                aria-hidden={!active}
                inert={!active}
                data-factory-copy={index}
              >
                <div className={styles.chapterCopy}>
                  <p className={styles.chapterEyebrow}>
                    {String(index + 1).padStart(2, "0")} / {String(chapters.length).padStart(2, "0")}
                    <span>{isEnglish ? "FACTORY STORY" : "CÂU CHUYỆN NHÀ MÁY"}</span>
                  </p>
                  <h2 className={styles.chapterTitle}>{isEnglish ? chapter.en : chapter.vi}</h2>
                  <p className={styles.chapterDescription}>
                    {isEnglish ? chapter.summaryEn : chapter.summaryVi}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <nav
          className={styles.chapterNav}
          aria-label={isEnglish ? "Factory story chapters" : "Các chương trải nghiệm nhà máy"}
        >
          {chapters.map((chapter, index) => (
            <a
              key={chapter.id}
              href={`#${chapter.anchor}`}
              className={activeChapter === index ? styles.chapterActive : styles.chapterButton}
              onClick={(event) => handleChapterLink(event, index)}
              aria-current={activeChapter === index ? "step" : undefined}
              aria-label={`${index + 1}: ${isEnglish ? chapter.en : chapter.vi}`}
              data-factory-chapter={index}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
