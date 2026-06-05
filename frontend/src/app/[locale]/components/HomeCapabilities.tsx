import React from "react";
import Image from "next/image";
import TechCapabilityBlock from "@/src/components/omnisync/TechCapabilityBlock";

interface HomeCapabilitiesProps {
  locale: string;
  badge: string;
  title: string;
}

/**
 * HomeCapabilities component.
 * Renders the full-bleed premium enterprise backdrop image section with the overlay capabilities list widget.
 */
export default function HomeCapabilities({
  locale,
  badge,
  title,
}: HomeCapabilitiesProps) {
  return (
    <section className="relative overflow-hidden bg-transparent py-24 border-y border-white/5">
      {/* Cover Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.35]">
        <Image
          src="/tech_capabilities_bg.png"
          alt="Technical Capabilities Background"
          fill
          className="object-cover"
        />
      </div>

      {/* Double gradient vignette masks to secure high contrast and legibility */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#0D0D0D] via-transparent to-[#0D0D0D] opacity-60 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0D0D0D] via-transparent to-[#0D0D0D] opacity-60 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-4 px-4">
          <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
            {badge}
          </span>
          <h2 className="text-3xl font-extrabold text-white">{title}</h2>
        </div>
        <TechCapabilityBlock locale={locale} />
      </div>
    </section>
  );
}
