"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Calendar } from "lucide-react";

export default function DemoBookingCTA({ locale = "vi" }: { locale?: string }) {
  const t = useTranslations("home.cta");

  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-4">
      <div className="bg-[#0D0D0D] border border-gray-800 rounded-lg p-8 lg:p-12 relative overflow-hidden text-center shadow-xl group hover:border-[#E8351A]/40 transition-colors duration-300">
        
        {/* Subtle grid background texture */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#E8351A 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase block">
            {locale === "vi" ? "NGUYỄN DƯƠNG SOLUTIONS" : "NGUYEN DUONG SOLUTIONS"}
          </span>
          
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            {t("title")}
          </h2>
          
          <p className="text-sm lg:text-base text-gray-400 leading-relaxed max-w-xl mx-auto">
            {t("subtitle")}
          </p>

          <div className="pt-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 bg-[#E8351A] hover:bg-[#C12711] text-white px-6 py-3.5 rounded font-bold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-500/15"
            >
              <Calendar className="w-4 h-4" />
              <span>{t("button")}</span>
            </Link>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-[#E8351A]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#E8351A]/5 rounded-full blur-3xl pointer-events-none" />
      </div>
    </div>
  );
}
