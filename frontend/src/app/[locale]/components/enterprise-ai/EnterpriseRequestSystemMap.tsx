"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Activity, Boxes, ChartNoAxesCombined, Check, ClipboardCheck, FileSearch, HardHat, Pause, Play, RotateCcw, Truck, UserRound, Wrench } from "lucide-react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { demoData, getQuestion, type DemoDocument, type LocaleText } from "./demo-data";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger, useGSAP);

type LaneId = "quality" | "analytics" | "weekly" | "leave" | "unknown" | "maintenance" | "safety" | "warehouse" | "traceability" | "handover";
type LaneRoute = "rag" | "analytics" | "abstain";
type StageId = "gateway" | "queue" | "query" | "rag" | "vector" | "keyword" | "retrieval" | "rerank" | "context" | "synthesis" | "verification" | "analytics" | "abstention";
type Lane = {
  id: LaneId;
  role: string;
  question: string;
  answer: string;
  evidence: string;
  sourceDocumentId: string | null;
  route: LaneRoute;
  color: string;
};
type FlowGeometry = { width: number; height: number; paths: Record<string, string>; revision: number };
type TooltipPlacement = "top" | "right" | "bottom" | "left";
type TooltipState = { document: DemoDocument; placement: TooltipPlacement; left: number; top: number } | null;
type WirePoint = { x: number; y: number };
const REQUEST_INTERVAL = 1.5;
const REQUEST_BUBBLE_DURATION = 1.1;
const REQUEST_PACKET_DURATION = .24;
const COMMON_ROUTE_DURATION = .3;
const RETRIEVAL_ROUTE_DURATION = .72;
const ANSWER_ROUTE_DURATION = .26;

const colors = {
  navy: "#173a54",
  muted: "#536b7d",
  teal: "#087e89",
  cyan: "#168eae",
  amber: "#b8752d",
  green: "#31805b",
  gray: "#7b8e99",
  wire: "#b8cbd3",
};

const moneyFormat = (value: number, locale: string) => new Intl.NumberFormat(locale === "vi" ? "vi-VN" : "en-US").format(value);

function getLanes(isVi: boolean): Lane[] {
  const locale = isVi ? "vi" : "en";
  const quarter = demoData.monthly.filter((row) => row.month >= "2026-04" && row.month <= "2026-06");
  const revenue = quarter.reduce((sum, row) => sum + row.revenueA + row.revenueB, 0);
  const cogs = quarter.reduce((sum, row) => sum + row.cogs, 0);
  const grossMargin = Math.round(((revenue - cogs) / revenue) * 100);
  const definitions: Array<{ id: LaneId; questionId: string; role: string; sourceId: string | null; route: LaneRoute; color: string }> = [
    { id: "quality", questionId: "qc", role: isVi ? "Vận hành QA" : "Quality operator", sourceId: "SOP-QC-07-v2", route: "rag", color: colors.amber },
    { id: "analytics", questionId: "analytics", role: isVi ? "Quản lý nhà máy" : "Plant manager", sourceId: null, route: "analytics", color: colors.cyan },
    { id: "unknown", questionId: "unknown", role: isVi ? "Nhân viên" : "Employee", sourceId: null, route: "abstain", color: colors.gray },
  ];

  return definitions.map((definition) => {
    if (definition.id === "analytics") {
      return {
        ...definition,
        sourceDocumentId: null,
        question: isVi ? "Q2: doanh thu và biên gộp?" : "Q2 revenue and gross margin?",
        answer: isVi
          ? "Q2: " + moneyFormat(revenue, locale) + " triệu VND · biên gộp " + grossMargin + "%."
          : "Q2: VND " + moneyFormat(revenue, locale) + "m · gross margin " + grossMargin + "%.",
        evidence: "sales-monthly.csv · " + (isVi ? "giả lập" : "synthetic"),
      };
    }
    const question = getQuestion(definition.questionId);
    const document = definition.sourceId ? demoData.documents.find((item) => item.id === definition.sourceId) : undefined;
    const evidence = definition.sourceId
      ? definition.sourceId + " · " + (isVi ? "tr." : "p.") + document?.page + " §" + document?.section
      : isVi ? "Không suy đoán" : "No unsupported claim";
    return {
      ...definition,
      sourceDocumentId: definition.sourceId,
      question: question?.question[locale] || (isVi ? "Yêu cầu mô phỏng." : "Synthetic request."),
      answer: question?.answer[locale] || (isVi ? "Không đủ căn cứ trong tài liệu mẫu." : "Insufficient evidence in the sample documents."),
      evidence,
    };
  });
}

type SymbolKind = "gateway" | "queue" | "warehouse" | "query" | "vector" | "keyword" | "retrieval" | "rerank" | "context" | "synthesis" | "verify" | "analytics" | "abstain";

function SystemSymbol({ kind, color = colors.teal }: { kind: SymbolKind; color?: string }) {
  return (
    <svg data-flow-icon viewBox="0 0 64 64" aria-hidden="true" className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" fill="none" stroke="currentColor" style={{ color }} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {kind === "gateway" && <>
        <path d="M32 4 51 12v15c0 13-7.5 22-19 30-11.5-8-19-17-19-30V12z" />
        <path d="M25 28v-5a7 7 0 0 1 14 0v5" /><rect x="22" y="28" width="20" height="16" rx="2" />
        <circle cx="32" cy="35" r="1.6" fill={color} /><path d="M32 37v3" />
        <path d="M8 15h5M51 15h5M8 26h4M52 26h4" opacity=".5" />
      </>}
      {kind === "queue" && <>
        <path d="M8 13h48v38H8zM8 21h48M18 29h28M18 37h28M18 45h20" />
        <circle cx="13" cy="17" r="1" fill={color} /><circle cx="17" cy="17" r="1" fill={color} />
        <path d="M13 55h38" opacity=".5" />
      </>}
      {kind === "warehouse" && <>
        <path d="m7 22 25-14 25 14v31H7z" /><path d="M7 22h50M16 22v31M48 22v31" />
        <path d="M16 31h32M16 40h32M16 49h32" opacity=".7" />
        <path d="M21 26h7v5h-7zM34 26h8v5h-8zM22 35h9v5h-9zM37 35h7v5h-7zM19 44h8v5h-8zM34 44h10v5H34z" fill="currentColor" fillOpacity=".12" />
        <path d="M4 57h56" />
      </>}
      {kind === "query" && <>
        <circle cx="27" cy="27" r="16" /><path d="m39 39 14 14M20 23h14M20 29h9M20 35h6" />
        <path d="M8 9h8M8 9v8M48 9h8M56 9v8" opacity=".55" />
      </>}
      {kind === "vector" && <>
        <circle cx="14" cy="17" r="4" fill="currentColor" fillOpacity=".18" /><circle cx="48" cy="13" r="4" fill="currentColor" fillOpacity=".18" />
        <circle cx="22" cy="48" r="4" fill="currentColor" fillOpacity=".18" /><circle cx="50" cy="43" r="4" fill="currentColor" fillOpacity=".18" />
        <circle cx="34" cy="30" r="6" fill="currentColor" fillOpacity=".2" />
        <path d="m18 18 11 9m9-1 7-10M30 35l-6 9m15-11 8 7M18 17l26-4M22 48l28-5" opacity=".8" />
      </>}
      {kind === "keyword" && <>
        <path d="M9 13h34M9 22h25M9 31h20M9 40h17M9 49h22" />
        <circle cx="45" cy="41" r="10" /><path d="m52 48 7 7M39 41h12M45 35v12" />
      </>}
      {kind === "retrieval" && <>
        <path d="M8 17h16l8 15h16M8 47h16l8-15" />
        <circle cx="8" cy="17" r="3" fill="currentColor" /><circle cx="8" cy="47" r="3" fill="currentColor" />
        <circle cx="32" cy="32" r="5" fill="currentColor" fillOpacity=".18" /><circle cx="56" cy="32" r="4" fill="currentColor" />
        <path d="M28 24h8M28 40h8" opacity=".55" />
      </>}
      {kind === "rerank" && <>
        <path d="M17 14h37M17 26h30M17 38h23M17 50h16" />
        <circle cx="9" cy="14" r="3" fill="currentColor" /><circle cx="9" cy="26" r="3" fill="currentColor" /><circle cx="9" cy="38" r="3" fill="currentColor" />
        <path d="m42 46 7 7 10-13" strokeWidth="2.4" />
      </>}
      {kind === "context" && <>
        <path d="M15 7h24l10 10v39H15zM39 7v12h10" />
        <path d="M22 28h20M22 35h20M22 42h14" />
        <path d="m40 49 4 4 8-9" strokeWidth="2.2" />
      </>}
      {kind === "synthesis" && <>
        <circle cx="32" cy="33" r="15" /><circle cx="32" cy="33" r="7" />
        <path d="M32 4v11M12 13l8 8M52 13l-8 8M5 34h11M59 34H48M13 55l8-9M51 55l-8-9" />
        <path d="m32 27 1.8 4.1 4.4.4-3.3 2.9 1 4.3-3.9-2.2-3.9 2.2 1-4.3-3.3-2.9 4.4-.4z" fill="currentColor" fillOpacity=".22" />
      </>}
      {kind === "verify" && <>
        <path d="M32 4 51 12v15c0 13-7.5 22-19 30-11.5-8-19-17-19-30V12z" />
        <path d="m21 32 7 7 15-16" strokeWidth="2.6" />
        <path d="M22 14h20M18 49l5-4M46 45l5 4" opacity=".55" />
      </>}
      {kind === "analytics" && <>
        <path d="M9 8v47h48" />
        <path d="m16 43 10-12 9 6 15-19" strokeWidth="2.2" />
        <circle cx="26" cy="31" r="2.7" fill="currentColor" /><circle cx="35" cy="37" r="2.7" fill="currentColor" /><circle cx="50" cy="18" r="2.7" fill="currentColor" />
        <path d="M16 50h7M28 50h7M40 50h7" opacity=".35" />
      </>}
      {kind === "abstain" && <>
        <path d="M32 5 54 17v17c0 12-8 20-22 25C18 54 10 46 10 34V17z" />
        <path d="M22 25h20M22 32h13M22 39h9" /><path d="m43 39 10 10M53 39 43 49" strokeWidth="2.2" />
      </>}
    </svg>
  );
}

function DocumentGlyph({ document }: { document: DemoDocument }) {
  const color = document.status === "archived" ? colors.gray : document.format === "pdf" ? "#bd5d4b" : document.format === "xlsx" || document.format === "csv" ? colors.green : document.format === "drawing" ? colors.cyan : colors.teal;
  const format = document.format.toUpperCase();
  return (
    <svg data-flow-file-icon viewBox="0 0 60 72" aria-hidden="true" className="h-[36px] w-[30px] max-[350px]:h-[32px] max-[350px]:w-[27px] sm:h-[40px] sm:w-[34px] lg:h-[36px] lg:w-[29px]" fill="none" stroke={color} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4h28l13 13v48H9z" fill={document.status === "archived" ? "#eef2f3" : "#fff"} />
      <path d="M37 4v14h13" />
      <rect x="22" y="22" width="22" height="9" rx="1.5" fill={color} fillOpacity=".12" />
      <text x="33" y="28.6" textAnchor="middle" fill={color} stroke="none" fontSize={format.length > 4 ? "4.8" : "5.8"} fontWeight="800" fontFamily="ui-monospace,monospace">{format}</text>
      {document.format === "xlsx" || document.format === "csv" ? <>
        <path d="M15 38h29M15 45h29M15 52h29M24 35v20M34 35v20" strokeWidth="1.3" />
        <path d="M15 35h29v20H15z" strokeWidth="1.3" />
      </> : document.format === "drawing" ? <>
        <path d="m15 52 10-12 7 6 9-12M15 57h29M16 36h5M41 32h4" strokeWidth="1.5" />
        <circle cx="25" cy="40" r="1.7" fill={color} /><circle cx="41" cy="34" r="1.7" fill={color} />
      </> : document.format === "form" ? <>
        <rect x="15" y="36" width="6" height="6" rx=".6" /><path d="m16.5 38.5 1.3 1.3 2.5-3M25 39h18" />
        <rect x="15" y="47" width="6" height="6" rx=".6" /><path d="M25 50h18M15 59h28" />
      </> : <>
        <path d="M15 38h29M15 45h26M15 52h29M15 59h18" strokeWidth="1.55" />
        <circle cx="43" cy="59" r="1.3" fill={color} />
      </>}
      {document.status === "archived" && <path d="M5 10v51" stroke={colors.gray} strokeWidth="2.2" strokeDasharray="2 3" />}
    </svg>
  );
}

function RequestCard({ lane, isVi, isStatic }: { lane: Lane; isVi: boolean; isStatic: boolean }) {
  const roleIcons = {
    quality: ClipboardCheck,
    analytics: ChartNoAxesCombined,
    weekly: Activity,
    leave: UserRound,
    unknown: UserRound,
    maintenance: Wrench,
    safety: HardHat,
    warehouse: Boxes,
    traceability: FileSearch,
    handover: Truck,
  } as const;
  const RoleIcon = roleIcons[lane.id];
  return (
    <article data-flow-user={lane.id} data-flow-obstacle data-flow-request={lane.id} data-flow-route={lane.route}
      className="relative min-w-0 border border-[#d2e0e5] border-l-[3px] border-t-2 bg-white px-2.5 py-2 shadow-[0_2px_8px_rgba(23,58,84,.035)] sm:px-3 data-[flow-returned=true]:border-t-[#31805b] data-[flow-returned=true]:bg-[#f8fcfa]">
      <div className="flex min-w-0 items-center gap-2 max-[480px]:flex-wrap">
        <div className="flex min-w-0 items-center gap-2 max-[480px]:w-full">
          <RoleIcon className="h-4 w-4 shrink-0" style={{ color: lane.color }} aria-hidden="true" />
          <h4 title={lane.role} className="truncate text-[12px] font-bold text-[#173a54] md:text-[13px]">{lane.role}</h4>
        </div>
        <span data-flow-request-state className="ml-auto shrink-0 font-mono text-[8px] font-bold uppercase tracking-wide text-[#7b8e99] max-[480px]:ml-6">{isStatic ? (isVi ? "MẪU" : "SAMPLE") : (isVi ? "CHỜ" : "IDLE")}</span>
        <span data-flow-return-check aria-hidden="true" className="grid h-5 w-5 shrink-0 place-items-center border border-[#b8d8c7] bg-white text-[#31805b] opacity-0 transition-opacity data-[flow-visible=true]:opacity-100">
          <Check className="h-3.5 w-3.5" />
        </span>
      </div>
      <div data-flow-message-region className={"mt-1.5 border-t border-[#e3ecef] pt-1.5 " + (isStatic ? "space-y-1.5" : "relative h-[52px] overflow-hidden")} aria-live="polite" aria-atomic="true">
        <div data-flow-request-bubble data-flow-visible={isStatic ? "true" : undefined} className={"hidden border border-[#cbdde5] bg-[#f4f8fa] px-2 py-1 data-[flow-visible=true]:block " + (!isStatic ? "absolute inset-x-0 top-1 z-10" : "")}>
          <p data-flow-request-text className="line-clamp-2 text-[10px] leading-[1.35] text-[#294b61] md:text-[11px]">{lane.question}</p>
        </div>
        <div data-flow-response-bubble data-flow-visible={isStatic ? "true" : undefined} className={"hidden border border-[#b8d8c7] bg-[#f2faf5] px-2 py-1 data-[flow-visible=true]:block " + (!isStatic ? "absolute inset-x-0 top-1 z-10" : "")}>
          <p data-flow-answer-text className="line-clamp-2 text-[10px] leading-[1.35] text-[#173a54] md:text-[11px]">{lane.answer}</p>
          <p data-flow-citation className="mt-0.5 truncate font-mono text-[8px] leading-snug text-[#087e89] md:text-[9px]">{lane.evidence}</p>
        </div>
      </div>
    </article>
  );
}

function StageNode({ id, kind, title, color, children }: { id: StageId; kind: SymbolKind; title: string; color: string; children?: ReactNode }) {
  return (
    <div data-flow-node={id} data-flow-obstacle data-flow-base-color={color} className="relative min-w-0 px-2 py-1 lg:px-1">
      <div className="flex min-w-0 items-center gap-2.5 lg:flex-col lg:gap-1.5 lg:text-center">
        <span data-flow-anchor={id} className="grid h-11 w-11 shrink-0 place-items-center border border-[#cbdde5] bg-white transition-colors data-[flow-active=true]:border-[#168eae] data-[flow-active=true]:bg-[#f0fafc]">
          <SystemSymbol kind={kind} color={color} />
        </span>
        <h4 className="min-w-0 text-[11px] font-extrabold leading-tight tracking-[.025em] text-[#173a54] sm:text-[12px]" style={{ backgroundColor: "#f1f6f8", boxShadow: "0 0 0 2px #f1f6f8" }}>{title}</h4>
      </div>
      {children}
    </div>
  );
}

function FileButton({ document, isVi, tooltipId, active, onOpen, onClose, onToggle }: {
  document: DemoDocument;
  isVi: boolean;
  tooltipId: string;
  active: boolean;
  onOpen: (document: DemoDocument, element: HTMLButtonElement) => void;
  onClose: () => void;
  onToggle: (document: DemoDocument, element: HTMLButtonElement) => void;
}) {
  const lastPointerType = useRef<string | null>(null);
  const title = document.title[isVi ? "vi" : "en"];
  const formatLabel = document.format.toUpperCase();
  const status = document.status === "archived" ? (isVi ? "Lưu trữ" : "Archived") : (isVi ? "Hiện hành" : "Current");
  return (
    <button type="button" data-flow-file={document.id} data-flow-status={document.status}
      aria-label={title + ", " + formatLabel + ", " + status}
      aria-describedby={active ? tooltipId : undefined} aria-expanded={active}
      onPointerDown={(event) => { lastPointerType.current = event.pointerType; }}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") onOpen(document, event.currentTarget); }}
      onPointerLeave={(event) => { if (event.pointerType !== "touch") onClose(); }}
      onFocus={(event) => { if (lastPointerType.current !== "touch") onOpen(document, event.currentTarget); }}
      onBlur={() => { lastPointerType.current = null; onClose(); }}
      onClick={(event) => {
        if (lastPointerType.current === "touch") onToggle(document, event.currentTarget);
        else onOpen(document, event.currentTarget);
        lastPointerType.current = null;
      }}
      className="group relative grid min-h-[48px] min-w-0 place-items-center border border-transparent bg-white/45 px-0.5 py-0.5 transition-[color,background-color,border-color,transform] duration-200 hover:border-[#b7d0d8] hover:bg-white focus-visible:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89] data-[flow-selected=true]:z-10 data-[flow-selected=true]:scale-[1.06] data-[flow-selected=true]:border-[#85bba0] data-[flow-selected=true]:bg-[#f1faf5]">
      <DocumentGlyph document={document} />
      <span data-flow-document-check aria-hidden="true" className="absolute -right-0.5 -top-0.5 grid h-4 w-4 scale-75 place-items-center rounded-full border border-white bg-[#31805b] text-white opacity-0 shadow-sm transition-all duration-200 data-[flow-visible=true]:scale-100 data-[flow-visible=true]:opacity-100">
        <Check className="h-2.5 w-2.5" strokeWidth={3} />
      </span>
      {document.status === "archived" && <span className="absolute bottom-0.5 right-0.5 h-1.5 w-1.5 rounded-full bg-[#7b8e99]" aria-hidden="true" />}
    </button>
  );
}

function measureFlow(root: HTMLDivElement): FlowGeometry {
  const board = root.querySelector<HTMLElement>("[data-flow-board]");
  if (!board) return { width: 0, height: 0, paths: {}, revision: 0 };
  const boardRect = board.getBoundingClientRect();
  const width = boardRect.width;
  const height = boardRect.height;
  if (!width || !height) return { width, height, paths: {}, revision: 0 };
  const point = (id: StageId, edge: "center" | "top" | "bottom" = "center") => {
    const anchor = root.querySelector<HTMLElement>("[data-flow-anchor='" + id + "']");
    if (!anchor) return null;
    const rect = anchor.getBoundingClientRect();
    return {
      x: rect.left - boardRect.left + rect.width / 2,
      y: edge === "top" ? rect.top - boardRect.top : edge === "bottom" ? rect.bottom - boardRect.top : rect.top - boardRect.top + rect.height / 2,
    };
  };
  const points = (ids: StageId[]) => ids.map((id) => point(id)).filter((item): item is WirePoint => item !== null);
  const pathThrough = (ids: StageId[]) => {
    const route = points(ids);
    return route.length === ids.length ? route.map((item, index) => (index === 0 ? "M " : "L ") + item.x + " " + item.y).join(" ") : "";
  };
  const gateway = point("gateway", "top");
  const gatewayCenter = point("gateway");
  const requesterGrid = root.querySelector<HTMLElement>("[data-flow-requesters]");
  const requesterBounds = requesterGrid?.getBoundingClientRect();
  const userRoutes: Record<string, string> = {};
  if (gateway && gatewayCenter && requesterBounds) {
    const groupLeft = requesterBounds.left - boardRect.left;
    const groupRight = requesterBounds.right - boardRect.left;
    const busY = requesterBounds.bottom - boardRect.top + 12;
    root.querySelectorAll<HTMLElement>("[data-flow-user]").forEach((user) => {
      const rect = user.getBoundingClientRect();
      const start = { x: rect.left - boardRect.left + rect.width / 2, y: rect.bottom - boardRect.top };
      const sideX = start.x < (groupLeft + groupRight) / 2 ? groupLeft - 7 : groupRight + 7;
      const lane = user.dataset.flowUser;
      if (lane) userRoutes[lane] = `M ${start.x} ${start.y} L ${start.x} ${start.y + 8} L ${sideX} ${start.y + 8} L ${sideX} ${busY} L ${gatewayCenter.x} ${busY} L ${gateway.x} ${gateway.y}`;
    });
  }
  const indexGrid = root.querySelector<HTMLElement>("[data-flow-index-files]");
  const indexBounds = indexGrid?.getBoundingClientRect();
  const indexBottom = indexBounds ? { x: indexBounds.left - boardRect.left + indexBounds.width / 2, y: indexBounds.bottom - boardRect.top } : null;
  const vectorTop = point("vector", "top");
  const keywordTop = point("keyword", "top");
  const verification = point("verification");
  const verifyRightRailX = width - 12;
  const gatewayReturn = gatewayCenter;
  const queryPoint = point("query");
  const analyticsPoint = point("analytics");
  const verificationPoint = point("verification");
  const analyticsRailX = width - 26;
  const paths: Record<string, string> = {
    spine: pathThrough(["gateway", "queue", "query", "rag", "vector", "retrieval", "rerank", "context", "synthesis", "verification"]),
    common: pathThrough(["gateway", "queue", "query"]),
    retrieval: pathThrough(["query", "rag", "vector", "retrieval"]),
    keyword: pathThrough(["query", "rag", "keyword", "retrieval"]),
    evidence: pathThrough(["retrieval", "rerank", "context", "synthesis", "verification"]),
    analytics: queryPoint && analyticsPoint && verificationPoint
      ? `M ${queryPoint.x} ${queryPoint.y} L ${analyticsRailX} ${queryPoint.y} L ${analyticsRailX} ${analyticsPoint.y} L ${analyticsPoint.x} ${analyticsPoint.y} L ${verifyRightRailX - 10} ${analyticsPoint.y} L ${verifyRightRailX - 10} ${verificationPoint.y} L ${verificationPoint.x} ${verificationPoint.y}`
      : "",
    abstention: pathThrough(["retrieval", "abstention", "verification"]),
    return: verification && gatewayReturn ? `M ${verification.x} ${verification.y} L ${verifyRightRailX} ${verification.y} L ${verifyRightRailX} ${gatewayReturn.y} L ${gatewayReturn.x} ${gatewayReturn.y}` : "",
    indexVector: indexBottom && vectorTop ? `M ${indexBottom.x} ${indexBottom.y} L ${vectorTop.x} ${vectorTop.y}` : "",
    indexKeyword: indexBottom && keywordTop ? `M ${indexBottom.x} ${indexBottom.y} L ${keywordTop.x} ${keywordTop.y}` : "",
    ...Object.fromEntries(Object.entries(userRoutes).map(([id, path]) => [`user:${id}`, path])),
  };
  return { width, height, paths, revision: 0 };
}

function setQueueState(root: HTMLDivElement, queue: string[], isVi: boolean) {
  const count = root.querySelector<HTMLElement>("[data-flow-queue-count]");
  if (count) count.textContent = String(queue.length).padStart(2, "0");
  root.querySelectorAll<HTMLElement>("[data-flow-queue-slot]").forEach((slot, index) => {
    slot.dataset.flowSlotState = index < queue.length ? "waiting" : "empty";
  });
  const queueNode = root.querySelector<HTMLElement>("[data-flow-node='queue']");
  if (queueNode) queueNode.setAttribute("aria-label", (isVi ? "Hàng đợi FIFO, " : "FIFO queue, ") + queue.length + (isVi ? " yêu cầu đang chờ" : " requests waiting"));
}

function setRequesterStatus(root: HTMLDivElement, lane: Lane, isVi: boolean, state: "ready" | "queued" | "processing" | "answered") {
  const requester = root.querySelector<HTMLElement>("[data-flow-user='" + lane.id + "']");
  if (!requester) return;
  const labels = {
    ready: isVi ? "CHỜ" : "IDLE",
    queued: isVi ? "FIFO" : "QUEUE",
    processing: isVi ? "ĐANG XỬ LÝ" : "RUN",
    answered: "OK",
  };
  const status = requester.querySelector<HTMLElement>("[data-flow-request-state]");
  if (status) status.textContent = labels[state];
  requester.dataset.flowState = state;
}

function showBubble(root: HTMLDivElement, lane: Lane, kind: "request" | "response") {
  const requester = root.querySelector<HTMLElement>("[data-flow-user='" + lane.id + "']");
  requester?.querySelector<HTMLElement>("[data-flow-" + kind + "-bubble]")?.setAttribute("data-flow-visible", "true");
}

function hideBubble(root: HTMLDivElement, lane: Lane, kind: "request" | "response") {
  const requester = root.querySelector<HTMLElement>("[data-flow-user='" + lane.id + "']");
  requester?.querySelector<HTMLElement>("[data-flow-" + kind + "-bubble]")?.removeAttribute("data-flow-visible");
}

function clearSelectedDocuments(root: HTMLDivElement) {
  root.querySelectorAll<HTMLElement>("[data-flow-file]").forEach((file) => {
    file.removeAttribute("data-flow-selected");
    file.querySelector<HTMLElement>("[data-flow-document-check]")?.removeAttribute("data-flow-visible");
  });
  root.querySelector("[data-flow-node='retrieval']")?.removeAttribute("data-flow-source-id");
}

function selectCitedDocument(root: HTMLDivElement, lane: Lane) {
  if (!lane.sourceDocumentId) return;
  const file = root.querySelector<HTMLElement>("[data-flow-file='" + lane.sourceDocumentId + "']");
  if (!file || file.dataset.flowStatus !== "current") return;
  file.setAttribute("data-flow-selected", "true");
  file.querySelector<HTMLElement>("[data-flow-document-check]")?.setAttribute("data-flow-visible", "true");
  root.querySelector("[data-flow-node='retrieval']")?.setAttribute("data-flow-source-id", lane.sourceDocumentId);
}

function scanWarehouse(timeline: gsap.core.Timeline, root: HTMLDivElement, lane: Lane, at: number, duration: number) {
  const warehouse = root.querySelector<HTMLElement>("[data-flow-node='rag']");
  const scan = root.querySelector<HTMLElement>("[data-flow-scan]");
  const shelf = root.querySelector<HTMLElement>("[data-flow-index-files] [role='group']");
  const files = Array.from(root.querySelectorAll<HTMLElement>("[data-flow-file]"));
  if (!warehouse || !scan || !shelf || !files.length) return;
  const sweepDistance = Math.max(0, shelf.getBoundingClientRect().right - scan.getBoundingClientRect().right);
  timeline.call(() => clearSelectedDocuments(root), [], at);
  const shuffled = [...files];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  timeline.call(() => warehouse.setAttribute("data-flow-scanning", "true"), [], at);
  timeline.fromTo(scan, { x: 0, opacity: 0 }, { x: sweepDistance, opacity: 1, duration, ease: "none" }, at);
  shuffled.forEach((file, index) => {
    const icon = file.querySelector<SVGElement>("[data-flow-file-icon]");
    if (!icon) return;
    const pulseAt = at + duration * ((index + .2) / shuffled.length);
    timeline.fromTo(icon, { scale: .8, opacity: .48 }, { scale: 1.12, opacity: 1, duration: .07, yoyo: true, repeat: 1, transformOrigin: "50% 50%", ease: "none" }, pulseAt);
  });
  timeline.call(() => {
    warehouse.removeAttribute("data-flow-scanning");
    selectCitedDocument(root, lane);
  }, [], at + duration + .02);
  timeline.set(scan, { opacity: 0 }, at + duration + .02);
}

function pulseNode(timeline: gsap.core.Timeline, root: HTMLDivElement, nodeId: StageId, laneColor: string, at: number) {
  const anchor = root.querySelector<HTMLElement>("[data-flow-anchor='" + nodeId + "']");
  const node = root.querySelector<HTMLElement>("[data-flow-node='" + nodeId + "']");
  const icon = anchor?.querySelector<SVGElement>("[data-flow-icon]");
  if (!node || !anchor) return;
  timeline.call(() => {
    anchor.setAttribute("data-flow-active", "true");
    node.setAttribute("data-flow-active", "true");
    node.setAttribute("data-flow-active-color", laneColor);
  }, [], at);
  if (icon) timeline.fromTo(icon, { scale: 1, rotation: 0, color: node.getAttribute("data-flow-base-color") || colors.teal }, { scale: 1.16, rotation: 2, color: laneColor, duration: .16, yoyo: true, repeat: 1, transformOrigin: "50% 50%", ease: "power1.inOut" }, at);
  timeline.call(() => {
    anchor.removeAttribute("data-flow-active");
    node.removeAttribute("data-flow-active");
  }, [], at + .42);
}

function revealAnswer(root: HTMLDivElement, lane: Lane, isVi: boolean) {
  const requester = root.querySelector<HTMLElement>("[data-flow-user='" + lane.id + "']");
  if (!requester) return;
  requester.setAttribute("data-flow-returned", "true");
  requester.querySelector<HTMLElement>("[data-flow-return-check]")?.setAttribute("data-flow-visible", "true");
  setRequesterStatus(root, lane, isVi, "answered");
  showBubble(root, lane, "response");
}

function makeTimeline(root: HTMLDivElement, svg: SVGSVGElement, lanes: Lane[], isVi: boolean) {
  root.dataset.flowCycle = "0";
  const packet = svg.querySelector<SVGCircleElement>("[data-flow-packet]");
  const branchPacket = svg.querySelector<SVGCircleElement>("[data-flow-branch-packet]");
  const beam = svg.querySelector<SVGPathElement>("[data-flow-motion-beam]");
  const branchBeam = svg.querySelector<SVGPathElement>("[data-flow-branch-beam]");
  if (!packet || !branchPacket || !beam || !branchBeam) return null;
  const timeline = gsap.timeline({
    paused: true,
    repeat: -1,
    repeatDelay: .28,
    onRepeat: () => { root.dataset.flowCycle = String(Number(root.dataset.flowCycle || "0") + 1); },
  });
  const queue: string[] = [];
  let previousComplete = 0;
  const setStagePulse = (id: StageId, lane: Lane, at: number) => pulseNode(timeline, root, id, lane.color, at);
  const route = (name: string) => svg.querySelector<SVGPathElement>("[data-flow-route='" + name + "']");
  const movePacket = (target: SVGCircleElement, routeName: string, at: number, duration: number, reverse = false) => {
    const routePath = route(routeName);
    if (!routePath || !routePath.getAttribute("d")) return;
    timeline.set(target, { opacity: 1 }, at);
    timeline.to(target, { motionPath: { path: routePath, align: routePath, alignOrigin: [.5, .5], start: reverse ? 1 : 0, end: reverse ? 0 : 1, autoRotate: false }, duration, ease: "power1.inOut" }, at);
  };
  const moveBeam = (target: SVGPathElement, routeName: string, at: number, duration: number, color: string) => {
    const routePath = route(routeName);
    if (!routePath || !routePath.getAttribute("d")) return;
    const pathData = routePath.getAttribute("d") || "";
    const length = routePath.getTotalLength();
    timeline.call(() => {
      target.setAttribute("d", pathData);
      target.setAttribute("stroke", color);
      gsap.set(target, { strokeDasharray: Math.max(24, length * .14) + " " + length, strokeDashoffset: length, opacity: 0 });
    }, [], at);
    timeline.to(target, { strokeDashoffset: -length, opacity: .8, duration, ease: "none" }, at);
    timeline.set(target, { opacity: 0 }, at + duration);
  };

  timeline.call(() => {
    queue.length = 0;
    setQueueState(root, queue, isVi);
    root.querySelectorAll<HTMLElement>("[data-flow-user]").forEach((requester) => {
      requester.removeAttribute("data-flow-returned");
      requester.removeAttribute("data-flow-state");
      requester.querySelector<HTMLElement>("[data-flow-return-check]")?.removeAttribute("data-flow-visible");
      requester.querySelector<HTMLElement>("[data-flow-request-bubble]")?.removeAttribute("data-flow-visible");
      requester.querySelector<HTMLElement>("[data-flow-response-bubble]")?.removeAttribute("data-flow-visible");
    });
    clearSelectedDocuments(root);
    gsap.set([packet, branchPacket, beam, branchBeam], { opacity: 0 });
  }, [], 0);

  lanes.forEach((lane, index) => {
    const arrivalAt = index * REQUEST_INTERVAL;
    timeline.call(() => {
      queue.push(lane.id);
      setQueueState(root, queue, isVi);
      setRequesterStatus(root, lane, isVi, "queued");
      showBubble(root, lane, "request");
    }, [], arrivalAt);
    const dispatchAt = Math.max(arrivalAt + .1, previousComplete);
    const sendAt = dispatchAt + .04;
    timeline.call(() => hideBubble(root, lane, "request"), [], Math.max(arrivalAt + REQUEST_BUBBLE_DURATION, dispatchAt + .12));
    const commonAt = sendAt + REQUEST_PACKET_DURATION;
    const decisionAt = commonAt + COMMON_ROUTE_DURATION;
    let answerAt = decisionAt;

    timeline.call(() => {
      const queueIndex = queue.indexOf(lane.id);
      if (queueIndex >= 0) queue.splice(queueIndex, 1);
      setQueueState(root, queue, isVi);
      setRequesterStatus(root, lane, isVi, "processing");
      packet.setAttribute("stroke", lane.color);
      branchPacket.setAttribute("stroke", lane.color);
      if (lane.route === "analytics") clearSelectedDocuments(root);
    }, [], dispatchAt);

    movePacket(packet, "user:" + lane.id, sendAt, REQUEST_PACKET_DURATION);
    movePacket(packet, "common", commonAt, COMMON_ROUTE_DURATION);
    moveBeam(beam, "common", commonAt, COMMON_ROUTE_DURATION, lane.color);
    setStagePulse("gateway", lane, sendAt);
    setStagePulse("queue", lane, commonAt + .06);
    setStagePulse("query", lane, commonAt + .18);

    if (lane.route === "analytics") {
      const analyticsDuration = .62;
      movePacket(packet, "analytics", decisionAt, analyticsDuration);
      moveBeam(beam, "analytics", decisionAt, analyticsDuration, lane.color);
      setStagePulse("analytics", lane, decisionAt + analyticsDuration * .35);
      setStagePulse("verification", lane, decisionAt + analyticsDuration * .82);
      answerAt = decisionAt + analyticsDuration;
    } else {
      movePacket(packet, "retrieval", decisionAt, RETRIEVAL_ROUTE_DURATION);
      movePacket(branchPacket, "keyword", decisionAt, RETRIEVAL_ROUTE_DURATION);
      moveBeam(beam, "retrieval", decisionAt, RETRIEVAL_ROUTE_DURATION, lane.color);
      moveBeam(branchBeam, "keyword", decisionAt, RETRIEVAL_ROUTE_DURATION, lane.color);
      setStagePulse("rag", lane, decisionAt + RETRIEVAL_ROUTE_DURATION * .18);
      setStagePulse("vector", lane, decisionAt + RETRIEVAL_ROUTE_DURATION * .56);
      setStagePulse("keyword", lane, decisionAt + RETRIEVAL_ROUTE_DURATION * .56);
      setStagePulse("retrieval", lane, decisionAt + RETRIEVAL_ROUTE_DURATION * .9);
      scanWarehouse(timeline, root, lane, decisionAt + .03, .66);
      timeline.set(branchPacket, { opacity: 0 }, decisionAt + RETRIEVAL_ROUTE_DURATION);
      if (lane.route === "abstain") {
        const abstainDuration = .38;
        movePacket(packet, "abstention", decisionAt + RETRIEVAL_ROUTE_DURATION, abstainDuration);
        moveBeam(beam, "abstention", decisionAt + RETRIEVAL_ROUTE_DURATION, abstainDuration, lane.color);
        setStagePulse("abstention", lane, decisionAt + RETRIEVAL_ROUTE_DURATION + .06);
        setStagePulse("verification", lane, decisionAt + RETRIEVAL_ROUTE_DURATION + abstainDuration * .82);
        answerAt = decisionAt + RETRIEVAL_ROUTE_DURATION + abstainDuration;
      } else {
        const evidenceDuration = .76;
        const evidenceAt = decisionAt + RETRIEVAL_ROUTE_DURATION;
        movePacket(packet, "evidence", evidenceAt, evidenceDuration);
        moveBeam(beam, "evidence", evidenceAt, evidenceDuration, lane.color);
        setStagePulse("rerank", lane, evidenceAt + evidenceDuration * .26);
        setStagePulse("context", lane, evidenceAt + evidenceDuration * .48);
        setStagePulse("synthesis", lane, evidenceAt + evidenceDuration * .7);
        setStagePulse("verification", lane, evidenceAt + evidenceDuration * .92);
        answerAt = evidenceAt + evidenceDuration;
      }
    }

    const returnAt = answerAt;
    movePacket(packet, "return", returnAt, ANSWER_ROUTE_DURATION);
    moveBeam(beam, "return", returnAt, ANSWER_ROUTE_DURATION, lane.color);
    movePacket(packet, "user:" + lane.id, returnAt + ANSWER_ROUTE_DURATION, ANSWER_ROUTE_DURATION, true);
    timeline.set(packet, { opacity: 0 }, returnAt + ANSWER_ROUTE_DURATION * 2);
    answerAt = returnAt + ANSWER_ROUTE_DURATION * 2;
    timeline.call(() => revealAnswer(root, lane, isVi), [], answerAt);
    timeline.call(() => hideBubble(root, lane, "response"), [], answerAt + 1.2);
    previousComplete = answerAt + .08;
  });
  timeline.to({}, { duration: previousComplete + .12 }, 0);
  return timeline;
}

function inViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

export default function EnterpriseRequestSystemMap({ locale }: { locale: string }) {
  const isVi = locale.startsWith("vi");
  const lanes = useMemo(() => getLanes(isVi), [isVi]);
  const documents = demoData.documents;
  const rootRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const tooltipAnchorRef = useRef<HTMLButtonElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const pausedByUserRef = useRef(false);
  const closeTooltipTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tooltip, setTooltip] = useState<TooltipState>(null);
  const [geometry, setGeometry] = useState<FlowGeometry>({ width: 0, height: 0, paths: {}, revision: 0 });
  const prefix = useId().replaceAll(":", "");
  const tooltipId = prefix + "-document-tooltip";
  const title = isVi ? "Từ yêu cầu đến câu trả lời có căn cứ" : "From requests to grounded answers";
  const description = isVi
    ? "Ba người gửi lần lượt đưa yêu cầu qua các đường hội tụ tại API Gateway và hàng đợi FIFO, cách nhau 1,5 giây để dễ quan sát. Sau kho tài liệu đã lập chỉ mục, truy xuất ngữ nghĩa và từ khóa chạy song song, hợp nhất và xếp hạng bằng chứng trước khi chọn ngữ cảnh, tổng hợp và kiểm chứng nguồn. Số liệu có nhánh tính toán riêng; yêu cầu thiếu căn cứ được từ chối suy đoán. Phản hồi quay về đúng người gửi."
    : "Three requesters send requests along paths converging at the API Gateway and FIFO queue, 1.5 seconds apart for visibility. After the indexed knowledge shelf, semantic and keyword retrieval run in parallel, merge and rerank evidence before context selection, synthesis, and citation validation. Structured metrics use a separate deterministic path; unsupported requests abstain. Responses return to their originating requester.";
  const statusText: LocaleText = {
    vi: reducedMotion ? "Chế độ giảm chuyển động đang bật; sơ đồ hiển thị tĩnh." : playing ? "Yêu cầu qua API Gateway và FIFO; tìm kiếm ngữ nghĩa, từ khóa chạy song song, sau đó hợp nhất, rerank, tổng hợp và kiểm chứng trước khi phản hồi về người gửi." : userPaused ? "Luồng đã tạm dừng." : "Sơ đồ tự chạy khi xuất hiện trên màn hình.",
    en: reducedMotion ? "Reduced motion is enabled; the map is static." : playing ? "Requests pass through the API Gateway and FIFO; semantic and keyword search run in parallel, then evidence is merged, reranked, synthesized, and verified before returning to the requester." : userPaused ? "The flow is paused." : "The map runs automatically while visible.",
  };

  const closeTooltip = useCallback(() => {
    if (closeTooltipTimer.current) clearTimeout(closeTooltipTimer.current);
    closeTooltipTimer.current = setTimeout(() => {
      tooltipAnchorRef.current = null;
      setTooltip(null);
    }, 150);
  }, []);
  const openTooltip = useCallback((document: DemoDocument, element: HTMLButtonElement) => {
    if (closeTooltipTimer.current) clearTimeout(closeTooltipTimer.current);
    tooltipAnchorRef.current = element;
    setTooltip({ document, placement: "right", left: 0, top: 0 });
  }, []);
  const toggleTooltip = useCallback((document: DemoDocument, element: HTMLButtonElement) => {
    if (tooltip?.document.id === document.id) setTooltip(null);
    else openTooltip(document, element);
  }, [openTooltip, tooltip]);

  const activeTooltipId = tooltip?.document.id;

  useLayoutEffect(() => {
    if (!activeTooltipId) return;
    const anchor = tooltipAnchorRef.current;
    const popup = tooltipRef.current;
    if (!anchor || !popup) return;
    const update = () => {
      const trigger = anchor.getBoundingClientRect();
      const box = popup.getBoundingClientRect();
      const gap = 8;
      const margin = 8;
      const available = {
        right: window.innerWidth - trigger.right - gap - margin,
        left: trigger.left - gap - margin,
        bottom: window.innerHeight - trigger.bottom - gap - margin,
        top: trigger.top - gap - margin,
      };
      const candidates: TooltipPlacement[] = ["right", "left", "bottom", "top"];
      const placement = candidates.find((side) => (side === "left" || side === "right" ? available[side] >= box.width : available[side] >= Math.min(box.height, 120)))
        || candidates.reduce((best, side) => available[side] > available[best] ? side : best, "right");
      const left = placement === "right" ? trigger.right + gap
        : placement === "left" ? trigger.left - box.width - gap
        : Math.max(margin, Math.min(window.innerWidth - box.width - margin, trigger.left + trigger.width / 2 - box.width / 2));
      const top = placement === "bottom" ? trigger.bottom + gap
        : placement === "top" ? trigger.top - box.height - gap
        : Math.max(margin, Math.min(window.innerHeight - box.height - margin, trigger.top + trigger.height / 2 - box.height / 2));
      const next = {
        left: Math.max(margin, Math.min(window.innerWidth - box.width - margin, left)),
        top: Math.max(margin, Math.min(window.innerHeight - box.height - margin, top)),
        placement,
      };
      setTooltip((current) => current && current.document.id === activeTooltipId
        && current.left === next.left && current.top === next.top && current.placement === next.placement
        ? current
        : current ? { ...current, ...next } : null);
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, [activeTooltipId]);

  useEffect(() => {
    if (!tooltip) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        tooltipAnchorRef.current = null;
        setTooltip(null);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && (tooltipRef.current?.contains(target) || (target instanceof Element && target.closest("[data-flow-file]")))) return;
      tooltipAnchorRef.current = null;
      setTooltip(null);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [tooltip]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const measured = measureFlow(root);
        setGeometry((previous) => {
          const same = previous.width === measured.width && previous.height === measured.height && JSON.stringify(previous.paths) === JSON.stringify(measured.paths);
          return same ? previous : { ...measured, revision: previous.revision + 1 };
        });
      });
    };
    update();
    const board = root.querySelector<HTMLElement>("[data-flow-board]");
    const observer = board && typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    if (board) observer?.observe(board);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update).catch(() => undefined);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [locale, lanes]);

  useGSAP(() => {
    const root = rootRef.current;
    const svg = root?.querySelector<SVGSVGElement>("[data-flow-connectors]");
    if (!root || !svg || reducedMotion || !geometry.paths.spine) return;
    const timeline = makeTimeline(root, svg, lanes, isVi);
    if (!timeline) return;
    timelineRef.current = timeline;
    const playWhenVisible = () => {
      if (pausedByUserRef.current || document.visibilityState === "hidden") return;
      timeline.play();
      setPlaying(true);
      setUserPaused(false);
    };
    const pauseOffscreen = () => {
      if (timeline.isActive()) timeline.pause();
      setPlaying(false);
    };
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top 88%",
      end: "bottom 12%",
      onEnter: playWhenVisible,
      onEnterBack: playWhenVisible,
      onLeave: pauseOffscreen,
      onLeaveBack: pauseOffscreen,
    });
    if (inViewport(root) && document.visibilityState === "visible") playWhenVisible();
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") pauseOffscreen();
      else if (inViewport(root)) playWhenVisible();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      trigger.kill();
      timeline.kill();
      if (timelineRef.current === timeline) timelineRef.current = null;
      setPlaying(false);
    };
  }, { scope: rootRef, dependencies: [locale, geometry.revision, reducedMotion], revertOnUpdate: true });

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      setReducedMotion(preference.matches);
      if (preference.matches) {
        timelineRef.current?.pause();
        setPlaying(false);
      }
    };
    onChange();
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  useEffect(() => () => {
    if (closeTooltipTimer.current) clearTimeout(closeTooltipTimer.current);
  }, []);

  const togglePlayback = () => {
    const timeline = timelineRef.current;
    if (!timeline || reducedMotion) return;
    if (timeline.isActive()) {
      pausedByUserRef.current = true;
      timeline.pause();
      setPlaying(false);
      setUserPaused(true);
    } else {
      pausedByUserRef.current = false;
      setUserPaused(false);
      timeline.play();
      setPlaying(true);
    }
  };
  const replay = () => {
    const timeline = timelineRef.current;
    if (!timeline || reducedMotion) return;
    pausedByUserRef.current = false;
    setUserPaused(false);
    timeline.restart(false, false);
    setPlaying(true);
  };

  return (
    <div ref={rootRef} className="min-w-0" data-flow-state={reducedMotion ? "static" : playing ? "playing" : userPaused ? "user-paused" : "waiting"} role="group" aria-label={title} aria-describedby={prefix + "-flow-description"}>
      <p id={prefix + "-flow-description"} className="sr-only">{description}</p>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-[#cbdde5] pb-3 sm:mb-5 sm:pb-4">
        <div className="min-w-0">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.15em] text-[#076d77] md:text-[11px]">{isVi ? "MÔ PHỎNG RAG HAI CHIỀU" : "TWO-WAY RAG SIMULATION"}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-[#173a54] sm:text-xl xl:text-2xl">{title}</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-1 hidden font-mono text-[10px] font-semibold text-[#536b7d] sm:inline md:text-[11px]">{isVi ? "GIẢ LẬP · FIFO · 1,5 GIÂY" : "SIMULATED · FIFO · 1.5 S"}</span>
          <button type="button" onClick={togglePlayback} disabled={reducedMotion} aria-pressed={userPaused} aria-label={playing ? (isVi ? "Tạm dừng luồng" : "Pause flow") : (isVi ? "Chạy luồng" : "Play flow")}
            className="inline-flex h-9 items-center gap-1.5 border border-[#b8cfd7] bg-white px-2.5 text-[11px] font-bold text-[#173a54] hover:border-[#087e89] disabled:cursor-not-allowed disabled:opacity-45 sm:h-10 sm:px-3 sm:text-[12px]">
            {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5" aria-hidden="true" />}{playing ? (isVi ? "Tạm dừng" : "Pause") : (isVi ? "Chạy" : "Play")}
          </button>
          <button type="button" onClick={replay} disabled={reducedMotion} aria-label={isVi ? "Chạy lại luồng" : "Replay flow"}
            className="grid h-9 w-9 place-items-center border border-[#b8cfd7] bg-white text-[#173a54] hover:border-[#087e89] disabled:cursor-not-allowed disabled:opacity-45 sm:h-10 sm:w-10">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">{statusText[isVi ? "vi" : "en"]}</p>

      <div data-flow-board className="relative isolate min-w-0 overflow-visible">
        <svg data-flow-layout="responsive" data-flow-connectors aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
          viewBox={"0 0 " + Math.max(1, geometry.width) + " " + Math.max(1, geometry.height)} preserveAspectRatio="none">
          <defs>
            <marker id={prefix + "-arrow-end"} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7z" fill="#91aeb9" /></marker>
            <marker id={prefix + "-arrow-green"} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7z" fill="#31805b" /></marker>
            {lanes.map((lane) => <marker key={lane.id} id={prefix + "-arrow-" + lane.id} markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0 7 3.5 0 7z" fill={lane.color} /></marker>)}
          </defs>
          <path data-flow-spine d={geometry.paths.spine || ""} fill="none" stroke="#91aab5" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" opacity=".8" markerEnd={"url(#" + prefix + "-arrow-end)"} />
          {lanes.map((lane) => <path key={lane.id} data-flow-ingress={lane.id} data-flow-route={"user:" + lane.id} d={geometry.paths["user:" + lane.id] || ""} fill="none" stroke={lane.color} strokeWidth="2" strokeOpacity=".82" strokeLinecap="round" strokeLinejoin="round" markerEnd={"url(#" + prefix + "-arrow-" + lane.id + ")"} />)}
          <path data-flow-connector="keyword" data-flow-route="keyword" d={geometry.paths.keyword || ""} fill="none" stroke="#4c8791" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" strokeLinejoin="round" markerEnd={"url(#" + prefix + "-arrow-end)"} />
          <path data-flow-connector="index-vector" d={geometry.paths.indexVector || ""} fill="none" stroke="#91aab5" strokeWidth="1.5" strokeOpacity=".75" strokeDasharray="3 4" markerEnd={"url(#" + prefix + "-arrow-end)"} />
          <path data-flow-connector="index-keyword" d={geometry.paths.indexKeyword || ""} fill="none" stroke="#91aab5" strokeWidth="1.5" strokeOpacity=".75" strokeDasharray="3 4" markerEnd={"url(#" + prefix + "-arrow-end)"} />
          <path data-flow-connector="analytics" data-flow-route="analytics" d={geometry.paths.analytics || ""} fill="none" stroke="#3f858c" strokeWidth="2" strokeDasharray="4 4" markerEnd={"url(#" + prefix + "-arrow-end)"} />
          <path data-flow-connector="abstention" data-flow-route="abstention" d={geometry.paths.abstention || ""} fill="none" stroke="#b8752d" strokeWidth="2" strokeDasharray="3 4" markerEnd={"url(#" + prefix + "-arrow-end)"} />
          <path data-flow-connector="return" data-flow-route="return" d={geometry.paths.return || ""} fill="none" stroke="#6eaa88" strokeWidth="2" strokeDasharray="5 4" strokeLinecap="round" strokeLinejoin="round" markerEnd={"url(#" + prefix + "-arrow-green)"} />
          {(["common", "retrieval", "keyword", "evidence", "analytics", "abstention", "return"] as const).map((routeName) => <path key={routeName} data-flow-route={routeName} d={geometry.paths[routeName] || ""} fill="none" stroke="transparent" strokeWidth="1" opacity="0" />)}
          <path data-flow-motion-beam fill="none" stroke={colors.cyan} strokeWidth="3.5" strokeLinecap="round" opacity="0" />
          <path data-flow-branch-beam fill="none" stroke={colors.cyan} strokeWidth="3" strokeLinecap="round" opacity="0" />
          <circle data-flow-packet r="5.2" fill="white" stroke={colors.cyan} strokeWidth="2.4" opacity="0" />
          <circle data-flow-branch-packet r="4.2" fill="white" stroke={colors.cyan} strokeWidth="2" opacity="0" />
        </svg>

        <div className="relative z-10 space-y-3 sm:space-y-4">
          <div data-flow-tier="request" role="group" aria-labelledby={prefix + "-requesters-title"} className="border border-dashed border-[#b8cfd7] bg-transparent px-3 py-3 sm:px-4">
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <h4 id={prefix + "-requesters-title"} className="font-mono text-[10px] font-bold uppercase tracking-[.14em] text-[#536b7d] sm:text-[11px]">01 / {isVi ? "NGƯỜI GỬI YÊU CẦU" : "REQUESTERS"}</h4>
              <span className="font-mono text-[9px] text-[#087e89] sm:text-[10px]">03 {isVi ? "YÊU CẦU · CÁCH NHAU 1,5 GIÂY" : "REQUESTS · 1.5 S APART"}</span>
            </div>
            <div data-flow-requesters className="grid grid-cols-3 gap-1.5 sm:gap-3">
              {lanes.map((lane) => <RequestCard key={lane.id} lane={lane} isVi={isVi} isStatic={reducedMotion} />)}
            </div>
          </div>

          <div data-flow-tier="ingress" role="group" aria-label={isVi ? "Tầng tiếp nhận và điều phối" : "Ingress and orchestration layer"} className="border border-dashed border-[#b8cfd7] bg-transparent px-3 py-3 sm:px-4">
            <p className="mb-2 font-mono text-[9px] font-bold uppercase tracking-[.14em] text-[#536b7d] sm:text-[10px]">02 / {isVi ? "TIẾP NHẬN & ĐIỀU PHỐI" : "INGRESS & ORCHESTRATION"}</p>
            <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4">
              <div className="flex justify-center sm:col-span-2"><StageNode id="gateway" kind="gateway" title="API GATEWAY" color={colors.teal} /></div>
              <StageNode id="queue" kind="queue" title={isVi ? "HÀNG ĐỢI FIFO" : "FIFO QUEUE"} color={colors.navy}>
                <div className="ml-[54px] mt-1 flex items-center gap-1.5 sm:ml-0 sm:justify-center" aria-hidden="true">
                  <span className="font-mono text-[9px] font-bold text-[#536b7d]" data-flow-queue-count>00</span>
                  <span className="font-mono text-[8px] uppercase text-[#7b8e99]">/ 03</span>
                  <span className="flex gap-0.5">{Array.from({ length: 3 }, (_, index) => <i key={index} data-flow-queue-slot data-flow-slot-state="empty" className="h-2 w-1.5 border border-[#cbdde5] bg-white data-[flow-slot-state=waiting]:border-[#168eae] data-[flow-slot-state=waiting]:bg-[#b7e8f0]" />)}</span>
                </div>
              </StageNode>
              <StageNode id="query" kind="query" title={isVi ? "LÀM RÕ TRUY VẤN & QUYỀN TRUY CẬP" : "QUERY & ACCESS FILTER"} color={colors.teal} />
            </div>
          </div>

          <div data-flow-tier="index" role="group" aria-label={isVi ? "Kho tri thức đã lập chỉ mục" : "Indexed knowledge layer"} className="border border-dashed border-[#b8cfd7] bg-transparent px-3 py-3 sm:px-4">
            <div className="relative mb-2 flex min-h-[64px] items-center justify-center">
              <span className="absolute left-0 top-1 font-mono text-[9px] font-bold text-[#536b7d] sm:text-[10px]">03 /</span>
              <StageNode id="rag" kind="warehouse" title={isVi ? "KHO TÀI LIỆU ĐÃ LẬP CHỈ MỤC" : "INDEXED KNOWLEDGE BASE"} color={colors.cyan} />
              <span className="absolute right-0 top-1 shrink-0 border border-[#cbdde5] bg-white px-2 py-1 font-mono text-[8px] font-bold text-[#536b7d]">24 {isVi ? "HỒ SƠ MẪU" : "SAMPLE FILES"}</span>
            </div>
            <div data-flow-index-files className="relative min-w-0">
              <div role="group" aria-label={isVi ? "24 hồ sơ mô phỏng; di chuột, focus hoặc chạm để xem chi tiết" : "24 simulated records; hover, focus, or tap to view details"} className="grid grid-cols-3 gap-0.5 min-[360px]:grid-cols-6 sm:grid-cols-8 md:grid-cols-12 xl:grid-cols-[repeat(24,minmax(0,1fr))]">
                {documents.map((document) => <FileButton key={document.id} document={document} isVi={isVi} tooltipId={tooltipId} active={tooltip?.document.id === document.id} onOpen={openTooltip} onClose={closeTooltip} onToggle={toggleTooltip} />)}
              </div>
              <div data-flow-scan aria-hidden="true" className="pointer-events-none absolute left-0 top-1 z-20 h-[2px] w-3 bg-[#168eae] opacity-0 shadow-[0_0_8px_rgba(22,142,174,.65)]" />
            </div>
          </div>

          <div data-flow-tier="parallel-search" role="group" aria-label={isVi ? "Các nhánh xử lý song song" : "Parallel retrieval branches"} className="border border-dashed border-[#b8cfd7] bg-transparent px-3 py-3 sm:px-4">
            <p className="mb-2 font-mono text-[9px] font-bold uppercase tracking-[.14em] text-[#536b7d] sm:text-[10px]">04 / {isVi ? "TRUY XUẤT SONG SONG · ĐỘ CHÍNH XÁC + ĐỘ BAO PHỦ" : "PARALLEL RETRIEVAL · PRECISION + RECALL"}</p>
            <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4">
              <StageNode id="vector" kind="vector" title={isVi ? "TÌM KIẾM NGỮ NGHĨA" : "SEMANTIC / VECTOR SEARCH"} color={colors.cyan} />
              <StageNode id="keyword" kind="keyword" title={isVi ? "TÌM KIẾM TỪ KHÓA" : "KEYWORD / BM25 SEARCH"} color={colors.teal} />
              <StageNode id="analytics" kind="analytics" title={isVi ? "TRUY VẤN SỐ LIỆU CÓ CẤU TRÚC" : "STRUCTURED METRICS QUERY"} color={colors.navy}>
                <span className="ml-[54px] mt-1 inline-flex border border-[#d9e5e9] bg-[#f8fbfc] px-1.5 py-0.5 font-mono text-[8px] text-[#536b7d] sm:ml-0">CSV / SQL · {isVi ? "tính xác định" : "deterministic"}</span>
              </StageNode>
            </div>
            <div className="mt-3 grid min-w-0 grid-cols-1 gap-2 border-t border-[#e3ecef] pt-3 md:grid-cols-3 md:gap-4">
              <StageNode id="retrieval" kind="retrieval" title={isVi ? "HỢP NHẤT KẾT QUẢ · RRF" : "MERGE RESULTS · RRF"} color={colors.cyan} />
              <StageNode id="rerank" kind="rerank" title={isVi ? "XẾP HẠNG LẠI" : "RERANK"} color={colors.teal} />
              <StageNode id="context" kind="context" title={isVi ? "CHỌN TOP‑K NGỮ CẢNH" : "SELECT TOP‑K CONTEXT"} color={colors.navy} />
            </div>
          </div>

          <div data-flow-tier="answer" role="group" aria-label={isVi ? "Tổng hợp câu trả lời hoặc từ chối khi thiếu căn cứ" : "Synthesize or abstain when evidence is insufficient"} className="border border-dashed border-[#b8cfd7] bg-transparent px-3 py-3 sm:px-4">
            <p className="mb-2 font-mono text-[9px] font-bold uppercase tracking-[.14em] text-[#536b7d] sm:text-[10px]">05 / {isVi ? "SINH CÂU TRẢ LỜI HOẶC TỪ CHỐI SUY ĐOÁN" : "GENERATE OR ABSTAIN"}</p>
            <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4">
              <StageNode id="abstention" kind="abstain" title={isVi ? "THIẾU BẰNG CHỨNG · TỪ CHỐI SUY ĐOÁN" : "INSUFFICIENT EVIDENCE · ABSTAIN"} color={colors.amber} />
              <StageNode id="synthesis" kind="synthesis" title={isVi ? "TỔNG HỢP CÂU TRẢ LỜI" : "PRIVATE AI · GENERATE"} color={colors.teal} />
            </div>
          </div>

          <div data-flow-tier="validation" role="group" aria-label={isVi ? "Đối chiếu nguồn và mức độ căn cứ" : "Citation and groundedness validation"} className="border border-dashed border-[#b8cfd7] bg-transparent px-3 py-3 sm:px-4">
            <p className="mb-2 font-mono text-[9px] font-bold uppercase tracking-[.14em] text-[#536b7d] sm:text-[10px]">06 / {isVi ? "KIỂM CHỨNG TRƯỚC KHI TRẢ LỜI" : "VALIDATE BEFORE RESPONSE"}</p>
            <div className="grid min-w-0 grid-cols-1 sm:grid-cols-3">
              <div className="sm:col-start-2"><StageNode id="verification" kind="verify" title={isVi ? "ĐỐI CHIẾU NGUỒN & MỨC ĐỘ CĂN CỨ" : "CITATION & GROUNDEDNESS CHECK"} color={colors.green} /></div>
            </div>
            <p className="mt-2 text-center font-mono text-[8px] leading-relaxed text-[#536b7d] sm:text-[9px]">{isVi ? "Phản hồi quay về API Gateway rồi định tuyến đúng người gửi · mô phỏng, không kết nối dữ liệu thực" : "The response returns through API Gateway to its original requester · illustrative, no live data connection"}</p>
          </div>
        </div>
      </div>

      {tooltip && typeof document !== "undefined" && createPortal(
        <div ref={tooltipRef} id={tooltipId} role="tooltip" data-placement={tooltip.placement}
          onPointerEnter={() => { if (closeTooltipTimer.current) clearTimeout(closeTooltipTimer.current); }}
          onPointerLeave={closeTooltip}
          className="fixed z-[200] max-h-[min(220px,70vh)] w-[min(248px,calc(100vw-16px))] overflow-y-auto border border-[#b7d0d8] bg-white p-2.5 text-left shadow-[0_10px_28px_rgba(23,58,84,.18)]"
          style={{ left: tooltip.left, top: tooltip.top }}>
          <div className="flex items-start justify-between gap-2">
            <h5 className="text-[12px] font-bold leading-snug text-[#173a54]">{tooltip.document.title[isVi ? "vi" : "en"]}</h5>
            <span className="shrink-0 border border-[#d3e0e5] px-1 py-0.5 font-mono text-[8px] font-bold text-[#087e89]">{tooltip.document.format.toUpperCase()}</span>
          </div>
          <p className="mt-1 font-mono text-[9px] leading-relaxed text-[#536b7d]">{tooltip.document.id} · {tooltip.document.category[isVi ? "vi" : "en"]} · v{tooltip.document.version} · {isVi ? "tr." : "p."}{tooltip.document.page} §{tooltip.document.section} · {tooltip.document.status === "archived" ? (isVi ? "lưu trữ" : "archived") : (isVi ? "hiện hành" : "current")}</p>
          <p className="mt-1.5 border-t border-[#e3ecef] pt-1.5 text-[11px] leading-[1.45] text-[#294b61]">{tooltip.document.excerpt[isVi ? "vi" : "en"]}</p>
        </div>,
        document.body,
      )}

      <ol className="sr-only">
        {lanes.map((lane) => <li key={lane.id}>{lane.role}: {lane.question}. {lane.answer}. {lane.evidence}. {lane.route === "abstain" ? (isVi ? "Không đủ căn cứ." : "Insufficient evidence.") : ""}</li>)}
      </ol>
    </div>
  );
}
