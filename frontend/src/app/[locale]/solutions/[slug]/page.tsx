/**
 * @fileoverview Detailed Solution Page.
 * Renders the full specification, target use cases, 4-layer technical architecture,
 * security details, FAQ accordions, and booking call-to-actions for a selected solution.
 * Utilizes modular sub-components for improved readability and maintenance.
 */

import React from "react";
import { notFound } from "next/navigation";
import { getSolutionBySlug } from "@/src/lib/api/queries";
import DemoBookingCTA from "@/src/components/omnisync/DemoBookingCTA";
import { getTranslations } from "next-intl/server";
import fs from "fs";
import path from "path";
import { SOLUTIONS_DETAILS } from "@/src/lib/constants/solutionsDetails";

// Import modular sub-components
import SolutionHero from "./components/SolutionHero";
import SolutionOverview from "./components/SolutionOverview";
import SolutionHowItWorks from "./components/SolutionHowItWorks";
import SolutionCapabilities from "./components/SolutionCapabilities";
import SolutionUseCases from "./components/SolutionUseCases";
import SolutionArchitecture from "./components/SolutionArchitecture";
import SolutionCaseStudy from "./components/SolutionCaseStudy";
import SolutionSecurity from "./components/SolutionSecurity";
import SolutionFAQs from "./components/SolutionFAQs";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

/**
 * Solution Detail Page Component.
 * Fetches solution metadata dynamically by slug and coordinates presentation sections.
 */
export default async function SolutionDetailPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const solution = await getSolutionBySlug(slug, locale);
  const t = await getTranslations({ locale, namespace: "solutions_detail" });

  if (!solution) {
    return notFound();
  }

  // Copy assets from local subagent workspace to local public directory at compile/render time
  try {
    const assets = [
      {
        src: "solutions_visionguard_hero_1780681282140.png",
        dest: "solutions_visionguard_hero.png",
      },
      {
        src: "solutions_omniflow_hero_1780681298093.png",
        dest: "solutions_omniflow_hero.png",
      },
      {
        src: "solutions_dentamind_hero_1780681318201.png",
        dest: "solutions_dentamind_hero.png",
      },
      {
        src: "solutions_custom_hero_1780681334722.png",
        dest: "solutions_custom_hero.png",
      },
    ];
    assets.forEach((asset) => {
      const srcPath = path.join(
        "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d",
        asset.src,
      );
      const destPath = path.join(process.cwd(), "public", asset.dest);
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
      }
    });
  } catch (err) {
    console.error("Solutions detail page assets copy failed:", err);
  }

  // Retrieve external solution constants registry details
  const currentData =
    SOLUTIONS_DETAILS[slug] || SOLUTIONS_DETAILS["visionguard"];
  const isCustom = solution.track === "custom";

  return (
    <div className="space-y-24 pb-24 bg-[#0D0D0D] text-gray-300 font-sans selection:bg-[#E8351A] selection:text-white overflow-x-hidden">
      {/* 1. Hero Banner */}
      <SolutionHero
        name={solution.name}
        tagline={solution.tagline}
        description={solution.description}
        demoVideoUrl={solution.demo_video_url}
        heroBg={currentData.hero_bg}
        roiValue={currentData.roi_value}
        roiLabel={
          locale === "vi" ? currentData.roi_label_vi : currentData.roi_label_en
        }
        isCustom={isCustom}
        locale={locale}
        backToPortfolioText={t("back_to_portfolio")}
        track1BadgeText={t("track1_badge")}
        track2BadgeText={t("track2_badge")}
      />

      {/* 2. Problem Overview */}
      <SolutionOverview
        locale={locale}
        overviewTitle={
          locale === "vi"
            ? currentData.overview_title_vi
            : currentData.overview_title_en
        }
        problems={
          locale === "vi" ? currentData.problems_vi : currentData.problems_en
        }
        traditionalFailures={
          locale === "vi"
            ? currentData.traditional_failures_vi
            : currentData.traditional_failures_en
        }
        economicImpact={
          locale === "vi"
            ? currentData.economic_impact_vi
            : currentData.economic_impact_en
        }
      />

      {/* 3. Stepped Operational Flow */}
      <SolutionHowItWorks
        locale={locale}
        steps={
          locale === "vi"
            ? currentData.how_it_works_vi
            : currentData.how_it_works_en
        }
      />

      {/* 4. Specifications & Capabilities Grid */}
      <SolutionCapabilities
        locale={locale}
        features={
          locale === "vi"
            ? currentData.expanded_features_vi
            : currentData.expanded_features_en
        }
      />

      {/* 5. Target Deployments / Use Cases */}
      <SolutionUseCases
        locale={locale}
        useCases={
          locale === "vi"
            ? currentData.detailed_use_cases_vi
            : currentData.detailed_use_cases_en
        }
      />

      {/* 6. Technical Stack Layers */}
      <SolutionArchitecture
        locale={locale}
        architecture={
          locale === "vi"
            ? currentData.architecture_vi
            : currentData.architecture_en
        }
      />

      {/* 7. Case Study & ROI */}
      <SolutionCaseStudy
        locale={locale}
        caseStudy={
          locale === "vi"
            ? currentData.case_study_vi
            : currentData.case_study_en
        }
      />

      {/* 8. Enterprise Trust & Privacy */}
      <SolutionSecurity
        locale={locale}
        security={
          locale === "vi" ? currentData.security_vi : currentData.security_en
        }
      />

      {/* 9. Technical FAQs Accordions */}
      <SolutionFAQs
        locale={locale}
        faqs={locale === "vi" ? currentData.faqs_vi : currentData.faqs_en}
      />

      {/* 10. Booking Workshop CTA */}
      <section id="consultation">
        <DemoBookingCTA locale={locale} />
      </section>
    </div>
  );
}
