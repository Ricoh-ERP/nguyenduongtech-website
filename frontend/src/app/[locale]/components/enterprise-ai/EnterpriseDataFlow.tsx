"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { LocaleText } from "./demo-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type NodeKind = "document" | "database" | "gate" | "search" | "metrics" | "model";

function DiagramNode({
  x,
  y,
  width,
  height,
  kind,
  title,
  detail,
  stage,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  kind: NodeKind;
  title: string;
  detail: string;
  stage: string;
}) {
  const right = x + width;
  const bottom = y + height;
  const cut = 10;
  const border =
    kind === "model"
      ? `M${x + cut} ${y} H${right - cut} L${right} ${y + cut} V${bottom - cut} L${right - cut} ${bottom} H${x + cut} L${x} ${bottom - cut} V${y + cut} Z`
      : `M${x + cut} ${y} H${right - cut} L${right} ${y + cut} V${bottom - cut} L${right - cut} ${bottom} H${x + cut} L${x} ${bottom - cut} V${y + cut} Z`;
  const accent = kind === "model" ? "#087e89" : "#168eae";

  return (
    <g data-flow-node={stage} style={{ transformBox: "fill-box", transformOrigin: "center" }}>
      <path d={border} fill={kind === "model" ? "#e5f2f2" : "#ffffff"} stroke={accent} strokeWidth="1.5" />
      <path d={`M${x + 12} ${y + 17} H${right - 12}`} stroke="#d6e5e9" strokeWidth="1" />
      <g transform={`translate(${x + 14} ${y + 28})`} fill="none" stroke={accent} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {kind === "document" && <><path d="M2 1h13l6 6v20H2z" /><path d="M15 1v7h6M6 14h11M6 19h11M6 24h7" /></>}
        {kind === "database" && <><ellipse cx="12" cy="5" rx="10" ry="4" /><path d="M2 5v16c0 2.2 4.5 4 10 4s10-1.8 10-4V5M2 13c0 2.2 4.5 4 10 4s10-1.8 10-4" /></>}
        {kind === "gate" && <><path d="M4 2v23M20 2v23M4 8h16M8 13h8M10 18h4" /><circle cx="4" cy="4" r="2" fill="#fff" /><circle cx="20" cy="4" r="2" fill="#fff" /></>}
        {kind === "search" && <><circle cx="10" cy="10" r="7" /><path d="m15 15 7 7M6 10h8M10 6v8M4 24h17" /></>}
        {kind === "metrics" && <><path d="M3 23V3M3 23h23" /><path d="m7 18 5-6 4 3 7-9" /><circle cx="12" cy="12" r="1.4" fill={accent} /><circle cx="23" cy="6" r="1.4" fill={accent} /></>}
        {kind === "model" && <><path d="M12 1 22 7v12l-10 6L2 19V7z" /><circle cx="12" cy="13" r="4" /><path d="M12 5v4M5 9l3 2M19 9l-3 2M6 18l4-2M18 18l-4-2" /></>}
      </g>
      <text x={x + 51} y={y + 46} fill="#173a54" fontSize="16" fontWeight="700">{title}</text>
      <text x={x + 51} y={y + 67} fill="#536b7d" fontSize="14">{detail}</text>
    </g>
  );
}

const desktopPaths = [
  { d: "M196 182 H223", stage: "sources" },
  { d: "M196 326 H223", stage: "sources" },
  { d: "M389 182 H420", stage: "retrieval" },
  { d: "M389 326 H420", stage: "analytics" },
  { d: "M586 182 H601 Q621 182 621 202", stage: "retrieval" },
  { d: "M586 326 H601 Q621 326 621 314", stage: "analytics" },
  { d: "M791 258 H821 Q837 258 837 242 V174", stage: "outputs" },
  { d: "M821 258 H837 V259", stage: "outputs" },
  { d: "M821 258 H837 V344", stage: "outputs" },
];

export default function EnterpriseDataFlow({ locale }: { locale: string }) {
  const isVi = locale.startsWith("vi");
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(false);
  const id = useId().replaceAll(":", "");
  const desktopNodes = [
    { x: 28, y: 136, width: 168, height: 92, kind: "document" as const, stage: "sources", title: isVi ? "Tài liệu" : "Documents", detail: isVi ? "SOP · chính sách · báo cáo" : "SOP · policy · reports" },
    { x: 28, y: 280, width: 168, height: 92, kind: "database" as const, stage: "sources", title: isVi ? "Dữ liệu nghiệp vụ" : "Business data", detail: "ERP · MES · WMS" },
    { x: 223, y: 136, width: 166, height: 92, kind: "gate" as const, stage: "ingest", title: isVi ? "Nạp có phân quyền" : "Authorized intake", detail: isVi ? "phiên bản · quyền · phân tích" : "version · ACL · parse" },
    { x: 223, y: 280, width: 166, height: 92, kind: "gate" as const, stage: "ingest", title: isVi ? "Chuẩn hóa số liệu" : "Validated metrics", detail: isVi ? "đơn vị · đối soát · grain" : "grain · units · reconcile" },
    { x: 420, y: 136, width: 166, height: 92, kind: "search" as const, stage: "retrieval", title: isVi ? "Truy xuất RAG" : "RAG retrieval", detail: isVi ? "từ khóa + ngữ nghĩa" : "keyword + semantic" },
    { x: 420, y: 280, width: 166, height: 92, kind: "metrics" as const, stage: "analytics", title: isVi ? "Lớp chỉ số" : "Metric layer", detail: isVi ? "phép tính đã duyệt" : "approved calculations" },
    { x: 621, y: 202, width: 170, height: 112, kind: "model" as const, stage: "inference", title: isVi ? "AI riêng" : "Private AI", detail: isVi ? "truy xuất · tính toán · dự thảo" : "retrieve · calculate · draft" },
  ];
  const motionText: LocaleText = {
    vi: playing ? "Đang diễn giải luồng dữ liệu" : played ? "Luồng dữ liệu đã hoàn tất" : "Sẵn sàng diễn giải luồng dữ liệu",
    en: playing ? "Data flow is being explained" : played ? "Data flow sequence complete" : "Ready to explain the data flow",
  };

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const media = gsap.matchMedia();
      let trigger: ScrollTrigger | null = null;
      let activeTimeline: gsap.core.Timeline | null = null;

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const paths = gsap.utils.toArray<SVGPathElement>("[data-flow-trace]", root);
        const stageNodes = (stage: string) => root.querySelectorAll(`[data-flow-node='${stage}']`);
        gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0.95 });

        const timeline = gsap.timeline({
          paused: true,
          onStart: () => setPlaying(true),
          onComplete: () => {
            setPlaying(false);
            setPlayed(true);
          },
          onReverseComplete: () => setPlaying(false),
        });
        timelineRef.current = timeline;
        activeTimeline = timeline;
        timeline
          .fromTo(stageNodes("sources"), { opacity: 0.76, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.1 }, 0)
          .to(paths.filter((path) => path.dataset.flowStage === "sources"), { strokeDashoffset: 0, duration: 0.72, stagger: 0.12, ease: "none" }, 0.25)
          .fromTo(stageNodes("ingest"), { opacity: 0.72, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.4, stagger: 0.12 }, 1)
          .to(paths.filter((path) => path.dataset.flowStage === "retrieval" || path.dataset.flowStage === "analytics"), { strokeDashoffset: 0, duration: 0.82, stagger: 0.14, ease: "none" }, 1.55)
          .fromTo(stageNodes("retrieval"), { opacity: 0.78 }, { opacity: 1, duration: 0.35 }, 2.65)
          .fromTo(stageNodes("analytics"), { opacity: 0.78 }, { opacity: 1, duration: 0.35 }, 2.9)
          .fromTo(stageNodes("inference"), { opacity: 0.75, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.55, ease: "power2.out" }, 3.6)
          .to(paths.filter((path) => path.dataset.flowStage === "outputs"), { strokeDashoffset: 0, duration: 0.9, stagger: 0.12, ease: "none" }, 4.15)
          .fromTo(stageNodes("outputs"), { opacity: 0.7 }, { opacity: 1, duration: 0.42, stagger: 0.1 }, 5.1);

        trigger = ScrollTrigger.create({
          trigger: root,
          start: "top 82%",
          onEnter: () => {
            if (!timeline.progress()) timeline.play(0);
            else if (timeline.progress() < 1) timeline.play();
          },
          onEnterBack: () => {
            if (timeline.progress() > 0 && timeline.progress() < 1) timeline.play();
          },
          onLeave: () => {
            if (timeline.isActive()) {
              timeline.pause();
              setPlaying(false);
            }
          },
          onLeaveBack: () => {
            if (timeline.isActive()) {
              timeline.pause();
              setPlaying(false);
            }
          },
        });
      });

      const onVisibilityChange = () => {
        if (document.visibilityState === "hidden" && activeTimeline?.isActive()) {
          activeTimeline.pause();
          setPlaying(false);
        }
      };
      document.addEventListener("visibilitychange", onVisibilityChange);

      return () => {
        document.removeEventListener("visibilitychange", onVisibilityChange);
        trigger?.kill();
        media.revert();
        activeTimeline?.kill();
        timelineRef.current = null;
      };
    },
    { scope: rootRef, dependencies: [locale], revertOnUpdate: true },
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlayed(true);
    }
  }, []);

  const replay = () => {
    const timeline = timelineRef.current;
    if (!timeline) {
      setPlayed(true);
      setPlaying(false);
      return;
    }
    setPlayed(false);
    timeline.restart();
  };

  const pause = () => {
    timelineRef.current?.pause();
    setPlaying(false);
  };

  const title = isVi
    ? "Từ tài liệu và dữ liệu đến câu trả lời có căn cứ"
    : "From documents and data to evidence-backed answers";
  const description = isVi
    ? "Hai luồng riêng biệt gặp nhau tại lớp AI riêng: RAG truy xuất nội dung được phép, còn analytics tính toán từ dữ liệu đã chuẩn hóa. Danh tính, quyền truy cập, audit và egress là lớp quản trị xuyên suốt."
    : "Two distinct paths meet at a private AI layer: RAG retrieves permitted content while analytics calculates from validated data. Identity, access, audit, and egress controls span the architecture.";

  return (
    <div ref={rootRef} className="min-w-0">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#cbdde5] pb-3">
        <div>
          <p className="font-mono text-[9px] font-bold uppercase tracking-[.16em] text-[#076d77]">{isVi ? "Minh họa kiến trúc tham chiếu" : "Reference architecture illustration"}</p>
          <h3 className="mt-1 text-base font-bold leading-snug text-[#173a54] sm:text-lg">{title}</h3>
        </div>
        <span className="border border-[#d0e1e6] bg-white px-2 py-1 font-mono text-[9px] font-semibold text-[#536b7d]">{isVi ? "Không kết nối hệ thống thật" : "No live system connection"}</span>
      </div>

      <div className="overflow-hidden border border-[#cbdde5] bg-[#f7fafb] p-2 sm:p-3">
        <svg className="hidden h-auto w-full lg:block" viewBox="0 0 960 430" role="img" aria-labelledby={`${id}-desktop-title ${id}-desktop-desc`}>
          <title id={`${id}-desktop-title`}>{title}</title>
          <desc id={`${id}-desktop-desc`}>{description}</desc>
          <path d="M28 44 H932" stroke="#9dbac4" strokeWidth="1.4" />
          <path d="M28 34v20M932 34v20" stroke="#9dbac4" strokeWidth="1.4" />
          <circle cx="45" cy="44" r="5" fill="#076d77" />
          <text x="60" y="40" fill="#173a54" fontSize="15" fontWeight="700">{isVi ? "QUẢN TRỊ XUYÊN SUỐT" : "CROSS-CUTTING GOVERNANCE"}</text>
          <text x="60" y="61" fill="#536b7d" fontSize="14">{isVi ? "Định danh · quyền truy cập · audit · lưu giữ · egress được duyệt" : "Identity · ACL · audit · retention · approved egress"}</text>

          <g fill="none" stroke="#9ab6bf" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
            {desktopPaths.map((path) => <path key={path.d} d={path.d} />)}
          </g>
          <g fill="none" stroke="#087e89" strokeWidth="2.8" strokeLinecap="round">
            {desktopPaths.map((path) => <path key={path.d} d={path.d} data-flow-trace data-flow-stage={path.stage} pathLength="1" strokeDasharray="1" strokeDashoffset="1" />)}
          </g>

          {desktopNodes.map((node) => <DiagramNode key={node.stage + node.title} {...node} />)}

          <g data-flow-node="outputs" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <path d="M837 136h95l10 10v218l-10 10h-95l-10-10V146z" fill="#fff" stroke="#168eae" strokeWidth="1.5" />
            <text x="844" y="166" fill="#076d77" fontSize="14" fontWeight="700">{isVi ? "KẾT QUẢ" : "OUTPUTS"}</text>
            <path d="M842 184h85M842 251h85M842 317h85" stroke="#d6e5e9" />
            <text x="844" y="210" fill="#173a54" fontSize="15" fontWeight="700">{isVi ? "Câu trả lời" : "Answers"}</text>
            <text x="844" y="232" fill="#536b7d" fontSize="14">{isVi ? "dẫn nguồn" : "with sources"}</text>
            <text x="844" y="278" fill="#173a54" fontSize="15" fontWeight="700">{isVi ? "Phân tích" : "Analytics"}</text>
            <text x="844" y="300" fill="#536b7d" fontSize="14">{isVi ? "số liệu kiểm chứng" : "validated metrics"}</text>
            <text x="844" y="344" fill="#173a54" fontSize="15" fontWeight="700">{isVi ? "Hành động" : "Decisions"}</text>
            <text x="844" y="366" fill="#536b7d" fontSize="14">{isVi ? "con người duyệt" : "human review"}</text>
          </g>
          <text x="28" y="407" fill="#536b7d" fontSize="13">{isVi ? "Mô hình tham chiếu — phạm vi, kiểm soát và hiệu năng được thiết kế theo từng dự án." : "Reference model — scope, controls, and performance are designed per project."}</text>
        </svg>

        <svg className="h-auto w-full lg:hidden" viewBox="0 0 360 710" role="img" aria-labelledby={`${id}-mobile-title ${id}-mobile-desc`}>
          <title id={`${id}-mobile-title`}>{title}</title>
          <desc id={`${id}-mobile-desc`}>{description}</desc>
          <path d="M18 28H342M18 20v16M342 20v16" stroke="#9dbac4" strokeWidth="1.4" />
          <circle cx="31" cy="28" r="4" fill="#076d77" />
          <text x="43" y="25" fill="#173a54" fontSize="13" fontWeight="700">{isVi ? "QUẢN TRỊ: ID · ACL · AUDIT · EGRESS" : "GOVERNANCE: ID · ACL · AUDIT · EGRESS"}</text>
          <text x="42" y="43" fill="#536b7d" fontSize="12">{isVi ? "Lưu giữ · phê duyệt · kiểm soát dữ liệu" : "Retention · approval · data controls"}</text>

          <g fill="none" stroke="#9ab6bf" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M93 139v34M267 139v34M93 173h174M93 173v16M267 173v16" />
            <path d="M93 261v36M267 261v36M93 297h174M93 297v16M267 297v16" />
            <path d="M93 383v30h87M267 383v30h-87M180 413v28M180 519v28M180 631v25" />
          </g>
          <g fill="none" stroke="#087e89" strokeWidth="2.8" strokeLinecap="round">
            <path data-flow-trace data-flow-stage="sources" d="M93 139v34M267 139v34M93 173h174" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            <path data-flow-trace data-flow-stage="retrieval" d="M93 173v16M267 173v16M93 261v36M93 297v16" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            <path data-flow-trace data-flow-stage="analytics" d="M267 261v36M267 297v16" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            <path data-flow-trace data-flow-stage="outputs" d="M93 383v30h87M267 383v30h-87M180 413v28M180 519v28M180 631v25" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
          </g>

          <g data-flow-node="sources" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <path d="M20 74h146l8 8v57H20zM186 74h146l8 8v57H186z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
            <text x="31" y="101" fill="#076d77" fontSize="12" fontWeight="700">{isVi ? "TÀI LIỆU" : "DOCUMENTS"}</text>
            <text x="31" y="124" fill="#173a54" fontSize="13">SOP · policy · reports</text>
            <text x="197" y="101" fill="#076d77" fontSize="12" fontWeight="700">{isVi ? "DỮ LIỆU" : "BUSINESS DATA"}</text>
            <text x="197" y="124" fill="#173a54" fontSize="13">ERP · MES · WMS</text>
          </g>
          <g data-flow-node="ingest" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <path d="M74 189h212l10 10v62l-10 10H74l-10-10v-62z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
            <text x="180" y="221" textAnchor="middle" fill="#173a54" fontSize="15" fontWeight="700">{isVi ? "Nạp có kiểm soát" : "Authorized intake"}</text>
            <text x="180" y="243" textAnchor="middle" fill="#536b7d" fontSize="13">{isVi ? "phiên bản · quyền · phân tích · kiểm tra" : "version · ACL · parse · validate"}</text>
          </g>
          <g data-flow-node="retrieval" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <path d="M20 313h146l8 8v62H20z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
            <text x="31" y="341" fill="#076d77" fontSize="12" fontWeight="700">RAG</text>
            <text x="31" y="364" fill="#173a54" fontSize="13">{isVi ? "từ khóa + ngữ nghĩa" : "keyword + semantic"}</text>
          </g>
          <g data-flow-node="analytics" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <path d="M186 313h146l8 8v62H186z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
            <text x="197" y="341" fill="#076d77" fontSize="12" fontWeight="700">{isVi ? "LỚP CHỈ SỐ" : "METRIC LAYER"}</text>
            <text x="197" y="364" fill="#173a54" fontSize="13">{isVi ? "phép tính đã duyệt" : "validated calculations"}</text>
          </g>
          <g data-flow-node="inference" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <path d="m83 441 12-12h170l12 12v66l-12 12H95l-12-12z" fill="#e5f2f2" stroke="#087e89" strokeWidth="1.6" />
            <text x="180" y="470" textAnchor="middle" fill="#173a54" fontSize="17" fontWeight="700">{isVi ? "AI riêng" : "Private AI"}</text>
            <text x="180" y="493" textAnchor="middle" fill="#536b7d" fontSize="13">{isVi ? "truy xuất · tính toán · dự thảo" : "retrieve · calculate · draft"}</text>
          </g>
          <g data-flow-node="outputs" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <path d="M20 547h312l10 10v74l-10 10H20z" fill="#fff" stroke="#168eae" strokeWidth="1.4" />
            <text x="34" y="575" fill="#173a54" fontSize="14" fontWeight="700">{isVi ? "CÂU TRẢ LỜI CÓ NGUỒN" : "CITED ANSWERS"}</text>
            <text x="34" y="596" fill="#536b7d" fontSize="12">{isVi ? "phân tích số liệu · giả thuyết · hành động cần duyệt" : "validated analytics · hypotheses · actions for review"}</text>
            <text x="34" y="614" fill="#076d77" fontSize="12" fontWeight="700">{isVi ? "Con người kiểm tra và phê duyệt" : "Human review and approval"}</text>
          </g>
          <text x="20" y="685" fill="#536b7d" fontSize="12">{isVi ? "Mô hình tham chiếu · thiết kế theo từng dự án" : "Reference model · designed per project"}</text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-xl text-[12px] leading-relaxed text-[#536b7d]">{description}</p>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={replay} className="inline-flex min-h-10 items-center gap-2 border border-[#a9c6cf] bg-white px-3 text-[12px] font-semibold text-[#173a54] transition-colors hover:border-[#087e89] hover:text-[#076d77] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89] motion-reduce:transition-none">
            {played ? <RotateCcw className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            {isVi ? (played ? "Phát lại" : "Diễn giải luồng") : (played ? "Replay flow" : "Explain flow")}
          </button>
          <button type="button" onClick={pause} disabled={!playing} className="inline-flex min-h-10 items-center gap-2 border border-[#d3e0e9] bg-[#f3f7f9] px-3 text-[12px] font-semibold text-[#536b7d] transition-colors enabled:hover:border-[#087e89] enabled:hover:text-[#076d77] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89] motion-reduce:transition-none">
            <Pause className="h-4 w-4" aria-hidden="true" />
            {isVi ? "Tạm dừng" : "Pause"}
          </button>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{motionText[isVi ? "vi" : "en"]}</p>
    </div>
  );
}
