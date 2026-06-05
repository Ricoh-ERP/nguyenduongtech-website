import React from "react";
import Image from "next/image";

interface AboutTimelineProps {
  badge: string;
  title: string;
  timeline2024Title: string;
  timeline2024Desc: string;
  timeline2025Title: string;
  timeline2025Desc: string;
  timeline2026Title: string;
  timeline2026Desc: string;
  timeline2027Title: string;
  timeline2027Desc: string;
}

/**
 * AboutTimeline component.
 * Renders the stepped milestones timeline and the strategic roadmap graph.
 */
export default function AboutTimeline({
  badge,
  title,
  timeline2024Title,
  timeline2024Desc,
  timeline2025Title,
  timeline2025Desc,
  timeline2026Title,
  timeline2026Desc,
  timeline2027Title,
  timeline2027Desc,
}: AboutTimelineProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 space-y-12">
      <div className="text-center space-y-2">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {badge}
        </span>
        <h2 className="text-3xl font-black text-white tracking-tight font-sans">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Stepped Timeline Text */}
        <div className="lg:col-span-6 relative border-l border-white/10 pl-6 ml-4 space-y-12">
          {/* Milestone 1 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-[#E8351A] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8351A]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-black text-white font-sans">
                {timeline2024Title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {timeline2024Desc}
              </p>
            </div>
          </div>

          {/* Milestone 2 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-[#E8351A] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8351A]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-black text-white font-sans">
                {timeline2025Title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {timeline2025Desc}
              </p>
            </div>
          </div>

          {/* Milestone 3 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-[#E8351A] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8351A]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-black text-white font-sans">
                {timeline2026Title}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {timeline2026Desc}
              </p>
            </div>
          </div>

          {/* Milestone 4 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-[#E8351A]/40 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8351A]/40" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-black text-gray-400 font-sans">
                {timeline2027Title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed font-light">
                {timeline2027Desc}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Technology Roadmap Chart Image */}
        <div className="lg:col-span-6 relative aspect-square w-full bg-[#121212]/40 border border-white/5 rounded-sm p-4 hover:border-[#E8351A]/30 transition-all duration-300 shadow-2xl flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#E8351A_1px,transparent_1px)] [background-size:16px_16px]" />
          <Image
            src="/about_milestones.png"
            alt="OMNISYNC AI Strategic Roadmap Chart"
            width={600}
            height={600}
            className="rounded-sm object-contain w-full h-full relative z-10"
          />
        </div>
      </div>
    </section>
  );
}
