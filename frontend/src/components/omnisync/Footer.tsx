"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";

export default function Footer({ locale = "vi" }: { locale?: string }) {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const pathname = usePathname();
  const isHomepage = pathname === `/${locale}` || pathname === `/${locale}/`;
  const isVi = !locale.startsWith("en");

  if (isHomepage) {
    return (
      <footer id="lien-he" className="scroll-mt-24 border-t border-[#d7e4eb] bg-[#e5eff5] pt-14 pb-7 text-xs lg:text-[13px] text-[#536b7d]">
        <div className="mx-auto mb-12 grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-16 xl:px-20">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-bold uppercase text-[#163a54]"><span className="h-4 w-1.5 rounded-sm bg-[#168eae]" />{isVi ? "Về ND SYSTEM" : "About ND SYSTEM"}</h2>
            <p className="text-[11px] lg:text-[12px] leading-relaxed text-[#536b7d]">{isVi ? "ND SYSTEM là nhà tích hợp hệ thống công nghiệp (Industrial SI) chuyên sâu, thiết kế giải pháp và cung cấp trọn gói hạ tầng thiết bị định danh RFID, trạm in Edge, mạng lõi xưởng, toán biên thông minh phục vụ tiến trình Smart Factory doanh nghiệp." : "ND SYSTEM is a dedicated Industrial System Integrator (SI), engineering solutions and supplying full-stack RFID, Edge printing, core shopfloor networks, and edge computing for Smart Factories."}</p>
          </div>
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-bold uppercase text-[#163a54]"><span className="h-4 w-1.5 rounded-sm bg-[#168eae]" />{isVi ? "Giải pháp SI" : "SI Solutions"}</h2>
            <ul className="space-y-2.5 text-[11px] lg:text-[12px]">
              <li><a href="#traceprint" className="transition-colors hover:text-[#087e89]">TracePrint & Edge Printing</a></li>
              <li><a href="#dich-vu-si" className="transition-colors hover:text-[#087e89]">{isVi ? "Quy hoạch mạng lõi VLAN xưởng" : "Factory Core VLAN Planning"}</a></li>
              <li><a href="#nd-smart-station" className="transition-colors hover:text-[#087e89]">Smart Workstation Line</a></li>
              <li><a href="#nd-ai-solutions" className="transition-colors hover:text-[#087e89]">{isVi ? "AI tùy biến theo nghiệp vụ" : "Custom AI Solutions"}</a></li>
              <li><a href="#nd-enterprise-ai" className="transition-colors hover:text-[#087e89]">{isVi ? "AI doanh nghiệp" : "Enterprise AI"}</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-bold uppercase text-[#163a54]"><span className="h-4 w-1.5 rounded-sm bg-[#168eae]" />{isVi ? "Hệ thống thiết bị" : "Equipment Ecosystem"}</h2>
            <ul className="space-y-2.5 text-[11px] lg:text-[12px]">
              <li><a href="#thiet-bi-co-loi" className="transition-colors hover:text-[#087e89]">{isVi ? "Hạ tầng Server Dell/HPE" : "Dell/HPE Server Infrastructure"}</a></li>
              <li><a href="#thiet-bi-co-loi" className="transition-colors hover:text-[#087e89]">{isVi ? "Thiết bị RFID & In tem Zebra" : "Zebra RFID & Label Printing"}</a></li>
            </ul>
          </div>
          <div className="space-y-4 border-t border-white/10 pt-6 md:border-t-0 md:pt-0">
            <h2 className="flex items-center gap-2 font-bold uppercase text-[#163a54]"><span className="h-4 w-1.5 rounded-sm bg-[#168eae]" />{isVi ? "Thông tin liên hệ" : "Contact Information"}</h2>
            <ul className="space-y-3 text-[11px] lg:text-[12px] leading-relaxed">
              <li className="font-bold text-[#163a54]">Công ty TNHH Giải pháp Nguyễn Dương</li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#087e89]" /><span><strong className="text-[#163a54]">Business Office:</strong> {isVi ? "298 Ung Văn Khiêm, Phường Thạnh Mỹ Tây, TP Hồ Chí Minh, Việt Nam" : "298 Ung Van Khiem, Thanh My Tay Ward, Ho Chi Minh City, Vietnam"}</span></li>
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#087e89]" /><span><strong className="text-[#163a54]">{isVi ? "Địa chỉ:" : "Address:"}</strong> {isVi ? "55/27/12 Nguyễn Văn Công, Phường Hạnh Thông, TP Hồ Chí Minh, Việt Nam" : "55/27/12 Nguyen Van Cong, Hanh Thong Ward, Ho Chi Minh City, Vietnam"}</span></li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-[#087e89]" /><a href="tel:0903710018" className="hover:text-[#087e89]">0903710018</a></li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-[#087e89]" /><a href="mailto:solution@nguyenduongtech.com" className="hover:text-[#087e89]">solution@nguyenduongtech.com</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#d3e0e8] pt-6 text-center text-[11px] lg:text-[12px] text-[#718899]">© 2026 ND SYSTEM. All rights reserved. Powered by Industrial System Integrator Solution.</div>
      </footer>
    );
  }

  return (
    <footer className="bg-[#030c1b] text-gray-300 border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
        {/* Company Info */}
        <div className="md:col-span-4 space-y-4">
          <Link href={`/${locale}`} className="flex items-center gap-1.5">
            <span className="text-lg font-black tracking-tight text-[#00F5D4] font-sans">
              {t("logo_title")}
              <span className="text-white font-sans font-light ml-1">
                {t("logo_subtitle")}
              </span>
            </span>
          </Link>
          <p className="text-xs lg:text-[13px] leading-relaxed max-w-sm text-gray-400">
            {tf("desc")}
          </p>
          <div className="space-y-2 pt-2 text-xs lg:text-[13px] font-mono text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#00F5D4]" />
              <span>Hanoi, Vietnam</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#00F5D4]" />
              <a
                href="mailto:solution@nguyenduongtech.com"
                className="hover:text-white transition-colors"
              >
                solution@nguyenduongtech.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#00F5D4]" />
              <a href="tel:+84903710018" className="hover:text-white transition-colors">0903710018</a>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white text-xs lg:text-[13px] font-mono uppercase tracking-widest font-semibold">
            {tf("resources")}
          </h4>
          <ul className="space-y-2 text-sm lg:text-[15px] text-gray-400">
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
          <h4 className="text-white text-xs lg:text-[13px] font-mono uppercase tracking-widest font-semibold">
            {tf("ai_stack")}
          </h4>
          <ul className="space-y-2 text-sm lg:text-[15px] text-gray-400">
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
          <h4 className="text-white text-xs lg:text-[13px] font-mono uppercase tracking-widest font-semibold">
            {tf("partnerships")}
          </h4>
          <p className="text-xs lg:text-[13px] leading-relaxed text-gray-400">
            {tf("partnership_desc")}
          </p>
          <div className="pt-2">
            <Link
              href={`/${locale}#contact`}
              className="text-xs lg:text-[13px] font-bold text-[#00F5D4] hover:text-[#67E8F9] flex items-center gap-1 font-mono transition-colors"
            >
              <span>{tf("apply_rd")}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Sub Footer */}
      <div className="max-w-6xl mx-auto px-4 border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs lg:text-[13px] text-gray-500">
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
