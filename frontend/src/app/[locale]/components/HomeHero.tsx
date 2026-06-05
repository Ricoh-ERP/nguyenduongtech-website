import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";

interface HomeHeroProps {
  locale: string;
  tagline: string;
  title: string;
  subtitle: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

/**
 * HomeHero component.
 * Renders the primary homepage brand introduction, cinematic overlays, floating status cards, and the central dashboard mockup.
 */
export default function HomeHero({
  locale,
  tagline,
  title,
  subtitle,
  ctaPrimary,
  ctaSecondary,
}: HomeHeroProps) {
  return (
    <section className="relative overflow-hidden py-32 lg:py-40 bg-[#0D0D0D] border-b border-white/5">
      {/* Cover Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05]">
        <Image
          src="/homepage_hero_bg.png"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Animated SVG Grid Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 z-0">
        <svg
          className="w-full h-full stroke-white/5 [mask-image:radial-gradient(100%_100%_at_top_center,white,transparent)]"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="grid-pattern"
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
            fill="url(#grid-pattern)"
            strokeWidth="0"
          />
          <line
            x1="0"
            y1="20%"
            x2="100%"
            y2="80%"
            stroke="#E8351A"
            strokeWidth="0.5"
            strokeDasharray="5 5"
            className="opacity-30"
          />
          <line
            x1="100%"
            y1="20%"
            x2="0"
            y2="80%"
            stroke="#E8351A"
            strokeWidth="0.5"
            strokeDasharray="5 5"
            className="opacity-30"
          />
        </svg>
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#E8351A]/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#1A1A2E]/40 rounded-full blur-[80px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto px-4 relative z-10 flex flex-col items-center">
        <div className="max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-[#E8351A]/10 border border-[#E8351A]/20 text-[#E8351A] text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{tagline}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-sans">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="#solutions"
              className="w-full sm:w-auto bg-[#E8351A] hover:bg-[#C12711] text-white px-8 py-3.5 rounded-sm font-extrabold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-500/20 text-center"
            >
              {ctaPrimary}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white px-8 py-3.5 rounded-sm font-extrabold text-sm transition-colors text-center"
            >
              {ctaSecondary}
            </Link>
          </div>
        </div>

        {/* Floating Glass Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl mt-20">
          <div className="bg-[#121212]/40 backdrop-blur-md border border-white/5 p-6 rounded-sm shadow-xl flex flex-col items-center sm:items-start space-y-2 hover:border-[#E8351A]/30 transition-smooth">
            <span className="text-3xl font-black text-[#E8351A] font-mono tracking-tight">
              3+
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-gray-500 font-mono">
              {locale === "vi" ? "Đã triển khai" : "Live Deployments"}
            </span>
            <span className="text-xs text-gray-400 text-center sm:text-left font-light">
              {locale === "vi"
                ? "Sẵn sàng hoạt động trên nền tảng hạ tầng thực tế."
                : "Operational enterprise deployments in Vietnam."}
            </span>
          </div>

          <div className="bg-[#121212]/40 backdrop-blur-md border border-white/5 p-6 rounded-sm shadow-xl flex flex-col items-center sm:items-start space-y-2 hover:border-[#E8351A]/30 transition-smooth">
            <span className="text-3xl font-black text-[#E8351A] font-mono tracking-tight">
              100%
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-gray-500 font-mono">
              {locale === "vi" ? "Cô lập dữ liệu" : "Data Isolation"}
            </span>
            <span className="text-xs text-gray-400 text-center sm:text-left font-light">
              {locale === "vi"
                ? "Bảo mật tuyệt đối qua hạ tầng Vector DB riêng biệt."
                : "Strict privacy through sovereign database systems."}
            </span>
          </div>

          <div className="bg-[#121212]/40 backdrop-blur-md border border-white/5 p-6 rounded-sm shadow-xl flex flex-col items-center sm:items-start space-y-2 hover:border-[#E8351A]/30 transition-smooth">
            <span className="text-3xl font-black text-[#E8351A] font-mono tracking-tight">
              99.9%
            </span>
            <span className="text-xs uppercase tracking-wider font-bold text-gray-500 font-mono">
              {locale === "vi" ? "SLA Vận hành" : "Operations SLA"}
            </span>
            <span className="text-xs text-gray-400 text-center sm:text-left font-light">
              {locale === "vi"
                ? "Đảm bảo tính sẵn sàng tối đa cho các tác vụ quan trọng."
                : "High uptime guaranteed for mission-critical tasks."}
            </span>
          </div>
        </div>

        {/* Hero Dashboard Showcase Mockup */}
        <div className="w-full max-w-5xl mt-20 relative rounded-sm overflow-hidden border border-white/5 bg-[#121212]/50 backdrop-blur-md p-2 hover:border-[#E8351A]/30 transition-all duration-500 group shadow-2xl">
          {/* Ambient Glow behind the dashboard */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#E8351A] to-purple-600 rounded-lg blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200 pointer-events-none" />
          <div className="relative rounded-sm overflow-hidden bg-[#0D0D0D] border border-white/10 aspect-[16/9]">
            <Image
              src="/omnisync_dashboard_mockup.png"
              alt="OMNISYNC AI Enterprise Operating System Control Center Dashboard"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
