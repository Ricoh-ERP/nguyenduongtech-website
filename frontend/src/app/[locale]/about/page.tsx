/**
 * @fileoverview About Page main route layout.
 * Acts as layout coordinator, mapping localized variables to clean sub-components.
 */

import React from "react";
import { getTranslations } from "next-intl/server";
import { getTeamMembers } from "@/src/lib/api/queries";
import fs from "fs";
import path from "path";

// Import modular sub-components
import AboutHero from "./components/AboutHero";
import AboutIdentity from "./components/AboutIdentity";
import AboutPhilosophy from "./components/AboutPhilosophy";
import AboutTimeline from "./components/AboutTimeline";
import AboutTeam from "./components/AboutTeam";
import AboutWorkflow from "./components/AboutWorkflow";
import AboutGovernance from "./components/AboutGovernance";
import AboutWhyUs from "./components/AboutWhyUs";
import AboutCTA from "./components/AboutCTA";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const team = await getTeamMembers(locale);

  // Copy generated assets from brain directory to public folder at build time
  try {
    const srcHero =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/about_hero_bg_1780677576999.png";
    const destHero = path.join(process.cwd(), "public", "about_hero_bg.png");
    if (fs.existsSync(srcHero)) {
      fs.copyFileSync(srcHero, destHero);
    }

    const srcMilestones =
      "/Users/hoabui/.gemini/antigravity/brain/1445f87d-d125-4b73-8997-717fe432452d/about_milestones_1780677590754.png";
    const destMilestones = path.join(
      process.cwd(),
      "public",
      "about_milestones.png",
    );
    if (fs.existsSync(srcMilestones)) {
      fs.copyFileSync(srcMilestones, destMilestones);
    }
  } catch (err) {
    console.error("Runtime asset copy failed:", err);
  }

  return (
    <div className="space-y-24 pb-24 bg-[#0D0D0D]">
      {/* 1. Hero */}
      <AboutHero locale={locale} title={t("title")} subtitle={t("subtitle")} />

      {/* 2. Business Identity */}
      <AboutIdentity
        badge={t("identity_badge")}
        title={t("identity_title")}
        body={t("identity_body")}
      />

      {/* 3. Operational Philosophy */}
      <AboutPhilosophy
        badge={t("philosophy_badge")}
        title={t("philosophy_title")}
        subtitle={t("philosophy_sub")}
        valueTitle={t("philosophy_value_title")}
        valueDesc={t("philosophy_value_desc")}
        osTitle={t("philosophy_os_title")}
        osDesc={t("philosophy_os_desc")}
        govTitle={t("philosophy_gov_title")}
        govDesc={t("philosophy_gov_desc")}
      />

      {/* 4. Strategic Milestone Timeline */}
      <AboutTimeline
        badge={t("timeline_badge")}
        title={t("timeline_title")}
        timeline2024Title={t("timeline_2024_title")}
        timeline2024Desc={t("timeline_2024_desc")}
        timeline2025Title={t("timeline_2025_title")}
        timeline2025Desc={t("timeline_2025_desc")}
        timeline2026Title={t("timeline_2026_title")}
        timeline2026Desc={t("timeline_2026_desc")}
        timeline2027Title={t("timeline_2027_title")}
        timeline2027Desc={t("timeline_2027_desc")}
      />

      {/* 5. Team Profile & Advisor Info */}
      <AboutTeam
        locale={locale}
        badge={t("founder_badge")}
        title={t("founder_title")}
        desc={t("founder_desc")}
        founderName={t("founder_name")}
        founderRole={t("founder_role")}
        founderBio={t("founder_bio")}
      />

      {/* 6. Working Model Process */}
      <AboutWorkflow
        badge={t("workflow_badge")}
        title={t("workflow_title")}
        step1Title={t("workflow_step1_title")}
        step1Desc={t("workflow_step1_desc")}
        step2Title={t("workflow_step2_title")}
        step2Desc={t("workflow_step2_desc")}
        step3Title={t("workflow_step3_title")}
        step3Desc={t("workflow_step3_desc")}
        step4Title={t("workflow_step4_title")}
        step4Desc={t("workflow_step4_desc")}
      />

      {/* 7. Safety, Compliance & Governance */}
      <AboutGovernance
        badge={t("governance_badge")}
        title={t("governance_title")}
        desc={t("governance_desc")}
        isolationTitle={t("gov_isolation_title")}
        isolationDesc={t("gov_isolation_desc")}
        guardrailsTitle={t("gov_guardrails_title")}
        guardrailsDesc={t("gov_guardrails_desc")}
        isoTitle={t("gov_iso_title")}
        isoDesc={t("gov_iso_desc")}
      />

      {/* 8. Checklist Grid */}
      <AboutWhyUs
        badge={t("why_badge")}
        title={t("why_title")}
        point1Title={t("why_point1_title")}
        point1Desc={t("why_point1_desc")}
        point2Title={t("why_point2_title")}
        point2Desc={t("why_point2_desc")}
        point3Title={t("why_point3_title")}
        point3Desc={t("why_point3_desc")}
        point4Title={t("why_point4_title")}
        point4Desc={t("why_point4_desc")}
      />

      {/* 9. Bottom CTA */}
      <AboutCTA
        locale={locale}
        title={t("cta_title")}
        subtitle={t("cta_subtitle")}
        buttonText={t("cta_btn")}
      />
    </div>
  );
}
