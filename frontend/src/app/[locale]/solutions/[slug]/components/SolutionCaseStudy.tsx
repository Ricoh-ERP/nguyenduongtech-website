import React from "react";

interface CaseStudyDetails {
  title: string;
  challenge: string;
  implementation: string;
  outcome: string;
  roi: string;
}

interface SolutionCaseStudyProps {
  locale: string;
  caseStudy: CaseStudyDetails;
}

/**
 * SolutionCaseStudy component.
 * Renders the highlights, challenges, implementations, and ROI metrics of a typical project.
 */
export default function SolutionCaseStudy({
  locale,
  caseStudy,
}: SolutionCaseStudyProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#E8351A]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6 text-left">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
              {locale === "vi" ? "DỰ ÁN ĐIỂN HÌNH" : "FEATURED IMPLEMENTATION"}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-sans">
              {caseStudy.title}
            </h3>

            <div className="space-y-4 text-sm font-light">
              <p className="text-gray-400 leading-relaxed">
                <strong className="text-white font-mono">
                  {locale === "vi" ? "Bối cảnh: " : "Challenge: "}
                </strong>
                {caseStudy.challenge}
              </p>
              <p className="text-gray-400 leading-relaxed">
                <strong className="text-white font-mono">
                  {locale === "vi" ? "Triển khai: " : "Implementation: "}
                </strong>
                {caseStudy.implementation}
              </p>
              <p className="text-gray-400 leading-relaxed">
                <strong className="text-white font-mono">
                  {locale === "vi" ? "Kết quả: " : "Outcome: "}
                </strong>
                {caseStudy.outcome}
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white/5 border border-white/10 p-8 rounded-sm text-center space-y-4">
            <span className="text-site-meta font-mono text-gray-500 uppercase tracking-widest block">
              {locale === "vi" ? "MỨC ĐỘ HIỆU QUẢ" : "ROI METRIC"}
            </span>
            <div className="text-4xl font-black text-white font-mono">
              {caseStudy.roi}
            </div>
            <p className="text-xs text-gray-400 leading-normal font-light">
              {locale === "vi"
                ? "Đo lường từ báo cáo kiểm toán hiệu suất vận hành của doanh nghiệp."
                : "Verified through internal operational review metrics post-deployment."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
