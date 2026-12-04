import React from "react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { DollarSign, Check, Info } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PricingPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });

  const track1Features: string[] = t.raw("features_track1") || [];
  const track2Features: string[] = t.raw("features_track2") || [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 space-y-20 bg-[#0D0D0D]">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto border border-[#E8351A]/20">
          <DollarSign className="w-6 h-6" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight font-sans">
          {t("title")}
        </h1>
        <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-light">
          {t("subtitle")}
        </p>
      </section>

      {/* Pricing Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Track 01 */}
        <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 flex flex-col justify-between shadow-xl hover:border-[#E8351A]/60 transition-colors duration-300">
          <div>
            <span className="text-xs font-mono font-bold text-gray-500 block uppercase mb-1">
              TRACK 01
            </span>
            <h3 className="text-2xl font-black text-white mb-2 tracking-tight font-sans">
              {t("track1_title")}
            </h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed font-light">
              {t("track1_desc")}
            </p>
            <div className="border-t border-white/5 py-6">
              <ul className="space-y-4">
                {track1Features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-gray-300 font-light"
                  >
                    <Check className="w-4 h-4 text-[#E8351A] mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-6">
            <Link
              href={`/${locale}?track=ready-made#contact`}
              className="block w-full text-center py-3 bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white rounded-sm font-extrabold text-sm transition-colors"
            >
              {t("cta")}
            </Link>
          </div>
        </div>

        {/* Track 02 */}
        <div className="bg-gradient-to-b from-[#1A1A2E] to-[#0D0D0D] border border-white/10 rounded-sm p-8 flex flex-col justify-between shadow-2xl hover:border-[#E8351A] transition-colors duration-300">
          <div>
            <span className="text-xs font-mono font-bold text-[#E8351A] block uppercase mb-1">
              TRACK 02
            </span>
            <h3 className="text-2xl font-black text-white mb-2 tracking-tight font-sans">
              {t("track2_title")}
            </h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed font-light">
              {t("track2_desc")}
            </p>
            <div className="border-t border-white/10 py-6">
              <ul className="space-y-4">
                {track2Features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-gray-300 font-light"
                  >
                    <Check className="w-4 h-4 text-[#E8351A] mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-6">
            <Link
              href={`/${locale}?track=custom-build#contact`}
              className="block w-full text-center py-3 bg-[#E8351A] hover:bg-[#C12711] text-white rounded-sm font-extrabold text-sm border border-[#E8351A] transition-colors shadow-lg shadow-red-500/10"
            >
              {t("cta")}
            </Link>
          </div>
        </div>
      </section>

      {/* Advisory Info */}
      <section className="bg-[#121212]/40 border border-white/5 rounded-sm p-6 max-w-4xl mx-auto flex items-start gap-3.5 text-xs text-gray-400 shadow-xl">
        <Info className="w-5 h-5 text-[#E8351A] shrink-0 mt-0.5" />
        <div>
          <p className="font-extrabold text-white mb-1 uppercase tracking-wider font-mono">
            {t("advisory_title")}
          </p>
          <p className="leading-relaxed font-light">{t("advisory_desc")}</p>
        </div>
      </section>
    </div>
  );
}
