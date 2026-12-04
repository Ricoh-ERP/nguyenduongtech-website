import React from "react";
import { ArrowRight } from "lucide-react";

interface AboutCTAProps {
  locale: string;
  title: string;
  subtitle: string;
  buttonText: string;
}

/**
 * AboutCTA component.
 * Renders the page-bottom call-to-action block urging enterprise consultation workshops.
 */
export default function AboutCTA({
  locale,
  title,
  subtitle,
  buttonText,
}: AboutCTAProps) {
  return (
    <section className="max-w-4xl mx-auto px-4">
      <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-8 lg:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[#E8351A]/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="max-w-xl mx-auto space-y-4 relative z-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
            {title}
          </h2>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            {subtitle}
          </p>
        </div>
        <div className="relative z-10 pt-2">
          <a
            href={`/${locale}#contact`}
            className="inline-flex items-center gap-2 bg-[#E8351A] hover:bg-[#C12711] text-white px-8 py-3.5 rounded-sm font-extrabold text-sm transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-red-500/20"
          >
            <span>{buttonText}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
