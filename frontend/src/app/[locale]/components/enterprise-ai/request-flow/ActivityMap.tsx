"use client";

import type { SimulationSnapshot } from "./types";
import type { RequestDefinition } from "./types";
import { REQUEST_COLORS } from "./engine.mjs";
import { FLOW_ANCHORS, FLOW_EDGES, FLOW_NODES, FLOW_VIEWBOX } from "./route-geometry";
import styles from "./request-flow.module.css";
import { useId } from "react";

const nodeBase = "fill-white stroke-[#b7ccd5] stroke-[1.2]";
const edgeTone = { request: "#087e89", search: "#4f8399", analytics: "#607f96", abstention: "#b8752d", response: "#37825e" } as const;
const localizedNodeCopy = {
  vi: {
    gateway: ["API GATEWAY", "nhận · requestId"], queue: ["HÀNG ĐỢI FIFO", ""], workers: ["2 WORKER SLOT", ""],
    index: ["KHO CHỈ MỤC", "24 hồ sơ mô phỏng"], semantic: ["NGỮ NGHĨA", "vector · song song"], keyword: ["TỪ KHÓA", "BM25 · song song"],
    fusion: ["HỢP NHẤT RRF", "gộp thứ hạng"], rerank: ["XẾP HẠNG LẠI", "điểm bằng chứng"], evidence: ["CỔNG BẰNG CHỨNG", "nguồn được chọn"],
    analytics: ["CHỈ SỐ Q2", "truy vấn có cấu trúc"], summary: ["TỔNG HỢP SỐ LIỆU", "đối soát tổng"], abstain: ["TỪ CHỐI SUY ĐOÁN", "không đủ căn cứ"],
    synthesis: ["TỔNG HỢP", "câu trả lời có căn cứ"], verify: ["KIỂM CHỨNG", "nguồn · phép tính"], return: ["ĐỊNH TUYẾN PHẢN HỒI", "requestId → requesterId"],
  },
  en: {
    gateway: ["API GATEWAY", "ingress · requestId"], queue: ["FIFO QUEUE", ""], workers: ["2 WORKERS", ""],
    index: ["INDEX LOOKUP", "24 synthetic records"], semantic: ["SEMANTIC SEARCH", "vector candidates"], keyword: ["KEYWORD SEARCH", "BM25 candidates"],
    fusion: ["RRF FUSION", "rank merge"], rerank: ["RERANK", "evidence score"], evidence: ["EVIDENCE GATE", "selected source"],
    analytics: ["Q2 METRICS", "structured query"], summary: ["SUMMARIZE", "verified totals"], abstain: ["ABSTAIN", "no supported claim"],
    synthesis: ["SYNTHESIS", "grounded answer"], verify: ["VERIFY", "source · arithmetic"], return: ["RESPONSE ROUTER", "requestId → requesterId"],
  },
} as const;

function FlowNodeShape({ id, x, y, width, height, title, subtitle, tone, active }: {
  id: string; x: number; y: number; width: number; height: number; title: string; subtitle: string; tone: string; active: boolean;
}) {
  const stroke = tone === "teal" ? "#087e89" : tone === "amber" ? "#b8752d" : tone === "green" ? "#37825e" : "#526f85";
  return <g data-flow-node={id} data-flow-active={active || undefined}>
    <rect x={x} y={y} width={width} height={height} rx="2" className={nodeBase} stroke={active ? stroke : undefined} strokeWidth={active ? 2.5 : undefined} fill={active ? "#f0f7f7" : undefined} />
    <rect x={x} y={y} width="3" height={height} fill={stroke} opacity={active ? 1 : 0.46} />
    {active && <circle cx={x + width - 9} cy={y + 9} r="3" fill={stroke} />}
    <text x={x + 10} y={y + Math.min(25, height * 0.36)} fill="#173a54" fontSize="9.4" fontWeight="750" letterSpacing=".16">{title}</text>
    <text x={x + 10} y={y + Math.min(42, height * 0.59)} fill="#657b88" fontSize="8.1" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{subtitle}</text>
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
  const markerPrefix = `request-flow-${useId().replaceAll(":", "")}`;
  const initialFork = FLOW_ANCHORS.find((anchor) => anchor.id === "search-fork")!.point;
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
  return (
    <div className="border border-[#cbdce3] bg-[#f8fbfc]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#dbe6ea] px-3 py-2.5 sm:px-4">
        <div>
          <p className="font-mono text-site-meta font-bold uppercase tracking-[.12em] text-[#6a7f8c]">{isVi ? "SƠ ĐỒ VẬN HÀNH" : "OPERATIONS FLOW"} / 01</p>
          <h4 className="mt-0.5 text-site-copy font-extrabold text-[#173a54] sm:text-site-copy">{isVi ? "Một requestId · luồng xử lý có nhánh · trả đúng người" : "One requestId · branched processing · routed to its origin"}</h4>
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-site-meta font-bold text-[#637b88]">
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 bg-[#087e89]" />{isVi ? "YÊU CẦU" : "REQUEST"}</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 border-t-2 border-dashed border-[#5485a0]" />{isVi ? "TRUY XUẤT SONG SONG" : "PARALLEL SEARCH"}</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 bg-[#37825e]" />{isVi ? "PHẢN HỒI" : "RESPONSE"}</span>
          <span className="inline-flex items-center gap-1"><i className="h-2 w-4 bg-[#b8752d]" />{isVi ? "TỪ CHỐI SUY ĐOÁN" : "ABSTENTION"}</span>
        </div>
      </div>
      <ol className={styles.flowMapTablet} aria-label={isVi ? "Các nhóm xử lý trên máy tính bảng" : "Tablet processing groups"}>
        {tabletSteps.map((step) => <li key={step.id} data-flow-tablet-step={step.id} data-flow-active={step.active || undefined} className={`min-w-0 border-l-[3px] px-3 py-3 ${step.active ? "border-[#087e89] bg-[#eef6f7]" : "border-[#c6d8de] bg-white"}`}>
          <span className="flex items-start gap-2.5">
            <span className="grid h-7 w-7 shrink-0 place-items-center border border-[#c6d8de] bg-white font-mono text-site-copy-sm font-bold text-[#087e89]">{step.no}</span>
            <span className="min-w-0"><strong className="block text-site-copy font-extrabold text-[#173a54]">{step.title}</strong><span className="mt-1 block text-site-copy-sm leading-snug text-[#5b7380]">{step.detail}</span></span>
          </span>
        </li>)}
      </ol>
      <div className={styles.flowMapDesktop}>
        <svg data-flow-activity-map viewBox={FLOW_VIEWBOX} role="img" aria-label={isVi ? "Yêu cầu qua cổng API, FIFO và worker; RAG truy xuất song song hoặc dùng nhánh số liệu riêng, sau đó kiểm chứng và phản hồi đúng người gửi." : "Requests pass through API gateway, FIFO and a worker; RAG searches in parallel or uses a separate metrics route, then verifies and replies to the original requester."} className="block h-auto w-full">
          <defs>
            {(["request", "search", "analytics", "abstention", "response"] as const).map((kind) => <marker key={kind} id={`${markerPrefix}-${kind}`} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7z" fill={edgeTone[kind]} /></marker>)}
          </defs>
          <g aria-hidden="true">
            {FLOW_NODES.map((item) => <rect key={`base-${item.id}`} x={item.x} y={item.y} width={item.width} height={item.height} rx="2" fill="#fff" stroke="#b7ccd5" strokeWidth="1.2" />)}
          </g>
          <g data-flow-visible-edges="true" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {FLOW_EDGES.filter((edge) => edge.id !== "response-router-dispatch" && edge.id !== "response-router-output").map((edge) => <path key={edge.id} data-flow-edge-id={edge.id} data-flow-edge-kind={edge.kind} data-flow-from-port={edge.fromPort} data-flow-to-port={edge.toPort} d={edge.d} stroke={edgeTone[edge.kind]} strokeWidth={edge.kind === "response" ? 2.2 : 1.8} strokeDasharray={edge.kind === "search" ? "5 4" : undefined} markerEnd={`url(#${markerPrefix}-${edge.kind})`} opacity=".86" />)}
          </g>
          <g data-flow-visible-anchors="true" aria-hidden="true">
            {FLOW_ANCHORS.filter((anchor) => anchor.id !== "response-router-split").map((anchor) => <circle key={anchor.id} data-flow-anchor-id={anchor.id} data-flow-anchor-owner={anchor.owner} cx={anchor.point.x} cy={anchor.point.y} r={anchor.kind === "requester" ? 4.2 : anchor.kind === "queue" ? 3.2 : 2.8} fill={anchor.kind === "hold" ? "#fff" : anchor.kind === "requester" ? "#37825e" : "#f8fbfc"} stroke={anchor.kind === "requester" ? "#37825e" : anchor.kind === "queue" ? "#526f85" : "#4f8399"} strokeWidth="1.3" />)}
            {requestDefinitions.map((request, index) => <text key={`requester-label-${request.id}`} x="40" y={(FLOW_ANCHORS.find((item) => item.id === `requester-${request.id}`)?.point.y ?? 0) - 6} textAnchor="end" fill={REQUEST_COLORS[index]} fontSize="8" fontWeight="800" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{request.id}</text>)}
            <text x="8" y="105" fill="#537467" fontSize="7.2" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace">{isVi ? "NGƯỜI GỬI" : "REQUESTERS"}</text>
          </g>
          <g data-flow-node-labels="true">
            {FLOW_NODES.map((item) => {
              const active = item.id === "workers"
                ? snapshot.workers.some((worker) => worker.requestId === selectedRequestId)
                : activeNode(item.id);
              const [title, baseSubtitle] = localizedNodeCopy[locale][item.id as keyof typeof localizedNodeCopy["en"]];
              let subtitle: string = baseSubtitle;
              if (item.id === "queue") subtitle = isVi ? `${snapshot.queue.length} đang chờ` : `${snapshot.queue.length} waiting`;
              if (item.id === "workers") subtitle = `${snapshot.workers.filter((worker) => worker.requestId).length} / ${snapshot.workers.length} active`;
              return <FlowNodeShape key={item.id} id={item.id} x={item.x} y={item.y} width={item.width} height={item.height} title={title} subtitle={subtitle} tone={item.tone} active={active} />;
            })}
          </g>
          <g data-flow-router-overlay="true" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {FLOW_EDGES.filter((edge) => edge.id === "response-router-dispatch" || edge.id === "response-router-output").map((edge) => <path key={edge.id} data-flow-edge-id={edge.id} data-flow-edge-kind={edge.kind} data-flow-from-port={edge.fromPort} data-flow-to-port={edge.toPort} d={edge.d} stroke={edgeTone[edge.kind]} strokeWidth="2.2" markerEnd={`url(#${markerPrefix}-${edge.kind})`} opacity=".96" />)}
            {FLOW_ANCHORS.filter((anchor) => anchor.id === "response-router-split").map((anchor) => <circle key={anchor.id} data-flow-anchor-id={anchor.id} data-flow-anchor-owner={anchor.owner} cx={anchor.point.x} cy={anchor.point.y} r="3.2" fill="#fff" stroke="#37825e" strokeWidth="1.4" />)}
          </g>
          <g data-flow-tokens="true" aria-hidden="true">
            {requestDefinitions.map((request, index) => {
              const requester = FLOW_ANCHORS.find((anchor) => anchor.id === `requester-${request.id}`)!.point;
              return <g key={`tokens-${request.id}`}>
                <circle data-flow-token={request.id} data-flow-request-id={request.id} data-flow-token-kind="request" cx={requester.x} cy={requester.y} r="5.8" fill={REQUEST_COLORS[index]} stroke="white" strokeWidth="1.7" opacity="0" />
                {request.route !== "analytics" && <>
                  <circle data-flow-branch-token={`${request.id}-semantic`} data-flow-request-id={request.id} data-flow-token-kind="semantic" cx={initialFork.x} cy={initialFork.y} r="4.5" fill={REQUEST_COLORS[index]} stroke="white" strokeWidth="1.5" opacity="0" />
                  <circle data-flow-branch-token={`${request.id}-keyword`} data-flow-request-id={request.id} data-flow-token-kind="keyword" cx={initialFork.x} cy={initialFork.y} r="4.5" fill={REQUEST_COLORS[index]} stroke="white" strokeWidth="1.5" opacity="0" />
                </>}
              </g>;
            })}
          </g>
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
          <span className="absolute -left-[9px] grid h-4 w-4 place-items-center border border-[#83a9b4] bg-[#f8fbfc] font-mono text-site-micro font-bold text-[#087e89]">{number}</span>
          <span className="text-site-copy-sm font-semibold leading-snug text-[#294b61]">{label}</span>
          {index === 2 && <span className="ml-auto shrink-0 font-mono text-site-meta text-[#66818e]">S + K</span>}
        </li>)}
      </ol>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#e0e9ed] px-3 py-2 font-mono text-site-meta text-[#6a7f8c] sm:px-4">
        <span className="inline-flex items-center gap-1"><i className="h-2 w-2 rounded-full bg-[#087e89]" />{isVi ? "Yêu cầu đang xử lý" : "Request in processing"}</span>
        <span>{isVi ? "Tín hiệu mang cùng requestId qua cả hai nhánh; nhánh song song không tạo request mới." : "Both parallel branches keep the same requestId; a branch is not a new request."}</span>
      </div>
    </div>
  );
}
