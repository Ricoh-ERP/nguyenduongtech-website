"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowDownRight, CheckCircle2, CircleHelp, Clock3, Gauge, ShieldCheck, UsersRound } from "lucide-react";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import type { DemoDocument } from "../demo-data";
import ActivityMap from "./ActivityMap";
import KnowledgeIndex from "./KnowledgeIndex";
import { EventTrace, EvidenceResponsePanel, RequestCards, SummaryStrip, WorkerQueuePanel } from "./OperationsPanels";
import RequestFlowControls from "./RequestFlowControls";
import type { RequestDefinition, RequestRuntime, SimulationSnapshot } from "./types";
import {
  PLAYBACK_END_MS,
  REQUEST_COLORS,
  SIMULATION_END_MS,
  demoData,
  getRequestDefinition,
  getStageBoundaries,
  scenario,
  simulationSchedule,
  stateAt,
} from "./engine.mjs";
import styles from "./request-flow.module.css";

gsap.registerPlugin(MotionPathPlugin);

const definitions = scenario.requests;
const phaseStart = (request: RequestDefinition, phaseId: string) => {
  const profile = scenario.phaseProfiles[request.route === "analytics" ? "analytics" : request.route === "abstain" ? "abstain" : "rag"];
  return profile.find((phase) => phase.id === phaseId)?.startMs ?? 0;
};

function isVisible(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
}

export default function RequestFlowSimulator({ locale: localeInput }: { locale: string }) {
  const locale = localeInput.startsWith("vi") ? "vi" : "en";
  const isVi = locale === "vi";
  const rootRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const userPausedRef = useRef(false);
  const offscreenRef = useRef(false);
  const resumeAfterVisibilityRef = useRef(false);
  const autoStartedRef = useRef(false);
  const reducedRef = useRef(false);
  const lastClockPaintRef = useRef(-1);
  const [snapshot, setSnapshot] = useState<SimulationSnapshot>(() => stateAt(0));
  const [selectedRequestId, setSelectedRequestId] = useState("R01");
  const [selectedDocument, setSelectedDocument] = useState<DemoDocument | null>(null);
  const inspectorFocusTargetRef = useRef<HTMLElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [compact, setCompact] = useState(false);
  const timeRef = useRef<HTMLOutputElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const selectedDefinition = useMemo(() => getRequestDefinition(selectedRequestId) ?? definitions[0], [selectedRequestId]);
  const selectedRequest = snapshot.requests[selectedRequestId];
  const stageBoundaries = useMemo(() => getStageBoundaries(), []);
  const selectedDocuments = useMemo(() => selectedRequest?.selectedChunkIds.map((chunkId) => chunkId.split("#")[0]) ?? [], [selectedRequest?.selectedChunkIds]);
  const inspectDocument = (document: DemoDocument, trigger?: HTMLElement) => {
    if (trigger) inspectorFocusTargetRef.current = trigger;
    setSelectedDocument(document);
  };

  const paintClock = useCallback((timeMs: number) => {
    const clamped = Math.max(0, Math.min(SIMULATION_END_MS, timeMs));
    if (timeRef.current) timeRef.current.textContent = `${(clamped / 1000).toFixed(1)}s / ${(SIMULATION_END_MS / 1000).toFixed(1)}s`;
    if (progressRef.current) progressRef.current.style.width = `${clamped / SIMULATION_END_MS * 100}%`;
    if (progressBarRef.current) progressBarRef.current.setAttribute("aria-valuenow", String(Math.round(clamped)));
    if (lastClockPaintRef.current < 0 || Math.abs(clamped - lastClockPaintRef.current) >= 250 || clamped === SIMULATION_END_MS) {
      lastClockPaintRef.current = clamped;
      setSnapshot(stateAt(clamped));
    }
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedRef.current = reduce;
    setReducedMotion(reduce);
    const clock = { value: 0 };
    const timeline = gsap.timeline({
      paused: true,
      onUpdate: () => paintClock(timeline.time() * 1000),
      onComplete: () => {
        setPlaying(false);
        resumeAfterVisibilityRef.current = false;
      },
    });
    timelineRef.current = timeline;
    timeline.to(clock, { value: 1, duration: PLAYBACK_END_MS / 1000, ease: "none" }, 0);

    for (const event of simulationSchedule.events) {
      timeline.call(() => setSnapshot(stateAt(event.atMs)), [], event.atMs / 1000);
    }

    const getPath = (selector: string) => root.querySelector<SVGPathElement>(selector);
    const requestSchedule = simulationSchedule.schedules;
    for (const schedule of requestSchedule) {
      const definition = definitions.find((item) => item.id === schedule.requestId);
      const marker = root.querySelector<SVGCircleElement>(`[data-flow-token="${schedule.requestId}"]`);
      const ingressPath = getPath(`[data-flow-ingress-path="${schedule.requestId}"]`);
      if (!definition || !marker || !ingressPath) continue;
      const dispatchSec = schedule.dispatchMs / 1000;
      const deliverSec = schedule.deliverMs / 1000;
      const returnStartMs = schedule.dispatchMs + phaseStart(definition, "return");
      const returnStartSec = returnStartMs / 1000;
      const processPath = getPath(`[data-flow-process-path="${definition.route}"]`);
      const returnPath = getPath("[data-flow-return-path]");
      const ingressSec = schedule.arrivalMs / 1000;
      const ingressDurationSec = scenario.ingressMs / 1000;

      timeline.set(marker, { opacity: 0 }, 0);
      timeline.to(marker, {
        motionPath: { path: ingressPath, align: ingressPath, alignOrigin: [0.5, 0.5], autoRotate: false },
        opacity: 0.95,
        duration: ingressDurationSec,
        ease: "none",
      }, ingressSec);
      if (processPath) timeline.to(marker, {
        motionPath: { path: processPath, align: processPath, alignOrigin: [0.5, 0.5], autoRotate: false },
        duration: Math.max(0.01, returnStartSec - dispatchSec),
        ease: "none",
      }, dispatchSec);
      if (returnPath) timeline.to(marker, {
        motionPath: { path: returnPath, align: returnPath, alignOrigin: [0.5, 0.5], autoRotate: false },
        duration: Math.max(0.01, deliverSec - returnStartSec),
        ease: "none",
      }, returnStartSec);
      timeline.set(marker, { opacity: 0 }, deliverSec);

      if (definition.route !== "analytics") {
        const semantic = root.querySelector<SVGCircleElement>(`[data-flow-branch-token="${schedule.requestId}-semantic"]`);
        const keyword = root.querySelector<SVGCircleElement>(`[data-flow-branch-token="${schedule.requestId}-keyword"]`);
        const semanticPath = getPath('[data-flow-branch-path="semantic"]');
        const keywordPath = getPath('[data-flow-branch-path="keyword"]');
        const branchStartSec = dispatchSec + 0.65;
        const semanticDurationSec = (scenario.branchReadyOffsetMsFromDispatch.semantic - 650) / 1000;
        const keywordDurationSec = (scenario.branchReadyOffsetMsFromDispatch.keyword - 650) / 1000;
        if (semantic && semanticPath) {
          timeline.fromTo(semantic, { opacity: 0 }, { motionPath: { path: semanticPath, align: semanticPath, alignOrigin: [0.5, 0.5] }, opacity: 0.9, duration: semanticDurationSec, ease: "none" }, branchStartSec);
          timeline.to(semantic, { opacity: 0, duration: 0.08 }, branchStartSec + semanticDurationSec);
        }
        if (keyword && keywordPath) {
          timeline.fromTo(keyword, { opacity: 0 }, { motionPath: { path: keywordPath, align: keywordPath, alignOrigin: [0.5, 0.5] }, opacity: 0.9, duration: keywordDurationSec, ease: "none" }, branchStartSec);
          timeline.to(keyword, { opacity: 0, duration: 0.08 }, branchStartSec + keywordDurationSec);
        }
      }
    }

    timeline.timeScale(speed);
    if (reduce) {
      userPausedRef.current = true;
      timeline.time(PLAYBACK_END_MS / 1000, true);
      paintClock(SIMULATION_END_MS);
    } else paintClock(0);

    const onPreference = (event: MediaQueryListEvent) => {
      reducedRef.current = event.matches;
      setReducedMotion(event.matches);
      timeline.pause();
      setPlaying(false);
      if (event.matches) {
        userPausedRef.current = true;
        timeline.time(PLAYBACK_END_MS / 1000, true);
        paintClock(SIMULATION_END_MS);
      } else {
        userPausedRef.current = false;
        timeline.time(0, true);
        paintClock(0);
      }
    };
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", onPreference);
    const resizeObserver = new ResizeObserver(() => {
      const width = root.getBoundingClientRect().width;
      const nextCompact = width < 660;
      setCompact(nextCompact);
    });
    resizeObserver.observe(root);

    const visibility = () => {
      if (document.visibilityState === "hidden") {
        if (timeline.isActive()) {
          resumeAfterVisibilityRef.current = !userPausedRef.current;
          offscreenRef.current = true;
          timeline.pause();
          setPlaying(false);
        }
      } else if (resumeAfterVisibilityRef.current && !userPausedRef.current && !reducedRef.current && isVisible(root)) {
        resumeAfterVisibilityRef.current = false;
        timeline.play();
        setPlaying(true);
      }
    };
    document.addEventListener("visibilitychange", visibility);

    const intersection = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        if (timeline.isActive()) {
          resumeAfterVisibilityRef.current = !userPausedRef.current;
          offscreenRef.current = true;
          timeline.pause();
          setPlaying(false);
        }
        return;
      }
      if (document.visibilityState !== "visible" || reducedRef.current) return;
      const width = root.getBoundingClientRect().width;
      if (width < 660) return;
      if (!autoStartedRef.current) {
        autoStartedRef.current = true;
        if (!userPausedRef.current && timeline.time() === 0) {
          timeline.play();
          setPlaying(true);
        }
      } else if (offscreenRef.current && resumeAfterVisibilityRef.current && !userPausedRef.current) {
        offscreenRef.current = false;
        resumeAfterVisibilityRef.current = false;
        timeline.play();
        setPlaying(true);
      }
    }, { threshold: 0.1 });
    intersection.observe(root);

    return () => {
      preference.removeEventListener("change", onPreference);
      document.removeEventListener("visibilitychange", visibility);
      resizeObserver.disconnect();
      intersection.disconnect();
      timeline.kill();
      if (timelineRef.current === timeline) timelineRef.current = null;
    };
  // The immutable fixture builds one deterministic timeline per mount.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paintClock]);

  useEffect(() => {
    timelineRef.current?.timeScale(speed);
  }, [speed]);

  const handlePlay = () => {
    const timeline = timelineRef.current;
    if (!timeline || reducedRef.current || snapshot.done) return;
    userPausedRef.current = false;
    offscreenRef.current = false;
    resumeAfterVisibilityRef.current = false;
    timeline.play();
    setPlaying(true);
  };
  const handlePause = () => {
    userPausedRef.current = true;
    resumeAfterVisibilityRef.current = false;
    timelineRef.current?.pause();
    setPlaying(false);
  };
  const handleReplay = () => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    userPausedRef.current = false;
    offscreenRef.current = false;
    resumeAfterVisibilityRef.current = false;
    timeline.pause();
    timeline.time(0, true);
    paintClock(0);
    if (!reducedRef.current && (rootRef.current?.getBoundingClientRect().width ?? 0) >= 660) {
      timeline.play();
      setPlaying(true);
    } else setPlaying(false);
  };
  const handleStep = (direction: -1 | 1) => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    userPausedRef.current = true;
    resumeAfterVisibilityRef.current = false;
    timeline.pause();
    setPlaying(false);
    const current = Math.min(SIMULATION_END_MS, Math.round(timeline.time() * 1000));
    const boundary = direction > 0
      ? stageBoundaries.find((item) => item.atMs > current)?.atMs ?? SIMULATION_END_MS
      : [...stageBoundaries].reverse().find((item) => item.atMs < current)?.atMs ?? 0;
    timeline.time(boundary / 1000, true);
    paintClock(boundary);
  };

  const selectedLabel = selectedDefinition.role[locale];
  return <div ref={rootRef} className={styles.simulator} data-flow-simulator="v3" data-flow-state={reducedMotion ? "reduced" : playing ? "playing" : snapshot.done ? "complete" : "paused"} data-flow-now={snapshot.nowMs} data-flow-compact={compact}>
    <header className="border border-[#cbdce3] bg-white">
      <div className="flex flex-col gap-4 px-3 py-4 sm:px-4 sm:py-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] font-extrabold uppercase tracking-[.13em] text-[#087e89]">{isVi ? "AI OPERATIONS SIMULATOR" : "AI OPERATIONS SIMULATOR"}<span className="border border-[#ccdbdf] bg-[#f7fafb] px-1.5 py-0.5 text-[8px] text-[#596f7b]">{isVi ? "MÔ PHỎNG · DỮ LIỆU GIẢ LẬP" : "SIMULATION · SYNTHETIC DATA"}</span></p>
          <h3 className="mt-1 text-[19px] font-black leading-tight tracking-[-.02em] text-[#173a54] sm:text-[22px]">{isVi ? "Từ yêu cầu đến câu trả lời có căn cứ" : "From request to grounded response"}</h3>
          <p className="mt-1 max-w-3xl text-[12px] leading-relaxed text-[#617784] sm:text-[13px]">{isVi ? "Bốn yêu cầu chạy qua API Gateway với hai worker slot logic. FIFO giữ thứ tự tiếp nhận; từng câu trả lời được giữ lại và định tuyến về đúng người gửi." : "Four requests enter through an API Gateway with two logical worker slots. FIFO preserves admission order; every answer persists and returns to its original requester."}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-[#e1eaed] pt-3 font-mono text-[9px] font-bold text-[#536b7d] md:border-l md:border-t-0 md:pl-4 md:pt-0">
          <span className="inline-flex items-center gap-1.5"><UsersRound className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" /><strong>04</strong> {isVi ? "REQUEST" : "REQUESTS"}</span>
          <span className="h-4 w-px bg-[#d6e1e5]" />
          <span className="inline-flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" /><strong>{scenario.capacity}</strong> {isVi ? "WORKER SLOT" : "WORKER SLOTS"}</span>
          <span className="h-4 w-px bg-[#d6e1e5]" />
          <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" />14.7s</span>
        </div>
      </div>
      <RequestFlowControls
        locale={locale}
        playing={playing}
        reducedMotion={reducedMotion}
        speed={speed}
        nowMs={snapshot.nowMs}
        durationMs={SIMULATION_END_MS}
        onPlay={handlePlay}
        onPause={handlePause}
        onReplay={handleReplay}
        onStep={handleStep}
        onSpeed={setSpeed}
      />
    </header>

    <div className="mt-3">
      <SummaryStrip locale={locale} snapshot={snapshot} />
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border border-[#d3e0e5] bg-[#f7fafb] px-3 py-2 font-mono text-[9px] text-[#5f7683] sm:px-4">
        <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" />{isVi ? "2 slot là giới hạn mô phỏng; số liệu không đo hiệu năng hệ thống thật." : "Two slots are a simulation limit; timing is not a real system performance measure."}</span>
        <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#37825e]" aria-hidden="true" />{isVi ? `Đang theo dõi: ${selectedLabel} · ${selectedRequestId}` : `Following: ${selectedLabel} · ${selectedRequestId}`}</span>
      </div>
    </div>

    <section className="mt-3" aria-labelledby="request-cards-title">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <h4 id="request-cards-title" className="font-mono text-[10px] font-extrabold uppercase tracking-[.12em] text-[#5c7380]">{isVi ? "01 / NGƯỜI GỬI & YÊU CẦU" : "01 / REQUESTERS & QUESTIONS"}</h4>
        <span className="font-mono text-[9px] text-[#748892]">{isVi ? "Đến cách nhau 0,8 giây · 0,5 giây ingress" : "Arrive 0.8s apart · 0.5s ingress"}</span>
      </div>
      <RequestCards locale={locale} definitions={definitions} snapshot={snapshot} selectedRequestId={selectedRequestId} colors={REQUEST_COLORS} onSelect={setSelectedRequestId} />
    </section>

    <section className="mt-3" aria-label={isVi ? "Đường đi của yêu cầu và phản hồi" : "Request and response routing"}>
      <ActivityMap locale={locale} snapshot={snapshot} selectedRequestId={selectedRequestId} requestDefinitions={definitions} />
    </section>

    <section className="mt-3" aria-label={isVi ? "Không gian vận hành" : "Operations workspace"}>
      <div className={styles.workspace}>
        <div className={styles.workerColumn}>
          <WorkerQueuePanel locale={locale} snapshot={snapshot} definitions={definitions} selectedRequestId={selectedRequestId} onSelect={setSelectedRequestId} />
        </div>
        <div className={styles.knowledgeColumn}>
          <KnowledgeIndex locale={locale} activeRequest={selectedDefinition} activeRuntime={selectedRequest} docs={demoData.documents} selectedDocIds={selectedDocuments} inspected={selectedDocument} focusTargetRef={inspectorFocusTargetRef} onInspect={(document) => inspectDocument(document)} onClose={() => setSelectedDocument(null)} />
        </div>
        <div className={styles.evidenceColumn}>
          <EvidenceResponsePanel locale={locale} definition={selectedDefinition} request={selectedRequest} selected={true} onInspect={inspectDocument} />
        </div>
      </div>
    </section>

    <div className="mt-3">
      <EventTrace locale={locale} snapshot={snapshot} />
    </div>

    <div className="mt-3 grid gap-2 border border-[#d8e4e8] bg-[#f8fbfc] px-3 py-3 text-[11px] leading-relaxed text-[#526b7d] sm:grid-cols-2 sm:px-4">
      <p className="flex gap-2"><CircleHelp className="mt-0.5 h-4 w-4 shrink-0 text-[#087e89]" aria-hidden="true" />{isVi ? "Tìm kiếm ngữ nghĩa và BM25 đưa candidate độc lập; RRF hợp nhất thứ hạng, rerank phân loại mức liên quan, rồi cổng bằng chứng quyết định có tổng hợp hay từ chối." : "Semantic and BM25 retrieval produce separate candidates; RRF merges ranks, reranking assesses relevance, then the evidence gate chooses synthesis or abstention."}</p>
      <p className="flex gap-2"><ArrowDownRight className="mt-0.5 h-4 w-4 shrink-0 text-[#087e89]" aria-hidden="true" />{isVi ? "Request R02 đi riêng qua bộ tính số liệu có cấu trúc. Không có mô hình AI, cơ sở dữ liệu, tài liệu khách hàng hay telemetry thật trong mô phỏng." : "R02 uses a separate structured-metrics path. The simulation uses no AI model, database, customer document, or live telemetry."}</p>
    </div>

    <p className="sr-only" role="status" aria-live="polite">{isVi ? `Yêu cầu đang theo dõi ${selectedRequestId}, ${selectedLabel}: ${getRequestPhaseTitle(selectedRequest, locale)}.` : `Following ${selectedRequestId}, ${selectedLabel}: ${getRequestPhaseTitle(selectedRequest, locale)}.`}</p>
    <ol className="sr-only" aria-label={isVi ? "Tóm tắt kiến trúc mô phỏng" : "Simulation architecture summary"}>
      <li>{isVi ? "Bốn người gửi giữ nguyên mã yêu cầu và danh tính trong toàn bộ kịch bản." : "Four requesters retain the same request and requester identities throughout the scenario."}</li>
      <li>{isVi ? "Hàng đợi FIFO chỉ cấp tối đa hai worker logic và chỉ giải phóng slot khi phản hồi được giao." : "FIFO admits at most two logical workers and releases a slot only after delivery."}</li>
      <li>{isVi ? "RAG lọc tài liệu hiện hành theo phạm vi minh họa, chạy truy xuất ngữ nghĩa và từ khóa song song, hợp nhất bằng RRF, rerank, chọn một đoạn bằng chứng, tổng hợp và kiểm chứng citation." : "RAG filters current records to the illustrative scope, runs semantic and keyword search in parallel, fuses with RRF, reranks, selects one evidence passage, synthesizes, and verifies its citation."}</li>
      <li>{isVi ? "Yêu cầu không đủ căn cứ được kiểm chứng là từ chối; yêu cầu số liệu dùng phép tính xác định từ fixture riêng." : "Unsupported requests are verified as abstentions; metrics use deterministic calculations from a separate fixture."}</li>
      <li>{isVi ? "Phản hồi được định tuyến về đúng requestId và requesterId ban đầu." : "Responses route back to the original requestId and requesterId."}</li>
    </ol>
    <noscript>
      <section className="mt-3 border border-[#cbdce3] bg-white p-4">
        <h4 className="font-bold text-[#173a54]">{isVi ? "Kết quả kịch bản giả lập" : "Synthetic scenario outcomes"}</h4>
        <ul className="mt-2 space-y-2 text-[12px] leading-relaxed text-[#405f72]">
          <li><strong>R01 · QA:</strong> {isVi ? "Cách ly sản phẩm không đạt, lập phiếu sự cố, chờ QA phê duyệt. Nguồn: SOP-QC-07-v2, trang 4, mục 3." : "Hold nonconforming product, record the incident, and wait for QA disposition. Source: SOP-QC-07-v2, page 4, section 3."}</li>
          <li><strong>R02 · {isVi ? "Số liệu Q2" : "Q2 metrics"}:</strong> {isVi ? "Doanh thu 3.300 triệu VND; giá vốn 2.475; lợi nhuận gộp 825; biên lợi nhuận 25%." : "Revenue VND 3,300 million; COGS 2,475; gross profit 825; gross margin 25%."}</li>
          <li><strong>R03 · {isVi ? "Điều hành sản xuất" : "Production review"}:</strong> {isVi ? "Đối chiếu kế hoạch và thực tế; ghi ba nguyên nhân dừng máy chính. Nguồn: OPS-03-v1, trang 2, mục 2." : "Compare plan and actual; record the top three downtime causes. Source: OPS-03-v1, page 2, section 2."}</li>
          <li><strong>R04 · {isVi ? "Tiền thưởng" : "Bonus question"}:</strong> {isVi ? "Từ chối suy đoán vì tài liệu mẫu không có căn cứ phù hợp." : "Abstain because the sample library contains no supporting evidence."}</li>
        </ul>
      </section>
    </noscript>
  </div>;
}

function getRequestPhaseTitle(request: RequestRuntime, locale: "vi" | "en") {
  if (!request) return locale === "vi" ? "Đang chờ" : "Waiting";
  if (request.response) return request.response.kind === "abstained" ? (locale === "vi" ? "Từ chối đã kiểm chứng" : "Verified abstention") : (locale === "vi" ? "Đã trả lời" : "Delivered");
  if (request.status === "waiting") return locale === "vi" ? "Đang chờ trong FIFO" : "Waiting in FIFO";
  if (request.status === "sending") return locale === "vi" ? "Đang qua ingress" : "Ingress in progress";
  if (request.status === "scheduled") return locale === "vi" ? "Chưa tới thời điểm gửi" : "Not submitted yet";
  const labels: Record<string, { vi: string; en: string }> = {
    intent_acl: { vi: "Lọc phạm vi truy vấn", en: "Query scope filtering" },
    parallel_retrieval: { vi: "Đang tìm song song", en: "Parallel retrieval" },
    fusion: { vi: "Hợp nhất thứ hạng", en: "Rank fusion" },
    rerank: { vi: "Xếp hạng bằng chứng", en: "Reranking evidence" },
    context_gate: { vi: "Chọn ngữ cảnh", en: "Selecting context" },
    synthesis: { vi: "Tổng hợp câu trả lời", en: "Synthesizing answer" },
    metrics_query: { vi: "Tính Q2 từ dữ liệu mẫu", en: "Calculating Q2 sample data" },
    summarize: { vi: "Diễn giải chỉ số", en: "Summarizing metrics" },
    verify: { vi: "Kiểm chứng căn cứ", en: "Verifying evidence" },
    insufficient_evidence: { vi: "Thiếu căn cứ", en: "Insufficient evidence" },
    verify_abstention: { vi: "Kiểm chứng từ chối", en: "Verifying abstention" },
    return: { vi: "Định tuyến phản hồi", en: "Routing response" },
  };
  return labels[request.phaseId ?? ""]?.[locale] ?? (locale === "vi" ? "Đang xử lý" : "Processing");
}
