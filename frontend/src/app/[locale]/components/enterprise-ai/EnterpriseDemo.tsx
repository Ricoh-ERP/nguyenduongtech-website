"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowRight,
  ChartColumn,
  CircleHelp,
  FileText,
  RotateCcw,
  Search,
  ShieldCheck,
  Table2,
  Target,
} from "lucide-react";
import type { AnalyticsPeriod, MonthlyMetric } from "./demo-metrics.mjs";
import {
  calculateMetrics,
  monthlyMetrics,
  percentageChange,
  percentagePointChange,
  productRevenue,
  recordsForPeriod,
} from "./demo-metrics.mjs";
import { currentDocuments, demoData, getCurrentCitation, getQuestion } from "./demo-data";

type DemoTab = "knowledge" | "analytics" | "strategy";

const tabIds: DemoTab[] = ["knowledge", "analytics", "strategy"];

function formatNumber(locale: string, value: number, decimals = 0) {
  return new Intl.NumberFormat(locale.startsWith("vi") ? "vi-VN" : "en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function formatPercent(locale: string, value: number | null, signed = false) {
  if (value == null) return locale.startsWith("vi") ? "Chưa có kỳ so sánh" : "No comparison available";
  const formatted = formatNumber(locale, value, 1);
  return `${signed && value > 0 ? "+" : ""}${formatted}%`;
}

function monthLabel(locale: string, month: string) {
  const [year, number] = month.split("-").map(Number);
  const date = new Date(Date.UTC(year, number - 1, 1));
  return new Intl.DateTimeFormat(locale.startsWith("vi") ? "vi-VN" : "en-US", {
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

function MetricCard({
  label,
  value,
  note,
  accent = false,
}: {
  label: string;
  value: string;
  note?: string;
  accent?: boolean;
}) {
  return (
    <article className={`border-l-2 ${accent ? "border-[#087e89] bg-[#edf6f6]" : "border-[#bfd2db] bg-[#f7fafb]"} px-3 py-3`}>
      <p className="text-site-meta font-bold uppercase tracking-[.12em] text-[#536b7d]">{label}</p>
      <p className="mt-1 font-mono text-lg font-bold tracking-tight text-[#173a54] sm:text-xl">{value}</p>
      {note && <p className="mt-1 text-site-meta leading-relaxed text-[#536b7d]">{note}</p>}
    </article>
  );
}

function AnalyticsChart({
  rows,
  selectedMonth,
  locale,
}: {
  rows: MonthlyMetric[];
  selectedMonth: string;
  locale: string;
}) {
  const width = 700;
  const height = 278;
  const left = 58;
  const right = 18;
  const top = 18;
  const bottom = 46;
  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;
  const maxValue = Math.max(1200, ...rows.map((row) => row.revenue), ...rows.map((row) => row.cogs));
  const tick = Math.ceil(maxValue / 4 / 100) * 100;
  const axisMax = Math.max(400, tick * 4);
  const xAt = (index: number) => left + (rows.length <= 1 ? chartWidth / 2 : (chartWidth * index) / (rows.length - 1));
  const yAt = (value: number) => top + chartHeight - (value / axisMax) * chartHeight;
  const revenuePath = rows.map((row, index) => `${index ? "L" : "M"}${xAt(index)} ${yAt(row.revenue)}`).join(" ");
  const cogsPath = rows.map((row, index) => `${index ? "L" : "M"}${xAt(index)} ${yAt(row.cogs)}`).join(" ");
  const unit = locale.startsWith("vi") ? "triệu VND" : "VND million";
  const title = locale.startsWith("vi") ? "Doanh thu và giá vốn theo tháng" : "Monthly revenue and cost of goods sold";

  return (
    <svg className="h-auto w-full" viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="enterprise-chart-title enterprise-chart-desc">
      <title id="enterprise-chart-title">{title}</title>
      <desc id="enterprise-chart-desc">{locale.startsWith("vi") ? `Đơn vị ${unit}. Bảng dữ liệu bên dưới cung cấp giá trị có thể đọc bằng trình đọc màn hình.` : `Units: ${unit}. The table below provides the values in screen-reader accessible form.`}</desc>
      {Array.from({ length: 5 }, (_, index) => {
        const value = axisMax - index * tick;
        const y = yAt(value);
        return <g key={value}>
          <path d={`M${left} ${y}H${width - right}`} stroke="#dce7eb" strokeWidth="1" />
          <text x={left - 9} y={y + 4} textAnchor="end" fill="#536b7d" fontSize="12">{formatNumber(locale, value)}</text>
        </g>;
      })}
      <path d={`M${left} ${top}V${top + chartHeight}H${width - right}`} fill="none" stroke="#a9bdc7" strokeWidth="1.2" />
      <path d={revenuePath} fill="none" stroke="#087e89" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d={cogsPath} fill="none" stroke="#db8b3c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 5" />
      {rows.map((row, index) => {
        const selected = row.month === selectedMonth;
        return <g key={row.month}>
          <circle cx={xAt(index)} cy={yAt(row.revenue)} r={selected ? 6 : 4} fill="#fff" stroke="#087e89" strokeWidth={selected ? 3 : 2} />
          <circle cx={xAt(index)} cy={yAt(row.cogs)} r={selected ? 5 : 3.5} fill="#fff" stroke="#db8b3c" strokeWidth={selected ? 2.5 : 1.8} />
          <text x={xAt(index)} y={height - 19} textAnchor={index === 0 ? "start" : index === rows.length - 1 ? "end" : "middle"} fill={selected ? "#173a54" : "#718794"} fontSize="13" fontWeight={selected ? "700" : "500"}>{monthLabel(locale, row.month)}</text>
        </g>;
      })}
      <g transform={`translate(${left + 8} ${height - 11})`}>
        <path d="M0 0h17" stroke="#087e89" strokeWidth="3" />
        <text x="23" y="4" fill="#536b7d" fontSize="12">{locale.startsWith("vi") ? "Doanh thu" : "Revenue"}</text>
        <path d="M128 0h17" stroke="#db8b3c" strokeWidth="2.5" strokeDasharray="5 3" />
        <text x="151" y="4" fill="#536b7d" fontSize="12">{locale.startsWith("vi") ? "Giá vốn" : "COGS"}</text>
        <text x="270" y="4" fill="#536b7d" fontSize="11">{unit}</text>
      </g>
    </svg>
  );
}

export default function EnterpriseDemo({ locale }: { locale: string }) {
  const isVi = locale.startsWith("vi");
  const prefix = useId().replaceAll(":", "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [activeTab, setActiveTab] = useState<DemoTab>("knowledge");
  const [selectedQuestionId, setSelectedQuestionId] = useState("qc");
  const [selectedPeriod, setSelectedPeriod] = useState<AnalyticsPeriod>("Q2");
  const [selectedMonth, setSelectedMonth] = useState("2026-04");
  const [sampleLoaded, setSampleLoaded] = useState(true);
  const [evidenceDocumentId, setEvidenceDocumentId] = useState<string | null>(null);
  const [showTable, setShowTable] = useState(false);

  const selectedQuestion = getQuestion(selectedQuestionId);
  const citedDocuments = selectedQuestion?.citationIds
    .map((citationId) => getCurrentCitation(citationId))
    .filter((document) => document !== undefined) ?? [];
  const selectedEvidence = evidenceDocumentId
    ? getCurrentCitation(evidenceDocumentId)
    : undefined;
  const periodRows = recordsForPeriod(demoData.monthly, selectedPeriod);
  const periodMetrics = calculateMetrics(periodRows);
  const q1Metrics = calculateMetrics(recordsForPeriod(demoData.monthly, "Q1"));
  const q2Metrics = calculateMetrics(recordsForPeriod(demoData.monthly, "Q2"));
  const revenueChange = percentageChange(q2Metrics.revenue, q1Metrics.revenue);
  const profitChange = percentageChange(q2Metrics.grossProfit, q1Metrics.grossProfit);
  const marginChange = percentagePointChange(q2Metrics.grossMargin, q1Metrics.grossMargin);
  const filteredRows = monthlyMetrics(periodRows);
  const currentMonth = filteredRows.some((row) => row.month === selectedMonth)
    ? selectedMonth
    : filteredRows[0]?.month ?? "";
  const q1ProductA = productRevenue(recordsForPeriod(demoData.monthly, "Q1"), "A");
  const q2ProductA = productRevenue(recordsForPeriod(demoData.monthly, "Q2"), "A");

  const text = {
    synthetic: isVi ? "Mô phỏng tương tác · Dữ liệu giả lập, không kết nối hệ thống thật" : "Interactive demonstration · Synthetic data, no live system connection",
    tabs: {
      knowledge: isVi ? "Hỏi đáp tài liệu" : "Knowledge Q&A",
      analytics: isVi ? "Phân tích kinh doanh" : "Business analytics",
      strategy: isVi ? "Hỗ trợ chiến lược" : "Strategy support",
    },
  };

  const resetDemo = () => {
    setSampleLoaded(true);
    setActiveTab("knowledge");
    setSelectedQuestionId("qc");
    setSelectedPeriod("Q2");
    setSelectedMonth("2026-04");
    setEvidenceDocumentId(null);
    setShowTable(false);
  };

  const handleTabKeys = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = tabIds.indexOf(activeTab);
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % tabIds.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex + tabIds.length - 1) % tabIds.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabIds.length - 1;
    if (nextIndex !== currentIndex) {
      event.preventDefault();
      setActiveTab(tabIds[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const openEvidence = (id: string) => {
    setEvidenceDocumentId(id);
  };

  const changePeriod = (period: AnalyticsPeriod) => {
    setSelectedPeriod(period);
    const nextRows = recordsForPeriod(demoData.monthly, period);
    setSelectedMonth(nextRows[0]?.month ?? "");
  };

  return (
    <section id="nd-enterprise-ai-demo" aria-labelledby={`${prefix}-demo-title`} className="scroll-mt-24 border-y border-[#d1e0e7] bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 max-[420px]:pr-14 sm:px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="mb-6 flex flex-col justify-between gap-4 lg:mb-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-2 font-mono text-site-meta font-bold uppercase tracking-[.16em] text-[#076d77]">ND ENTERPRISE AI / {isVi ? "MÔ PHỎNG TƯƠNG TÁC" : "INTERACTIVE WORKBENCH"}</p>
            <h2 id={`${prefix}-demo-title`} className="text-2xl font-black leading-tight tracking-tight text-[#102a43] sm:text-3xl">{isVi ? "Xem tri thức và dữ liệu trở thành căn cứ hành động" : "See knowledge and data become decision evidence"}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#536b7d]">{isVi ? "Chọn một tác vụ để xem nguồn, phép tính và giới hạn của mô phỏng. RAG tìm trong tài liệu được phép; analytics tính từ dữ liệu có cấu trúc đã kiểm chứng." : "Choose a task to inspect its source, calculation, and simulation limits. RAG retrieves permitted documents; analytics calculates from validated structured data."}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[#cbdde5] bg-[#f4f8fa] px-3 py-2.5 lg:max-w-[330px]">
            <p className="flex items-start gap-2 text-site-copy-sm font-semibold leading-relaxed text-[#31566d]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#076d77]" aria-hidden="true" />{text.synthetic}</p>
            <button type="button" onClick={resetDemo} className="inline-flex min-h-9 items-center gap-1.5 border border-[#cbdde5] bg-white px-2.5 text-site-copy-sm font-semibold text-[#405d70] hover:border-[#087e89] hover:text-[#076d77] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />{isVi ? "Đặt lại" : "Reset"}
            </button>
          </div>
        </div>

        <div className="overflow-hidden border border-[#bfcfd8] bg-[#f7fafb] shadow-[0_12px_32px_rgba(16,42,67,0.055)]">
          <div className="flex flex-col gap-3 border-b border-[#d4e1e7] bg-[#edf4f7] px-3 py-3 sm:px-4 md:flex-row md:items-center md:justify-between">
            <div className="flex min-w-0 items-center gap-2 overflow-x-auto" role="tablist" aria-label={isVi ? "Chọn mô phỏng" : "Choose a demonstration"} onKeyDown={handleTabKeys}>
              {tabIds.map((tab, index) => {
                const active = activeTab === tab;
                const Icon = tab === "knowledge" ? Search : tab === "analytics" ? ChartColumn : Target;
                return <button key={tab} ref={(node) => { tabRefs.current[index] = node; }} id={`${prefix}-tab-${tab}`} type="button" role="tab" aria-selected={active} aria-controls={`${prefix}-panel-${tab}`} tabIndex={active ? 0 : -1} onClick={() => setActiveTab(tab)} className={`inline-flex min-h-10 shrink-0 items-center gap-2 border-b-2 px-3 text-site-copy-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89] motion-reduce:transition-none ${active ? "border-[#087e89] bg-white text-[#173a54]" : "border-transparent text-[#536b7d] hover:bg-white/70 hover:text-[#173a54]"}`}>
                  <Icon className="h-4 w-4 text-[#076d77]" aria-hidden="true" />{text.tabs[tab]}
                </button>;
              })}
            </div>
            <div className="flex items-center gap-2 self-start md:self-auto">
              {sampleLoaded ? (
                <button type="button" onClick={() => { setSampleLoaded(false); setEvidenceDocumentId(null); }} className="min-h-9 border border-[#cbdde5] bg-white px-3 text-site-copy-sm font-semibold text-[#536b7d] hover:border-[#a8bdc7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">{isVi ? "Xóa dữ liệu mẫu" : "Clear sample"}</button>
              ) : (
                <button type="button" onClick={() => setSampleLoaded(true)} className="min-h-9 border border-[#087e89] bg-[#087e89] px-3 text-site-copy-sm font-bold text-white hover:bg-[#076d77] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">{isVi ? "Nạp dữ liệu mẫu" : "Load sample data"}</button>
              )}
            </div>
          </div>

          {!sampleLoaded ? (
            <div className="grid min-h-[330px] place-items-center px-5 py-12 text-center" role="status">
              <div className="max-w-md">
                <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-[#c8dce2] bg-white text-[#076d77]"><CircleHelp className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="text-lg font-bold text-[#173a54]">{isVi ? "Chưa nạp dữ liệu mô phỏng" : "No sample data loaded"}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#536b7d]">{isVi ? "Không có câu trả lời, số liệu hoặc nguồn nào được hiển thị cho đến khi bạn nạp lại bộ dữ liệu mô phỏng." : "No answer, metric, or source is shown until you load the synthetic fixture again."}</p>
                <button type="button" onClick={() => setSampleLoaded(true)} className="mt-5 inline-flex min-h-10 items-center gap-2 bg-[#087e89] px-4 text-sm font-bold text-white hover:bg-[#076d77] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">{isVi ? "Nạp dữ liệu mẫu" : "Load sample data"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
              </div>
            </div>
          ) : <>
            <div id={`${prefix}-panel-knowledge`} role="tabpanel" aria-labelledby={`${prefix}-tab-knowledge`} hidden={activeTab !== "knowledge"} className={`${activeTab === "knowledge" ? "grid" : "hidden"} min-h-[420px] lg:grid-cols-[.8fr_1.16fr_.9fr]`}>
              <aside className="border-b border-[#d8e3e8] bg-[#f5f8fa] lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between border-b border-[#d8e3e8] px-4 py-3">
                  <h3 className="text-site-copy-sm font-bold uppercase tracking-[.12em] text-[#31566d]">{isVi ? "Câu hỏi mẫu" : "Sample questions"}</h3>
                  <span className="font-mono text-site-meta text-[#536b7d]">{isVi ? "01—04" : "01—04"}</span>
                </div>
                <div className="divide-y divide-[#e1e9ed]">
                  {demoData.questions.map((question, index) => <button key={question.id} type="button" aria-pressed={selectedQuestionId === question.id} onClick={() => { setSelectedQuestionId(question.id); setEvidenceDocumentId(null); }} className={`flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#087e89] motion-reduce:transition-none ${selectedQuestionId === question.id ? "bg-white" : "hover:bg-white/75"}`}>
                    <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center border font-mono text-site-meta font-bold ${selectedQuestionId === question.id ? "border-[#087e89] bg-[#eaf4f4] text-[#076d77]" : "border-[#d5e1e7] bg-white text-[#536b7d]"}`}>0{index + 1}</span>
                    <span className="min-w-0">
                      <span className="block text-site-copy-sm font-semibold leading-relaxed text-[#173a54]">{question.question[isVi ? "vi" : "en"]}</span>
                      <span className="mt-1 block font-mono text-site-meta text-[#536b7d]">{question.citationIds.length ? (isVi ? "Có căn cứ trong dữ liệu mẫu" : "Evidence in fixture") : (isVi ? "Không có bằng chứng" : "No evidence")}</span>
                    </span>
                  </button>)}
                </div>
                <div className="border-t border-[#d8e3e8] px-4 py-3">
                  <p className="mb-2 text-site-meta font-bold uppercase tracking-[.12em] text-[#536b7d]">{isVi ? "Tài liệu hiện hành" : "Current documents"}</p>
                  <ul className="space-y-1.5">{currentDocuments.map((document) => <li key={document.id} className="flex items-center gap-2 text-site-meta text-[#536b7d]"><FileText className="h-3 w-3 shrink-0 text-[#076d77]" aria-hidden="true" />{document.id}</li>)}</ul>
                </div>
              </aside>

              <div className="min-w-0 border-b border-[#d8e3e8] bg-white px-4 py-4 sm:px-5 lg:border-b-0 lg:border-r">
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#e1e9ed] pb-3">
                  <div>
                    <p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">{isVi ? "TRUY XUẤT TRI THỨC" : "KNOWLEDGE RETRIEVAL"}</p>
                    <h3 className="mt-1 text-sm font-bold text-[#173a54]">{isVi ? "Câu hỏi" : "Question"}</h3>
                  </div>
                  <Search className="h-4 w-4 text-[#076d77]" aria-hidden="true" />
                </div>
                <p className="border-l-2 border-[#168eae] bg-[#f6f9fa] px-3 py-2.5 text-site-copy font-semibold leading-relaxed text-[#173a54]">{selectedQuestion?.question[isVi ? "vi" : "en"]}</p>
                <div className="mt-5">
                  <p className="mb-2 text-site-meta font-bold uppercase tracking-[.12em] text-[#536b7d]">{isVi ? "Câu trả lời mô phỏng" : "Simulated answer"}</p>
                  <p className="text-site-copy leading-[1.8] text-[#405d70]">{selectedQuestion?.answer[isVi ? "vi" : "en"]}</p>
                </div>
                {citedDocuments.length > 0 ? <div className="mt-5 border-t border-[#e1e9ed] pt-3">
                  <p className="mb-2 text-site-meta font-bold uppercase tracking-[.12em] text-[#536b7d]">{isVi ? "Nguồn được dùng" : "Sources used"}</p>
                  <div className="flex flex-wrap gap-2">{citedDocuments.map((document, index) => <button key={document.id} type="button" onClick={() => openEvidence(document.id)} aria-expanded={evidenceDocumentId === document.id} className="inline-flex min-h-9 items-center gap-2 border border-[#b9d2d9] bg-[#f2f8f8] px-2.5 text-left text-site-copy-sm font-semibold text-[#17636b] hover:border-[#087e89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
                    <span className="font-mono text-site-meta">[{index + 1}]</span>{document.id} v{document.version}, p.{document.page} §{document.section}
                  </button>)}</div>
                </div> : <div className="mt-5 flex items-start gap-2 border border-[#e4d4b6] bg-[#fcf8ef] p-3 text-site-copy-sm leading-relaxed text-[#745d39]" role="status"><CircleHelp className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{isVi ? "Không đủ bằng chứng trong tài liệu mẫu. Hệ thống cần từ chối suy đoán và yêu cầu nguồn được phê duyệt." : "Insufficient evidence in the sample documents. The system should abstain rather than guess and request an approved source."}</div>}
                <p className="mt-4 border-t border-[#eef2f4] pt-3 text-site-meta leading-relaxed text-[#536b7d]">{isVi ? "RAG tìm trong nội dung được phép rồi tạo câu trả lời có dẫn nguồn; nạp tài liệu không đồng nghĩa với huấn luyện lại mô hình." : "RAG retrieves permitted content to produce a cited answer; adding a document does not mean model retraining."}</p>
              </div>

              <aside className="min-w-0 bg-[#f8fafb] px-4 py-4 sm:px-5">
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#e1e9ed] pb-3">
                  <div>
                    <p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">{isVi ? "KIỂM TRA NGUỒN" : "SOURCE INSPECTOR"}</p>
                    <h3 className="mt-1 text-sm font-bold text-[#173a54]">{isVi ? "Bằng chứng" : "Evidence"}</h3>
                  </div>
                  <FileText className="h-4 w-4 text-[#076d77]" aria-hidden="true" />
                </div>
                {selectedEvidence ? <div>
                  <div className="flex items-start justify-between gap-2 border-b border-[#e2eaee] pb-3">
                    <div><p className="font-mono text-site-meta font-bold text-[#076d77]">{selectedEvidence.id} · v{selectedEvidence.version}</p><p className="mt-1 text-site-copy-sm leading-relaxed text-[#536b7d]">{selectedEvidence.title[isVi ? "vi" : "en"]}</p></div>
                    <span className="shrink-0 border border-[#c9dadd] bg-white px-1.5 py-1 font-mono text-site-meta text-[#536b7d]">p.{selectedEvidence.page} §{selectedEvidence.section}</span>
                  </div>
                  <blockquote className="mt-4 border-l-2 border-[#087e89] bg-white px-3 py-3 text-site-copy-sm leading-[1.75] text-[#405d70]">“{selectedEvidence.excerpt[isVi ? "vi" : "en"]}”</blockquote>
                  <p className="mt-3 text-site-meta leading-relaxed text-[#536b7d]">{isVi ? "Đoạn trích khớp với câu hỏi đã chọn; chỉ bản hiện hành được đưa vào kết quả mẫu." : "This excerpt matches the selected question; only the current version is included in the sample answer."}</p>
                </div> : <div className="flex min-h-[190px] flex-col items-start justify-center border border-dashed border-[#c9d9e0] bg-white px-4 py-5">
                  <span className="mb-3 grid h-9 w-9 place-items-center border border-[#d7e4e9] bg-[#f4f8fa] text-[#076d77]"><FileText className="h-4 w-4" aria-hidden="true" /></span>
                  <p className="text-site-copy-sm font-semibold text-[#536b7d]">{isVi ? "Chọn trích dẫn để xem đoạn nguồn" : "Select a citation to inspect its source"}</p>
                  <p className="mt-1 text-site-meta leading-relaxed text-[#536b7d]">{isVi ? "Tài liệu, phiên bản, trang/mục và đoạn liên quan hiển thị tại đây." : "The source, version, page/section, and relevant excerpt appear here."}</p>
                </div>}
              </aside>
            </div>

            <div id={`${prefix}-panel-analytics`} role="tabpanel" aria-labelledby={`${prefix}-tab-analytics`} hidden={activeTab !== "analytics"} className="min-w-0 bg-white">
              <div className="grid lg:grid-cols-[1.4fr_.8fr]">
                <div className="min-w-0 border-b border-[#d8e3e8] p-4 sm:p-5 lg:border-b-0 lg:border-r">
                  <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">{isVi ? "SỐ LIỆU GIẢ LẬP · TRIỆU VND" : "SYNTHETIC DATA · VND MILLION"}</p>
                      <h3 className="mt-1 text-sm font-bold text-[#173a54]">{isVi ? "Doanh thu & giá vốn" : "Revenue & cost of goods sold"}</h3>
                    </div>
                    <div className="flex items-center gap-1 border border-[#d5e2e8] bg-[#f7fafb] p-1" aria-label={isVi ? "Chọn kỳ dữ liệu" : "Select reporting period"}>
                      {(["Q1", "Q2", "H1"] as AnalyticsPeriod[]).map((period) => <button key={period} type="button" aria-pressed={selectedPeriod === period} onClick={() => changePeriod(period)} className={`min-h-8 min-w-12 px-2 text-site-copy-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89] ${selectedPeriod === period ? "bg-[#173a54] text-white" : "text-[#536b7d] hover:bg-white"}`}>{period}</button>)}
                    </div>
                  </div>
                  <div className="border border-[#e0e9ed] bg-[#fbfcfd] p-2 sm:p-3">
                    <AnalyticsChart rows={filteredRows} selectedMonth={currentMonth} locale={locale} />
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e3ebef] pt-3">
                    <p className="text-site-meta leading-relaxed text-[#536b7d]">{isVi ? `Nguồn: ${demoData.source} · cập nhật ${demoData.asOf}` : `Source: ${demoData.source} · as of ${demoData.asOf}`}</p>
                    <button type="button" aria-expanded={showTable} aria-controls={`${prefix}-source-table`} onClick={() => setShowTable((visible) => !visible)} className="inline-flex min-h-9 items-center gap-2 border border-[#cbdde5] bg-white px-3 text-site-copy-sm font-semibold text-[#31566d] hover:border-[#087e89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
                      <Table2 className="h-3.5 w-3.5" aria-hidden="true" />{showTable ? (isVi ? "Ẩn bảng nguồn" : "Hide source table") : (isVi ? "Xem bảng nguồn" : "View source table")}
                    </button>
                  </div>
                  {showTable && <div id={`${prefix}-source-table`} className="mt-3 overflow-x-auto border border-[#d8e3e8]">
                    <table className="w-full min-w-[560px] border-collapse text-left text-site-copy-sm">
                      <caption className="sr-only">{isVi ? "Dữ liệu doanh thu và giá vốn giả lập theo tháng, triệu VND" : "Synthetic monthly revenue and COGS source data, VND million"}</caption>
                      <thead className="bg-[#edf4f7] text-[#31566d]"><tr><th scope="col" className="px-3 py-2 font-bold">{isVi ? "Tháng" : "Month"}</th><th scope="col" className="px-3 py-2 text-right font-bold">{isVi ? "Doanh thu" : "Revenue"}</th><th scope="col" className="px-3 py-2 text-right font-bold">{isVi ? "Giá vốn" : "COGS"}</th><th scope="col" className="px-3 py-2 text-right font-bold">{isVi ? "Lợi nhuận gộp" : "Gross profit"}</th></tr></thead>
                      <tbody className="divide-y divide-[#e4ecef] bg-white">{filteredRows.map((row) => <tr key={row.month} aria-current={currentMonth === row.month ? "true" : undefined} className={currentMonth === row.month ? "bg-[#f0f7f7]" : ""}>
                        <th scope="row" className="px-3 py-2 font-medium text-[#405d70]"><button type="button" aria-pressed={currentMonth === row.month} onClick={() => setSelectedMonth(row.month)} className="min-h-8 border-b border-dotted border-[#8296a2] text-left hover:text-[#076d77] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087e89]">{monthLabel(locale, row.month)} 2026</button></th>
                        <td className="px-3 py-2 text-right font-mono text-[#405d70]">{formatNumber(locale, row.revenue)}</td><td className="px-3 py-2 text-right font-mono text-[#405d70]">{formatNumber(locale, row.cogs)}</td><td className="px-3 py-2 text-right font-mono text-[#405d70]">{formatNumber(locale, row.grossProfit)}</td>
                      </tr>)}</tbody>
                    </table>
                  </div>}
                </div>
                <aside className="flex flex-col gap-4 bg-[#f7fafb] p-4 sm:p-5">
                  <div className="flex items-center justify-between border-b border-[#dce7eb] pb-3">
                    <div><p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">{isVi ? "TÓM TẮT CÓ CĂN CỨ" : "EVIDENCE-LED SUMMARY"}</p><h3 className="mt-1 text-sm font-bold text-[#173a54]">{selectedPeriod}</h3></div>
                    <ChartColumn className="h-4 w-4 text-[#076d77]" aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <MetricCard label={isVi ? "Doanh thu" : "Revenue"} value={formatNumber(locale, periodMetrics.revenue)} note={isVi ? "triệu VND" : "VND million"} accent />
                    <MetricCard label={isVi ? "Giá vốn" : "COGS"} value={formatNumber(locale, periodMetrics.cogs)} note={isVi ? "triệu VND" : "VND million"} />
                    <MetricCard label={isVi ? "Lợi nhuận gộp" : "Gross profit"} value={formatNumber(locale, periodMetrics.grossProfit)} note={isVi ? "doanh thu − giá vốn" : "revenue − COGS"} />
                    <MetricCard label={isVi ? "Biên gộp" : "Gross margin"} value={periodMetrics.grossMargin == null ? "—" : `${formatNumber(locale, periodMetrics.grossMargin, 1)}%`} note={isVi ? "lãi gộp / doanh thu" : "gross profit / revenue"} />
                  </div>
                  <div className="border-l-2 border-[#087e89] bg-white px-3 py-3 text-site-copy-sm leading-[1.75] text-[#405d70]">
                    {selectedPeriod === "Q2" ? isVi ? <>Doanh thu quý II tăng <strong>{formatPercent(locale, revenueChange, true)}</strong> so với quý I, nhưng biên lợi nhuận gộp giảm từ <strong>{formatNumber(locale, q1Metrics.grossMargin ?? 0, 1)}%</strong> xuống <strong>{formatNumber(locale, q2Metrics.grossMargin ?? 0, 1)}%</strong>. Giá vốn tăng nhanh hơn doanh thu; dữ liệu này chưa xác định nguyên nhân.</> : <>Q2 revenue increased <strong>{formatPercent(locale, revenueChange, true)}</strong> versus Q1, while gross margin fell from <strong>{formatNumber(locale, q1Metrics.grossMargin ?? 0, 1)}%</strong> to <strong>{formatNumber(locale, q2Metrics.grossMargin ?? 0, 1)}%</strong>. COGS grew faster than revenue; these data do not establish the cause.</> : selectedPeriod === "Q1" ? isVi ? "Quý I là kỳ nền của dữ liệu mô phỏng; chưa có dữ liệu quý trước để so sánh tăng trưởng." : "Q1 is the fixture baseline; no earlier quarter is available for comparison." : isVi ? "Nửa đầu năm có tổng hợp 6 tháng; dữ liệu mô phỏng không có kỳ H1 trước đó để so sánh." : "H1 aggregates six months; the fixture has no previous half-year for comparison."}
                  </div>
                  {selectedPeriod === "Q2" && <div className="border border-[#e0e8ec] bg-white px-3 py-3">
                    <p className="text-site-meta font-bold uppercase tracking-[.12em] text-[#536b7d]">{isVi ? "So với quý I" : "Compared with Q1"}</p>
                    <div className="mt-2 grid grid-cols-3 gap-2 text-site-meta"><p className="text-[#536b7d]">{isVi ? "Doanh thu" : "Revenue"}<strong className="mt-1 block font-mono text-[#076d77]">{formatPercent(locale, revenueChange, true)}</strong></p><p className="text-[#536b7d]">{isVi ? "Lợi nhuận gộp" : "Gross profit"}<strong className="mt-1 block font-mono text-[#a85a28]">{formatPercent(locale, profitChange, true)}</strong></p><p className="text-[#536b7d]">{isVi ? "Biên gộp" : "Margin"}<strong className="mt-1 block font-mono text-[#a85a28]">{marginChange == null ? "—" : `${formatNumber(locale, marginChange, 1)} pp`}</strong></p></div>
                    <p className="mt-2 border-t border-[#edf1f3] pt-2 text-site-meta leading-relaxed text-[#536b7d]">{isVi ? `Sản phẩm A đóng góp +${formatNumber(locale, q2ProductA - q1ProductA)} triệu VND vào phần tăng doanh thu; đây chưa phải là giải thích nguyên nhân.` : `Product A contributed +${formatNumber(locale, q2ProductA - q1ProductA)} VND million to the revenue change; this does not explain the cause.`}</p>
                  </div>}
                  <p className="mt-auto border-t border-[#dce7eb] pt-3 text-site-meta leading-relaxed text-[#536b7d]">{isVi ? "Phép tính xác định; phần diễn giải chỉ dùng dữ liệu mô phỏng. Thiếu dữ liệu không được xem là số 0 hoặc một nguyên nhân đã được chứng minh." : "Calculations are deterministic and use only the fixture. Missing evidence is not treated as zero or a proven cause."}</p>
                </aside>
              </div>
            </div>

            <div id={`${prefix}-panel-strategy`} role="tabpanel" aria-labelledby={`${prefix}-tab-strategy`} hidden={activeTab !== "strategy"} className="min-w-0 bg-white">
              <div className="grid lg:grid-cols-[.92fr_1.08fr]">
                <div className="border-b border-[#d8e3e8] p-4 sm:p-5 lg:border-b-0 lg:border-r">
                  <div className="mb-4 flex items-center justify-between border-b border-[#e1e9ed] pb-3"><div><p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">{isVi ? "PHÂN TÍCH CHIẾN LƯỢC" : "STRATEGY SUPPORT"}</p><h3 className="mt-1 text-sm font-bold text-[#173a54]">{isVi ? "Quan sát, giả thuyết, kiểm chứng" : "Observation, hypothesis, validation"}</h3></div><Target className="h-4 w-4 text-[#076d77]" aria-hidden="true" /></div>
                  <div className="space-y-3">
                    <article className="border-l-2 border-[#087e89] bg-[#f3f8f8] px-3 py-3"><p className="font-mono text-site-meta font-bold uppercase tracking-[.1em] text-[#076d77]">{isVi ? "DỮ KIỆN · SỐ LIỆU MÔ PHỎNG" : "OBSERVED · SYNTHETIC DATA"}</p><p className="mt-1 text-site-copy-sm leading-relaxed text-[#405d70]">{isVi ? <>Doanh thu quý II tăng {formatPercent(locale, revenueChange, true)}; biên lợi nhuận gộp giảm {formatNumber(locale, Math.abs(marginChange ?? 0), 1)} điểm phần trăm so với quý I.</> : <>Q2 revenue rose {formatPercent(locale, revenueChange, true)}; gross margin fell {formatNumber(locale, Math.abs(marginChange ?? 0), 1)} percentage points versus Q1.</>}</p><button type="button" onClick={() => { setActiveTab("analytics"); setSelectedPeriod("Q2"); setSelectedMonth("2026-06"); setShowTable(true); }} className="mt-2 inline-flex min-h-8 items-center gap-1 border-b border-dotted border-[#087e89] text-site-meta font-semibold text-[#076d77] hover:text-[#075f68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#087e89]">{isVi ? "Xem căn cứ số liệu" : "Review metric evidence"}<ArrowRight className="h-3 w-3" aria-hidden="true" /></button></article>
                    <article className="border-l-2 border-[#91aab5] bg-[#f6f9fa] px-3 py-3"><p className="font-mono text-site-meta font-bold uppercase tracking-[.1em] text-[#536b7d]">{isVi ? "DIỄN GIẢI · CẦN ĐÁNH GIÁ" : "INTERPRETATION · FOR REVIEW"}</p><p className="mt-1 text-site-copy-sm leading-relaxed text-[#405d70]">{isVi ? <>Tăng trưởng doanh thu chưa chuyển thành lợi nhuận gộp cao hơn: quý II thấp hơn quý I {formatNumber(locale, q1Metrics.grossProfit - q2Metrics.grossProfit)} triệu VND. Nên đối soát hiệu quả theo SKU trước khi chọn phương án mở rộng.</> : <>Revenue growth did not translate into higher gross profit: Q2 is {formatNumber(locale, q1Metrics.grossProfit - q2Metrics.grossProfit)} VND million below Q1. Reconcile SKU economics before choosing a growth action.</>}</p></article>
                    <article className="space-y-3 border-l-2 border-[#d3964e] bg-[#fcf8f1] px-3 py-3">
                      <div><p className="font-mono text-site-meta font-bold uppercase tracking-[.1em] text-[#966a31]">{isVi ? "GIẢ THUYẾT CƠ HỘI · CHƯA XÁC NHẬN" : "OPPORTUNITY HYPOTHESIS · UNVERIFIED"}</p><p className="mt-1 text-site-copy-sm leading-relaxed text-[#69583f]">{isVi ? <>Doanh thu sản phẩm A đóng góp thêm {formatNumber(locale, q2ProductA - q1ProductA)} triệu VND; có thể rà soát cơ cấu hoặc bán kèm, sau khi kiểm tra biên lợi nhuận theo SKU và tỷ lệ mua lại.</> : <>Product A contributed {formatNumber(locale, q2ProductA - q1ProductA)} VND million more revenue; review mix or cross-sell only after validating SKU margin and repeat-purchase data.</>}</p></div>
                      <div className="border-t border-[#eadfce] pt-3"><p className="font-mono text-site-meta font-bold uppercase tracking-[.1em] text-[#966a31]">{isVi ? "GIẢ THUYẾT RỦI RO · CHƯA XÁC NHẬN" : "THREAT HYPOTHESIS · UNVERIFIED"}</p><p className="mt-1 text-site-copy-sm leading-relaxed text-[#69583f]">{isVi ? "Giá vốn tăng nhanh hơn doanh thu có thể liên quan đến giá đầu vào, giá bán, cơ cấu sản phẩm hoặc phân bổ chi phí; số liệu hiện tại chưa xác định nguyên nhân." : "COGS growing faster than revenue could relate to input prices, selling prices, product mix, or cost allocation; current data does not establish the cause."}</p><p className="mt-2 text-site-meta leading-relaxed text-[#745d39]">{isVi ? "Cần giá vốn theo SKU, hóa đơn mua hàng, quy tắc phân bổ và dữ liệu nhu cầu/kênh." : "Needed: SKU-level costs, purchase invoices, allocation rules, and demand/channel data."}</p></div>
                    </article>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-center justify-between border-b border-[#e1e9ed] pb-3"><div><p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">{isVi ? "BẢN NHÁP ƯU TIÊN" : "DRAFT PRIORITIES"}</p><h3 className="mt-1 text-sm font-bold text-[#173a54]">{isVi ? "Hành động để con người xem xét" : "Actions for human review"}</h3></div><span className="border border-[#d8e4e9] bg-[#f6f9fa] px-2 py-1 font-mono text-site-meta text-[#536b7d]">{isVi ? "KHÔNG TỰ ĐỘNG THỰC THI" : "NO AUTO-EXECUTION"}</span></div>
                  <ol className="divide-y divide-[#e3ebef]">
                    {[
                      { owner: isVi ? "CFO / kế toán quản trị" : "CFO / management accounting", time: isVi ? "2 tuần" : "2 weeks", title: isVi ? "Đối soát mức tăng giá vốn theo nhóm sản phẩm" : "Reconcile COGS increase by product group", kpi: isVi ? "Tỷ lệ đối soát chi phí" : "Cost reconciliation completeness", risk: isVi ? "Thiếu phân bổ chi phí có thể làm sai lệch so sánh." : "Missing cost allocation can distort comparisons." },
                      { owner: isVi ? "Kinh doanh + tài chính" : "Sales + finance", time: isVi ? "4 tuần" : "4 weeks", title: isVi ? "Rà soát biên và kịch bản giá cho sản phẩm A" : "Review margin and pricing scenarios for product A", kpi: isVi ? "Biên gộp theo sản phẩm" : "Gross margin by product", risk: isVi ? "Chưa có độ co giãn nhu cầu; cần duyệt trước khi thay đổi giá." : "Demand elasticity is unknown; approve before changing prices." },
                      { owner: isVi ? "Trưởng bộ phận kinh doanh" : "Sales lead", time: isVi ? "4 tuần" : "4 weeks", title: isVi ? "Kiểm chứng xu hướng giữ chân và kênh bán" : "Validate retention and channel trends", kpi: isVi ? "Tỷ lệ mua lại theo nhóm khách hàng" : "Repeat purchase by cohort", risk: isVi ? "Dữ liệu mẫu không có CRM hoặc nhóm khách hàng theo kỳ; chưa thể xác nhận xu hướng." : "The fixture has no CRM/cohort data to verify a trend." },
                    ].map((item, index) => <li key={item.owner} className="grid grid-cols-[28px_1fr] gap-3 py-3 first:pt-0 last:pb-0">
                      <span className="grid h-7 w-7 place-items-center border border-[#cbdde5] bg-[#f5f8fa] font-mono text-site-meta font-bold text-[#076d77]">0{index + 1}</span>
                      <div className="min-w-0"><div className="flex flex-wrap items-baseline justify-between gap-2"><h4 className="text-site-copy-sm font-bold leading-relaxed text-[#173a54]">{item.title}</h4><span className="shrink-0 font-mono text-site-meta text-[#536b7d]">{item.time}</span></div><p className="mt-1 text-site-meta leading-relaxed text-[#536b7d]"><strong className="text-[#31566d]">{isVi ? "Phụ trách:" : "Owner:"}</strong> {item.owner} · <strong className="text-[#31566d]">KPI:</strong> {item.kpi}</p><p className="mt-1 text-site-meta leading-relaxed text-[#536b7d]"><strong>{isVi ? "Rủi ro:" : "Risk:"}</strong> {item.risk}</p></div>
                    </li>)}
                  </ol>
                </div>
              </div>
            </div>
          </>}
        </div>
        <p className="mt-3 text-site-meta leading-relaxed text-[#536b7d]">{isVi ? "Mọi tên tài liệu, số liệu và kết quả trong workbench đều giả lập. Không có API AI, ERP hay kho tri thức nào được gọi." : "All document names, figures, and outputs in this workbench are synthetic. No AI API, ERP, or knowledge store is called."}</p>
      </div>
    </section>
  );
}
