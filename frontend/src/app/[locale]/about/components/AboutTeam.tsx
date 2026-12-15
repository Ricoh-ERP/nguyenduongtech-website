import React from "react";
import Image from "next/image";
import { ArrowRight, Flame } from "lucide-react";

interface AboutTeamProps {
  locale: string;
  badge: string;
  title: string;
  desc: string;
  founderName: string;
  founderRole: string;
  founderBio: string;
}

/**
 * AboutTeam component.
 * Renders the profile bio card for the founder, along with the R&D Advisory Council description block.
 */
export default function AboutTeam({
  locale,
  badge,
  title,
  desc,
  founderName,
  founderRole,
  founderBio,
}: AboutTeamProps) {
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
          {desc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        {/* Founder Bio Card */}
        <div className="md:col-span-8 bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 flex flex-col justify-between hover:border-[#E8351A] transition-colors duration-300 shadow-2xl">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-sm overflow-hidden border border-white/10 flex-shrink-0 bg-[#121212]">
                <Image
                  src="/founder_nguyen_duong.png"
                  alt={founderName}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-black text-white leading-tight font-sans tracking-tight">
                  {founderName}
                </h3>
                <span className="text-xs font-mono text-[#E8351A] font-bold block mt-0.5">
                  {founderRole}
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              {founderBio}
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-white/5">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white font-mono transition-colors group"
            >
              <svg
                className="w-4 h-4 text-[#E8351A] fill-current group-hover:scale-105 transition-transform"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span>LinkedIn Profile</span>
              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>
        </div>

        {/* R&D Advisory Card */}
        <div className="md:col-span-4 bg-[#121212]/20 border border-white/5 rounded-sm p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-sm bg-white/5 text-gray-400 flex items-center justify-center border border-white/10">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white font-mono">
              {locale === "vi" ? "Ban Cố Vấn R&D" : "R&D Advisory Council"}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {locale === "vi"
                ? "Bao gồm các nhà nghiên cứu học thuật về học sâu (Deep Learning) và chuyên gia an toàn lao động công nghiệp liên tục kiểm định và đánh giá rủi ro thuật toán."
                : "Comprising deep learning researchers and industrial safety experts reviewing algorithmic risk models."}
            </p>
          </div>
          <div className="text-site-meta font-mono text-gray-500 uppercase tracking-widest border-t border-white/5 pt-4">
            {locale === "vi" ? "Độc lập & Khách quan" : "Independent Review"}
          </div>
        </div>
      </div>
    </section>
  );
}
