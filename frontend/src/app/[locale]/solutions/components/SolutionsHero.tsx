import React from "react";
import Image from "next/image";

interface SolutionsHeroProps {
  badge: string;
  title: string;
  desc: string;
}

/**
 * SolutionsHero component.
 * Renders the top cinematic header of the solutions catalogue with overlay grid backgrounds.
 */
export default function SolutionsHero({
  badge,
  title,
  desc,
}: SolutionsHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 py-32 lg:py-40 bg-gradient-to-b from-[#1A1A2E]/50 to-[#0D0D0D]">
      {/* Cover Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.22]">
        <Image
          src="/solutions_hero_bg.png"
          alt="OMNISYNC AI Solutions Architecture Grid"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Gradient overlays to guarantee high contrast */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/65 to-[#0D0D0D] pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-[#0D0D0D]/80 to-[#0D0D0D] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10 text-center space-y-6">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] bg-[#E8351A]/10 border border-[#E8351A]/20 px-3 py-1 rounded-sm uppercase inline-block">
          {badge}
        </span>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
          {desc}
        </p>
      </div>
    </section>
  );
}
