import React from "react";
import { notFound } from "next/navigation";
import { getSolutionBySlug } from "@/src/lib/api/queries";
import FeatureHighlight from "@/src/components/omnisync/FeatureHighlight";
import DemoBookingCTA from "@/src/components/omnisync/DemoBookingCTA";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { ArrowLeft, Video, ShieldAlert, BadgeCheck } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const solution = await getSolutionBySlug(slug, locale);
  const t = await getTranslations({ locale, namespace: "solutions_detail" });

  if (!solution) {
    return notFound();
  }

  const isCustom = solution.track === "custom";

  return (
    <div className="space-y-20 pb-20 bg-[#0D0D0D]">
      {/* Hero Header */}
      <section className="bg-[#0D0D0D] border-b border-white/5 py-20">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gray-400 hover:text-[#E8351A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t("back_to_portfolio")}</span>
          </Link>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span
                className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm ${
                  isCustom
                    ? "bg-[#E8351A]/10 text-[#E8351A] border border-[#E8351A]/20"
                    : "bg-white/5 text-gray-400 border border-white/10"
                }`}
              >
                {isCustom ? t("track2_badge") : t("track1_badge")}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight font-sans">
              {solution.name}
            </h1>

            <p className="text-lg font-bold text-[#E8351A] font-mono uppercase tracking-wider">
              {solution.tagline}
            </p>

            <p className="text-gray-400 text-sm leading-relaxed max-w-2xl font-light">
              {solution.description}
            </p>
          </div>

          {solution.demo_video_url && (
            <div className="pt-2">
              <a
                href={solution.demo_video_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#1A1A2E] to-[#0D0D0D] border border-white/10 hover:border-[#E8351A] text-white px-6 py-3.5 rounded-sm text-xs font-bold font-mono transition-colors shadow-lg"
              >
                <Video className="w-4 h-4 text-[#E8351A]" />
                <span>WATCH PRODUCT WALKTHROUGH</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Main Content: Features & Use Cases */}
      <section className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Features Column */}
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-xl font-black text-white border-l-4 border-[#E8351A] pl-3 font-sans tracking-tight">
            {t("core_capabilities")}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {solution.features.map((feature) => (
              <FeatureHighlight
                key={feature.id}
                iconName={feature.icon}
                title={feature.title}
                body={feature.body || ""}
              />
            ))}
          </div>
        </div>

        {/* Use Cases Column */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="text-xl font-black text-white border-l-4 border-[#E8351A] pl-3 font-sans tracking-tight">
            {t("applications_roi")}
          </h2>

          <div className="space-y-6">
            {solution.use_cases.map((uc) => (
              <div
                key={uc.id}
                className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-6 space-y-4 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#E8351A] font-bold">
                    {uc.industry}
                  </span>
                  <BadgeCheck className="w-5 h-5 text-[#00C896]" />
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-gray-500 font-mono block uppercase mb-0.5">
                      CHALLENGE:
                    </span>
                    <p className="text-gray-300 leading-normal font-light">
                      {uc.problem}
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono block uppercase mb-0.5">
                      DELIVERED ROI:
                    </span>
                    <p className="text-[#00C896] font-semibold leading-normal">
                      {uc.outcome}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Block */}
      <section>
        <DemoBookingCTA locale={locale} />
      </section>
    </div>
  );
}
