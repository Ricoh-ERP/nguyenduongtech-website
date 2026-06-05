import React from "react";

interface StepItem {
  title: string;
  desc: string;
}

interface SolutionHowItWorksProps {
  locale: string;
  steps: StepItem[];
}

/**
 * SolutionHowItWorks component.
 * Renders a step-by-step visual workflow of the AI automation system.
 */
export default function SolutionHowItWorks({
  locale,
  steps,
}: SolutionHowItWorksProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {locale === "vi" ? "QUY TRÌNH HOẠT ĐỘNG" : "OPERATIONAL FLOW"}
        </span>
        <h2 className="text-3xl font-extrabold text-white tracking-tight">
          {locale === "vi"
            ? "5 Bước Tự Động Hóa Vận Hành Bằng AI"
            : "5 Steps of AI-Driven Automation"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {steps.map((step, idx) => (
          <div
            key={idx}
            className="bg-[#121212] border border-white/5 p-6 rounded-sm space-y-4 relative shadow-xl"
          >
            <div className="text-xs font-mono font-black text-gray-600">
              0{idx + 1}
            </div>
            <h3 className="text-sm font-bold text-white font-sans uppercase tracking-tight">
              {step.title}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
