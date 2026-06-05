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
      className={`rounded-lg border p-8 flex flex-col justify-between h-full transition-all duration-300 group hover:shadow-lg ${
        isCustom
          ? "bg-[#0D0D0D] border-gray-800 text-white hover:border-[#E8351A]"
          : "bg-white border-gray-200 text-gray-900 hover:border-[#E8351A]/60"
      }`}
    >
      <div>
        {/* Track Badge */}
        <div className="flex items-center justify-between mb-6">
          <span
            className={`text-xs font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
              isCustom
                ? "bg-[#E8351A]/10 text-[#E8351A] border border-[#E8351A]/20"
                : "bg-gray-100 text-gray-700 border border-gray-200"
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
            className={`p-2 rounded-full border transition-all duration-300 ${
              isCustom
                ? "border-gray-800 bg-white/5 text-gray-300 group-hover:bg-[#E8351A] group-hover:text-white group-hover:border-[#E8351A]"
                : "border-gray-200 bg-gray-50 text-gray-600 group-hover:bg-[#E8351A] group-hover:text-white group-hover:border-[#E8351A]"
            }`}
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-2xl font-bold mb-2 group-hover:text-[#E8351A] transition-colors">
          {name}
        </h3>
        <p
          className={`text-sm font-semibold mb-4 ${
            isCustom ? "text-[#E8351A]" : "text-gray-600"
          }`}
        >
          {tagline}
        </p>

        {/* Description */}
        <p
          className={`text-sm leading-relaxed mb-6 ${
            isCustom ? "text-gray-400" : "text-gray-500"
          }`}
        >
          {description}
        </p>

        {/* Feature List */}
        <div className="border-t border-dashed py-6 border-gray-800">
          <h4
            className={`text-xs font-mono uppercase tracking-wider mb-4 ${
              isCustom ? "text-gray-500" : "text-gray-400"
            }`}
          >
            {locale === "vi" ? "Tính năng chính:" : "Key features:"}
          </h4>
          <ul className="space-y-3">
            {features.slice(0, 3).map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <div
                  className={`mt-0.5 rounded-full p-0.5 shrink-0 ${
                    isCustom
                      ? "bg-[#E8351A]/20 text-[#E8351A]"
                      : "bg-[#E8351A]/10 text-[#E8351A]"
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <div>
                  <span className="text-sm font-semibold block leading-tight">
                    {feature.title}
                  </span>
                  {feature.body && (
                    <span
                      className={`text-xs block mt-0.5 leading-normal ${
                        isCustom ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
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
          className={`w-full py-3 px-4 rounded font-bold text-sm flex items-center justify-center transition-all duration-300 ${
            isCustom
              ? "bg-white text-black hover:bg-[#E8351A] hover:text-white"
              : "bg-black text-white hover:bg-[#E8351A] hover:text-white"
          }`}
        >
          {locale === "vi" ? "Xem chi tiết" : "Learn More"}
        </Link>
      </div>
    </div>
  );
}
