import React from "react";
import { BadgeCheck } from "lucide-react";

interface UseCaseItem {
  industry: string;
  challenge: string;
  solution: string;
  outcome: string;
}

interface SolutionUseCasesProps {
  locale: string;
  useCases: UseCaseItem[];
}

/**
 * SolutionUseCases component.
 * Renders target industry use cases detailing the challenges, solution mechanics, and outcomes.
 */
export default function SolutionUseCases({
  locale,
  useCases,
}: SolutionUseCasesProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {locale === "vi" ? "KỊCH BẢN TRIỂN KHAI" : "DEPLOYMENT SCENARIOS"}
        </span>
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-sans">
          {locale === "vi"
            ? "Lĩnh Vực Ứng Dụng Hàng Đầu"
            : "Target Industries & Execution"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {useCases.map((uc, idx) => (
          <div
            key={idx}
            className="bg-[#121212] border border-white/5 p-8 rounded-sm space-y-6 shadow-xl relative overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <span className="text-sm font-mono font-black uppercase text-[#E8351A] tracking-wider">
                {uc.industry}
              </span>
              <BadgeCheck className="w-5 h-5 text-[#00C896]" />
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-gray-500 font-mono block uppercase mb-1">
                  {locale === "vi"
                    ? "THỬ THÁCH VẬN HÀNH:"
                    : "OPERATIONAL CHALLENGE:"}
                </span>
                <p className="text-gray-300 leading-relaxed font-light">
                  {uc.challenge}
                </p>
              </div>
              <div>
                <span className="text-gray-500 font-mono block uppercase mb-1">
                  {locale === "vi"
                    ? "GIẢI PHÁP TRIỂN KHAI:"
                    : "AI IMPLEMENTATION:"}
                </span>
                <p className="text-gray-300 leading-relaxed font-light">
                  {uc.solution}
                </p>
              </div>
              <div className="pt-2">
                <span className="text-[#00C896] font-mono block uppercase mb-1">
                  {locale === "vi" ? "HIỆU QUẢ ĐO LƯỜNG:" : "MEASURED OUTCOME:"}
                </span>
                <p className="text-[#00C896] font-bold text-sm leading-relaxed">
                  {uc.outcome}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
