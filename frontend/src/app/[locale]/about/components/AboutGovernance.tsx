import React from "react";
import Image from "next/image";
import { Database, ShieldCheck, GitMerge } from "lucide-react";

interface AboutGovernanceProps {
  badge: string;
  title: string;
  desc: string;
  isolationTitle: string;
  isolationDesc: string;
  guardrailsTitle: string;
  guardrailsDesc: string;
  isoTitle: string;
  isoDesc: string;
}

/**
 * AboutGovernance component.
 * Renders data trust features (sovereign database isolation, AI safety guardrails, and industry certifications)
 * alongside a circuit diagram block.
 */
export default function AboutGovernance({
  badge,
  title,
  desc,
  isolationTitle,
  isolationDesc,
  guardrailsTitle,
  guardrailsDesc,
  isoTitle,
  isoDesc,
}: AboutGovernanceProps) {
  return (
    <section className="max-w-4xl mx-auto px-4">
      <div className="bg-gradient-to-r from-[#121212] via-[#0E0E0F] to-[#121212] border border-white/5 rounded-sm p-8 space-y-8 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
                {badge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
                {title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                {desc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E8351A]">
                  <Database className="w-3.5 h-3.5" />
                  <span>{isolationTitle}</span>
                </div>
                <p className="text-site-copy-sm text-gray-400 leading-relaxed font-light">
                  {isolationDesc}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E8351A]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{guardrailsTitle}</span>
                </div>
                <p className="text-site-copy-sm text-gray-400 leading-relaxed font-light">
                  {guardrailsDesc}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#E8351A]">
                  <GitMerge className="w-3.5 h-3.5" />
                  <span>{isoTitle}</span>
                </div>
                <p className="text-site-copy-sm text-gray-400 leading-relaxed font-light">
                  {isoDesc}
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#E8351A]/20 to-[#E8351A]/5 rounded-sm blur-md opacity-75 group-hover:opacity-100 transition duration-300" />
            <div className="relative border border-white/10 rounded-sm overflow-hidden aspect-[4/3] bg-black">
              <Image
                src="/sovereign_data_security.png"
                alt="Sovereign Data Security Architecture"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
