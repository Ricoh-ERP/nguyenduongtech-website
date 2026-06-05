import React from "react";
import { getTranslations } from "next-intl/server";
import LayerArchitectureDiagram from "@/src/components/omnisync/LayerArchitectureDiagram";
import { Cpu } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function TechnologyPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "technology" });

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 space-y-20 bg-[#0D0D0D]">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto border border-[#E8351A]/20">
          <Cpu className="w-6 h-6" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight font-sans">
          {t("title")}
        </h1>
        <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-light">
          {t("subtitle")}
        </p>
      </section>

      {/* Interactive Stack Diagram */}
      <section className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 lg:p-12 shadow-xl">
        <LayerArchitectureDiagram locale={locale} />
      </section>

      {/* R&D Architecture Integrity Disclaimer */}
      <section className="max-w-3xl mx-auto bg-gradient-to-b from-[#1A1A2E] to-[#0D0D0D] border border-white/10 rounded-sm p-8 text-white space-y-4 text-center shadow-2xl">
        <span className="text-[10px] font-mono font-bold tracking-widest text-[#E8351A] uppercase block">
          ARCHITECTURE INTEGRITY
        </span>
        <h2 className="text-xl font-black font-sans tracking-tight">
          {t("isolation_title")}
        </h2>
        <p className="text-xs text-gray-400 leading-relaxed max-w-xl mx-auto font-light">
          {t("isolation_subtitle")}
        </p>
      </section>
    </div>
  );
}
