import React from "react";
import { getCaseStudies } from "@/src/lib/api/queries";
import MetricBadge from "@/src/components/omnisync/MetricBadge";
import { getTranslations } from "next-intl/server";
import { Briefcase, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function CaseStudiesPage({ params }: PageProps) {
  const { locale } = await params;
  const cases = await getCaseStudies(locale);
  const t = await getTranslations({ locale, namespace: "cases" });

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 space-y-20 bg-[#0D0D0D]">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto border border-[#E8351A]/20">
          <Briefcase className="w-6 h-6" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight font-sans">
          {t("title")}
        </h1>
        <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-light">
          {t("subtitle")}
        </p>
      </section>

      {/* Case Studies List */}
      <section className="space-y-12">
        {cases.map((cs) => (
          <div
            key={cs.id}
            className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-xl hover:border-white/10 transition-colors duration-300"
          >
            {/* Visual Column */}
            {cs.coverImage && (
              <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
                <div className="relative w-full h-[180px] overflow-hidden rounded-sm border border-white/5 shadow-md">
                  <Image
                    src={cs.coverImage}
                    alt={cs.client_name}
                    fill
                    className="object-cover hover:scale-[1.03] transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 300px"
                  />
                </div>
                {cs.descriptionImages && cs.descriptionImages.length > 0 && (
                  <div className="grid grid-cols-2 gap-2">
                    {cs.descriptionImages.map((img, i) => (
                      <div
                        key={i}
                        className="relative h-[64px] overflow-hidden rounded-sm border border-white/5 opacity-70 hover:opacity-100 transition-opacity"
                      >
                        <Image
                          src={img}
                          alt={`${cs.client_name} gallery ${i + 1}`}
                          fill
                          className="object-cover"
                          sizes="150px"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Context Info */}
            <div
              className={
                cs.coverImage
                  ? "lg:col-span-5 space-y-6"
                  : "lg:col-span-7 space-y-6"
              }
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-500">
                  <span>{cs.industry}</span>
                  <span>•</span>
                  <span>
                    {t("client")}: {cs.client_name}
                  </span>
                </div>
                <h3 className="text-2xl font-black text-white leading-tight font-sans tracking-tight">
                  {cs.client_name}
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-xs font-mono font-bold text-gray-500 block uppercase mb-1">
                    {t("challenge")}
                  </span>
                  <p className="text-gray-400 leading-relaxed font-light">
                    {cs.challenge}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-mono font-bold text-gray-500 block uppercase mb-1">
                    {t("approach")}
                  </span>
                  <p className="text-gray-400 leading-relaxed font-light">
                    {cs.approach}
                  </p>
                </div>
              </div>

              {cs.solution_used && (
                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-mono">
                    {t("solution")}:{" "}
                    <strong className="text-white font-extrabold">
                      {cs.solution_used.name}
                    </strong>
                  </span>
                  <Link
                    href={`/${locale}/solutions/${cs.solution_used.slug}`}
                    className="text-xs font-mono font-bold text-[#E8351A] hover:text-[#C12711] flex items-center gap-1 transition-colors"
                  >
                    <span>View Solution</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>

            {/* Metrics Badges Column */}
            <div
              className={
                cs.coverImage
                  ? "lg:col-span-3 grid grid-cols-1 gap-4 lg:flex lg:flex-col lg:justify-center"
                  : "lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:flex lg:flex-col lg:justify-center"
              }
            >
              {cs.results.map((res) => (
                <div key={res.id} className="w-full">
                  <MetricBadge
                    value={res.value}
                    unit={res.unit || undefined}
                    label={res.metric}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
