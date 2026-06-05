import React from "react";
import { CheckCircle, Server, Settings } from "lucide-react";

interface SolutionsTracksProps {
  badge: string;
  title: string;
  desc: string;
  track1Tag: string;
  track1Title: string;
  track1Desc: string;
  track1Bullets: string[];
  track2Tag: string;
  track2Title: string;
  track2Desc: string;
  track2Bullets: string[];
}

/**
 * SolutionsTracks component.
 * Compares packaged software modules (Track 01) and customized implementations (Track 02).
 */
export default function SolutionsTracks({
  badge,
  title,
  desc,
  track1Tag,
  track1Title,
  track1Desc,
  track1Bullets,
  track2Tag,
  track2Title,
  track2Desc,
  track2Bullets,
}: SolutionsTracksProps) {
  return (
    <section className="max-w-6xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {/* Track 01: Packaged */}
        <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 space-y-6 relative hover:border-[#E8351A]/30 transition-all duration-300 shadow-xl group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#E8351A]/5 rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 flex items-center justify-center border border-[#E8351A]/20">
              <Server className="w-6 h-6 text-[#E8351A]" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest block">
                {track1Tag}
              </span>
              <h3 className="text-xl font-black text-white tracking-tight">
                {track1Title}
              </h3>
            </div>
          </div>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            {track1Desc}
          </p>
          <ul className="space-y-2.5 text-xs text-gray-400">
            {track1Bullets.map((bullet, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#E8351A]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Track 02: Custom */}
        <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 space-y-6 relative hover:border-[#E8351A]/30 transition-all duration-300 shadow-xl group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-[#E8351A]/5 rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 flex items-center justify-center border border-[#E8351A]/20">
              <Settings className="w-6 h-6 text-[#E8351A]" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-gray-500 uppercase tracking-widest block">
                {track2Tag}
              </span>
              <h3 className="text-xl font-black text-white tracking-tight">
                {track2Title}
              </h3>
            </div>
          </div>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            {track2Desc}
          </p>
          <ul className="space-y-2.5 text-xs text-gray-400">
            {track2Bullets.map((bullet, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#E8351A]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
