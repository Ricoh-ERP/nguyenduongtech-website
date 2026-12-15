import React from "react";
import { getTranslations } from "next-intl/server";
import LayerArchitectureDiagram from "@/src/components/omnisync/LayerArchitectureDiagram";
import {
  Cpu,
  Database,
  ShieldAlert,
  Users,
  Clock,
  CheckCircle2,
  Activity,
  Server,
} from "lucide-react";
import Image from "next/image";
import fs from "fs";
import path from "path";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function TechnologyPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "technology" });

  // Sync generated high-tech architecture visual from storage to public directory at render time
  try {
    const srcPath =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/omnisync_technology_architecture_viz_1780684929864.png";
    const destPath = path.join(
      process.cwd(),
      "public",
      "omnisync_technology_architecture_viz.png",
    );
    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
    }
  } catch (err) {
    console.error("Technology page architecture visual copy failed:", err);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 space-y-24 bg-[#0D0D0D] selection:bg-[#E8351A] selection:text-white overflow-x-hidden">
      {/* 1. Header Hero */}
      <section className="text-center max-w-3xl mx-auto space-y-6">
        <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto border border-[#E8351A]/20 shadow-[0_0_20px_rgba(232,53,26,0.15)] animate-pulse">
          <Cpu className="w-6 h-6" />
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight font-sans">
          {t("title")}
        </h1>
        <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-light">
          {t("subtitle")}
        </p>
      </section>

      {/* 2. Platform Introduction */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#121212]/50 border border-white/5 p-8 sm:p-12 rounded-sm relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#E8351A 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="lg:col-span-5 space-y-3 z-10">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase block">
            SOVEREIGN TECH
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
            {t("intro_title")}
          </h2>
        </div>
        <div className="lg:col-span-7 z-10">
          <p className="text-sm sm:text-base text-gray-400 font-light leading-relaxed">
            {t("intro_desc")}
          </p>
        </div>
      </section>

      {/* 3. Interactive Stack Diagram */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            INTERACTIVE GRAPH
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans mt-2">
            {locale === "en" ? "Isometric Layer Stack" : "Ngăn Xếp Isometric Đa Lớp"}
          </h2>
        </div>
        <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 lg:p-12 shadow-xl relative">
          <LayerArchitectureDiagram locale={locale} />
        </div>
      </section>

      {/* 4. Core Technology Pillars */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            TECHNOLOGY PILLARS
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight font-sans">
            {t("pillars_title")}
          </h2>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            {t("pillars_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pillar 1 */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 p-8 rounded-sm hover:border-[#E8351A]/20 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 mb-6 group-hover:bg-[#E8351A] group-hover:text-white transition-colors duration-300">
              <Database className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-white tracking-tight mb-3 font-sans">
              {t("pillar_1_title")}
            </h3>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              {t("pillar_1_desc")}
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 p-8 rounded-sm hover:border-[#E8351A]/20 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 mb-6 group-hover:bg-[#E8351A] group-hover:text-white transition-colors duration-300">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-white tracking-tight mb-3 font-sans">
              {t("pillar_2_title")}
            </h3>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              {t("pillar_2_desc")}
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 p-8 rounded-sm hover:border-[#E8351A]/20 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 mb-6 group-hover:bg-[#E8351A] group-hover:text-white transition-colors duration-300">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-white tracking-tight mb-3 font-sans">
              {t("pillar_3_title")}
            </h3>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              {t("pillar_3_desc")}
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 p-8 rounded-sm hover:border-[#E8351A]/20 transition-all duration-300 group">
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 mb-6 group-hover:bg-[#E8351A] group-hover:text-white transition-colors duration-300">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-white tracking-tight mb-3 font-sans">
              {t("pillar_4_title")}
            </h3>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              {t("pillar_4_desc")}
            </p>
          </div>
        </div>
      </section>

      {/* 5. System Flow Visual Section */}
      <section className="space-y-8 max-w-4xl mx-auto">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            FLOW VISUALIZATION
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
            {locale === "en" ? "Unified Data & Execution Pipeline" : "Luồng Dữ Liệu & Vận Hành Đồng Bộ"}
          </h2>
        </div>

        <div className="relative border border-white/5 rounded-sm p-2 bg-[#121212] shadow-2xl group overflow-hidden">
          <div className="absolute inset-0 bg-[#E8351A]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl" />
          <div className="relative w-full aspect-square sm:aspect-video rounded-sm overflow-hidden border border-white/10">
            <Image
              src="/omnisync_technology_architecture_viz.png"
              alt="OMNISYNC AI System Flow Architecture Diagram"
              fill
              className="object-cover object-center transform group-hover:scale-[1.01] transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
          </div>
        </div>
        <p className="text-xs font-mono text-center text-gray-500 max-w-2xl mx-auto leading-relaxed">
          {locale === "en"
            ? "Fig 1.1: Functional schematic displaying the real-time processing of legacy databases, model weights routing, safety guardrails filtering, and delivery via client browser dashboards."
            : "Hình 1.1: Sơ đồ vận hành thể hiện quy trình xử lý thời gian thực từ cơ sở dữ liệu di sản, điều phối mô hình, lọc an toàn guardrail và phân phối qua giao diện trình duyệt."}
        </p>
      </section>

      {/* 6. Performance Indicators */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            PERFORMANCE METRICS
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight font-sans">
            {t("metrics_title")}
          </h2>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            {t("metrics_subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stat 1 */}
          <div className="bg-[#121212]/30 border border-white/5 p-6 rounded-sm text-center space-y-2 relative">
            <div className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center absolute top-4 right-4">
              <Clock className="w-3.5 h-3.5" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#E8351A] font-mono">
              {t("metric_1_val")}
            </div>
            <div className="text-xs text-gray-400 font-mono font-bold uppercase tracking-wider">
              {t("metric_1_label")}
            </div>
          </div>

          {/* Stat 2 */}
          <div className="bg-[#121212]/30 border border-white/5 p-6 rounded-sm text-center space-y-2 relative">
            <div className="w-6 h-6 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center absolute top-4 right-4">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#E8351A] font-mono">
              {t("metric_2_val")}
            </div>
            <div className="text-xs text-gray-400 font-mono font-bold uppercase tracking-wider">
              {t("metric_2_label")}
            </div>
          </div>

          {/* Stat 3 */}
          <div className="bg-[#121212]/30 border border-white/5 p-6 rounded-sm text-center space-y-2 relative">
            <div className="w-6 h-6 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center absolute top-4 right-4">
              <Activity className="w-3.5 h-3.5" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#E8351A] font-mono">
              {t("metric_3_val")}
            </div>
            <div className="text-xs text-gray-400 font-mono font-bold uppercase tracking-wider">
              {t("metric_3_label")}
            </div>
          </div>

          {/* Stat 4 */}
          <div className="bg-[#121212]/30 border border-white/5 p-6 rounded-sm text-center space-y-2 relative">
            <div className="w-6 h-6 rounded-full bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center absolute top-4 right-4 animate-pulse">
              <Server className="w-3.5 h-3.5" />
            </div>
            <div className="text-3xl sm:text-4xl font-black text-[#E8351A] font-mono">
              {t("metric_4_val")}
            </div>
            <div className="text-xs text-gray-400 font-mono font-bold uppercase tracking-wider">
              {t("metric_4_label")}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Integrity Disclaimer */}
      <section className="max-w-3xl mx-auto bg-gradient-to-b from-[#1A1A2E] to-[#0D0D0D] border border-white/10 rounded-sm p-8 text-white space-y-4 text-center shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#E8351A]/5 blur-3xl rounded-full group-hover:bg-[#E8351A]/10 transition-colors duration-500 pointer-events-none" />
        <span className="text-site-meta font-mono font-bold tracking-widest text-[#E8351A] uppercase block">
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
