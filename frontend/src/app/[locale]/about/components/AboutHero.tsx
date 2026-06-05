import React from "react";
import Image from "next/image";
import { Landmark } from "lucide-react";

interface AboutHeroProps {
  locale: string;
  title: string;
  subtitle: string;
}

/**
 * AboutHero component.
 * Renders the top narrative introduction banner with a futuristic background image overlay.
 */
export default function AboutHero({ locale, title, subtitle }: AboutHeroProps) {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32 bg-[#0D0D0D] border-b border-white/5">
      {/* Futuristic Circuit Background Image */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.08] z-0">
        <Image
          src="/about_hero_bg.png"
          alt="Futuristic cybernetic background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* SVG Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg
          className="w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_top_center,white,transparent)]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="about-grid-pattern"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
              x="50%"
            >
              <path d="M.5 40V.5H40" fill="none" />
            </pattern>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#about-grid-pattern)"
            strokeWidth="0"
          />
          <line
            x1="0"
            y1="30%"
            x2="100%"
            y2="70%"
            stroke="#E8351A"
            strokeWidth="0.5"
            strokeDasharray="5 5"
            className="opacity-25"
          />
        </svg>
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#E8351A]/10 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto px-4 relative z-10 text-center space-y-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#E8351A]/10 border border-[#E8351A]/20 text-[#E8351A] text-xs font-mono font-bold uppercase tracking-wider mx-auto">
          <Landmark className="w-3.5 h-3.5" />
          <span>Nguyễn Dương solutions</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight font-sans">
          {title}
        </h1>

        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
