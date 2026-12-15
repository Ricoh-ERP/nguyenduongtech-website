"use client";

import React from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Calendar } from "lucide-react";
import { PerformanceAnimation } from "@/src/components/ui/PerformanceAnimation";
import { openHomepageInquiryModal } from "./HomepageInquiryModal";

export default function DemoBookingCTA({
  locale = "vi",
  title,
  subtitle,
  buttonText,
  lightTheme = false,
}: {
  locale?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  lightTheme?: boolean;
}) {
  const t = useTranslations("home.cta");
  const pathname = usePathname();
  const router = useRouter();
  const openInquiry = () => {
    const onHomepage = pathname === `/${locale}` || pathname === `/${locale}/`;
    if (onHomepage) {
      openHomepageInquiryModal();
      return;
    }
    router.push(`/${locale}#contact`);
  };

  return (
    <div id="contact" className="mx-auto w-full max-w-7xl scroll-mt-24 px-4 py-10 sm:px-6 md:px-8 md:py-16 lg:px-12">
      <PerformanceAnimation preset="slide-up-subtle" duration={0.7} whileInView>
      <div className={`${lightTheme ? "border-[#cbdde5] bg-[#f8fbfc] shadow-[#244d66]/10" : "border-white/10 bg-[#111c25] shadow-2xl"} group grid overflow-hidden border shadow-xl transition-colors duration-300 lg:grid-cols-[.92fr_1.08fr]`}>
        <div className="relative min-h-[230px] overflow-hidden bg-[#21394a] sm:min-h-[300px] lg:min-h-[390px]">
          <Image src="/sfactory/smart-factory-floor.webp" alt="" fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-[64%_center] transition-transform duration-700 group-hover:scale-[1.025]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102a43]/85 via-[#102a43]/10 to-[#102a43]/10" />
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
            <span className="mb-2 block font-mono text-site-meta font-bold uppercase tracking-[.16em] text-[#a9dedb]">Factory systems · OT / IT</span>
            <span className="block max-w-sm text-lg font-semibold leading-tight text-white sm:text-xl">{locale === "vi" ? "Từ thiết bị hiện trường đến vận hành đồng bộ" : "From shopfloor equipment to connected operations"}</span>
          </div>
        </div>

        <div className="relative flex flex-col justify-center p-5 sm:p-9 lg:p-12">
          <span className={`mb-4 text-site-meta font-mono font-bold uppercase tracking-[.16em] ${lightTheme ? "text-[#087e89]" : "text-[#54bdc5]"}`}>
            {locale === "vi" ? "Nguyễn Dương Solutions · Tư vấn tích hợp" : "Nguyen Duong Solutions · Integration consulting"}
          </span>
          <h2 className={`max-w-xl text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-site-page-title ${lightTheme ? "text-[#102a43]" : "text-white"}`}>
            {title || t("title")}
          </h2>
          <p className={`mt-4 max-w-xl text-site-copy leading-relaxed sm:text-site-copy-lg ${lightTheme ? "text-[#536b7d]" : "text-gray-300"}`}>
            {subtitle || t("subtitle")}
          </p>
          <div className="mt-7">
          <button
              type="button"
              onClick={openInquiry}
              className={`inline-flex min-h-12 w-full items-center justify-center gap-2 ${lightTheme ? "border-[#168eae] bg-[#087e89] hover:bg-[#086c78]" : "border-[#E8351A] bg-[#E8351A] hover:bg-[#C12711]"} border px-6 py-3 font-bold text-white shadow-md transition-colors duration-200 sm:w-auto`}
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{buttonText || t("button")}</span>
            </button>
          </div>
          <div className={`mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t pt-4 font-mono text-site-micro uppercase tracking-[.12em] ${lightTheme ? "border-[#dce8ed] text-[#718999]" : "border-white/15 text-white/55"}`}>
            {["OT integration", "Traceability", "Industrial IoT"].map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </div>
      </PerformanceAnimation>
    </div>
  );
}
