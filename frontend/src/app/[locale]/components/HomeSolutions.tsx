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

interface HomeSolutionsProps {
  locale: string;
  badge: string;
  title: string;
  subtitle: string;
  solutions: SolutionItem[];
  track1Header: string;
  track2Header: string;
}

/**
 * HomeSolutions component.
 * Renders the solutions portfolio divided into ready-made packaged modules (Track 01) and custom systems (Track 02).
 */
export default function HomeSolutions({
  locale,
  badge,
  title,
  subtitle,
  solutions,
  track1Header,
  track2Header,
}: HomeSolutionsProps) {
  return (
    <section id="solutions" className="max-w-6xl mx-auto px-4 scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {badge}
        </span>
        <h2 className="text-3xl lg:text-5xl font-extrabold text-white">
          {title}
        </h2>
        <p className="text-sm text-gray-400 leading-relaxed font-light">
          {subtitle}
        </p>
      </div>

      {/* Separating Track 01 and Track 02 visually */}
      <div className="space-y-16">
        {/* Track 01 Solutions */}
        <div>
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 border-b border-white/10 pb-3 mb-8">
            {track1Header}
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

        {/* Track 02 Solutions */}
        <div>
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-500 border-b border-white/10 pb-3 mb-8">
            {track2Header}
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
