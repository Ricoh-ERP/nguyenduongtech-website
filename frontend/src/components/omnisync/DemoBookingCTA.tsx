"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Calendar } from "lucide-react";

export default function DemoBookingCTA({
  locale = "vi",
  title,
  subtitle,
  buttonText,
}: {
  locale?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
}) {
  const t = useTranslations("home.cta");

  return (
    <div className="w-full max-w-5xl mx-auto py-16 px-4">
      <div className="bg-gradient-to-b from-[#1A1A2E] to-[#0D0D0D] border border-white/10 rounded-sm p-8 lg:p-12 relative overflow-hidden text-center shadow-2xl group hover:border-[#E8351A]/40 transition-colors duration-300">
        {/* Cover Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.25] transition-transform duration-700 group-hover:scale-105">
          <Image
            src="/cta_bg.png"
            alt="CTA Background Texture"
            fill
            className="object-cover"
          />
        </div>

        {/* Dark Vignette Overlays for supreme text legibility */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/75 to-[#0D0D0D] opacity-90 pointer-events-none" />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_20%,#0D0D0D_95%)] opacity-95 pointer-events-none" />

        {/* Subtle grid background texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#E8351A 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase block">
            {locale === "vi"
              ? "Nguyễn Dương solutions"
              : "Nguyen Duong solutions"}
          </span>

          <h2 className="text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
            {title || t("title")}
          </h2>

          <p className="text-sm lg:text-base text-gray-400 leading-relaxed max-w-xl mx-auto font-light">
            {subtitle || t("subtitle")}
          </p>

          <div className="pt-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-2 bg-[#E8351A] hover:bg-[#C12711] text-white px-8 py-3.5 rounded-sm font-extrabold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-500/20 border border-[#E8351A]"
            >
              <Calendar className="w-4 h-4" />
              <span>{buttonText || t("button")}</span>
            </Link>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-[#E8351A]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-[#E8351A]/10 rounded-full blur-3xl pointer-events-none" />
      </div>
    </div>
  );
}
