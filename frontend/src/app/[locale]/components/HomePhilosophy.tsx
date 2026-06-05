import React from "react";
import LayerArchitectureDiagram from "@/src/components/omnisync/LayerArchitectureDiagram";

interface HomePhilosophyProps {
  locale: string;
  badge: string;
  title: string;
  description: string;
}

/**
 * HomePhilosophy component.
 * Renders the brand operational philosophy and embeds the interactive 4-layer AI architecture diagram.
 */
export default function HomePhilosophy({
  locale,
  badge,
  title,
  description,
}: HomePhilosophyProps) {
  return (
    <section className="max-w-6xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {badge}
        </span>
        <h2 className="text-3xl lg:text-5xl font-extrabold text-white">
          {title}
        </h2>
        <p className="text-sm text-gray-400 leading-relaxed font-light">
          {description}
        </p>
      </div>

      <LayerArchitectureDiagram locale={locale} />
    </section>
  );
}
