/**
 * @fileoverview AI Solutions Index Page.
 * Coordinates modular subcomponents displaying OMNISYNC's solutions portfolio.
 */

import React from "react";
import { getSolutions } from "@/src/lib/api/queries";
import { getTranslations } from "next-intl/server";
import fs from "fs";
import path from "path";

// Import modular sub-components
import SolutionsHero from "./components/SolutionsHero";
import SolutionsTracks from "./components/SolutionsTracks";
import SolutionsArchitecture from "./components/SolutionsArchitecture";
import SolutionsCatalog from "./components/SolutionsCatalog";

interface SolutionsIndexProps {
  params: Promise<{ locale: string }>;
}

export default async function SolutionsIndex({ params }: SolutionsIndexProps) {
  const { locale } = await params;
  const solutions = await getSolutions(locale);

  // Load localized page context
  const t = await getTranslations({ locale, namespace: "solutions_page" });
  const activeLocale = locale?.startsWith("en") ? "en" : "vi";

  // Retain image synchronization routines
  try {
    const srcHeroBg =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/solutions_hero_bg_1780680670160.png";
    const destHeroBg = path.join(
      process.cwd(),
      "public",
      "solutions_hero_bg.png",
    );
    if (fs.existsSync(srcHeroBg)) {
      fs.copyFileSync(srcHeroBg, destHeroBg);
    }
  } catch (err) {
    console.error("Solutions index page background sync error:", err);
  }

  // Localized track bullet configs mapped directly from next-intl lists
  const track1Bullets = t.raw("track1_bullets") as string[];
  const track2Bullets = t.raw("track2_bullets") as string[];

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-white space-y-28 pb-24 font-sans selection:bg-[#E8351A] selection:text-white">
      {/* 1. Hero Header */}
      <SolutionsHero
        badge={t("hero_badge")}
        title={t("hero_title")}
        desc={t("hero_desc")}
      />

      {/* 2. Track Breakdown: Packaged vs Custom */}
      <SolutionsTracks
        badge={t("tracks_badge")}
        title={t("tracks_title")}
        desc={t("tracks_desc")}
        track1Tag={t("track1_tag")}
        track1Title={t("track1_title")}
        track1Desc={t("track1_desc")}
        track1Bullets={track1Bullets}
        track2Tag={t("track2_tag")}
        track2Title={t("track2_title")}
        track2Desc={t("track2_desc")}
        track2Bullets={track2Bullets}
      />

      {/* 3. 4-Layer Architecture Stack Diagram */}
      <SolutionsArchitecture
        badge={t("arch_badge")}
        title={t("arch_title")}
        desc={t("arch_desc")}
        activeLocale={activeLocale}
      />

      {/* 4. Categorized List of AI Solutions */}
      <SolutionsCatalog
        locale={locale}
        badge={t("catalog_badge")}
        title={t("catalog_title")}
        solutions={solutions}
        track1Header={t("track1_catalog")}
        track2Header={t("track2_catalog")}
      />
    </div>
  );
}
