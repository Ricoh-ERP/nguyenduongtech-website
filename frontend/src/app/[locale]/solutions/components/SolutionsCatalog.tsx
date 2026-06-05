import React from "react";
import SolutionCard from "@/src/components/omnisync/SolutionCard";

interface SolutionItem {
  id: string;
  name: string;
  track: string;
  tagline: string;
  description: string;
  features: string[];
  slug: string;
}

interface SolutionsCatalogProps {
  locale: string;
  badge: string;
  title: string;
  solutions: SolutionItem[];
  track1Header: string;
  track2Header: string;
}

/**
 * SolutionsCatalog component.
 * Lists ready-made packaged SaaS products and customized business solutions in structured grids.
 */
export default function SolutionsCatalog({
  locale,
  badge,
  title,
  solutions,
  track1Header,
  track2Header,
}: SolutionsCatalogProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {badge}
        </span>
        <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
          {title}
        </h2>
      </div>

      {/* Separating Ready-Made SaaS and Custom May Đo */}
      <div className="space-y-20">
        {/* Ready-made Solutions */}
        <div className="space-y-8">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 border-b border-white/10 pb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8351A]" />
            <span>{track1Header}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions
              .filter((s) => s.track === "ready-made")
              .map((solution) => (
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
          </div>
        </div>

        {/* Custom Solutions */}
        <div className="space-y-8">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 border-b border-white/10 pb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E8351A]" />
            <span>{track2Header}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions
              .filter((s) => s.track === "custom")
              .map((solution) => (
                <div key={solution.id} className="md:col-span-1">
                  <SolutionCard
                    name={solution.name}
                    track={solution.track}
                    tagline={solution.tagline}
                    description={solution.description}
                    features={solution.features}
                    slug={solution.slug}
                    locale={locale}
                  />
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
