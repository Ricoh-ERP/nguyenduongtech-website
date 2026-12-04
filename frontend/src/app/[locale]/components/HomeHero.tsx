import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeroMedia from "./HeroMedia";

interface HomeHeroProps {
  locale: string;
  tagline: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export default function HomeHero({
  locale,
  tagline,
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
}: HomeHeroProps) {
  return (
    <section
      id="gioi-thieu"
      className="scroll-mt-24 relative flex items-center overflow-hidden border-b border-[#d9e6ed] bg-[#eaf3f8] py-8 md:py-12 lg:py-14"
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.09] mix-blend-multiply">
        <Image
          src="/homepage_hero_bg.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 opacity-30">
        <svg className="h-full w-full stroke-[#6b8da3]/10 [mask-image:radial-gradient(100%_100%_at_top_center,white,transparent)]" aria-hidden="true">
          <defs>
            <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse" x="50%">
              <path d="M.5 40V.5H40" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" strokeWidth="0" />
          <line x1="0" y1="20%" x2="100%" y2="80%" stroke="#168eae" strokeWidth="0.5" strokeDasharray="5 5" opacity=".35" />
          <line x1="100%" y1="20%" x2="0" y2="80%" stroke="#168eae" strokeWidth="0.5" strokeDasharray="5 5" opacity=".35" />
        </svg>
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#f3f8fb]/95 via-[#edf5f9]/85 to-[#e7f2f7]/75" />
      <div className="pointer-events-none absolute left-1/2 top-1/4 z-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#52bdc5]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-[300px] w-[300px] rounded-full bg-[#c8e1e9]/70 blur-[80px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-7 px-4 sm:px-6 md:gap-10 md:px-12 lg:grid-cols-5 lg:gap-10 lg:px-16 xl:px-20">
        <div className="space-y-5 md:space-y-6 lg:col-span-2">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#008b96]/20 bg-white/70 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#087e89] shadow-sm sm:px-4 sm:text-xs sm:tracking-wider lg:text-[13px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#168eae] shadow-[0_0_10px_#168eae]" />
            <span>{tagline}</span>
          </div>
          <h1 className="font-sans text-[clamp(1.7rem,7.4vw,2rem)] font-black leading-[1.08] text-[#102a43] sm:text-3xl md:text-5xl md:leading-tight">
            {title}
          </h1>
          <p className="max-w-xl text-[13px] font-light leading-relaxed text-[#526b7c] sm:text-sm lg:text-[15px]">
            {subtitle}
          </p>
          <div className="flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:items-start sm:gap-4 sm:pt-2">
            <Link
              href="#sfactory"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#0c929b] to-[#168eae] px-5 py-3 text-center text-[11px] font-bold uppercase tracking-[0.08em] text-white shadow-lg shadow-cyan-900/15 transition-all hover:brightness-105 sm:min-h-0 sm:w-auto sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-wider lg:text-[13px]"
            >
              {ctaPrimary}<ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="#traceprint"
              className="min-h-12 w-full rounded-lg border border-[#168eae]/40 bg-white/55 px-5 py-3 text-center text-[11px] font-bold uppercase tracking-[0.08em] text-[#087e89] transition-colors hover:border-[#168eae] hover:bg-white sm:min-h-0 sm:w-auto sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-wider lg:text-[13px]"
            >
              {ctaSecondary}
            </Link>
          </div>
        </div>

        <div className="relative lg:col-span-3">
          <HeroMedia locale={locale} />
        </div>
      </div>
    </section>
  );
}
