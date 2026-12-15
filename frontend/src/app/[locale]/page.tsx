/**
 * @fileoverview Homepage main route layout.
 * Acts as layout coordinator, pulling CMS and fallback messages and mapping them to modular subcomponents.
 */

import React from "react";
import type { Metadata } from "next";
import { getHomepage } from "@/src/lib/api/queries";
import DemoBookingCTA from "@/src/components/omnisync/DemoBookingCTA";
import HomepageInquiryModal from "@/src/components/omnisync/HomepageInquiryModal";
import fs from "fs";
import path from "path";

// Import modular homepage subcomponents
import HomeHero from "./components/HomeHero";
import HomeIndustrialSections from "./components/HomeIndustrialSections";
import IndustrialOrbitExperience from "./components/industrial-orbit/IndustrialOrbitExperience";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale.startsWith("en")
        ? "ND System | Practical Digitalization for Manufacturers"
        : "ND System | Số hóa thực chiến cho doanh nghiệp sản xuất",
    description: locale.startsWith("en")
      ? "Practical digital transformation for manufacturers, connecting real-time shop-floor data with IoT, business applications, data warehouses, and private enterprise AI."
      : "Triển khai số hóa thực chiến cho doanh nghiệp sản xuất: kết nối dữ liệu hiện trường thời gian thực với IoT, hệ sinh thái ứng dụng, Data Warehouse và AI doanh nghiệp riêng.",
  };
}

export default async function Homepage({ params }: PageProps) {
  const { locale } = await params;
  const hpData = await getHomepage(locale);
  const isVi = !locale.startsWith("en");

  // Copy generated assets from brain storage to local public directory at compilation time
  try {
    const srcHeroBg =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/homepage_hero_bg_1780678227052.png";
    const destHeroBg = path.join(
      process.cwd(),
      "public",
      "homepage_hero_bg.png",
    );
    if (fs.existsSync(srcHeroBg)) {
      fs.copyFileSync(srcHeroBg, destHeroBg);
    }
  } catch (err) {
    console.error("Homepage hero background copy failed:", err);
  }

  try {
    const srcCtaBg =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/homepage_cta_full_bg_1780678651533.png";
    const destCtaBg = path.join(process.cwd(), "public", "cta_bg.png");
    if (fs.existsSync(srcCtaBg)) {
      fs.copyFileSync(srcCtaBg, destCtaBg);
    }
  } catch (err) {
    console.error("Homepage CTA background copy failed:", err);
  }

  try {
    const srcIcon =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/meta_icon_1780678254978.png";
    const destIcon = path.join(process.cwd(), "public", "icon.png");
    if (fs.existsSync(srcIcon)) {
      fs.copyFileSync(srcIcon, destIcon);
    }
  } catch (err) {
    console.error("Metadata icon copy failed:", err);
  }

  try {
    const srcTechBg =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/tech_capabilities_bg_1780678876192.png";
    const destTechBg = path.join(
      process.cwd(),
      "public",
      "tech_capabilities_bg.png",
    );
    if (fs.existsSync(srcTechBg)) {
      fs.copyFileSync(srcTechBg, destTechBg);
    }
  } catch (err) {
    console.error("Technical capabilities background copy failed:", err);
  }

  const ctaTitle = hpData?.cta_title || undefined;
  const ctaSubtitle = hpData?.cta_subtitle || undefined;
  const ctaButtonText = hpData?.cta_button_text || undefined;

  return (
    <div className="bg-[#f1f6fa] pb-24 text-[#102a43]">
      <HomepageInquiryModal locale={locale} />
      <IndustrialOrbitExperience locale={locale}>
        <HomeHero
          locale={locale}
          tagline={isVi ? "Phần mềm · IoT · AI Transformation" : "Software · IoT · AI Transformation"}
          title={isVi ? "Nền Tảng Phần Mềm & Giải Pháp AI Cho Doanh Nghiệp Sản Xuất & Logistics" : "Software Platforms & Embedded AI Solutions for Manufacturing & Logistics"}
          subtitle={isVi ? "Chúng tôi cung cấp hệ sinh thái phần mềm quản trị đóng gói sẵn, nhúng trực tiếp AI vào lõi quy trình nghiệp vụ và tích hợp sâu với hạ tầng IoT nhà máy, kho vận theo thời gian thực." : "We deliver ready-to-deploy operational software ecosystems, embed AI directly into core enterprise workflows, and deeply integrate with real-time industrial IoT infrastructure."}
          ctaPrimary={isVi ? "Hệ sinh thái phần mềm" : "Software ecosystem"}
          ctaSecondary={isVi ? "Gói AI Transformation" : "AI transformation packages"}
          ctaPrimaryHref="#software"
          ctaSecondaryHref="#nd-ai-solutions"
        />
      </IndustrialOrbitExperience>

      {/* The unfinished Enterprise AI decision-intelligence block stays unmounted. */}
      <HomeIndustrialSections locale={locale} />

      {/* 5. Booking CTA Block */}
      <section>
        <DemoBookingCTA
          locale={locale}
          lightTheme
          title={ctaTitle}
          subtitle={ctaSubtitle}
          buttonText={ctaButtonText}
        />
      </section>
    </div>
  );
}
