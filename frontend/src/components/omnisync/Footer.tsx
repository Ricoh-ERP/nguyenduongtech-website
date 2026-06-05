"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer({ locale = "vi" }: { locale?: string }) {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");

  return (
    <footer className="bg-[#0D0D0D] text-gray-300 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Company Info */}
        <div className="md:col-span-4 space-y-4">
          <Link href={`/${locale}`} className="flex items-center gap-1.5">
            <span className="text-lg font-black tracking-tight text-[#E8351A] font-sans">
              {t("logo_title")}
              <span className="text-white font-sans font-light ml-1">
                {t("logo_subtitle")}
              </span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed max-w-sm text-gray-400">
            {tf("desc")}
          </p>
          <div className="space-y-2 pt-2 text-xs font-mono text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#E8351A]" />
              <span>Hanoi, Vietnam</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#E8351A]" />
              <a
                href="mailto:contact@nguyenduong.ai"
                className="hover:text-white transition-colors"
              >
                contact@nguyenduong.ai
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#E8351A]" />
              <span>+84 90 123 4567</span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white text-xs font-mono uppercase tracking-widest font-semibold">
            {tf("resources")}
          </h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link
                href={`/${locale}`}
                className="hover:text-white transition-colors"
              >
                {t("home")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/about`}
                className="hover:text-white transition-colors"
              >
                {t("about")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/technology`}
                className="hover:text-white transition-colors"
              >
                {t("technology")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/case-studies`}
                className="hover:text-white transition-colors"
              >
                {t("cases")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/pricing`}
                className="hover:text-white transition-colors"
              >
                {t("pricing")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/blog`}
                className="hover:text-white transition-colors"
              >
                {t("blog")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Solutions Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white text-xs font-mono uppercase tracking-widest font-semibold">
            {tf("ai_stack")}
          </h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <Link
                href={`/${locale}/solutions/visionguard`}
                className="hover:text-white transition-colors"
              >
                {t("solutions_list.visionguard")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/solutions/omniflow`}
                className="hover:text-white transition-colors"
              >
                {t("solutions_list.omniflow")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/solutions/dentamind`}
                className="hover:text-white transition-colors"
              >
                {t("solutions_list.dentamind")}
              </Link>
            </li>
            <li>
              <Link
                href={`/${locale}/solutions/custom`}
                className="hover:text-white transition-colors"
              >
                {t("solutions_list.custom")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Enterprise Partner */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-white text-xs font-mono uppercase tracking-widest font-semibold">
            {tf("partnerships")}
          </h4>
          <p className="text-xs leading-relaxed text-gray-400">
            {tf("partnership_desc")}
          </p>
          <div className="pt-2">
            <Link
              href={`/${locale}/contact`}
              className="text-xs font-bold text-[#E8351A] hover:text-[#FF5A40] flex items-center gap-1 font-mono transition-colors"
            >
              <span>{tf("apply_rd")}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Sub Footer */}
      <div className="max-w-6xl mx-auto px-4 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
        <div>
          &copy; {new Date().getFullYear()} {tf("copyright")}
        </div>
        <div className="flex gap-4">
          <span className="font-mono text-gray-600">
            Powered by OMNISYNC AI Operating System
          </span>
        </div>
      </div>
    </footer>
  );
}
