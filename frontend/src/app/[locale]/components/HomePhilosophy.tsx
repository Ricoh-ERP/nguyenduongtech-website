'use client';

import React from 'react';
import LayerArchitectureDiagram from '@/src/components/omnisync/LayerArchitectureDiagram';

interface HomePhilosophyProps {
  locale: string;
  badge: string;
  title: string;
  description: string;
}

/**
 * HomePhilosophy component.
 * Renders the brand operational philosophy and the interactive four-layer
 * architecture selector on the homepage.
 */
export default function HomePhilosophy({
  locale,
  badge,
  title,
  description,
}: HomePhilosophyProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 space-y-8">
      {/* Section Title & Description */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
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
