import React from "react";
import { Flame, TrendingUp } from "lucide-react";

interface SolutionOverviewProps {
  locale: string;
  overviewTitle: string;
  problems: string[];
  traditionalFailures: string;
  economicImpact: string;
}

/**
 * SolutionOverview component.
 * Renders the context, problem statements, and traditional/economic impacts of the solution.
 */
export default function SolutionOverview({
  locale,
  overviewTitle,
  problems,
  traditionalFailures,
  economicImpact,
}: SolutionOverviewProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-6">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {locale === "vi" ? "BỐI CẢNH VẬN HÀNH" : "OPERATIONAL CONTEXT"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {overviewTitle}
          </h2>
          <div className="space-y-4 pt-4">
            {problems.map((prob: string, idx: number) => (
              <div key={idx} className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-[#E8351A] mt-2.5 shrink-0" />
                <p className="text-gray-400 text-sm leading-relaxed">{prob}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8 bg-[#121212] border border-white/5 p-8 rounded-sm">
          <div className="space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-red-400 uppercase flex items-center gap-1.5">
              <Flame className="w-4 h-4 text-[#E8351A]" />
              {locale === "vi"
                ? "THẤT BẠI CỦA CÔNG NGHỆ CŨ"
                : "TRADITIONAL TECHNOLOGY FAILURES"}
            </span>
            <p className="text-sm text-gray-300 leading-relaxed font-light">
              {traditionalFailures}
            </p>
          </div>

          <div className="border-t border-white/5 pt-6 space-y-4">
            <span className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-[#E8351A]" />
              {locale === "vi"
                ? "TỔN THẤT KINH TẾ / DOANH NGHIỆP"
                : "ECONOMIC LOSS / RISK SUMMARY"}
            </span>
            <p className="text-sm text-gray-300 leading-relaxed font-light">
              {economicImpact}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
