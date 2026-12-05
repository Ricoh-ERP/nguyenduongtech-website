"use client";

import type { SimulationSnapshot } from "./types";
import type { RequestDefinition } from "./types";
import { REQUEST_COLORS } from "./engine.mjs";
import styles from "./request-flow.module.css";

const nodeBase = "fill-white stroke-[#b7ccd5] stroke-[1.2]";

function MotionPaths({ requests }: { requests: RequestDefinition[] }) {
  return <g data-flow-motion-paths="true" aria-hidden="true">
    {requests.map((request, index) => {
      const y = 83 + index * 11;
      return <path key={request.id} data-flow-ingress-path={request.id} d={`M 20 ${y} C 48 ${y} 48 100 78 100 H 216`} className="fill-none stroke-transparent" />;
    })}
    <path data-flow-process-path="rag" d="M 216 100 H 360 H 500 L 625 60 H 748 H 840 V 182 H 880 V 256" className="fill-none stroke-transparent" />
    <path data-flow-process-path="analytics" d="M 216 100 H 360 V 184 H 498 H 640 V 256 H 880" className="fill-none stroke-transparent" />
    <path data-flow-process-path="abstain" d="M 216 100 H 360 H 500 L 625 140 H 748 V 184 H 790 H 840 V 182 H 880 V 256" className="fill-none stroke-transparent" />
    <path data-flow-return-path="true" d="M 880 256 H 815 V 287 H 42 V 112 H 20" className="fill-none stroke-transparent" />
    <path data-flow-branch-path="semantic" d="M 548 100 L 625 60 H 748" className="fill-none stroke-transparent" />
    <path data-flow-branch-path="keyword" d="M 548 100 L 625 140 H 748 V 100" className="fill-none stroke-transparent" />
    {requests.map((request, index) => {
      const color = REQUEST_COLORS[index];
      return <g key={`tokens-${request.id}`}>
        <circle data-flow-token={request.id} r="6" fill={color} stroke="white" strokeWidth="2" opacity="0" />
        {request.route === "rag" || request.route === "abstain" ? <>
          <circle data-flow-branch-token={`${request.id}-semantic`} r="4.5" fill={color} stroke="white" strokeWidth="1.5" opacity="0" />
          <circle data-flow-branch-token={`${request.id}-keyword`} r="4.5" fill={color} stroke="white" strokeWidth="1.5" opacity="0" />
        </> : null}
      </g>;
    })}
  </g>;
}

export default function ActivityMap({
  locale,
  snapshot,
  selectedRequestId,
  requestDefinitions,
}: {
  locale: "vi" | "en";
  snapshot: SimulationSnapshot;
  selectedRequestId: string;
  requestDefinitions: RequestDefinition[];
}) {
  const isVi = locale === "vi";
  const selected = snapshot.requests[selectedRequestId];
  const stage = selected?.phaseId ?? "";
  const activeNode = (node: string) => {
    if (["intent_acl"].includes(stage)) return node === "gateway" || node === "queue";
    if (stage === "parallel_retrieval") return ["index", "semantic", "keyword"].includes(node);
    if (["fusion", "rerank"].includes(stage)) return node === "fusion";
    if (stage === "context_gate") return node === "evidence";
    if (stage === "synthesis") return node === "synthesis";
    if (["verify", "verify_abstention"].includes(stage)) return node === "verify";
    if (["metrics_query", "summarize"].includes(stage)) return node === "analytics";
    if (stage === "insufficient_evidence") return node === "abstain";
    if (stage === "return") return node === "return";
    return false;
  };
  const tabletSteps = [
    { id: "gateway", no: "01", title: isVi ? "API Gateway" : "API Gateway", detail: isVi ? "Nhận · ACK · định danh requestId" : "Ingress · ACK · preserve requestId", active: activeNode("gateway") },
    { id: "dispatch", no: "02", title: isVi ? "FIFO · 2 worker" : "FIFO · 2 workers", detail: isVi ? `${snapshot.queue.length} đang chờ · ${snapshot.workers.filter((worker) => worker.requestId).length} đang chạy` : `${snapshot.queue.length} waiting · ${snapshot.workers.filter((worker) => worker.requestId).length} processing`, active: activeNode("queue") || activeNode("workers") },
    { id: "retrieval", no: "03", title: isVi ? "Chỉ mục · song song" : "Index · parallel search", detail: isVi ? "Semantic + từ khóa / BM25" : "Semantic + keyword / BM25", active: activeNode("index") || activeNode("semantic") || activeNode("keyword") },
    { id: "decision", no: "04", title: isVi ? "Bằng chứng hoặc số liệu" : "Evidence or metrics", detail: isVi ? "RRF · chọn nguồn · nhánh Q2 riêng" : "RRF · select source · separate Q2 path", active: activeNode("fusion") || activeNode("evidence") || activeNode("analytics") || activeNode("abstain") },
    { id: "return", no: "05", title: isVi ? "Kiểm chứng · trả lời" : "Verify · respond", detail: isVi ? "Định tuyến về đúng requesterId" : "Route back to the original requesterId", active: activeNode("verify") || activeNode("return") },
  ];
  const node = (id: string, x: number, y: number, width: number, title: string, subtitle: string, active = false, tone: "teal" | "amber" | "green" | "navy" = "navy") => {
    const stroke = tone === "teal" ? "#087e89" : tone === "amber" ? "#b8752d" : tone === "green" ? "#37825e" : "#526f85";
    return <g key={id} data-flow-node={id} data-flow-active={active || undefined}>
      <rect x={x} y={y} width={width} height="40" rx="2" className={nodeBase} stroke={active ? stroke : undefined} strokeWidth={active ? 2.5 : undefined} fill={active ? "#f0f7f7" : undefined} />
      <rect x={x} y={y} width="3" height="40" fill={stroke} opacity={active ? 1 : 0.46} />
      <text x={x + 12} y={y + 16} fill="#173a54" fontSize="9.6" fontWeight="750" letterSpacing=".3">{title}</text>
      <text x={x + 12} y={y + 29} fill="#657b88" fontSize="8.3" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{subtitle}</text>
      {active && <circle cx={x + width - 9} cy={y + 9} r="3" fill={stroke} />}
    </g>;
  };

  return (
    <div className="border border-[#cbdce3] bg-[#f8fbfc]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dbe6ea] px-3 py-2.5 sm:px-4">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.12em] text-[#6a7f8c]">{isVi ? "SƠ ĐỒ VẬN HÀNH" : "OPERATIONS FLOW"} / 01</p>
          <h4 className="mt-0.5 text-[13px] font-extrabold text-[#173a54] sm:text-[14px]">{isVi ? "Một requestId · luồng xử lý có nhánh · trả đúng người" : "One requestId · branched processing · routed to its origin"}</h4>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9px] font-bold text-[#637b88]">
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 bg-[#087e89]" />{isVi ? "YÊU CẦU" : "REQUEST"}</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 border-t-2 border-dashed border-[#5485a0]" />{isVi ? "TRUY XUẤT SONG SONG" : "PARALLEL SEARCH"}</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 bg-[#37825e]" />{isVi ? "PHẢN HỒI" : "RESPONSE"}</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 bg-[#b8752d]" />{isVi ? "TỪ CHỐI SUY ĐOÁN" : "ABSTENTION"}</span>
        </div>
      </div>
      <ol className={styles.flowMapTablet} aria-label={isVi ? "Các nhóm xử lý trên máy tính bảng" : "Tablet processing groups"}>
        {tabletSteps.map((step) => <li key={step.id} data-flow-tablet-step={step.id} data-flow-active={step.active || undefined} className={`min-w-0 border-l-[3px] px-3 py-3 ${step.active ? "border-[#087e89] bg-[#eef6f7]" : "border-[#c6d8de] bg-white"}`}>
          <span className="flex items-start gap-2.5">
            <span className="grid h-7 w-7 shrink-0 place-items-center border border-[#c6d8de] bg-white font-mono text-[11px] font-bold text-[#087e89]">{step.no}</span>
            <span className="min-w-0"><strong className="block text-[13px] font-extrabold text-[#173a54]">{step.title}</strong><span className="mt-1 block text-[12px] leading-snug text-[#5b7380]">{step.detail}</span></span>
          </span>
        </li>)}
      </ol>
      <div className={styles.flowMapDesktop}>
        <svg data-flow-activity-map viewBox="0 0 1000 320" role="img" aria-label={isVi ? "Yêu cầu đi từ người dùng tới API Gateway, hàng đợi và worker; RAG tìm song song trong kho rồi chọn bằng chứng, số liệu đi qua nhánh tính riêng, câu trả lời được kiểm chứng và quay về đúng người." : "Requests pass from user through API Gateway, queue and worker; RAG searches the index in parallel and selects evidence, metrics use a separate calculation branch, and verified responses return to their original requester."} className="block h-auto w-full">
          <defs>
            <marker id="request-flow-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7z" fill="#6b8998" /></marker>
            <marker id="request-flow-return-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7z" fill="#37825e" /></marker>
            <marker id="request-flow-amber-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7z" fill="#b8752d" /></marker>
          </defs>
          <g aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 100 H76 M116 100 H204 M244 100 H344 M384 100 H484 M524 100 L624 60 H744 M524 100 L624 140 H744 V100 M784 100 H834 M874 100 V176 M744 100 V176 M704 196 H834 M520 176 H634 V256 H834 M874 196 V236 H894" stroke="#91aab5" strokeWidth="1.8" markerEnd="url(#request-flow-arrow)" />
            <path d="M874 176 H762 V196" stroke="#b8752d" strokeWidth="1.8" strokeDasharray="4 4" markerEnd="url(#request-flow-amber-arrow)" />
            <path d="M834 256 H800 V288 H42 V116" stroke="#67a781" strokeWidth="2" markerEnd="url(#request-flow-return-arrow)" />
            <path d="M548 100 L625 60 H748 M548 100 L625 140 H748" stroke="#5b8ea3" strokeWidth="1.7" strokeDasharray="4 4" markerEnd="url(#request-flow-arrow)" />
          </g>
          <text x="21" y="82" fill="#667e8b" fontSize="8.5" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">R01 · R02 · R03 · R04</text>
          {node("gateway", 76, 80, 112, isVi ? "API GATEWAY" : "API GATEWAY", isVi ? "nhận · ACK" : "ingress · ACK", activeNode("gateway"), "teal")}
          {node("queue", 204, 80, 112, isVi ? "HÀNG ĐỢI FIFO" : "FIFO QUEUE", isVi ? `${snapshot.queue.length} đang chờ` : `${snapshot.queue.length} waiting`, activeNode("queue"), "navy")}
          {node("workers", 344, 80, 112, isVi ? "2 WORKER SLOT" : "2 WORKER SLOTS", `${snapshot.workers.filter((worker) => worker.requestId).length} / ${snapshot.workers.length} active`, snapshot.workers.some((worker) => worker.requestId === selectedRequestId), "teal")}
          {node("index", 484, 80, 112, isVi ? "KHO CHỈ MỤC" : "INDEX LOOKUP", isVi ? "24 hồ sơ mẫu" : "24 sample records", activeNode("index"), "teal")}
          {node("semantic", 624, 40, 124, isVi ? "NGỮ NGHĨA" : "SEMANTIC SEARCH", isVi ? "vector · song song" : "vector · parallel", activeNode("semantic"), "teal")}
          {node("keyword", 624, 120, 124, isVi ? "TỪ KHÓA" : "KEYWORD SEARCH", "BM25 · parallel", activeNode("keyword"), "teal")}
          {node("fusion", 744, 80, 112, "RRF · RERANK", isVi ? "hợp nhất · xếp hạng" : "merge · rerank", activeNode("fusion"), "teal")}
          {node("evidence", 834, 80, 124, isVi ? "CHỌN BẰNG CHỨNG" : "EVIDENCE GATE", isVi ? "top-k · căn cứ" : "top-k · grounded", activeNode("evidence"), "teal")}
          {node("analytics", 464, 176, 124, isVi ? "CHỈ SỐ Q2" : "Q2 METRICS", isVi ? "đường tính riêng" : "separate calculation", activeNode("analytics"), "navy")}
          {node("abstain", 704, 176, 112, isVi ? "THIẾU CĂN CỨ" : "NO EVIDENCE", isVi ? "không tổng hợp" : "skip synthesis", activeNode("abstain"), "amber")}
          {node("synthesis", 834, 176, 124, isVi ? "TỔNG HỢP" : "SYNTHESIS", isVi ? "từ nguồn đã chọn" : "from selected source", activeNode("synthesis"), "teal")}
          {node("verify", 834, 236, 124, isVi ? "KIỂM CHỨNG" : "VERIFY", isVi ? "nguồn · phép tính" : "source · calculation", activeNode("verify"), "green")}
          <g data-flow-node="return" data-flow-active={activeNode("return") || undefined}>
            <rect x="464" y="268" width="124" height="40" rx="2" className={nodeBase} stroke={activeNode("return") ? "#37825e" : undefined} strokeWidth={activeNode("return") ? 2.5 : undefined} />
            <rect x="464" y="268" width="3" height="40" fill="#37825e" />
            <text x="476" y="284" fill="#173a54" fontSize="9.6" fontWeight="750">{isVi ? "ĐỊNH TUYẾN TRẢ LỜI" : "RESPONSE ROUTER"}</text>
            <text x="476" y="297" fill="#657b88" fontSize="8.3" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">requestId → requesterId</text>
          </g>
          <g aria-hidden="true">
            <circle cx="20" cy="112" r="4" fill="#37825e" />
            <text x="22" y="132" fill="#537467" fontSize="8.4" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{isVi ? "đúng người gửi" : "original requester"}</text>
          </g>
          <MotionPaths requests={requestDefinitions} />
        </svg>
      </div>
      <ol className={styles.flowMapMobile + " list-none space-y-0 px-3 py-3"} aria-label={isVi ? "Các bước xử lý mô phỏng" : "Simulated processing steps"}>
        {[
          ["01", isVi ? "API Gateway nhận yêu cầu" : "API Gateway receives request"],
          ["02", isVi ? "Hàng đợi FIFO cấp worker slot" : "FIFO queue admits a worker slot"],
          ["03", isVi ? "Kho chỉ mục tìm ngữ nghĩa và từ khóa song song" : "Indexed library searches semantic and keyword branches in parallel"],
          ["04", isVi ? "Hợp nhất, chọn bằng chứng hoặc từ chối suy đoán" : "Fuse results, select evidence, or abstain"],
          ["05", isVi ? "Kiểm chứng rồi trả về đúng người gửi" : "Verify and route back to the original requester"],
        ].map(([number, label], index) => <li key={number} className="relative flex min-h-10 items-center gap-3 border-l border-[#b4cbd3] pl-4 last:border-l-transparent">
          <span className="absolute -left-[9px] grid h-4 w-4 place-items-center border border-[#83a9b4] bg-[#f8fbfc] font-mono text-[7px] font-bold text-[#087e89]">{number}</span>
          <span className="text-[12px] font-semibold leading-snug text-[#294b61]">{label}</span>
          {index === 2 && <span className="ml-auto shrink-0 font-mono text-[9px] text-[#66818e]">S + K</span>}
        </li>)}
      </ol>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#e0e9ed] px-3 py-2 font-mono text-[9px] text-[#6a7f8c] sm:px-4">
        <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-[#087e89]" />{isVi ? "Yêu cầu đang xử lý" : "Request in processing"}</span>
        <span>{isVi ? "Tín hiệu mang cùng requestId qua cả hai nhánh; nhánh song song không tạo request mới." : "Both parallel branches keep the same requestId; a branch is not a new request."}</span>
      </div>
    </div>
  );
}
