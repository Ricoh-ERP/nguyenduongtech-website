import React from "react";
import { getTranslations } from "next-intl/server";
import { getTeamMembers } from "@/src/lib/api/queries";
import { Users, Landmark, Linkedin } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const team = await getTeamMembers(locale);

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-16">
      
      {/* 1. Header Banner */}
      <section className="text-center space-y-4">
        <div className="w-12 h-12 rounded bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto">
          <Landmark className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
          {t("subtitle")}
        </p>
      </section>

      {/* 2. Philosophy Block */}
      <section className="bg-white border border-gray-200 rounded-lg p-8 space-y-4 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900">
          {t("philosophy_title")}
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          {t("philosophy_body")}
        </p>
        <div className="border-t border-gray-100 pt-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-gray-500 font-mono">
          <div>
            <span className="text-[#E8351A] font-extrabold block mb-1">FOUNDATION</span>
            <span>Est. 2026. Registered as Nguyen Duong Solutions LLC. HQ Hanoi, Vietnam.</span>
          </div>
          <div>
            <span className="text-[#E8351A] font-extrabold block mb-1">COMPLIANCE</span>
            <span>Enterprise-grade ISO/IEC AI lifecycle frameworks aligned to European AI Act guidelines.</span>
          </div>
        </div>
      </section>

      {/* 3. Team Grid Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-gray-900">{t("team_title")}</h2>
          <p className="text-sm text-gray-500">{t("team_subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-center max-w-2xl mx-auto">
          {team.map((member) => (
            <div
              key={member.id}
              className="bg-[#0D0D0D] border border-gray-800 text-white rounded p-6 flex flex-col justify-between hover:border-[#E8351A]/60 transition-colors duration-300"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white leading-tight">{member.name}</h3>
                  <span className="text-xs font-mono text-[#E8351A] font-bold block mt-0.5">
                    {member.role}
                  </span>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{member.bio}</p>
              </div>

              {member.linkedin_url && (
                <div className="mt-6 pt-4 border-t border-gray-800/80">
                  <a
                    href={member.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white font-mono transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-[#E8351A]" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
