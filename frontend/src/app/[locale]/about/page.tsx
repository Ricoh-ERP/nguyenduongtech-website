import React from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { getTeamMembers } from "@/src/lib/api/queries";
import {
  Users,
  Landmark,
  Sparkles,
  ShieldCheck,
  Compass,
  GitMerge,
  CheckCircle,
  ArrowRight,
  Award,
  Database,
  Cpu,
  Flame,
} from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const team = await getTeamMembers(locale);

  // Fallback to local keys if they're not set dynamically in CMS (which is offline currently)
  const identityBadge = t("identity_badge");
  const identityTitle = t("identity_title");
  const identityBody = t("identity_body");

  const philosophyBadge = t("philosophy_badge");
  const philosophyTitle = t("philosophy_title");
  const philosophySub = t("philosophy_sub");

  return (
    <div className="space-y-24 pb-24 bg-[#0D0D0D]">
      {/* 1. Narrative Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32 bg-[#0D0D0D] border-b border-white/5">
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
            {t("title")}
          </h1>

          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
            {t("subtitle")}
          </p>
        </div>
      </section>

      {/* 2. Company Identity & Relationship */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 lg:p-10 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8351A]/5 rounded-bl-full pointer-events-none" />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-px w-6 bg-[#E8351A]" />
                <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
                  {identityBadge}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
                {identityTitle}
              </h2>
              <p className="text-gray-400 leading-relaxed font-light text-sm sm:text-base">
                {identityBody}
              </p>
            </div>
            <div className="md:col-span-5 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#E8351A]/30 to-[#E8351A]/5 rounded-sm blur-md opacity-75 group-hover:opacity-100 transition duration-300" />
              <div className="relative border border-white/10 rounded-sm overflow-hidden aspect-[4/3] bg-black">
                <Image
                  src="/enterprise_collaboration.png"
                  alt="OMNISYNC AI Enterprise Collaboration"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Philosophy Cards Section */}
      <section className="max-w-4xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {philosophyBadge}
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight font-sans">
            {philosophyTitle}
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            {philosophySub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Practical Value */}
          <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-6 space-y-4 hover:border-[#E8351A]/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-white leading-tight font-sans">
              {t("philosophy_value_title")}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t("philosophy_value_desc")}
            </p>
          </div>

          {/* Card 2: Deep OS integration */}
          <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-6 space-y-4 hover:border-[#E8351A]/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-white leading-tight font-sans">
              {t("philosophy_os_title")}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t("philosophy_os_desc")}
            </p>
          </div>

          {/* Card 3: Governance */}
          <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-6 space-y-4 hover:border-[#E8351A]/30 transition-all duration-300">
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-black text-white leading-tight font-sans">
              {t("philosophy_gov_title")}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t("philosophy_gov_desc")}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Stepped Timeline Section */}
      <section className="max-w-4xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {t("timeline_badge")}
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight font-sans">
            {t("timeline_title")}
          </h2>
        </div>

        <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12">
          {/* Milestone 1 */}
          <div className="relative">
            <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-[#0D0D0D] border-2 border-[#E8351A] flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8351A]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-black text-white font-sans">
                {t("timeline_2024_title")}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {t("timeline_2024_desc")}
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
                {t("timeline_2025_title")}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {t("timeline_2025_desc")}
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
                {t("timeline_2026_title")}
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {t("timeline_2026_desc")}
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
                {t("timeline_2027_title")}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed font-light">
                {t("timeline_2027_desc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team and Founder Section */}
      <section className="max-w-4xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {t("founder_badge")}
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight font-sans">
            {t("founder_title")}
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            {t("founder_desc")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          {/* Founder Bio Card */}
          <div className="md:col-span-8 bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 flex flex-col justify-between hover:border-[#E8351A] transition-colors duration-300 shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-sm overflow-hidden border border-white/10 flex-shrink-0 bg-[#121212]">
                  <Image
                    src="/founder_nguyen_duong.png"
                    alt={t("founder_name")}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white leading-tight font-sans tracking-tight">
                    {t("founder_name")}
                  </h3>
                  <span className="text-xs font-mono text-[#E8351A] font-bold block mt-0.5">
                    {t("founder_role")}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-light">
                {t("founder_bio")}
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white font-mono transition-colors group"
              >
                <svg
                  className="w-4 h-4 text-[#E8351A] fill-current group-hover:scale-105 transition-transform"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn Profile</span>
                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
              </a>
            </div>
          </div>

          {/* R&D Advisory Card Placeholder */}
          <div className="md:col-span-4 bg-[#121212]/20 border border-white/5 rounded-sm p-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-sm bg-white/5 text-gray-400 flex items-center justify-center border border-white/10">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono">
                {locale === "vi" ? "Ban Cố Vấn R&D" : "R&D Advisory Council"}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {locale === "vi"
                  ? "Bao gồm các nhà nghiên cứu học thuật về học sâu (Deep Learning) và chuyên gia an toàn lao động công nghiệp liên tục kiểm định và đánh giá rủi ro thuật toán."
                  : "Comprising deep learning researchers and industrial safety experts reviewing algorithmic risk models."}
              </p>
            </div>
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest border-t border-white/5 pt-4">
              {locale === "vi" ? "Độc lập & Khách quan" : "Independent Review"}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Working Model Section */}
      <section className="max-w-4xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {t("workflow_badge")}
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight font-sans">
            {t("workflow_title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {/* Step 1 */}
          <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
            <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
              01
            </span>
            <h3 className="text-base font-black text-white font-sans mt-4">
              {t("workflow_step1_title")}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t("workflow_step1_desc")}
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
            <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
              02
            </span>
            <h3 className="text-base font-black text-white font-sans mt-4">
              {t("workflow_step2_title")}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t("workflow_step2_desc")}
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
            <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
              03
            </span>
            <h3 className="text-base font-black text-white font-sans mt-4">
              {t("workflow_step3_title")}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t("workflow_step3_desc")}
            </p>
          </div>

          {/* Step 4 */}
          <div className="bg-[#121212]/30 border border-white/5 rounded-sm p-6 space-y-3 relative">
            <span className="text-3xl font-black text-[#E8351A]/30 font-mono absolute top-4 right-4">
              04
            </span>
            <h3 className="text-base font-black text-white font-sans mt-4">
              {t("workflow_step4_title")}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {t("workflow_step4_desc")}
            </p>
          </div>
        </div>
      </section>

      {/* 7. Trust and Governance Section */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-gradient-to-r from-[#121212] via-[#0E0E0F] to-[#121212] border border-white/5 rounded-sm p-8 space-y-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
                  {t("governance_badge")}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
                  {t("governance_title")}
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                  {t("governance_desc")}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E8351A]">
                    <Database className="w-3.5 h-3.5" />
                    <span>{t("gov_isolation_title")}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                    {t("gov_isolation_desc")}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E8351A]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{t("gov_guardrails_title")}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                    {t("gov_guardrails_desc")}
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E8351A]">
                    <GitMerge className="w-3.5 h-3.5" />
                    <span>{t("gov_iso_title")}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                    {t("gov_iso_desc")}
                  </p>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#E8351A]/20 to-[#E8351A]/5 rounded-sm blur-md opacity-75 group-hover:opacity-100 transition duration-300" />
              <div className="relative border border-white/10 rounded-sm overflow-hidden aspect-[4/3] bg-black">
                <Image
                  src="/sovereign_data_security.png"
                  alt="Sovereign Data Security Architecture"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Why Clients Choose Us */}
      <section className="max-w-4xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {t("why_badge")}
          </span>
          <h2 className="text-3xl font-black text-white tracking-tight font-sans">
            {t("why_title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white font-sans">
                {t("why_point1_title")}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {t("why_point1_desc")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white font-sans">
                {t("why_point2_title")}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {t("why_point2_desc")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white font-sans">
                {t("why_point3_title")}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {t("why_point3_desc")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20 flex-shrink-0 mt-0.5">
              <CheckCircle className="w-4 h-4" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-black text-white font-sans">
                {t("why_point4_title")}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {t("why_point4_desc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Consultation CTA Section */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-8 lg:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#E8351A]/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="max-w-xl mx-auto space-y-4 relative z-10">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
              {t("cta_title")}
            </h2>
            <p className="text-sm text-gray-400 font-light leading-relaxed">
              {t("cta_subtitle")}
            </p>
          </div>
          <div className="relative z-10 pt-2">
            <a
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 bg-[#E8351A] hover:bg-[#C12711] text-white px-8 py-3.5 rounded-sm font-extrabold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-500/20"
            >
              <span>{t("cta_btn")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
