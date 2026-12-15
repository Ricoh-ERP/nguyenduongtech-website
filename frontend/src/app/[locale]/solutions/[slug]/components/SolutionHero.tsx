import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Video } from "lucide-react";

interface SolutionHeroProps {
  name: string;
  tagline: string;
  description: string;
  demoVideoUrl?: string | null;
  heroBg: string;
  roiValue: string;
  roiLabel: string;
  isCustom: boolean;
  locale: string;
  backToPortfolioText: string;
  track1BadgeText: string;
  track2BadgeText: string;
}

/**
 * SolutionHero component.
 * Renders the top cinematic visual banner with the title, description, and high-level ROI card.
 */
export default function SolutionHero({
  name,
  tagline,
  description,
  demoVideoUrl,
  heroBg,
  roiValue,
  roiLabel,
  isCustom,
  locale,
  backToPortfolioText,
  track1BadgeText,
  track2BadgeText,
}: SolutionHeroProps) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center border-b border-white/5 py-24 overflow-hidden">
      {/* Background Cover Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBg}
          alt={`${name} Enterprise AI Solution`}
          fill
          className="object-cover opacity-[0.40]"
          priority
        />
        {/* Rich Vignette Overlays for contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/45 to-[#0D0D0D] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0D0D0D]/55 to-[#0D0D0D] pointer-events-none" />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Left Content */}
        <div className="lg:col-span-7 space-y-8 text-left">
          <div className="space-y-4">
            <Link
              href={`/${locale}/solutions`}
              className="inline-flex items-center gap-2 text-xs font-mono font-bold text-gray-400 hover:text-[#E8351A] transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>{backToPortfolioText}</span>
            </Link>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-site-meta font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-sm bg-[#E8351A]/10 text-[#E8351A] border border-[#E8351A]/20">
                {isCustom ? track2BadgeText : track1BadgeText}
              </span>
              <span className="text-site-meta font-mono font-bold uppercase tracking-widest px-3 py-1 rounded-sm bg-white/5 text-gray-400 border border-white/10">
                {locale === "vi"
                  ? "Đã kiểm chứng sản xuất"
                  : "Production Verified"}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight font-sans">
              {name}
            </h1>
            <p className="text-lg sm:text-xl font-extrabold text-[#E8351A] font-mono uppercase tracking-wider">
              {tagline}
            </p>
            <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            {demoVideoUrl && (
              <a
                href={demoVideoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#E8351A] hover:bg-[#c92d16] text-white px-6 py-4 rounded-sm text-xs font-bold font-mono transition-all hover:scale-[1.02] shadow-lg shadow-[#E8351A]/25"
              >
                <Video className="w-4 h-4" />
                <span>WATCH DEMO VIDEO</span>
              </a>
            )}
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white px-6 py-4 rounded-sm text-xs font-bold font-mono transition-all"
            >
              <span>REQUEST ARCHITECTURE WORKSHOP</span>
            </a>
          </div>
        </div>

        {/* Hero Right Big ROI Display */}
        <div className="lg:col-span-5">
          <div className="bg-gradient-to-b from-[#121212] via-[#0F0F0F] to-[#0D0D0D] border border-white/5 p-8 rounded-sm text-center space-y-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8351A]/5 rounded-full blur-2xl pointer-events-none" />
            <span className="text-xs font-mono uppercase tracking-widest text-gray-500 block">
              {locale === "vi"
                ? "HIỆU QUẢ THỰC TẾ (ROI)"
                : "PROVEN ROI STATISTIC"}
            </span>
            <div className="text-6xl sm:text-7xl font-black text-white tracking-tight font-mono">
              {roiValue}
            </div>
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider max-w-xs mx-auto">
              {roiLabel}
            </p>
            <div className="border-t border-white/5 pt-6 flex justify-around text-left">
              <div>
                <span className="text-site-meta font-mono text-gray-500 block">
                  {locale === "vi" ? "KIỂU TRIỂN KHAI" : "DEPLOYMENT"}
                </span>
                <span className="text-xs font-bold text-[#E8351A] font-mono">
                  {isCustom ? "CUSTOM WORK" : "ON-PREM / SAAS"}
                </span>
              </div>
              <div>
                <span className="text-site-meta font-mono text-gray-500 block">
                  {locale === "vi" ? "ĐỘ TRỄ PHẢN HỒI" : "RESPONSE LATENCY"}
                </span>
                <span className="text-xs font-bold text-white font-mono">
                  &lt; 500MS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
