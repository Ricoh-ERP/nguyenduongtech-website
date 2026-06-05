/**
 * @fileoverview Homepage main route layout.
 * Acts as layout coordinator, pulling CMS and fallback messages and mapping them to modular subcomponents.
 */

import React from "react";
import { getTranslations } from "next-intl/server";
import { getSolutions, getHomepage } from "@/src/lib/api/queries";
import DemoBookingCTA from "@/src/components/omnisync/DemoBookingCTA";
import fs from "fs";
import path from "path";

// Import modular homepage subcomponents
import HomeHero from "./components/HomeHero";
import HomePhilosophy from "./components/HomePhilosophy";
import HomeSolutions from "./components/HomeSolutions";
import HomeCapabilities from "./components/HomeCapabilities";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function Homepage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const solutions = await getSolutions(locale);
  const hpData = await getHomepage(locale);

  // Copy generated assets from brain storage to local public directory at compilation time
  try {
    const srcDashboard =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/omnisync_dashboard_mockup_1780677959252.png";
    const destDashboard = path.join(
      process.cwd(),
      "public",
      "omnisync_dashboard_mockup.png",
    );
    if (fs.existsSync(srcDashboard)) {
      fs.copyFileSync(srcDashboard, destDashboard);
    }
  } catch (err) {
    console.error("Homepage dashboard mockup copy failed:", err);
  }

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

  // Dynamic content mapping with fallback to local translation JSON files
  const heroTagline = hpData?.hero_tagline || t("hero.tagline");
  const heroTitle = hpData?.hero_title || t("hero.title");
  const heroSubtitle = hpData?.hero_subtitle || t("hero.subtitle");
  const heroCtaPrimary = hpData?.hero_cta_primary || t("hero.cta_primary");
  const heroCtaSecondary =
    hpData?.hero_cta_secondary || t("hero.cta_secondary");

  const philosophyBadge = hpData?.philosophy_badge || t("philosophy.badge");
  const philosophyTitle = hpData?.philosophy_title || t("philosophy.title");
  const philosophyDescription =
    hpData?.philosophy_description || t("philosophy.description");

  const solutionsBadge = hpData?.solutions_badge || t("solutions.badge");
  const solutionsTitle = hpData?.solutions_title || t("solutions.title");
  const solutionsSubtitle =
    hpData?.solutions_subtitle || t("solutions.subtitle");

  const ctaTitle = hpData?.cta_title || undefined;
  const ctaSubtitle = hpData?.cta_subtitle || undefined;
  const ctaButtonText = hpData?.cta_button_text || undefined;

  return (
    <div className="space-y-24 pb-24 bg-[#0D0D0D]">
      {/* 1. Hero Block */}
      <HomeHero
        locale={locale}
        tagline={heroTagline}
        title={heroTitle}
        subtitle={heroSubtitle}
        ctaPrimary={heroCtaPrimary}
        ctaSecondary={heroCtaSecondary}
      />

      {/* 2. Philosophy & Layer Stack Block */}
      <HomePhilosophy
        locale={locale}
        badge={philosophyBadge}
        title={philosophyTitle}
        description={philosophyDescription}
      />

      {/* 3. Solutions Cards Catalog Block */}
      <HomeSolutions
        locale={locale}
        badge={solutionsBadge}
        title={solutionsTitle}
        subtitle={solutionsSubtitle}
        solutions={solutions}
        track1Header={t("solutions.track1")}
        track2Header={t("solutions.track2")}
      />

      {/* 4. Technical Capabilities Overlay Block */}
      <HomeCapabilities
        locale={locale}
        badge={t("technical.badge")}
        title={t("technical.title")}
      />

      {/* 5. Booking CTA Block */}
      <section>
        <DemoBookingCTA
          locale={locale}
          title={ctaTitle}
          subtitle={ctaSubtitle}
          buttonText={ctaButtonText}
        />
      </section>
    </div>
  );
}
