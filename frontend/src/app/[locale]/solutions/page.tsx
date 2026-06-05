import React from "react";
import { getSolutions } from "@/src/lib/api/queries";
import SolutionCard from "@/src/components/omnisync/SolutionCard";
import { getTranslations } from "next-intl/server";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function SolutionsIndex({ params }: PageProps) {
  const { locale } = await params;
  const solutions = await getSolutions(locale);
  const t = await getTranslations({ locale, namespace: "home.solutions" });

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {t("badge")}
        </span>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          {t("subtitle")}
        </p>
      </section>

      {/* Grid List */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {solutions.map((solution) => (
          <SolutionCard
            key={solution.id}
            name={solution.name}
            track={solution.track}
            tagline={solution.tagline}
            description={solution.description}
            features={solution.features}
            slug={solution.slug}
            locale={locale}
          />
        ))}
      </section>

    </div>
  );
}
