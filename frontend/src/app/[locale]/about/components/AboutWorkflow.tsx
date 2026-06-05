import React from "react";

interface AboutWorkflowProps {
  badge: string;
  title: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;
}

/**
 * AboutWorkflow component.
 * Renders the 4-step partnership and operational pipeline description blocks.
 */
export default function AboutWorkflow({
  badge,
  title,
  step1Title,
  step1Desc,
  step2Title,
  step2Desc,
  step3Title,
  step3Desc,
  step4Title,
  step4Desc,
}: AboutWorkflowProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 space-y-12">
      <div className="text-center space-y-2">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {badge}
        </span>
        <h2 className="text-3xl font-black text-white tracking-tight font-sans">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {/* Step 1 */}
        <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
          <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
            01
          </span>
          <h3 className="text-base font-black text-white font-sans mt-4">
            {step1Title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            {step1Desc}
          </p>
        </div>

        {/* Step 2 */}
        <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
          <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
            02
          </span>
          <h3 className="text-base font-black text-white font-sans mt-4">
            {step2Title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            {step2Desc}
          </p>
        </div>

        {/* Step 3 */}
        <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
          <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
            03
          </span>
          <h3 className="text-base font-black text-white font-sans mt-4">
            {step3Title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            {step3Desc}
          </p>
        </div>

        {/* Step 4 */}
        <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
          <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
            04
          </span>
          <h3 className="text-base font-black text-white font-sans mt-4">
            {step4Title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            {step4Desc}
          </p>
        </div>
      </div>
    </section>
  );
}
