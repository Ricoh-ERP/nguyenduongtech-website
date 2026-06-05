import React from "react";
import { getCaseStudies } from "@/src/lib/api/queries";
import MetricBadge from "@/src/components/omnisync/MetricBadge";
import { getTranslations } from "next-intl/server";
import { Briefcase, ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function CaseStudiesPage({ params }: PageProps) {
  const { locale } = await params;
  const cases = await getCaseStudies(locale);
  const t = await getTranslations({ locale, namespace: "cases" });

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto">
          <Briefcase className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          {t("subtitle")}
        </p>
      </section>

      {/* Case Studies List */}
      <section className="space-y-12">
        {cases.map((cs) => (
          <div
            key={cs.id}
            className="bg-white border border-gray-200 rounded-lg p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            {/* Context Info */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-gray-400">
                  <span>{cs.industry}</span>
                  <span>•</span>
                  <span>{t("client")}: {cs.client_name}</span>
                </div>
                <h3 className="text-2xl font-extrabold text-gray-900 leading-tight">
                  {cs.client_name}
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-xs font-mono font-bold text-gray-400 block uppercase mb-1">
                    {t("challenge")}
                  </span>
                  <p className="text-gray-600 leading-relaxed">{cs.challenge}</p>
                </div>

                <div>
                  <span className="text-xs font-mono font-bold text-gray-400 block uppercase mb-1">
                    {t("approach")}
                  </span>
                  <p className="text-gray-600 leading-relaxed">{cs.approach}</p>
                </div>
              </div>

              {cs.solution_used && (
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-mono">
                    {t("solution")}: <strong className="text-gray-950 font-bold">{cs.solution_used.name}</strong>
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
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:flex lg:flex-col lg:justify-center">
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
