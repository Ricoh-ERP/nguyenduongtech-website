"use client";

import { useState } from "react";
import { Activity, BriefcaseBusiness, Factory, Users } from "lucide-react";
import { roleStories } from "./enterprise-ai.copy";

const roleIcons = [BriefcaseBusiness, Activity, Factory, Users];

export default function EnterpriseOutcomes({ locale }: { locale: string }) {
  const isVi = locale.startsWith("vi");
  const [selectedId, setSelectedId] = useState("executive");
  const active = roleStories.find((item) => item.id === selectedId) ?? roleStories[0];

  return (
    <section aria-labelledby="enterprise-outcomes-title" className="border-b border-[#d1e0e7] bg-[#eaf2f6] py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 max-[420px]:pr-14 sm:px-6 md:px-12 lg:px-16 xl:px-20">
        <div className="grid gap-8 xl:grid-cols-[.72fr_1.28fr] xl:items-start">
          <div>
            <p className="font-mono text-site-meta font-bold uppercase tracking-[.16em] text-[#076d77]">{isVi ? "GIÁ TRỊ THEO NGHIỆP VỤ" : "BUSINESS VALUE BY ROLE"}</p>
            <h2 id="enterprise-outcomes-title" className="mt-2 max-w-lg text-2xl font-black leading-tight tracking-tight text-[#102a43] sm:text-3xl">{isVi ? "Bắt đầu từ quyết định cần cải thiện" : "Start with the decision to improve"}</h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#536b7d]">{isVi ? "Mỗi tác vụ cần nguồn dữ liệu, bằng chứng và người chịu trách nhiệm rõ ràng. Hệ thống hỗ trợ phân tích; quy trình phê duyệt vẫn thuộc doanh nghiệp." : "Each task needs an explicit source, evidence, and owner. The system supports analysis; approval remains with the organization."}</p>
            <div className="mt-6 border-t border-[#cddde5]">
              {roleStories.map((item, index) => {
                const Icon = roleIcons[index];
                const activeRole = item.id === selectedId;
                return <button key={item.id} type="button" aria-pressed={activeRole} onClick={() => setSelectedId(item.id)} className={`flex min-h-12 w-full items-center justify-between gap-3 border-b border-[#cddde5] px-1 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#087e89] motion-reduce:transition-none ${activeRole ? "text-[#076d77]" : "text-[#536b7d] hover:bg-white/60 hover:text-[#173a54]"}`}>
                  <span className="flex min-w-0 items-center gap-3"><span className="font-mono text-site-meta text-[#536b7d]">0{index + 1}</span><Icon className="h-4 w-4 shrink-0" aria-hidden="true" /><span className="text-site-copy font-bold">{item.title[isVi ? "vi" : "en"]}</span></span>
                  <span aria-hidden="true" className={`h-2 w-2 shrink-0 ${activeRole ? "bg-[#087e89]" : "border border-[#aebfc8]"}`} />
                </button>;
              })}
            </div>
          </div>

          <div className="min-w-0 border border-[#c5d7e0] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dce7eb] bg-[#f6f9fa] px-4 py-3 sm:px-5">
              <div><p className="font-mono text-site-meta font-bold uppercase tracking-[.14em] text-[#076d77]">{isVi ? "CÂU HỎI → DỮ LIỆU → CĂN CỨ → HÀNH ĐỘNG" : "QUESTION → DATA → EVIDENCE → ACTION"}</p><h3 className="mt-1 text-base font-bold text-[#173a54]">{active.title[isVi ? "vi" : "en"]}</h3></div>
              <span className="border border-[#d5e2e8] bg-white px-2 py-1 font-mono text-site-meta text-[#536b7d]">{isVi ? "AI HỖ TRỢ · NGƯỜI DUYỆT" : "AI-ASSISTED · HUMAN-APPROVED"}</span>
            </div>
            <div className="grid sm:grid-cols-2">
              <div className="border-b border-[#e0e9ed] p-4 sm:border-r sm:p-5">
                <span className="font-mono text-site-meta font-bold tracking-[.12em] text-[#076d77]">01 / {isVi ? "CÂU HỎI" : "QUESTION"}</span>
                <p className="mt-2 text-site-copy font-semibold leading-relaxed text-[#173a54]">{active.question[isVi ? "vi" : "en"]}</p>
                <span className="mt-5 block font-mono text-site-meta font-bold tracking-[.12em] text-[#536b7d]">02 / {isVi ? "NGUỒN DỮ LIỆU" : "DATA INPUT"}</span>
                <p className="mt-2 text-site-copy-sm leading-relaxed text-[#536b7d]">{active.source[isVi ? "vi" : "en"]}</p>
              </div>
              <div className="border-b border-[#e0e9ed] p-4 sm:p-5">
                <span className="font-mono text-site-meta font-bold tracking-[.12em] text-[#076d77]">03 / {isVi ? "ĐẦU RA CÓ CĂN CỨ" : "EVIDENCE-LED OUTPUT"}</span>
                <p className="mt-2 text-site-copy-sm leading-relaxed text-[#536b7d]">{active.insight[isVi ? "vi" : "en"]}</p>
                <span className="mt-5 block font-mono text-site-meta font-bold tracking-[.12em] text-[#536b7d]">04 / {isVi ? "BƯỚC TIẾP THEO" : "NEXT STEP"}</span>
                <p className="mt-2 text-site-copy-sm leading-relaxed text-[#536b7d]">{active.nextStep[isVi ? "vi" : "en"]}</p>
              </div>
            </div>
            <p className="border-l-2 border-[#d3964e] bg-[#fcf8f1] px-4 py-3 text-site-copy-sm leading-relaxed text-[#745d39] sm:px-5">{active.boundary[isVi ? "vi" : "en"]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
