"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const stages = [
  {
    code: "01",
    label: { vi: "TỐC ĐỘ VƯỢT TRỘI", en: "AI-ACCELERATED SDLC" },
    title: { vi: "AI-Accelerated SDLC", en: "AI-accelerated SDLC" },
    body: {
      vi: "AI hỗ trợ từ phân tích nghiệp vụ, Spec/Prototype đến lập trình và sinh test-case tự động.",
      en: "AI assists business analysis, specs and prototypes, coding, and automated test generation.",
    },
    image: "/images/software-ecosystem/manufacturing-aps.webp",
    imageAlt: {
      vi: "Đội ngũ kho hàng Việt Nam trao đổi kế hoạch công việc, hình ảnh minh họa.",
      en: "Vietnamese warehouse team discussing work plans, illustrative image.",
    },
    metric: true,
  },
  {
    code: "02",
    label: { vi: "CHI PHÍ TỐI ƯU", en: "COST FOCUSED" },
    title: { vi: "Tập trung vào giá trị lõi", en: "Focus on core value" },
    body: {
      vi: "Tự động hóa code lặp lại để dồn nguồn lực cho kiến trúc, bảo mật và trải nghiệm nghiệp vụ.",
      en: "Automate repetitive code so engineering effort can focus on architecture, security, and business experience.",
    },
    image: "/images/software-ecosystem/industry-manufacturing.webp",
    imageAlt: {
      vi: "Dây chuyền sản xuất tại Thành phố Hồ Chí Minh, hình ảnh minh họa.",
      en: "Manufacturing line in Ho Chi Minh City, illustrative image.",
    },
    metric: false,
  },
  {
    code: "03",
    label: { vi: "KẾ THỪA HỆ SINH THÁI", en: "REUSE THE ECOSYSTEM" },
    title: { vi: "Kết nối các lõi sẵn có", en: "Connect existing cores" },
    body: {
      vi: "Kế thừa lõi có sẵn, không phải xây lại từ đầu; kết nối ND-IoT Hub, ND-AI Core® và ND-ERP Connect qua API chuẩn.",
      en: "Reuse existing cores instead of rebuilding from scratch; connect ND-IoT Hub, ND-AI Core® and ND-ERP Connect through standard APIs.",
    },
    image: "/images/software-ecosystem/manufacturing-wms.webp",
    imageAlt: {
      vi: "Hoạt động trong cơ sở sản xuất Việt Nam, hình ảnh minh họa.",
      en: "Activity inside a Vietnamese production facility, illustrative image.",
    },
    metric: false,
  },
  {
    code: "04",
    label: { vi: "QUẢN TRỊ RỦI RO", en: "RISK GOVERNANCE" },
    title: { vi: "Kiểm soát từ Build đến Deploy", en: "Govern build to deployment" },
    body: {
      vi: "Sprint ngắn, bàn giao cuốn chiếu, Auto-QA và Security Scan trước release; CI/CD trên On-premise hoặc Private Cloud.",
      en: "Short sprints, incremental delivery, Auto-QA and security scans before release; CI/CD on-premise or in a private cloud.",
    },
    image: "/images/software-ecosystem/manufacturing-qms.webp",
    imageAlt: {
      vi: "Công nhân kiểm tra sản phẩm trong cơ sở sản xuất Việt Nam, hình ảnh minh họa.",
      en: "Workers inspecting products at a Vietnamese production facility, illustrative image.",
    },
    metric: false,
  },
];

const routeEdges = [
  { id: "01-02", d: "M80 800 C240 800 260 250 430 300 C600 350 640 900 800 620 C870 500 875 230 920 200" },
  { id: "02-03", d: "M1010 200 C985 200 950 200 920 200" },
];

const exitEdge = {
  id: "01-exit",
  d: "M80 800 C50 800 20 800 -30 800",
};

const routeNodes = [
  { code: "01", x: 80, y: 800 },
  { code: "02", x: 920, y: 200 },
  { code: "03", x: 1010, y: 200 },
  { code: "04", x: 1010, y: 200 },
];

type RouteEdge = { id: string; d: string };

export default function BuildStudioExperience({ isVi }: { isVi: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const activeStageRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);
  const [visiblePair, setVisiblePair] = useState<[number, number]>([0, 1]);

  const activateStage = (index: number) => {
    if (activeStageRef.current === index) return;
    activeStageRef.current = index;
    setActiveStage(index);
  };

  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const offer = root.querySelector<HTMLElement>("[data-build-offer]");
      const offerIcon = root.querySelector<SVGSVGElement>("[data-build-offer-icon]");
      const nodes = Array.from(root.querySelectorAll<HTMLDivElement>("[data-build-stage-node]"));
      const resolveEdge = (edge: RouteEdge) => {
        const path = root.querySelector<SVGPathElement>(`[data-build-edge-id="${edge.id}"]`);
        const flow = root.querySelector<SVGPathElement>(`[data-build-flow-id="${edge.id}"]`);
        if (!path || !flow) return null;
        return { path, flow, length: path.getTotalLength() };
      };
      const edges = [...routeEdges, exitEdge].map(resolveEdge);
      const edgeMap = new Map(edges.flatMap((edge) => edge ? [[edge.path.dataset.buildEdgeId ?? "", edge] as const] : []));
      const nodeAt = (index: number) => nodes.find((node) => Number(node.dataset.stageIndex) === index);
      if (nodes.length !== stages.length || edges.some((edge) => edge === null)) return;

      const paintNodeOnEdge = (index: number, edge: NonNullable<(typeof edges)[number]>, progress: number, reverse = false) => {
        const node = nodeAt(index);
        if (!node) return;
        const directedProgress = reverse ? 1 - progress : progress;
        const point = edge.path.getPointAtLength(edge.length * directedProgress);
        node.style.left = `${point.x / 10}%`;
        node.style.top = `${point.y / 10}%`;
        edge.flow.setAttribute("stroke-dashoffset", String((reverse ? 1 : -1) * progress * 18));
      };

      const cycle = gsap.timeline({ repeat: -1, repeatDelay: 0.15, paused: true });
      const hold = 1.05;
      const travelOnPair = (index: number, edgeId: string, reverse: boolean, duration: number, position: number) => {
        const edge = edgeMap.get(edgeId);
        if (!edge) return position;
        const progress = { value: 0 };
        cycle.to(progress, {
          value: 1,
          duration,
          ease: "sine.inOut",
          onStart: () => paintNodeOnEdge(index, edge, 0, reverse),
          onUpdate: () => paintNodeOnEdge(index, edge, progress.value, reverse),
        }, position);
        return position + duration;
      };
      const shiftPair = (
        leavingIndex: number,
        movingIndex: number,
        enteringIndex: number,
        enteringEdges: Array<{ id: string; reverse: boolean }>,
        nextPair: [number, number],
        duration: number,
      ) => {
        const start = cycle.duration();
        const leaving = nodeAt(leavingIndex);
        const entering = nodeAt(enteringIndex);
        if (!leaving || !entering) return;
        const exitDuration = Math.min(0.46, duration * 0.42);
        cycle.to(leaving, { opacity: 0, duration: exitDuration, ease: "sine.in" }, start);
        travelOnPair(leavingIndex, exitEdge.id, false, exitDuration, start);
        const moveDuration = duration;
        travelOnPair(movingIndex, routeEdges[0].id, true, moveDuration, start);
        cycle.set(entering, { opacity: 0 }, start);
        let cursor = start + exitDuration + 0.04;
        const segmentDuration = (duration - exitDuration - 0.04) / enteringEdges.length;
        enteringEdges.forEach(({ id, reverse }) => {
          cursor = travelOnPair(enteringIndex, id, reverse, segmentDuration, cursor);
        });
        cycle.to(entering, { opacity: 1, duration: Math.min(0.45, segmentDuration), ease: "sine.out" }, start + exitDuration + 0.04);
        cycle.call(() => {
          setVisiblePair(nextPair);
          activateStage(enteringIndex);
        }, [], cursor);
        return cursor;
      };

      const resetPair = () => {
        routeNodes.forEach((node, index) => {
          const element = nodeAt(index);
          if (element) {
            element.style.left = `${node.x / 10}%`;
            element.style.top = `${node.y / 10}%`;
            element.style.opacity = index < 2 ? "1" : "0";
          }
          element?.setAttribute("aria-hidden", index > 1 ? "true" : "false");
        });
        edges.forEach((edge) => edge?.flow.setAttribute("stroke-dashoffset", "0"));
        activeStageRef.current = 0;
        setActiveStage(0);
        setVisiblePair([0, 1]);
      };

      resetPair();
      cycle.call(() => activateStage(0));
      cycle.to({}, { duration: hold });
      const firstEdge = edgeMap.get(routeEdges[0].id);
      if (firstEdge) {
        cycle.to(firstEdge.flow, { strokeDashoffset: -36, duration: 1.15, ease: "sine.inOut" });
      }
      cycle.call(() => activateStage(1));
      cycle.to({}, { duration: hold });
      shiftPair(0, 1, 2, [{ id: routeEdges[1].id, reverse: false }], [1, 2], 1.05);
      cycle.to({}, { duration: hold });
      shiftPair(1, 2, 3, [{ id: routeEdges[1].id, reverse: false }], [2, 3], 1.05);
      cycle.to({}, { duration: hold });
      cycle.call(resetPair);
      cycle.to({}, { duration: 0.72 });

      const offerPulse = offer
        ? gsap.to(offer, {
            boxShadow: "0 0 24px rgba(8, 126, 137, .13)",
            borderColor: "#75bfc4",
            duration: 1.7,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            paused: true,
          })
        : null;
      const offerIconPulse = offerIcon
        ? gsap.to(offerIcon, {
            y: -2,
            rotate: 10,
            duration: 0.85,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            paused: true,
          })
        : null;

      const visibility = ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: "bottom top",
        onToggle: ({ isActive }) => {
          if (isActive) {
            cycle.play();
            offerPulse?.play();
            offerIconPulse?.play();
          } else {
            cycle.pause();
            offerPulse?.pause();
            offerIconPulse?.pause();
          }
        },
      });

      const bounds = root.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        cycle.play();
        offerPulse?.play();
        offerIconPulse?.play();
      }

      return () => {
        visibility.kill();
        cycle.kill();
        offerPulse?.kill();
        offerIconPulse?.kill();
      };
    });

    return () => media.revert();
  }, { scope: rootRef });

  return (
    <div ref={rootRef} className="w-full min-w-0 max-w-full overflow-hidden border-y border-[#cfdde5] bg-white">
      <div className="grid min-w-0 grid-cols-1 items-stretch xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <figure className="relative isolate aspect-[5/3] min-h-[260px] w-full min-w-0 overflow-hidden bg-[#183b55] sm:min-h-[390px] xl:aspect-auto xl:min-h-[34rem]">
          {stages.map((stage, index) => (
            <Image
              key={stage.code}
              src={stage.image}
              alt={stage.imageAlt[isVi ? "vi" : "en"]}
              fill
              sizes="(max-width: 1279px) 100vw, 60vw"
              aria-hidden={index !== activeStage}
              className={`object-cover object-center transition-[opacity,transform] duration-700 ease-out ${index === activeStage ? "scale-100 opacity-100" : "scale-[1.035] opacity-0"}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-br from-[#102a43]/45 via-[#102a43]/15 to-[#102a43]/65" />
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1000"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            {[...routeEdges, exitEdge].map((edge) => (
              <g key={edge.id}>
                <path data-build-edge-id={edge.id} d={edge.d} fill="none" stroke="#91dedb" strokeOpacity={edge.id === exitEdge.id ? ".34" : ".58"} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                <path data-build-flow-id={edge.id} d={edge.d} fill="none" stroke="#d8fffd" strokeOpacity=".9" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 13" vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </svg>
          <div className="pointer-events-none absolute inset-0 z-10">
            {routeNodes.map((node, index) => (
              <div
                key={node.code}
                data-build-stage-node
                data-stage-index={index}
                aria-hidden={!visiblePair.includes(index)}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${node.x / 10}%`, top: `${node.y / 10}%`, opacity: index < 2 ? 1 : 0 }}
              >
                <span className={`grid h-14 w-14 place-items-center rounded-full border-[3px] font-mono text-lg font-extrabold text-white shadow-[0_8px_28px_rgba(0,0,0,.28)] transition-all duration-500 sm:h-16 sm:w-16 sm:text-xl xl:h-[4.5rem] xl:w-[4.5rem] ${activeStage === index ? "scale-110 border-[#e8fffd] bg-[#102a43] ring-4 ring-[#8ce4df]/30" : "border-[#9bdfdd] bg-[#102a43]/95"}`}>
                  {node.code}
                </span>
              </div>
            ))}
          </div>
        </figure>

        <div className="flex min-w-0 w-full flex-col divide-y divide-[#dce8ed] xl:h-full">
          {stages.map(({ code, label, title, body, metric }, index) => (
            <article
              key={code}
              aria-current={activeStage === index ? "step" : undefined}
              className={`w-full min-w-0 border-l-[4px] px-4 py-4 transition-colors duration-500 sm:px-6 sm:py-5 xl:flex xl:flex-1 xl:flex-col xl:justify-center xl:px-7 ${activeStage === index ? "border-[#168eae] bg-[#f1f8fa]" : "border-transparent bg-white"}`}
            >
              <span className={`flex w-full border-l-[3px] px-3 py-1.5 font-mono text-sm font-extrabold uppercase tracking-[.12em] transition-colors duration-500 sm:text-[.9375rem] ${activeStage === index ? "border-[#168eae] bg-[#e2f1f4] text-[#087e89]" : "border-[#c9dce5] bg-[#f6f9fb] text-[#66808d]"}`}>
                {label[isVi ? "vi" : "en"]}
              </span>
              <h3 className="mt-2 w-full text-lg font-extrabold leading-snug text-[#102a43] sm:text-xl lg:text-[1.35rem]">{title[isVi ? "vi" : "en"]}</h3>
              <p className="mt-1.5 w-full max-w-none text-site-copy leading-relaxed text-[#536b7d]">{body[isVi ? "vi" : "en"]}</p>
              {metric && (
                <div className="mt-3 flex w-full flex-wrap items-baseline gap-x-2 gap-y-1 border-l-[3px] border-[#168eae] bg-[#eaf4f6] px-3.5 py-2.5 text-[#087e89]">
                  <strong className="font-display text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">40–60%</strong>
                  <span className="text-site-copy-sm font-bold">{isVi ? "rút ngắn thời gian · MVP/POC trong 2–4 tuần" : "shorter delivery · MVP/POC in 2–4 weeks"}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-[#cfdde5] bg-[#f7fafc] px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6 lg:px-8">
        <div data-build-offer className="flex w-full min-w-0 items-center gap-3 border border-[#c9dce5] bg-white px-4 py-3 sm:w-fit sm:px-5">
          <span className="grid h-12 w-12 shrink-0 place-items-center bg-[#e8f4f5] text-[#087e89] sm:h-14 sm:w-14">
            <Sparkles data-build-offer-icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <p className="min-w-0 max-w-2xl text-base font-bold leading-snug text-[#24465a] sm:text-lg">
            {isVi ? "Khảo sát nghiệp vụ và đề xuất kiến trúc POC miễn phí." : "Complimentary workflow discovery and POC architecture proposal."}
          </p>
        </div>
        <a href="#contact" className="inline-flex min-h-12 w-fit shrink-0 items-center gap-2 bg-[#087e89] px-5 py-3 text-site-copy font-bold text-white transition-colors hover:bg-[#066a73] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
          {isVi ? "Đặt lịch tư vấn dự án riêng" : "Book a custom project consultation"}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
