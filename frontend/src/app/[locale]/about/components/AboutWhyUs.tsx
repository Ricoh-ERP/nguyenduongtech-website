import React from "react";
import { CheckCircle } from "lucide-react";

interface AboutWhyUsProps {
  badge: string;
  title: string;
  point1Title: string;
  point1Desc: string;
  point2Title: string;
  point2Desc: string;
  point3Title: string;
  point3Desc: string;
  point4Title: string;
  point4Desc: string;
}

/**
 * AboutWhyUs component.
 * Renders the why-choose-us checklist grid outlining OMNISYNC's key corporate value propositions.
 */
export default function AboutWhyUs({
  badge,
  title,
  point1Title,
  point1Desc,
  point2Title,
  point2Desc,
  point3Title,
  point3Desc,
  point4Title,
  point4Desc,
}: AboutWhyUsProps) {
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-black text-white font-sans">
              {point1Title}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {point1Desc}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-black text-white font-sans">
              {point2Title}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {point2Desc}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-black text-white font-sans">
              {point3Title}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {point3Desc}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
            <CheckCircle className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-black text-white font-sans">
              {point4Title}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {point4Desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
