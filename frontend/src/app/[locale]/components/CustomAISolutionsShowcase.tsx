"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import AIPackagePricingTour from "./AIPackagePricingTour";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Localized = { vi: string; en: string };
type CapabilityId = "vision" | "knowledge" | "workflow";

const text = (copy: Localized, isVi: boolean) => copy[isVi ? "vi" : "en"];

const capabilities: {
  id: CapabilityId;
  title: Localized;
  body: Localized;
  tags: string[];
}[] = [
  {
    id: "vision",
    title: { vi: "AI Vision & dữ liệu", en: "AI Vision & operational data" },
    body: {
      vi: "Phát hiện xu hướng, bất thường; hỗ trợ AQC, OCR chứng từ và kiểm tra PPE.",
      en: "Surface trends and anomalies; support AQC, document OCR and PPE checks.",
    },
    tags: ["AQC", "OCR", "PPE"],
  },
  {
    id: "knowledge",
    title: { vi: "Trợ lý tri thức nghiệp vụ", en: "Private business assistant" },
    body: {
      vi: "Tra cứu SOP, tài liệu kỹ thuật, bảo trì; hỏi tiến độ và tồn kho theo quyền.",
      en: "Search SOPs, technical and maintenance documents; ask role-aware questions about progress and stock.",
    },
    tags: ["PRIVATE RAG", "SOP", "ROLE-BASED"],
  },
  {
    id: "workflow",
    title: { vi: "Tự động hóa quy trình", en: "Workflow automation" },
    body: {
      vi: "Liên thông MES–WMS–ERP, đối soát chứng từ và gợi ý tác vụ khi có sai lệch.",
      en: "Connect MES–WMS–ERP, reconcile records and suggest next steps when discrepancies appear.",
    },
    tags: ["MES", "WMS", "ERP"],
  },
];

const industryContexts = [
  {
    title: { vi: "Điện tử & lắp ráp", en: "Electronics & assembly" },
    src: "/industries/traceprint-line.webp",
    alt: {
      vi: "Công nhân kiểm tra sản phẩm trên dây chuyền lắp ráp điện tử",
      en: "Worker inspecting products on an electronics assembly line",
    },
  },
  {
    title: { vi: "Cơ khí & công nghiệp nặng", en: "Mechanical & heavy industry" },
    src: "/partners/pv-coating-factory.jpg",
    alt: {
      vi: "Hoạt động tại cơ sở công nghiệp ở Việt Nam",
      en: "Operations at an industrial facility in Vietnam",
    },
  },
  {
    title: { vi: "Dệt may", en: "Textiles" },
    src: "/partners/tng-facility.jpg",
    alt: {
      vi: "Cơ sở sản xuất dệt may",
      en: "Textile manufacturing facility",
    },
  },
  {
    title: { vi: "Logistics & chuỗi cung ứng", en: "Logistics & supply chain" },
    src: "/partners/honda-logicom-vietnam.jpg",
    alt: {
      vi: "Cơ sở logistics tại Việt Nam",
      en: "Logistics facility in Vietnam",
    },
  },
];

function ActiveCapabilityPulse({
  id,
  active,
  cx,
  cy,
  radius,
  reducedMotion,
}: {
  id: CapabilityId;
  active: boolean;
  cx: number;
  cy: number;
  radius: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={radius}
      fill="none"
      stroke="#74f1e8"
      strokeWidth="2"
      data-ai-active-pulse={id}
      data-active={active}
      initial={false}
      animate={active ? { opacity: [0.72, 0], scale: [1, 1.26] } : { opacity: 0, scale: 1 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.72, ease: "easeOut" }}
      style={{ transformBox: "fill-box", transformOrigin: "center", pointerEvents: "none" }}
      aria-hidden="true"
    />
  );
}

export default function CustomAISolutionsShowcase({ isVi }: { isVi: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = Boolean(useReducedMotion());
  const [activeCapability, setActiveCapability] = useState<CapabilityId>("vision");
  const cycleRef = useRef<gsap.core.Timeline | null>(null);
  const sectionVisibleRef = useRef(false);
  const cycleReadyRef = useRef(false);
  const interactionRef = useRef({ pointer: false, focus: false });

  const pauseCycle = () => cycleRef.current?.pause();
  const resumeCycle = () => {
    if (
      sectionVisibleRef.current
      && cycleReadyRef.current
      && !interactionRef.current.pointer
      && !interactionRef.current.focus
    ) cycleRef.current?.resume();
  };

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const flowPath = root.querySelector<SVGPathElement>("[data-ai-flow-path]");
      const flowPacket = root.querySelector<SVGCircleElement>("[data-ai-flow-packet]");
      const flowNodes = root.querySelectorAll<SVGGElement>("[data-ai-flow-node]");
      const streamPath = root.querySelector<SVGPathElement>("[data-ai-flow-stream]");
      if (!flowPath || !flowPacket) return;

      const pathLength = flowPath.getTotalLength();
      if (!Number.isFinite(pathLength) || pathLength <= 0) return;
      gsap.set(flowPath, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });
      gsap.set(flowNodes, { autoAlpha: 0, scale: 0.88, transformOrigin: "center" });
      gsap.set(flowPacket, { autoAlpha: 0 });
      const packet = { progress: 0 };
      const paintPacket = () => {
        const point = flowPath.getPointAtLength(pathLength * packet.progress);
        flowPacket.setAttribute("cx", String(point.x));
        flowPacket.setAttribute("cy", String(point.y));
        root.setAttribute("data-ai-flow-progress", packet.progress.toFixed(5));
      };
      const pathStart = flowPath.getPointAtLength(0);
      flowPacket.setAttribute("cx", String(pathStart.x));
      flowPacket.setAttribute("cy", String(pathStart.y));
      const knowledgePoint = { x: 450, y: 245 };
      let knowledgeProgress = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;
      for (let index = 0; index <= 500; index += 1) {
        const progress = index / 500;
        const point = flowPath.getPointAtLength(pathLength * progress);
        const distance = Math.hypot(point.x - knowledgePoint.x, point.y - knowledgePoint.y);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          knowledgeProgress = progress;
        }
      }

      const reveal = gsap.timeline({ paused: true });
      reveal.to(flowPath, { strokeDashoffset: 0, duration: 1.25, ease: "power2.out" });
      reveal.to(flowNodes, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.42,
        stagger: 0.14,
        ease: "power2.out",
      }, 0.38);
      const cycle = gsap.timeline({ paused: true, repeat: -1 });
      cycle.call(() => {
        setActiveCapability("vision");
        packet.progress = 0;
        paintPacket();
        gsap.set(flowPacket, { autoAlpha: 1 });
      });
      cycle.to(packet, { progress: knowledgeProgress, duration: 2.05, ease: "none", onUpdate: paintPacket });
      cycle.call(() => setActiveCapability("knowledge"));
      cycle.to(packet, { progress: 1, duration: 2.05, ease: "none", onUpdate: paintPacket });
      cycle.call(() => setActiveCapability("workflow"));
      cycle.to({}, { duration: 1.15 });
      cycle.to(flowPacket, { autoAlpha: 0, duration: 0.2, ease: "none" });
      cycle.call(() => {
        packet.progress = 0;
        paintPacket();
        setActiveCapability("vision");
      });
      cycle.to(flowPacket, { autoAlpha: 1, duration: 0.2, ease: "none" });
      cycleRef.current = cycle;

      const stream = streamPath
        ? gsap.to(streamPath, { strokeDashoffset: -36, duration: 1.15, ease: "none", repeat: -1, paused: true })
        : null;
      const startMotion = () => {
        sectionVisibleRef.current = true;
        stream?.play();
        if (reveal.progress() < 1) reveal.play();
        else {
          cycleReadyRef.current = true;
          resumeCycle();
        }
      };
      reveal.eventCallback("onComplete", () => {
        cycleReadyRef.current = true;
        resumeCycle();
      });
      const stopMotion = () => {
        sectionVisibleRef.current = false;
        reveal.pause();
        cycle.pause();
        stream?.pause();
      };
      const trigger = ScrollTrigger.create({
        trigger: root,
        start: "top 82%",
        end: "bottom 18%",
        onEnter: startMotion,
        onEnterBack: startMotion,
        onLeave: stopMotion,
        onLeaveBack: stopMotion,
      });

      return () => {
        trigger.kill();
        reveal.kill();
        cycle.kill();
        stream?.kill();
        cycleRef.current = null;
        sectionVisibleRef.current = false;
        cycleReadyRef.current = false;
        root.removeAttribute("data-ai-flow-progress");
      };
    });

    return () => media.revert();
  }, { scope: rootRef });

  return (
    <div ref={rootRef} className="mt-8 md:mt-10" data-active-ai-capability={activeCapability}>
      <div className="grid gap-4 lg:grid-cols-[1.05fr_.95fr] lg:gap-5">
        <div className="relative min-h-[285px] overflow-hidden border border-[#bfd3dc] bg-[#102a43] sm:min-h-[350px] lg:min-h-[408px]">
          <Image
            src="/images/cinematic/06-control-center.png"
            alt=""
            fill
            sizes="(max-width: 1023px) 100vw, 52vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/90 via-[#102a43]/42 to-[#102a43]/15" />
          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-6 sm:top-6">
            <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[.12em] text-white/80 sm:text-[10px]">
              <span className="h-1.5 w-1.5 bg-[#54d2cb]" />
              {isVi ? "AI trong hệ thống hiện hữu" : "AI in existing systems"}
            </span>
          </div>
          <svg
            viewBox="0 0 900 560"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label={isVi ? "Sơ đồ minh họa dữ liệu qua các năng lực AI tới quy trình nghiệp vụ" : "Illustration of business data passing through AI capabilities into a workflow"}
          >
            <path
              d="M126 314C235 314 246 245 354 245H543C649 245 667 314 775 314"
              fill="none"
              stroke="#61d8dc"
              strokeWidth="3"
              strokeLinecap="round"
              data-ai-flow-path
            />
            <path d="M126 314C235 314 246 245 354 245H543C649 245 667 314 775 314" fill="none" stroke="#61d8dc" strokeOpacity=".18" strokeWidth="15" strokeLinecap="round" />
            <path
              d="M126 314C235 314 246 245 354 245H543C649 245 667 314 775 314"
              fill="none"
              stroke="#c9fffa"
              strokeOpacity=".9"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="2 34"
              data-ai-flow-stream
              aria-hidden="true"
            />
            <g data-ai-flow-node="vision">
              <ActiveCapabilityPulse id="vision" active={activeCapability === "vision"} cx={126} cy={314} radius={45} reducedMotion={reduceMotion} />
              <circle cx="126" cy="314" r="39" fill={activeCapability === "vision" ? "#087e89" : "#102a43"} fillOpacity=".92" stroke={activeCapability === "vision" ? "#74f1e8" : "#b6d3dc"} strokeWidth={activeCapability === "vision" ? "3" : "2"} />
              <path d="M108 314H144M126 296V332M113 301L139 327M139 301L113 327" stroke="#eaf8fa" strokeWidth="2" strokeLinecap="round" />
              <text x="126" y="382" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" fontFamily="JetBrains Mono, monospace">VISION</text>
            </g>
            <g data-ai-flow-node="knowledge">
              <ActiveCapabilityPulse id="knowledge" active={activeCapability === "knowledge"} cx={450} cy={245} radius={61} reducedMotion={reduceMotion} />
              <circle cx="450" cy="245" r="54" fill={activeCapability === "knowledge" ? "#087e89" : "#102a43"} fillOpacity=".96" stroke={activeCapability === "knowledge" ? "#74f1e8" : "#b6d3dc"} strokeWidth={activeCapability === "knowledge" ? "3" : "2"} />
              <rect x="428" y="222" width="44" height="45" fill="none" stroke="#eaf8fa" strokeWidth="2" />
              <path d="M436 233H464M436 243H459M436 253H453" stroke="#eaf8fa" strokeWidth="2" strokeLinecap="round" />
              <text x="450" y="326" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" fontFamily="JetBrains Mono, monospace">PRIVATE AI</text>
            </g>
            <g data-ai-flow-node="workflow">
              <ActiveCapabilityPulse id="workflow" active={activeCapability === "workflow"} cx={775} cy={314} radius={45} reducedMotion={reduceMotion} />
              <circle cx="775" cy="314" r="39" fill={activeCapability === "workflow" ? "#087e89" : "#102a43"} fillOpacity=".92" stroke={activeCapability === "workflow" ? "#74f1e8" : "#b6d3dc"} strokeWidth={activeCapability === "workflow" ? "3" : "2"} />
              <path d="M756 301H794M756 314H788M756 327H781" stroke="#eaf8fa" strokeWidth="2.5" strokeLinecap="round" />
              <text x="775" y="382" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700" fontFamily="JetBrains Mono, monospace">WORKFLOW</text>
            </g>
            <circle cx="126" cy="314" r="6" fill="#fff" stroke="#087e89" strokeWidth="3" data-ai-flow-packet visibility="hidden" aria-hidden="true" />
          </svg>
        </div>

        <div className="flex flex-col border-y border-[#c9dce5] bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-[#d9e6ed] px-4 py-3 sm:px-5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[.15em] text-[#168eae] sm:text-[11px]">
              {isVi ? "Năng lực trong lõi nghiệp vụ" : "Embedded AI capabilities"}
            </span>
          </div>
          <div
            className="grid flex-1"
            onPointerEnter={() => { interactionRef.current.pointer = true; pauseCycle(); }}
            onPointerLeave={(event) => {
              interactionRef.current.pointer = false;
              if (!event.currentTarget.contains(document.activeElement)) resumeCycle();
            }}
            onFocusCapture={() => { interactionRef.current.focus = true; pauseCycle(); }}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                interactionRef.current.focus = false;
                if (!interactionRef.current.pointer) resumeCycle();
              }
            }}
          >
            {capabilities.map(({ id, title, body, tags }, index) => {
              const selected = activeCapability === id;
              return (
                <motion.button
                  key={id}
                  type="button"
                  aria-pressed={selected}
                  onMouseEnter={() => setActiveCapability(id)}
                  onFocus={() => setActiveCapability(id)}
                  onClick={() => setActiveCapability(id)}
                  whileHover={reduceMotion ? undefined : { x: 3 }}
                  whileFocus={reduceMotion ? undefined : { x: 3 }}
                  transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                  className={
                    "group relative grid w-full grid-cols-1 items-start px-4 py-4 text-left outline-none transition-colors sm:px-5 sm:py-5 " +
                    (index < capabilities.length - 1 ? "border-b border-[#e1eaee] " : "") +
                    (selected ? "bg-[#f0f8fa]" : "bg-white hover:bg-[#f7fbfc] focus-visible:bg-[#f0f8fa]")
                  }
                >
                  <span className="min-w-0">
                    <span className="block text-site-copy font-extrabold leading-snug text-[#102a43]">{text(title, isVi)}</span>
                    <span className="mt-1.5 block text-site-copy-sm leading-relaxed text-[#536b7d]">{text(body, isVi)}</span>
                    <span className="mt-3 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span key={tag} className="border border-[#c8dce3] bg-white px-3 py-1.5 font-mono text-[11px] font-semibold tracking-[.04em] text-[#456b7a] sm:px-3.5 sm:text-xs">{tag}</span>
                      ))}
                    </span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#31566d] sm:text-[11px]">
            {isVi ? "Bối cảnh ứng dụng ngành" : "Industry contexts"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {industryContexts.map((industry) => (
            <article key={industry.title.en} className="group relative min-h-[122px] overflow-hidden border border-[#c9dce5] bg-[#294153] sm:min-h-[138px]">
              <Image
                src={industry.src}
                alt={text(industry.alt, isVi)}
                fill
                sizes="(max-width: 639px) 46vw, (max-width: 1023px) 23vw, 280px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035] motion-reduce:transform-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/85 via-[#102a43]/15 to-transparent" />
              <div className="absolute inset-x-2 bottom-2">
                <h3 className="text-[11px] font-extrabold uppercase leading-snug tracking-wide text-white sm:text-xs">{text(industry.title, isVi)}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>

      <AIPackagePricingTour isVi={isVi} />
    </div>
  );
}
