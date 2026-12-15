"use client";

import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Check, CircleAlert, Clock3, Database, FileCheck2, Layers3, ListOrdered, LoaderCircle, LockKeyhole, ShieldCheck, UserRound, UsersRound } from "lucide-react";
import type { DemoDocument, LocaleText } from "../demo-data";
import { getAnalyticsResult, getDocument, getQuestion, getRequestPhaseLabel, simulationSchedule } from "./engine.mjs";
import type { RequestDefinition, RequestRuntime, SimulationSnapshot } from "./types";
import styles from "./request-flow.module.css";

function statusLabel(request: RequestRuntime, locale: "vi" | "en") {
  if (locale === "vi") {
    if (request.status === "scheduled") return "SẼ GỬI";
    if (request.status === "sending") return "ĐANG GỬI";
    if (request.status === "waiting") return "FIFO";
    if (request.status === "processing") return "ĐANG XỬ LÝ";
    if (request.status === "abstained") return "TỪ CHỐI SUY ĐOÁN";
    return "ĐÃ TRẢ LỜI";
  }
  if (request.status === "scheduled") return "SCHEDULED";
  if (request.status === "sending") return "INGRESS";
  if (request.status === "waiting") return "FIFO";
  if (request.status === "processing") return "PROCESSING";
  if (request.status === "abstained") return "ABSTAINED";
  return "DELIVERED";
}

function formatShortTime(ms: number | null, locale: "vi" | "en") {
  if (ms == null) return locale === "vi" ? "chưa" : "—";
  return `${(ms / 1000).toFixed(1)}s`;
}

export function RequestCards({
  locale,
  definitions,
  snapshot,
  selectedRequestId,
  colors,
  onSelect,
}: {
  locale: "vi" | "en";
  definitions: RequestDefinition[];
  snapshot: SimulationSnapshot;
  selectedRequestId: string;
  colors: string[];
  onSelect: (requestId: string) => void;
}) {
  const isVi = locale === "vi";
  return <div className={styles.requestGrid} role="list" aria-label={isVi ? "Bốn yêu cầu mô phỏng" : "Four simulated requests"}>
    {definitions.map((definition, index) => {
      const request = snapshot.requests[definition.id];
      const question = getQuestion(definition)[locale];
      const selected = definition.id === selectedRequestId;
      const color = colors[index];
      const response = request.response;
      const route = definition.route === "analytics" ? (isVi ? "SỐ LIỆU" : "METRICS") : definition.route === "abstain" ? (isVi ? "THIẾU CĂN CỨ" : "ABSTAIN" ) : "RAG";
      const role = definition.role[locale];
      const icon = definition.route === "analytics" ? <Activity className="h-4 w-4" aria-hidden="true" /> : definition.route === "abstain" ? <UserRound className="h-4 w-4" aria-hidden="true" /> : <FileCheck2 className="h-4 w-4" aria-hidden="true" />;
      return <div key={definition.id} role="listitem" className="min-w-0">
        <button type="button" data-request-card={definition.id} data-request-status={request.status} aria-pressed={selected} onClick={() => onSelect(definition.id)} className={`flex min-h-[176px] h-full w-full min-w-0 flex-col border bg-white px-3 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89] ${selected ? "border-[#087e89] shadow-[inset_0_0_0_1px_#087e89]" : "border-[#d4e1e6] hover:border-[#8eafb9]"}`} style={{ borderTopWidth: 3, borderTopColor: color }}>
          <span className="flex w-full min-w-0 flex-col items-start gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
            <span className="flex w-full min-w-0 items-center gap-2 sm:flex-1">
              <span className="grid h-7 w-7 shrink-0 place-items-center border border-[#d9e4e8] bg-[#f7fafb]" style={{ color }}>{icon}</span>
              <span className="min-w-0">
                <strong className="block whitespace-normal text-site-copy-sm font-extrabold leading-tight text-[#173a54] sm:text-site-copy">{role}</strong>
                <span className="mt-0.5 block font-mono text-site-meta text-[#73858e]">{definition.id} · {route}</span>
              </span>
            </span>
            <span className={`shrink-0 self-end border px-1.5 py-1 font-mono text-site-meta font-bold tracking-wide sm:self-auto ${request.status === "completed" ? "border-[#c5ddcf] bg-[#f2f8f3] text-[#327552]" : request.status === "abstained" ? "border-[#e7d0ad] bg-[#fbf6ed] text-[#98631f]" : request.status === "processing" ? "border-[#b6d4dc] bg-[#eff7f8] text-[#087e89]" : "border-[#d8e2e6] bg-[#f8fafb] text-[#657b87]"}`}>{statusLabel(request, locale)}</span>
          </span>
          <span className="mt-2 block text-site-copy font-medium leading-[1.45] text-[#294b61]">{question}</span>
          <span className="mt-2 flex min-h-[42px] flex-1 items-start gap-1.5 border-t border-[#e7edef] pt-2 text-site-copy-sm leading-[1.45] text-[#526b7d] sm:text-site-copy-sm" title={response?.text[locale]}>
            {response?.kind === "grounded" || response?.kind === "analytics" ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#37825e]" aria-hidden="true" /> : response?.kind === "abstained" ? <CircleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b8752d]" aria-hidden="true" /> : <span className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            <span className="line-clamp-2">{response?.text[locale] ?? (isVi ? "Câu trả lời sẽ được giữ tại yêu cầu này sau khi định tuyến hoàn tất." : "The answer will remain on this request when routing completes.")}</span>
          </span>
          <span className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#edf1f2] pt-1.5 font-mono text-site-meta text-[#647a85]">
            <span>{isVi ? "gửi" : "sent"} {formatShortTime(definition.arrivalMs, locale)}</span>
            <span className="flex items-center gap-1">{request.response ? (isVi ? "đã trả về đúng người" : "routed to origin") : (isVi ? "đang chờ tuyến" : "awaiting route")} {response && <Check className="h-3 w-3 text-[#37825e]" aria-hidden="true" />}</span>
          </span>
        </button>
      </div>;
    })}
  </div>;
}

export function SummaryStrip({ locale, snapshot }: { locale: "vi" | "en"; snapshot: SimulationSnapshot }) {
  const isVi = locale === "vi";
  const values = [
    { id: "submitted", label: isVi ? "ĐÃ GỬI" : "SUBMITTED", value: Object.values(snapshot.requests).filter((request) => request.status !== "scheduled").length, icon: <ArrowUpRight className="h-4 w-4" aria-hidden="true" /> },
    { id: "waiting", label: isVi ? "ĐANG CHỜ" : "WAITING", value: snapshot.queue.length, icon: <Clock3 className="h-4 w-4" aria-hidden="true" /> },
    { id: "running", label: isVi ? "ĐANG CHẠY" : "RUNNING", value: snapshot.workers.filter((worker) => worker.requestId).length, icon: <Activity className="h-4 w-4" aria-hidden="true" /> },
    { id: "delivered", label: isVi ? "ĐÃ TRẢ LỜI" : "DELIVERED", value: Object.values(snapshot.requests).filter((request) => request.status === "completed" || request.status === "abstained").length, icon: <Check className="h-4 w-4" aria-hidden="true" /> },
  ];
  return <div className={styles.summaryGrid} aria-label={isVi ? "Trạng thái tổng quan" : "Simulation summary"}>
    {values.map((item) => <div key={item.id} data-summary={item.id} className="min-w-0 border border-[#d4e1e6] bg-white px-2.5 py-2 sm:px-3 sm:py-2.5">
      <div className="flex items-center justify-between gap-1 font-mono text-site-meta font-bold tracking-[.07em] text-[#667d89] sm:text-site-meta">{item.label}<span className="text-[#087e89]">{item.icon}</span></div>
      <strong className="mt-1 block font-mono text-site-card-title leading-none text-[#173a54] sm:text-site-section-title">{String(item.value).padStart(2, "0")}</strong>
    </div>)}
  </div>;
}

export function WorkerQueuePanel({
  locale,
  snapshot,
  definitions,
  selectedRequestId,
  onSelect,
}: {
  locale: "vi" | "en";
  snapshot: SimulationSnapshot;
  definitions: RequestDefinition[];
  selectedRequestId: string;
  onSelect: (requestId: string) => void;
}) {
  const isVi = locale === "vi";
  const definitionsById = new Map(definitions.map((definition) => [definition.id, definition]));
  const statuses = new Map(Object.values(snapshot.requests).map((request) => [request.id, request]));
  return <section aria-labelledby="dispatch-title" className="min-w-0 border border-[#cddde4] bg-white">
    <header className="border-b border-[#dbe6ea] px-3 py-3 sm:px-4">
      <p className="font-mono text-site-meta font-bold uppercase tracking-[.12em] text-[#6a7f8c]">01 / {isVi ? "TIẾP NHẬN & ĐIỀU PHỐI" : "INGRESS & DISPATCH"}</p>
      <h4 id="dispatch-title" className="mt-1 flex items-center gap-2 text-site-copy font-extrabold text-[#173a54] sm:text-site-copy-lg"><LockKeyhole className="h-4 w-4 text-[#087e89]" aria-hidden="true" />API Gateway</h4>
      <p className="mt-1 text-site-copy-sm leading-relaxed text-[#687d89]">{isVi ? "ACK → hàng đợi FIFO → tối đa hai worker logic. Slot được giải phóng khi phản hồi được trả về." : "ACK → FIFO queue → at most two logical workers. A slot releases when its response is delivered."}</p>
    </header>

    <div className="px-3 py-3 sm:px-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h5 className="flex items-center gap-1.5 font-mono text-site-meta font-bold uppercase tracking-[.08em] text-[#516b7c]"><ListOrdered className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" />{isVi ? "HÀNG ĐỢI FIFO" : "FIFO WAITING"}</h5>
        <span data-queue-count className="border border-[#d8e4e8] bg-[#f7fafb] px-2 py-1 font-mono text-site-meta font-bold text-[#294b61]">{snapshot.queue.length} / {Math.max(2, definitions.length - 2)}</span>
      </div>
      {snapshot.queue.length ? <ol className="space-y-1.5" aria-label={isVi ? "Thứ tự FIFO" : "FIFO order"}>
        {snapshot.queue.map((id, index) => {
          const definition = definitionsById.get(id);
          const request = statuses.get(id);
          if (!definition || !request) return null;
          return <li key={id}>
            <button type="button" onClick={() => onSelect(id)} aria-pressed={selectedRequestId === id} className={`flex min-h-10 w-full items-center gap-2 border px-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89] ${selectedRequestId === id ? "border-[#087e89] bg-[#f0f7f7]" : "border-[#e0e8eb] bg-[#fafcfc] hover:border-[#9bb6be]"}`}>
              <span className="grid h-6 w-6 shrink-0 place-items-center border border-[#cbdde3] bg-white font-mono text-site-meta font-bold text-[#536b7d]">{index + 1}</span>
              <strong className="font-mono text-site-meta text-[#173a54]">{id}</strong>
              <span className="min-w-0 flex-1 truncate text-site-meta text-[#607683]">{definition.role[locale]}</span>
              <span className="font-mono text-site-meta text-[#748892]">{formatShortTime(request.enqueueMs, locale)}</span>
            </button>
          </li>;
        })}
      </ol> : <div className="flex min-h-[46px] items-center gap-2 border border-dashed border-[#d2e0e5] bg-[#fbfcfc] px-2.5 text-site-copy-sm text-[#73858e]"><span className="h-2 w-2 bg-[#d3e0e4]" />{isVi ? "Chưa có yêu cầu phải chờ" : "No request is waiting"}</div>}

      <div className="mb-2 mt-4 flex items-center justify-between gap-2">
        <h5 className="flex items-center gap-1.5 font-mono text-site-meta font-bold uppercase tracking-[.08em] text-[#516b7c]"><UsersRound className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" />{isVi ? "WORKER SLOT" : "WORKER SLOTS"}</h5>
        <span className="font-mono text-site-meta text-[#758892]">{isVi ? "mô phỏng logic" : "logical simulation"}</span>
      </div>
      <div className="space-y-2">
        {snapshot.workers.map((worker) => {
          const request = worker.requestId ? statuses.get(worker.requestId) : null;
          const definition = worker.requestId ? definitionsById.get(worker.requestId) : null;
          const selected = request?.id === selectedRequestId;
          return <button key={worker.slotIndex} type="button" onClick={() => request && onSelect(request.id)} aria-pressed={Boolean(request && selected)} disabled={!request} data-worker-slot={worker.slotIndex} data-worker-request={request?.id ?? ""} className={`flex min-h-[82px] w-full items-center gap-2.5 border px-2.5 py-2 text-left transition-colors disabled:cursor-default ${request ? selected ? "border-[#78adb6] bg-[#f0f7f8]" : "border-[#c8dce2] bg-[#f8fbfc] hover:border-[#89afb8]" : "border-[#e0e8eb] bg-[#fbfcfc]"}`}>
            <span className={`grid h-9 w-9 shrink-0 place-items-center border ${request ? "border-[#b8d4dc] bg-white text-[#087e89]" : "border-[#e3e9eb] bg-[#f6f8f8] text-[#9baab0]"}`}><Database className="h-4 w-4" aria-hidden="true" /></span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2"><strong className="font-mono text-site-meta text-[#24465a]">WORKER 0{worker.slotIndex + 1}</strong><span className={`inline-flex items-center gap-1 font-mono text-site-meta font-bold ${request ? "text-[#087e89]" : "text-[#83939b]"}`}>{request ? <LoaderCircle className="h-3 w-3" aria-hidden="true" /> : <span className="h-1.5 w-1.5 bg-[#cbd7db]" />}{request ? request.id : (isVi ? "NHÀN" : "IDLE")}</span></span>
              {request && definition ? <>
                <span className="mt-1 block truncate text-site-meta font-semibold text-[#294b61]">{getRequestPhaseLabel(request.phaseId, locale)}</span>
                <span className="mt-0.5 block truncate font-mono text-site-meta text-[#73858e]">{definition.role[locale]} · {definition.route === "analytics" ? (isVi ? "tính số liệu" : "metrics path") : definition.route === "abstain" ? (isVi ? "kiểm tra căn cứ" : "evidence gate") : (isVi ? "RAG" : "RAG retrieval")}</span>
              </> : <span className="mt-1 block text-site-meta text-[#86969c]">{isVi ? "Đang chờ FIFO" : "Available for FIFO"}</span>}
            </span>
            {request && <ArrowRight className="h-4 w-4 shrink-0 text-[#6b8998]" aria-hidden="true" />}
          </button>;
        })}
      </div>
      <p className="mt-2 border-l-2 border-[#9bb6be] pl-2 text-site-meta leading-relaxed text-[#73858e]">{isVi ? "Đây là slot điều phối trong mô hình UI, không phải số lượng GPU, LLM hoặc cam kết năng lực hệ thống." : "These are UI orchestration slots, not a GPU/LLM count or a real system capacity claim."}</p>
    </div>
  </section>;
}

function CandidateBranch({
  locale,
  label,
  branch,
  state,
  ready,
}: {
  locale: "vi" | "en";
  label: string;
  branch: "semantic" | "keyword";
  state: RequestRuntime;
  ready: boolean;
}) {
  const isVi = locale === "vi";
  const docs = state[branch];
  const style = branch === "semantic" ? "border-[#b8d3e1] bg-[#f5fafc] text-[#426e91]" : "border-[#c7d9c8] bg-[#f6faf6] text-[#527653]";
  return <div data-retrieval-branch={branch} data-branch-ready={ready} className={`min-w-0 border p-2 ${style}`}>
    <div className="flex items-center justify-between gap-2 border-b border-current/15 pb-1.5">
      <h6 className="font-mono text-site-meta font-extrabold uppercase">{label}</h6>
      <span className="font-mono text-site-meta">{ready ? (isVi ? `${docs.length} kết quả` : `${docs.length} hits`) : (isVi ? "đang tìm" : "searching")}</span>
    </div>
    {ready ? <ol className="mt-1.5 space-y-1">
      {docs.map((candidate, index) => <li key={candidate.chunkId} className="flex items-center gap-1.5 text-site-meta">
        <span className="grid h-4 w-4 shrink-0 place-items-center border border-current/25 bg-white font-mono text-site-micro font-bold">{candidate.rank}</span>
        <span className="min-w-0 flex-1 truncate font-mono font-bold">{candidate.docId}</span>
        <span className="shrink-0 text-site-micro uppercase">{index === 0 && candidate.rank === 1 ? (isVi ? "khớp" : "match") : ""}</span>
      </li>)}
      {!docs.length && <li className="py-1 text-site-meta">{isVi ? "Không có kết quả từ khóa" : "No keyword hits"}</li>}
    </ol> : <div className="mt-2 flex min-h-6 items-center gap-1.5 text-site-meta"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />{isVi ? "Candidate sẽ xuất hiện theo mốc mô phỏng" : "Candidates appear at their scheduled event"}</div>}
  </div>;
}

function answerText(locale: "vi" | "en", text: LocaleText) {
  return text[locale];
}

export function EvidenceResponsePanel({
  locale,
  definition,
  request,
  selected,
  onInspect,
}: {
  locale: "vi" | "en";
  definition: RequestDefinition;
  request: RequestRuntime;
  selected: boolean;
  onInspect: (document: DemoDocument, trigger?: HTMLElement) => void;
}) {
  const isVi = locale === "vi";
  const semanticReady = request.semanticReady;
  const keywordReady = request.keywordReady;
  const canShowRag = definition.route !== "analytics";
  const selectedChunks = new Set(request.selectedChunkIds);
  const rerankReason = (reason: string) => {
    const values: Record<string, LocaleText> = {
      direct_evidence: { vi: "bằng chứng trực tiếp", en: "direct evidence" },
      related_only: { vi: "liên quan, chưa đủ trả lời", en: "related, not sufficient" },
      irrelevant: { vi: "không liên quan", en: "not relevant" },
      irrelevant_to_bonus: { vi: "không trả lời nội dung thưởng", en: "does not answer the bonus question" },
    };
    return values[reason]?.[locale] ?? reason;
  };

  return <section aria-labelledby="evidence-response-title" data-response-request={request.id} className="min-w-0 border border-[#cddde4] bg-white">
    <header className="border-b border-[#dbe6ea] px-3 py-3 sm:px-4">
      <p className="font-mono text-site-meta font-bold uppercase tracking-[.12em] text-[#6a7f8c]">03 / {isVi ? "BẰNG CHỨNG & PHẢN HỒI" : "EVIDENCE & RESPONSE"}</p>
      <h4 id="evidence-response-title" className="mt-1 flex items-center gap-2 text-site-copy font-extrabold text-[#173a54] sm:text-site-copy-lg"><FileCheck2 className="h-4 w-4 text-[#087e89]" aria-hidden="true" />{isVi ? "Trả lời có kiểm chứng" : "Verified response"}</h4>
      <p className="mt-1 text-site-copy-sm leading-relaxed text-[#687d89]">{isVi ? "Hai nhánh tìm kiếm được hợp nhất bằng RRF; điểm thứ hạng không phải xác suất đúng." : "Two search branches merge with RRF; rank scores are not answer probabilities."}</p>
    </header>

    {canShowRag ? <div className="px-3 pt-3 sm:px-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h5 className="font-mono text-site-meta font-bold uppercase tracking-[.08em] text-[#536b7d]">{isVi ? "TRUY XUẤT SONG SONG" : "PARALLEL RETRIEVAL"} · {request.id}</h5>
        <span className="font-mono text-site-meta text-[#748892]">{isVi ? "cùng requestId" : "same requestId"}</span>
      </div>
      <div className="grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
        <CandidateBranch locale={locale} label={isVi ? "NGỮ NGHĨA / VECTOR" : "SEMANTIC / VECTOR"} branch="semantic" state={request} ready={semanticReady} />
        <CandidateBranch locale={locale} label="TỪ KHÓA / BM25" branch="keyword" state={request} ready={keywordReady} />
      </div>

      <div className="mt-2 border border-[#d6e2e7] bg-[#f8fbfc] p-2">
        <div className="flex flex-wrap items-center justify-between gap-1 border-b border-[#e2eaed] pb-1.5">
          <span className="font-mono text-site-meta font-bold text-[#294b61]">{request.rerankReady ? `RRF → ${isVi ? "XẾP HẠNG LẠI" : "RERANK"}` : request.fused.length ? (isVi ? "ỨNG VIÊN SAU RRF" : "RRF CANDIDATES") : (isVi ? "HỢP NHẤT RRF → RERANK" : "RRF FUSION → RERANK")}</span>
          <span className="font-mono text-site-micro text-[#748892]">Σ 1/(60 + rank) · {isVi ? "không phải confidence" : "not confidence"}</span>
        </div>
        {request.fused.length ? <ol className="mt-1.5 space-y-1">
          {(request.rerankReady ? request.reranked : request.fused.map((candidate, index) => ({ ...candidate, position: index + 1, reason: null }))).map((candidate) => <li key={candidate.chunkId} className={`flex min-h-8 items-center gap-2 border px-2 py-1 ${selectedChunks.has(candidate.chunkId) ? "border-[#86b79a] bg-[#f0f7f2]" : "border-[#e2e9ec] bg-white"}`}>
            <span className="grid h-5 w-5 shrink-0 place-items-center border border-[#cddce1] font-mono text-site-meta font-bold text-[#526b7d]">{candidate.position}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-mono text-site-meta font-bold text-[#24475c]">{candidate.docId}</span>
              <span className="block text-site-meta text-[#6e828c]">{candidate.reason ? rerankReason(candidate.reason) : (isVi ? "Thứ hạng RRF · chờ rerank" : "RRF position · rerank pending")}</span>
            </span>
            <span className="shrink-0 font-mono text-site-meta text-[#6e828c]">{candidate.score.toFixed(4)}</span>
            {selectedChunks.has(candidate.chunkId) && <Check className="h-3.5 w-3.5 shrink-0 text-[#37825e]" aria-label={isVi ? "Đã chọn" : "Selected"} />}
          </li>)}
        </ol> : <p className="py-2 text-site-meta leading-relaxed text-[#71848e]">{isVi ? "Kết quả hợp nhất sẽ xuất hiện khi cả semantic và BM25 hoàn tất giai đoạn tìm kiếm." : "Merged results appear after semantic and BM25 complete their search stage."}</p>}
      </div>

      <div className="mt-2 border-l-2 border-[#087e89] bg-[#f4f9fa] px-2.5 py-2.5" data-evidence-state={request.selectedChunkIds.length ? "selected" : definition.route === "abstain" && request.phaseId === "return" ? "insufficient" : "pending"}>
        <div className="flex items-center justify-between gap-2">
          <h5 className="font-mono text-site-meta font-bold uppercase tracking-[.07em] text-[#294b61]">{isVi ? "NGỮ CẢNH ĐƯỢC CHỌN" : "SELECTED EVIDENCE"}</h5>
          {request.selectedChunkIds.length > 0 && <span className="inline-flex items-center gap-1 font-mono text-site-meta font-bold text-[#347651]"><ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />TOP‑{definition.retrieval?.topKLimit ?? 1}</span>}
        </div>
        {request.selectedChunkIds.length ? request.selectedChunkIds.map((chunkId) => {
          const document = getDocument(chunkId.split("#")[0]);
          if (!document) return null;
          return <div key={chunkId} className="mt-2">
            <p className="text-site-copy-sm font-bold text-[#173a54]">{document.title[locale]}</p>
            <p className="mt-1 text-site-copy-sm leading-[1.55] text-[#405f72]">{document.excerpt[locale]}</p>
            <button type="button" onClick={(event) => onInspect(document, event.currentTarget)} className="mt-2 inline-flex min-h-8 items-center gap-1.5 border border-[#b9d0d6] bg-white px-2 font-mono text-site-meta font-bold text-[#31596b] hover:border-[#087e89] hover:text-[#075f68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89]">{document.id} · v{document.version} · {isVi ? "tr." : "p."}{document.page} §{document.section}<ArrowUpRight className="h-3 w-3" aria-hidden="true" /></button>
          </div>;
        }) : <p className="mt-1.5 text-site-copy-sm leading-relaxed text-[#536b7d]">{definition.route === "abstain" && request.phaseId ? (isVi ? "Tài liệu HR nói về nghỉ phép, không trả lời câu hỏi tiền thưởng. Không đủ bằng chứng; nhánh tổng hợp được bỏ qua." : "The HR leave record does not answer the bonus question. Evidence is insufficient, so synthesis is skipped.") : (isVi ? "Đang chờ bước chọn ngữ cảnh có căn cứ." : "Waiting for the evidence selection gate.")}</p>}
      </div>
    </div> : <StructuredAnalytics locale={locale} definition={definition} request={request} />}

    <div className="mt-3 border-t border-[#dce7eb] bg-[#fbfcfc] px-3 py-3 sm:px-4" data-flow-verification={request.verified ? "verified" : request.phaseId?.startsWith("verify") ? "checking" : "pending"}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h5 className="flex items-center gap-1.5 font-mono text-site-meta font-bold uppercase tracking-[.08em] text-[#536b7d]"><ShieldCheck className={`h-4 w-4 ${request.verified ? "text-[#37825e]" : "text-[#84959c]"}`} aria-hidden="true" />{isVi ? "KIỂM CHỨNG & ĐỊNH TUYẾN" : "VERIFICATION & ROUTING"}</h5>
        <span className={`border px-2 py-1 font-mono text-site-meta font-bold ${request.response?.kind === "abstained" ? "border-[#e2c18d] bg-[#fcf5e9] text-[#94611e]" : request.verified ? "border-[#c4ddcd] bg-[#f1f8f3] text-[#327552]" : "border-[#d8e3e7] bg-white text-[#6c808a]"}`}>{request.response?.kind === "abstained" ? (isVi ? "ĐÃ KIỂM CHỨNG TỪ CHỐI" : "ABSTENTION VERIFIED") : request.verified ? (isVi ? "NGUỒN ĐÃ ĐỐI CHIẾU" : "SOURCE VERIFIED") : (isVi ? "ĐANG CHỜ" : "PENDING")}</span>
      </div>
      <p className="mt-1.5 text-site-meta leading-relaxed text-[#6b7e88]">{isVi ? `Đích trả lời: ${definition.role[locale]} · ${definition.requesterId} · ${definition.id}` : `Response destination: ${definition.role[locale]} · ${definition.requesterId} · ${definition.id}`}</p>

      {request.response ? <div className={`mt-2 border p-3 ${request.response.kind === "abstained" ? "border-[#e2c18e] bg-[#fcf7ed]" : "border-[#bed8c8] bg-[#f2f8f4]"}`}>
        <p className="flex items-center gap-2 font-mono text-site-meta font-bold uppercase tracking-[.06em] text-[#365f4d]">
          {request.response.kind === "abstained" ? <CircleAlert className="h-4 w-4 text-[#ae7629]" aria-hidden="true" /> : <Check className="h-4 w-4 text-[#37825e]" aria-hidden="true" />}
          {request.response.kind === "abstained" ? (isVi ? "TỪ CHỐI SUY ĐOÁN" : "ABSTAINED" ) : (isVi ? "ĐÃ TRẢ VỀ ĐÚNG NGƯỜI GỬI" : "DELIVERED TO ORIGINAL REQUESTER")}
        </p>
        <p className="mt-2 text-site-copy leading-[1.6] text-[#294b61]">{answerText(locale, request.response.text)}</p>
        {request.response.citations.length > 0 && <div className="mt-2 flex flex-wrap gap-1.5">
          {request.response.citations.map((id) => {
            const document = getDocument(id);
            if (!document) return null;
            return <button key={id} type="button" onClick={(event) => onInspect(document, event.currentTarget)} className="inline-flex min-h-8 items-center gap-1.5 border border-[#b9d2c2] bg-white px-2 font-mono text-site-meta font-bold text-[#315a45] hover:border-[#37825e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89]">{id} · v{document.version} · {isVi ? "tr." : "p."}{document.page} §{document.section}<ArrowUpRight className="h-3 w-3" aria-hidden="true" /></button>;
          })}
        </div>}
        {request.response.kind === "abstained" && <p className="mt-2 font-mono text-site-meta text-[#8e6b38]">{isVi ? "Không trích dẫn hồ sơ chỉ liên quan; không có câu trả lời được bịa ra." : "The merely related record is not cited; no answer is fabricated."}</p>}
      </div> : <div className="mt-2 flex min-h-14 items-center gap-2 border border-dashed border-[#d3e0e4] bg-white px-3 py-2 text-site-copy-sm leading-relaxed text-[#73858e]">
        <ArrowDown className="h-4 w-4 shrink-0 text-[#78909c]" aria-hidden="true" />
        {isVi ? "Câu trả lời sẽ được giữ tại R" + definition.id.slice(1) + " sau khi kiểm chứng và định tuyến." : `The answer will stay with ${definition.id} after verification and routing.`}
      </div>}
      <div className="mt-2 flex items-center gap-1.5 font-mono text-site-meta text-[#71848e]"><UserRound className="h-3.5 w-3.5 text-[#37825e]" aria-hidden="true" />{isVi ? `Người nhận: ${definition.requesterId} · requestId giữ nguyên ${definition.id}` : `Recipient: ${definition.requesterId} · requestId remains ${definition.id}`}</div>
    </div>
    {!selected && <p className="sr-only">{isVi ? "Đang xem chi tiết yêu cầu khác." : "Another request is selected."}</p>}
  </section>;
}

export function StructuredAnalytics({ locale, definition, request }: { locale: "vi" | "en"; definition: RequestDefinition; request: RequestRuntime }) {
  const isVi = locale === "vi";
  const sourceRows = request.response?.analytics?.rows;
  const computed = request.metricsRowsReady || request.metricsSummaryReady || request.response ? getAnalyticsResult(definition) : null;
  const rows = sourceRows ?? computed?.rows ?? [];
  const calculated = request.metricsSummaryReady || Boolean(request.response);
  const totals = calculated ? (request.response?.analytics?.totals ?? computed?.totals ?? null) : null;
  return <div className="px-3 pt-3 sm:px-4" data-analytics-lane={definition.id}>
    <div className="border border-[#cbdce3] bg-[#f7fafb] p-3">
      <div className="flex items-start justify-between gap-3">
        <div><p className="font-mono text-site-meta font-bold uppercase tracking-[.08em] text-[#476d96]">{isVi ? "NHÁNH PHÂN TÍCH CÓ CẤU TRÚC" : "STRUCTURED ANALYTICS BRANCH"}</p><h5 className="mt-1 text-site-copy font-extrabold text-[#173a54]">Q2 · 2026</h5></div>
        <span className="inline-flex items-center gap-1 border border-[#d2e0e6] bg-white px-2 py-1 font-mono text-site-meta font-bold text-[#536b7d]"><Database className="h-3 w-3" aria-hidden="true" />{isVi ? "DỮ LIỆU GIẢ LẬP" : "SYNTHETIC DATA"}</span>
      </div>
      <p className="mt-1 text-site-meta text-[#687d89]">sales-monthly.csv · {isVi ? "triệu VND" : "VND million"} · Apr–Jun</p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full border-collapse text-left font-mono text-site-meta">
          <caption className="sr-only">{isVi ? "Doanh thu, giá vốn và lợi nhuận gộp theo tháng" : "Monthly revenue, cost of goods, and gross profit"}</caption>
          <thead><tr className="border-y border-[#d7e3e8] bg-white text-site-meta text-[#657b87]"><th className="px-1.5 py-1.5">{isVi ? "THÁNG" : "MONTH"}</th><th className="px-1.5 py-1.5 text-right">{isVi ? "DOANH THU" : "REVENUE"}</th><th className="px-1.5 py-1.5 text-right">COGS</th><th className="px-1.5 py-1.5 text-right">GP</th></tr></thead>
          <tbody>{rows.length ? rows.map((row) => <tr key={row.month} className="border-b border-[#e4ecef]"><th scope="row" className="px-1.5 py-1.5 font-semibold text-[#526b7d]">{row.month.slice(5)}</th><td className="px-1.5 py-1.5 text-right text-[#294b61]">{row.revenue.toLocaleString("en-US")}</td><td className="px-1.5 py-1.5 text-right text-[#294b61]">{row.cogs.toLocaleString("en-US")}</td><td className="px-1.5 py-1.5 text-right text-[#294b61]">{row.grossProfit == null ? "—" : row.grossProfit.toLocaleString("en-US")}</td></tr>) : <tr><td colSpan={4} className="px-2 py-4 text-center text-site-copy-sm leading-relaxed text-[#71848e]">{isVi ? "Bảng Q2 sẽ hiển thị sau khi worker bắt đầu truy vấn số liệu." : "Q2 rows appear when the worker starts the metrics query."}</td></tr>}</tbody>
          {totals && <tfoot><tr className="bg-[#eef5f6] font-bold text-[#173a54]"><th scope="row" className="px-1.5 py-2">{isVi ? "TỔNG Q2" : "Q2 TOTAL"}</th><td className="px-1.5 py-2 text-right">{totals.revenue.toLocaleString("en-US")}</td><td className="px-1.5 py-2 text-right">{totals.cogs.toLocaleString("en-US")}</td><td className="px-1.5 py-2 text-right">{totals.grossProfit.toLocaleString("en-US")}</td></tr></tfoot>}
        </table>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="border border-[#d8e4e8] bg-white px-2 py-2"><span className="block font-mono text-site-meta text-[#6e828c]">{isVi ? "LỢI NHUẬN GỘP" : "GROSS PROFIT"}</span><strong className="mt-0.5 block font-mono text-site-copy-lg text-[#173a54]">{totals ? totals.grossProfit.toLocaleString("en-US") : "—"}{totals && <small className="ml-1 text-site-meta font-normal">{isVi ? "triệu VND" : "VND m"}</small>}</strong></div>
        <div className="border border-[#d8e4e8] bg-white px-2 py-2"><span className="block font-mono text-site-meta text-[#6e828c]">{isVi ? "BIÊN LỢI NHUẬN" : "GROSS MARGIN"}</span><strong className="mt-0.5 block font-mono text-site-copy-lg text-[#173a54]">{totals ? `${totals.grossMargin}%` : "—"}</strong></div>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-site-meta leading-relaxed text-[#617681]"><Layers3 className="h-3.5 w-3.5 shrink-0 text-[#476d96]" aria-hidden="true" />{isVi ? "Tính từ bản ghi theo tháng; không chạy SQL và không đọc kho tài liệu." : "Calculated from monthly fixture rows; no SQL execution and no document retrieval."}</p>
    </div>
  </div>;
}

export function EventTrace({ locale, snapshot }: { locale: "vi" | "en"; snapshot: SimulationSnapshot }) {
  const isVi = locale === "vi";
  const labels: Record<string, LocaleText> = {
    submit: { vi: "Gửi request", en: "Request submitted" },
    enqueue: { vi: "Vào FIFO", en: "Enqueued" },
    dispatch: { vi: "Worker nhận request", en: "Worker admitted request" },
    phase: { vi: "Chuyển bước", en: "Stage transition" },
    semantic_ready: { vi: "Ngữ nghĩa hoàn tất", en: "Semantic branch ready" },
    keyword_ready: { vi: "Từ khóa hoàn tất", en: "Keyword branch ready" },
    fusion: { vi: "Hợp nhất RRF", en: "RRF fusion" },
    rerank_ready: { vi: "Rerank hoàn tất", en: "Rerank complete" },
    evidence: { vi: "Chọn bằng chứng", en: "Evidence selected" },
    metrics_rows_ready: { vi: "Truy vấn số liệu hoàn tất", en: "Metrics query complete" },
    metrics_summary_ready: { vi: "Tổng hợp số liệu hoàn tất", en: "Metrics summary complete" },
    verification: { vi: "Kiểm chứng", en: "Verification" },
    deliver: { vi: "Trả về người gửi", en: "Delivered to requester" },
  };
  return <details className="border border-[#d3e0e5] bg-white">
    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-3 py-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89] sm:px-4">
      <span className="flex items-center gap-2"><Activity className="h-4 w-4 text-[#087e89]" aria-hidden="true" /><strong className="text-site-copy-sm font-extrabold text-[#173a54]">{isVi ? "Nhật ký sự kiện mô phỏng" : "Simulation event trace"}</strong><span className="font-mono text-site-meta text-[#71848e]">{snapshot.processedEvents} / {simulationSchedule.events.length}</span></span>
      <span className="font-mono text-site-meta uppercase tracking-[.06em] text-[#617987]">{isVi ? "MỞ NHẬT KÝ" : "OPEN TRACE"}</span>
    </summary>
    <ol className="max-h-64 space-y-1 overflow-y-auto border-t border-[#e1e9ec] p-3 sm:p-4" aria-label={isVi ? "Sự kiện gần nhất" : "Recent simulation events"}>
      {[...snapshot.recentEvents].reverse().map((event, index) => <li key={`${event.requestId}-${event.type}-${event.atMs}-${index}`} className="grid grid-cols-[54px_42px_minmax(0,1fr)] items-baseline gap-2 border-b border-[#edf1f2] py-1.5 font-mono text-site-meta last:border-b-0">
        <time className="text-[#71848e]">{(event.atMs / 1000).toFixed(2)}s</time><strong className="text-[#087e89]">{event.requestId}</strong><span className="min-w-0 truncate text-[#405f72]">{labels[event.type]?.[locale] ?? event.type}{event.phaseId ? ` · ${event.phaseId}` : ""}</span>
      </li>)}
      {!snapshot.recentEvents.length && <li className="text-site-copy-sm text-[#71848e]">{isVi ? "Nhật ký sẽ xuất hiện khi mô phỏng bắt đầu." : "Events appear when the simulation begins."}</li>}
    </ol>
  </details>;
}
