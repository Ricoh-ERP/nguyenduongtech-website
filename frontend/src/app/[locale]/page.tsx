import React from "react";
import { getMessages, getTranslations } from "next-intl/server";
import { getSolutions } from "@/src/lib/api/queries";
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

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32 bg-white border-b border-gray-200">
        {/* Decorative Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#E8351A 1.5px, transparent 1.5px)",
            backgroundSize: "32px 32px"
          }}
        />

        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8351A]/10 border border-[#E8351A]/20 text-[#E8351A] text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t("hero.tagline")}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.15]">
            {t("hero.title")}
          </h1>

          <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {t("hero.subtitle")}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="#solutions"
              className="w-full sm:w-auto bg-[#E8351A] hover:bg-[#C12711] text-white px-8 py-3.5 rounded font-bold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-500/10 text-center"
            >
              {t("hero.cta_primary")}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 px-8 py-3.5 rounded font-bold text-sm transition-colors text-center"
            >
              {t("hero.cta_secondary")}
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Philosophy & Layer Architecture Section */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {t("philosophy.badge")}
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
            {t("philosophy.title")}
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            {t("philosophy.description")}
          </p>
        </div>

        <LayerArchitectureDiagram locale={locale} />
      </section>

      {/* 3. Solutions Grid Section */}
      <section id="solutions" className="max-w-6xl mx-auto px-4 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {t("solutions.badge")}
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-gray-900">
            {t("solutions.title")}
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed">
            {t("solutions.subtitle")}
          </p>
        </div>

        {/* Separating Track 01 and Track 02 visually */}
        <div className="space-y-16">
          {/* Track 01 Solutions */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-3 mb-8">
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
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-3 mb-8">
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
      <section className="bg-white py-16 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-4 px-4">
            <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
              {locale === "vi" ? "Tính năng kỹ thuật" : "Engineering stack"}
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900">
              {locale === "vi" ? "Khả Năng Vận Hành Toàn Diện" : "Comprehensive Technical Operations"}
            </h2>
          </div>
          <TechCapabilityBlock locale={locale} />
        </div>
      </section>

      {/* 5. Demo Booking CTA */}
      <section>
        <DemoBookingCTA locale={locale} />
      </section>

    </div>
  );
}
