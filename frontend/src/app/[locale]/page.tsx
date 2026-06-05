import React from "react";
import { getMessages, getTranslations } from "next-intl/server";
import { getSolutions, getHomepage } from "@/src/lib/api/queries";
import LayerArchitectureDiagram from "@/src/components/omnisync/LayerArchitectureDiagram";
import SolutionCard from "@/src/components/omnisync/SolutionCard";
import TechCapabilityBlock from "@/src/components/omnisync/TechCapabilityBlock";
import DemoBookingCTA from "@/src/components/omnisync/DemoBookingCTA";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function Homepage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const solutions = await getSolutions(locale);
  const hpData = await getHomepage(locale);

  // Dynamic content mapping with fallback to local translation JSON files
  const heroTagline = hpData?.hero_tagline || t("hero.tagline");
  const heroTitle = hpData?.hero_title || t("hero.title");
  const heroSubtitle = hpData?.hero_subtitle || t("hero.subtitle");
  const heroCtaPrimary = hpData?.hero_cta_primary || t("hero.cta_primary");
  const heroCtaSecondary =
    hpData?.hero_cta_secondary || t("hero.cta_secondary");

  const philosophyBadge = hpData?.philosophy_badge || t("philosophy.badge");
  const philosophyTitle = hpData?.philosophy_title || t("philosophy.title");
  const philosophyDescription =
    hpData?.philosophy_description || t("philosophy.description");

  const solutionsBadge = hpData?.solutions_badge || t("solutions.badge");
  const solutionsTitle = hpData?.solutions_title || t("solutions.title");
  const solutionsSubtitle =
    hpData?.solutions_subtitle || t("solutions.subtitle");

  const ctaTitle = hpData?.cta_title || undefined;
  const ctaSubtitle = hpData?.cta_subtitle || undefined;
  const ctaButtonText = hpData?.cta_button_text || undefined;

  return (
    <div className="space-y-24 pb-24 bg-[#0D0D0D]">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-32 lg:py-40 bg-[#0D0D0D] border-b border-white/5">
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
              <span>{heroTagline}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-sans">
              {heroTitle}
            </h1>

            <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="#solutions"
                className="w-full sm:w-auto bg-[#E8351A] hover:bg-[#C12711] text-white px-8 py-3.5 rounded-sm font-extrabold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-500/20 text-center"
              >
                {heroCtaPrimary}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="w-full sm:w-auto bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white px-8 py-3.5 rounded-sm font-extrabold text-sm transition-colors text-center"
              >
                {heroCtaSecondary}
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
        </div>
      </section>

      {/* 2. Philosophy & Layer Architecture Section */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {philosophyBadge}
          </span>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white">
            {philosophyTitle}
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            {philosophyDescription}
          </p>
        </div>

        <LayerArchitectureDiagram locale={locale} />
      </section>

      {/* 3. Solutions Grid Section */}
      <section id="solutions" className="max-w-6xl mx-auto px-4 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {solutionsBadge}
          </span>
          <h2 className="text-3xl lg:text-5xl font-extrabold text-white">
            {solutionsTitle}
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            {solutionsSubtitle}
          </p>
        </div>

        {/* Separating Track 01 and Track 02 visually */}
        <div className="space-y-16">
          {/* Track 01 Solutions */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 border-b border-white/10 pb-3 mb-8">
              {t("solutions.track1")}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {solutions
                .filter((s) => s.track === "ready-made")
                .map((solution) => (
                  <SolutionCard
                    key={solution.id}
                    name={solution.name}
                    track={solution.track}
                    tagline={solution.tagline}
                    description={solution.description}
                    features={solution.features}
                    slug={solution.slug}
                    locale={locale}
                  />
                ))}
            </div>
          </div>

          {/* Track 02 Solutions */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 border-b border-white/10 pb-3 mb-8">
              {t("solutions.track2")}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {solutions
                .filter((s) => s.track === "custom")
                .map((solution) => (
                  <div key={solution.id} className="md:col-span-1">
                    <SolutionCard
                      name={solution.name}
                      track={solution.track}
                      tagline={solution.tagline}
                      description={solution.description}
                      features={solution.features}
                      slug={solution.slug}
                      locale={locale}
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Tech Capability Block */}
      <section className="bg-[#121212]/30 py-20 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-4 px-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
              {t("technical.badge")}
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              {t("technical.title")}
            </h2>
          </div>
          <TechCapabilityBlock locale={locale} />
        </div>
      </section>

      {/* 5. Demo Booking CTA */}
      <section>
        <DemoBookingCTA
          locale={locale}
          title={ctaTitle}
          subtitle={ctaSubtitle}
          buttonText={ctaButtonText}
        />
      </section>
    </div>
  );
}
