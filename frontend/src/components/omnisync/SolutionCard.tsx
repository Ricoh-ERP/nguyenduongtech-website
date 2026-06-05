"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

interface Feature {
  icon?: string;
  title: string;
  body?: string;
}

interface SolutionCardProps {
  name: string;
  track: "ready-made" | "custom";
  tagline: string;
  description: string;
  features: Feature[];
  slug: string;
  locale?: string;
}

export default function SolutionCard({
  name,
  track,
  tagline,
  description,
  features,
  slug,
  locale = "vi",
}: SolutionCardProps) {
  const isCustom = track === "custom";

  return (
    <div
      className={`rounded-sm border p-8 flex flex-col justify-between h-full transition-all duration-300 transform hover:-translate-y-1 group bg-gradient-to-b from-[#121212] to-[#0D0D0D] ${
        isCustom
          ? "border-white/10 hover:border-[#E8351A] hover:shadow-[0_10px_35px_rgba(232,53,26,0.1)]"
          : "border-white/5 hover:border-[#E8351A]/60 hover:shadow-[0_10px_30px_rgba(232,53,26,0.06)]"
      }`}
    >
      <div>
        {/* Track Badge */}
        <div className="flex items-center justify-between mb-6">
          <span
            className={`text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-sm ${
              isCustom
                ? "bg-[#E8351A]/10 text-[#E8351A] border border-[#E8351A]/20"
                : "bg-white/5 text-gray-400 border border-white/10"
            }`}
          >
            {isCustom
              ? locale === "vi"
                ? "May đo R&D (Track 02)"
                : "Custom R&D (Track 02)"
              : locale === "vi"
                ? "Giải pháp đóng gói (Track 01)"
                : "Packaged License (Track 01)"}
          </span>
          <Link
            href={`/${locale}/solutions/${slug}`}
            className={`p-2 rounded-sm border transition-all duration-300 ${
              isCustom
                ? "border-white/10 bg-white/5 text-gray-300 group-hover:bg-[#E8351A] group-hover:text-white group-hover:border-[#E8351A]"
                : "border-white/5 bg-white/5 text-gray-400 group-hover:bg-[#E8351A]/80 group-hover:text-white group-hover:border-[#E8351A]/80"
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-2xl font-black mb-2 text-white group-hover:text-[#E8351A] transition-colors font-sans tracking-tight">
          {name}
        </h3>
        <p
          className={`text-xs font-mono uppercase tracking-wider mb-4 ${
            isCustom ? "text-[#E8351A]" : "text-gray-400"
          }`}
        >
          {tagline}
        </p>

        {/* Description */}
        <p className="text-sm leading-relaxed mb-6 text-gray-400 font-light">
          {description}
        </p>

        {/* Feature List */}
        <div className="border-t border-dashed py-6 border-white/10">
          <h4 className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-4">
            {locale === "vi" ? "Tính năng chính:" : "Key features:"}
          </h4>
          <ul className="space-y-3">
            {features.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <div className="mt-0.5 rounded-sm p-0.5 shrink-0 bg-[#E8351A]/20 text-[#E8351A]">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <div>
                  <span className="text-sm font-bold block leading-tight text-white">
                    {feature.title}
                  </span>
                  {feature.body && (
                    <span className="text-xs block mt-0.5 leading-normal text-gray-400 font-light">
                      {feature.body}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer / Action Link */}
      <div className="mt-8">
        <Link
          href={`/${locale}/solutions/${slug}`}
          className={`w-full py-3 px-4 rounded-sm font-extrabold text-sm flex items-center justify-center transition-all duration-300 ${
            isCustom
              ? "bg-[#E8351A] hover:bg-[#C12711] text-white border border-[#E8351A]"
              : "bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white"
          }`}
        >
          {locale === "vi" ? "Xem chi tiết" : "Learn More"}
        </Link>
      </div>
    </div>
  );
}
