import React from "react";
import { ARCHITECTURE_LAYERS } from "@/src/lib/constants/architecture";
import { getArchitectureIcon } from "@/src/lib/utils/architecture";

interface SolutionsArchitectureProps {
  badge: string;
  title: string;
  desc: string;
  activeLocale: "vi" | "en";
}

/**
 * SolutionsArchitecture component.
 * Renders the vertical 4-layer unified technical stack diagrams and dynamic Lucide icons.
 */
export default function SolutionsArchitecture({
  badge,
  title,
  desc,
  activeLocale,
}: SolutionsArchitectureProps) {
  return (
    <section className="max-w-5xl mx-auto px-4 bg-[#121212]/30 py-20 border-y border-white/5 rounded-sm relative overflow-hidden">
      {/* Subtle grid background texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#E8351A 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative z-10 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {badge}
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
            {title}
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed font-light">
            {desc}
          </p>
        </div>

        {/* Vertical Layers Display */}
        <div className="space-y-6">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const layerIcon = getArchitectureIcon(
              layer.iconName,
              "w-5 h-5 text-[#E8351A]",
            );
            return (
              <div
                key={layer.id}
                className="bg-[#0D0D0D]/90 border border-white/5 rounded-sm p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-start hover:border-[#E8351A]/20 transition-all duration-300 shadow-md"
              >
                {/* Level Identifier */}
                <div className="flex items-center gap-3 md:flex-col md:items-start min-w-[120px]">
                  <span className="text-xs font-mono font-bold tracking-widest text-gray-500">
                    {layer.num}
                  </span>
                  <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 flex items-center justify-center border border-[#E8351A]/20">
                    {layerIcon}
                  </div>
                </div>

                {/* Layer Description */}
                <div className="flex-grow space-y-3">
                  <h3 className="text-lg font-black text-white tracking-tight">
                    {layer.name[activeLocale]}
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {layer.description[activeLocale]}
                  </p>

                  {/* Detailed features bullet tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {layer.components[activeLocale].map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-site-meta font-mono bg-white/5 border border-white/10 text-gray-400 px-2.5 py-1 rounded-sm uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
