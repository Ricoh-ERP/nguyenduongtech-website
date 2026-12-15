"use client";

import { useEffect, useMemo, useState } from "react";
import { Archive, BookOpenText, Check, ChevronDown, FileSpreadsheet, FileText, Search, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/src/components/ui/dialog";
import type { DemoDocument } from "../demo-data";
import type { RequestDefinition, RequestRuntime } from "./types";
import styles from "./request-flow.module.css";

function iconFor(format: DemoDocument["format"]) {
  if (format === "xlsx" || format === "csv") return FileSpreadsheet;
  return FileText;
}

export default function KnowledgeIndex({
  locale,
  activeRequest,
  activeRuntime,
  docs,
  selectedDocIds,
  inspected,
  focusTargetRef,
  onInspect,
  onClose,
}: {
  locale: "vi" | "en";
  activeRequest: RequestDefinition;
  activeRuntime: RequestRuntime;
  docs: DemoDocument[];
  selectedDocIds: string[];
  inspected: DemoDocument | null;
  focusTargetRef: { current: HTMLElement | null };
  onInspect: (document: DemoDocument) => void;
  onClose: () => void;
}) {
  const isVi = locale === "vi";
  const [filter, setFilter] = useState<"all" | "current" | "archived">("all");
  const [allVisible, setAllVisible] = useState(false);
  const [mobile, setMobile] = useState(false);
  const retrieval = activeRequest.route === "analytics" ? null : activeRequest.retrieval;
  const retrievalReady = activeRuntime.semanticReady || activeRuntime.keywordReady;

  useEffect(() => {
    const media = window.matchMedia("(max-width: 659px)");
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const visibleDocs = useMemo(() => {
    const filtered = docs.filter((document) => filter === "all" || document.status === filter);
    if (!mobile || allVisible) return filtered;
    const ranked = [...(retrieval?.semantic ?? []), ...(retrieval?.keyword ?? [])]
      .map((candidate) => candidate.docId);
    const preferred = [...new Set([...selectedDocIds, ...ranked])];
    const docsById = new Map(filtered.map((document) => [document.id, document]));
    return preferred.map((id) => docsById.get(id)).filter((doc): doc is DemoDocument => Boolean(doc)).slice(0, 6);
  }, [allVisible, docs, filter, mobile, retrieval, selectedDocIds]);

  const candidateRank = (documentId: string, branch: "semantic" | "keyword") => {
    const ready = branch === "semantic" ? activeRuntime.semanticReady : activeRuntime.keywordReady;
    return ready ? retrieval?.[branch]?.find((candidate) => candidate.docId === documentId)?.rank ?? null : null;
  };
  const eligibleCount = activeRequest.route === "analytics"
    ? 0
    : docs.filter((document) => document.status === "current" && activeRequest.allowedCategoriesEn?.includes(document.category.en)).length;
  const archivedCount = docs.filter((document) => document.status === "archived").length;
  const filteredCurrent = docs.filter((document) => document.status === "current" && activeRequest.allowedCategoriesEn?.includes(document.category.en));
  const excludedCount = Math.max(0, docs.filter((document) => document.status === "current").length - filteredCurrent.length);

  return (
    <section aria-labelledby="knowledge-index-title" className="min-w-0 border border-[#cddde4] bg-white">
      <div className="flex flex-col items-start justify-between gap-2 border-b border-[#dbe6ea] px-3 py-3 sm:flex-row sm:items-start sm:gap-3 sm:px-4">
        <div className="min-w-0">
          <p className="font-mono text-site-meta font-bold uppercase tracking-[.12em] text-[#6a7f8c]">02 / {isVi ? "KHO CHỈ MỤC" : "INDEXED LIBRARY"}</p>
          <h4 id="knowledge-index-title" data-library-heading className="mt-1 flex items-center gap-2 text-site-copy font-extrabold text-[#173a54] sm:text-site-copy-lg">
            <BookOpenText className="h-4 w-4 shrink-0 text-[#087e89]" aria-hidden="true" />
            {isVi ? "24 hồ sơ mẫu" : "24 sample records"}
          </h4>
        </div>
        <span data-library-count className="shrink-0 border border-[#cbdce2] bg-[#f5f9fa] px-2 py-1 font-mono text-site-meta font-semibold text-[#526b7d]">23 {isVi ? "hiện hành" : "current"} · {archivedCount} {isVi ? "lưu trữ" : "archived"}</span>
      </div>

      <div className="px-3 pt-3 sm:px-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-site-meta font-bold uppercase tracking-[.08em] text-[#536b7d]">{isVi ? "TRUY VẤN ĐANG ĐƯỢC KIỂM TRA" : "ACTIVE REQUEST SCOPE"} · {activeRequest.id}</p>
          <span className="inline-flex items-center gap-1 text-site-meta font-semibold text-[#536b7d]"><ShieldCheck className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" />{isVi ? "phạm vi minh họa" : "illustrative scope"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" aria-label={isVi ? "Bộ lọc thư viện" : "Library filters"}>
          {(["all", "current", "archived"] as const).map((value) => {
            const label = value === "all" ? (isVi ? "Tất cả 24" : "All 24") : value === "current" ? (isVi ? "Hiện hành" : "Current") : (isVi ? "Lưu trữ" : "Archived");
            return <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={`min-h-10 border px-2.5 font-mono text-site-copy-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89] ${filter === value ? "border-[#087e89] bg-[#eaf4f4] text-[#075f68]" : "border-[#d5e1e6] bg-white text-[#536b7d] hover:border-[#087e89]"}`}>{label}</button>;
          })}
        </div>
      </div>

      <div className="mx-3 mt-3 grid grid-cols-3 gap-1.5 border-y border-[#e3ecef] py-2 font-mono text-site-meta text-[#536b7d] sm:mx-4">
        <span>{isVi ? "ĐƯỢC PHÉP" : "ELIGIBLE"}<strong className="ml-1 text-[#173a54]">{eligibleCount}</strong></span>
        <span>{isVi ? "LƯU TRỮ" : "ARCHIVED"}<strong className="ml-1 text-[#173a54]">{archivedCount}</strong></span>
        <span>{isVi ? "NGOÀI PHẠM VI" : "OUT OF SCOPE"}<strong className="ml-1 text-[#173a54]">{activeRequest.route === "analytics" ? "—" : excludedCount}</strong></span>
      </div>

      {activeRequest.route === "analytics" ? (
        <div className="mx-3 my-3 flex gap-2 border border-[#d7e4e8] bg-[#f7fafb] p-3 text-site-copy-sm leading-relaxed text-[#536b7d] sm:mx-4">
          <Search className="mt-0.5 h-4 w-4 shrink-0 text-[#476d96]" aria-hidden="true" />
          <p>{isVi ? "Yêu cầu R02 dùng bộ số liệu có cấu trúc riêng; không truy xuất hồ sơ tài liệu." : "Request R02 uses a separate structured metrics fixture; it does not retrieve document records."}</p>
        </div>
      ) : (
        <>
          <div className="px-3 pt-3 sm:px-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h5 className="text-site-copy-sm font-bold text-[#173a54]">{retrievalReady ? (isVi ? "ỨNG VIÊN TRUY XUẤT" : "RETRIEVAL CANDIDATES") : (isVi ? "HỒ SƠ TRONG PHẠM VI" : "IN-SCOPE RECORDS")}</h5>
              <span className="font-mono text-site-meta text-[#697f8b]">{retrievalReady ? (isVi ? "thứ hạng theo fixture" : "fixture-ranked") : (isVi ? "chưa chạy tìm kiếm" : "search not started")}</span>
            </div>
            <div className={styles.documentScroll}>
              {visibleDocs.length ? <div className={styles.documentGrid}>
                {visibleDocs.map((document) => {
                const Icon = iconFor(document.format);
                const semanticRank = candidateRank(document.id, "semantic");
                const keywordRank = candidateRank(document.id, "keyword");
                const selected = selectedDocIds.includes(document.id);
                const candidate = semanticRank != null || keywordRank != null;
                const fullLabel = `${document.title[locale]} · ${document.id} · ${document.format.toUpperCase()} · v${document.version} · ${document.category[locale]} · ${isVi ? "trang" : "page"} ${document.page} · ${document.status === "archived" ? (isVi ? "lưu trữ" : "archived") : (isVi ? "hiện hành" : "current")}`;
                return <button key={document.id} type="button" data-doc-id={document.id} data-doc-selected={selected || undefined} onClick={(event) => { focusTargetRef.current = event.currentTarget; onInspect(document); }} title={fullLabel} aria-label={fullLabel} className={`relative flex min-h-[62px] min-w-0 flex-col items-start justify-between border px-2 py-1.5 text-left transition duration-150 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#087e89] ${selected ? "z-[1] scale-[1.02] border-[#3d8867] bg-[#f0f7f2] shadow-[0_2px_8px_rgba(49,128,91,.12)]" : candidate ? "border-[#a9cdd0] bg-[#f6fbfb] hover:border-[#087e89]" : document.status === "archived" ? "border-[#e2e7e9] bg-[#f6f7f7] text-[#75858d] hover:border-[#b4c2c8]" : "border-[#e0e8eb] bg-white hover:border-[#95b6be]"}`}>
                    <span className="flex w-full min-w-0 items-center justify-between gap-1">
                      <Icon className={`h-4 w-4 shrink-0 ${selected ? "text-[#327552]" : document.status === "archived" ? "text-[#8b999f]" : "text-[#607d8d]"}`} aria-hidden="true" />
                      <span className="flex min-w-0 items-center gap-0.5">
                        {semanticRank != null && <span className="font-mono text-site-micro font-bold text-[#426e91]">S{semanticRank}</span>}
                        {keywordRank != null && <span className="font-mono text-site-micro font-bold text-[#527653]">K{keywordRank}</span>}
                        {selected && <span className="grid h-4 w-4 place-items-center bg-[#37825e] text-white"><Check className="h-3 w-3" aria-hidden="true" /></span>}
                        {document.status === "archived" && <Archive className="h-3 w-3 text-[#8b999f]" aria-hidden="true" />}
                      </span>
                    </span>
                    <strong className="block w-full truncate font-mono text-site-meta font-bold text-[#23465c]">{document.id}</strong>
                    <span className="block w-full truncate font-mono text-site-meta text-[#657b86]">{document.format.toUpperCase()} · v{document.version}</span>
                  </button>;
              })}</div> : <p className="border border-[#dfe8eb] px-3 py-4 text-site-copy-sm text-[#687d89]">{isVi ? "Không có hồ sơ phù hợp với bộ lọc này." : "No records match this filter."}</p>}
            </div>
            <button type="button" onClick={() => setAllVisible((value) => !value)} aria-expanded={allVisible} className="mt-2 flex min-h-11 w-full items-center justify-center gap-1 border border-dashed border-[#bdcfd6] bg-[#fafcfc] px-2 text-site-copy-sm font-bold text-[#416276] hover:border-[#087e89] hover:text-[#075f68] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087e89]">
              <span>{allVisible ? (isVi ? "Thu gọn danh sách" : "Show relevant records only") : (isVi ? "Mở toàn bộ 24 hồ sơ" : "Open all 24 records")}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${allVisible ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>
          </div>
        </>
      )}

      <div className="border-t border-[#e0e9ed] px-3 py-2.5 font-mono text-site-meta leading-relaxed text-[#687d89] sm:px-4">
        {isVi ? "Phạm vi và candidate được dựng từ fixture giả lập; đây không phải phân quyền hay telemetry thật." : "Scope and candidates come from the synthetic fixture; this is not live authorization or telemetry."}
      </div>

      <Dialog open={Boolean(inspected)} onOpenChange={(open) => { if (!open) onClose(); }}>
        <DialogContent onCloseAutoFocus={(event) => { if (focusTargetRef.current?.isConnected) { event.preventDefault(); focusTargetRef.current.focus(); } }} className="max-h-[85vh] max-w-xl overflow-y-auto rounded-none border-[#9fb7c1] bg-white p-0 shadow-[0_18px_50px_rgba(23,58,84,.22)]">
          {inspected && <>
            <div className="border-b border-[#d7e3e8] bg-[#f5f9fa] px-5 py-4 pr-14">
              <p className="font-mono text-site-meta font-bold uppercase tracking-[.12em] text-[#087e89]">{isVi ? "HỒ SƠ MẪU · CHI TIẾT NGUỒN" : "SYNTHETIC RECORD · SOURCE DETAIL"}</p>
              <DialogTitle className="mt-1 text-site-lead font-extrabold text-[#173a54]">{inspected.title[locale]}</DialogTitle>
              <DialogDescription className="mt-1 font-mono text-site-copy-sm text-[#536b7d]">{inspected.id} · {inspected.format.toUpperCase()} · v{inspected.version} · {isVi ? "tr." : "p."}{inspected.page} §{inspected.section}</DialogDescription>
            </div>
            <div className="space-y-3 px-5 py-4">
              <div className="grid grid-cols-2 gap-2 text-site-copy-sm">
                <p><span className="block font-mono text-site-meta text-[#71848e]">{isVi ? "NHÓM" : "CATEGORY"}</span><strong className="mt-0.5 block text-[#294b61]">{inspected.category[locale]}</strong></p>
                <p><span className="block font-mono text-site-meta text-[#71848e]">{isVi ? "TRẠNG THÁI" : "STATUS"}</span><strong className="mt-0.5 block text-[#294b61]">{inspected.status === "archived" ? (isVi ? "Lưu trữ" : "Archived") : (isVi ? "Hiện hành" : "Current")}</strong></p>
              </div>
              <p className="border-l-2 border-[#087e89] bg-[#f6f9fa] px-3 py-3 text-site-copy leading-[1.65] text-[#294b61]">{inspected.excerpt[locale]}</p>
              {selectedDocIds.includes(inspected.id) && <p className="inline-flex items-center gap-1.5 text-site-copy-sm font-bold text-[#347651]"><Check className="h-4 w-4" aria-hidden="true" />{isVi ? "Được chọn làm bằng chứng cho yêu cầu hiện tại" : "Selected as evidence for the current request"}</p>}
            </div>
          </>}
        </DialogContent>
      </Dialog>
    </section>
  );
}
