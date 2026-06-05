import React from "react";
import { Award, Cpu, ShieldCheck } from "lucide-react";

interface AboutPhilosophyProps {
  badge: string;
  title: string;
  subtitle: string;
  valueTitle: string;
  valueDesc: string;
  osTitle: string;
  osDesc: string;
  govTitle: string;
  govDesc: string;
}

/**
 * AboutPhilosophy component.
 * Renders brand core operational philosophy cards (Value, Integration, Governance).
 */
export default function AboutPhilosophy({
  badge,
  title,
  subtitle,
  valueTitle,
  valueDesc,
  osTitle,
  osDesc,
  govTitle,
  govDesc,
}: AboutPhilosophyProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 space-y-12">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {badge}
        </span>
        <h2 className="text-3xl font-black text-white tracking-tight font-sans">
          {title}
        </h2>
        <p className="text-sm text-gray-400 leading-relaxed font-light">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Practical Value */}
        <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-6 space-y-4 hover:border-[#E8351A]/30 transition-all duration-300">
          <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-black text-white leading-tight font-sans">
            {valueTitle}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            {valueDesc}
          </p>
        </div>

        {/* Card 2: Deep OS integration */}
        <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-6 space-y-4 hover:border-[#E8351A]/30 transition-all duration-300">
          <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-black text-white leading-tight font-sans">
            {osTitle}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            {osDesc}
          </p>
        </div>

        {/* Card 3: Governance */}
        <div className="bg-[#121212]/40 border border-white/5 rounded-sm p-6 space-y-4 hover:border-[#E8351A]/30 transition-all duration-300">
          <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-black text-white leading-tight font-sans">
            {govTitle}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed font-light">
            {govDesc}
          </p>
        </div>
      </div>
    </section>
  );
}
