import React from "react";
import { notFound } from "navigation";
import { getSolutionBySlug } from "@/src/lib/api/queries";
import FeatureHighlight from "@/src/components/omnisync/FeatureHighlight";
import DemoBookingCTA from "@/src/components/omnisync/DemoBookingCTA";
import Link from "next/link";
import { ArrowLeft, Video, ShieldAlert, BadgeCheck } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const solution = await getSolutionBySlug(slug, locale);

  if (!solution) {
    return notFound();
  }

  const isCustom = solution.track === "custom";

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Header */}
      <section className="bg-white border-b border-gray-200 py-16">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <Link
            href={`/${locale}/solutions`}
            className="inline-flex items-center gap-1 text-xs font-mono font-bold text-gray-500 hover:text-[#E8351A] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{locale === "vi" ? "QUAY LẠI DANH SÁCH" : "BACK TO PORTFOLIO"}</span>
          </Link>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span
                className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  isCustom
                    ? "bg-[#E8351A]/10 text-[#E8351A] border border-[#E8351A]/20"
                    : "bg-gray-100 text-gray-700 border border-gray-200"
                }`}
              >
                {isCustom
                  ? locale === "vi"
                    ? "R&D May đo (Track 02)"
                    : "Custom R&D (Track 02)"
                  : locale === "vi"
                  ? "Sản phẩm Đóng gói (Track 01)"
                  : "Packaged License (Track 01)"}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
              {solution.name}
            </h1>
            
            <p className="text-lg font-semibold text-[#E8351A]">
              {solution.tagline}
            </p>

            <p className="text-gray-500 text-sm leading-relaxed max-w-2xl">
              {solution.description}
            </p>
          </div>

          {solution.demo_video_url && (
            <div className="pt-2">
              <a
                href={solution.demo_video_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#0D0D0D] hover:bg-[#E8351A] text-white px-5 py-3 rounded text-xs font-bold font-mono transition-colors shadow"
              >
                <Video className="w-4 h-4 text-[#E8351A] group-hover:text-white" />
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
          <h2 className="text-xl font-bold text-gray-900 border-l-4 border-[#E8351A] pl-3">
            {locale === "vi" ? "Tính năng cốt lõi" : "Core capabilities"}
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
          <h2 className="text-xl font-bold text-gray-900 border-l-4 border-[#E8351A] pl-3">
            {locale === "vi" ? "Ứng dụng & Hiệu quả" : "Applications & ROI"}
          </h2>

          <div className="space-y-6">
            {solution.use_cases.map((uc) => (
              <div key={uc.id} className="bg-[#0D0D0D] text-white border border-gray-800 rounded p-6 space-y-4 shadow-md">
                <div className="flex items-center justify-between border-b border-gray-800 pb-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#E8351A] font-bold">
                    {uc.industry}
                  </span>
                  <BadgeCheck className="w-5 h-5 text-[#00C896]" />
                </div>
                
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-gray-500 font-mono block uppercase mb-0.5">CHALLENGE:</span>
                    <p className="text-gray-300 leading-normal">{uc.problem}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 font-mono block uppercase mb-0.5">DELIVERED ROI:</span>
                    <p className="text-[#00C896] font-semibold leading-normal">{uc.outcome}</p>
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
