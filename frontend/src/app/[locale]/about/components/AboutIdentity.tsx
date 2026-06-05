import React from "react";
import Image from "next/image";

interface AboutIdentityProps {
  badge: string;
  title: string;
  body: string;
}

/**
 * AboutIdentity component.
 * Renders the business identity card along with the enterprise collaboration graphic.
 */
export default function AboutIdentity({
  badge,
  title,
  body,
}: AboutIdentityProps) {
  return (
    <section className="max-w-4xl mx-auto px-4">
      <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-8 lg:p-10 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8351A]/5 rounded-bl-full pointer-events-none" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-[#E8351A]" />
              <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
                {badge}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
              {title}
            </h2>
            <p className="text-gray-400 leading-relaxed font-light text-sm sm:text-base">
              {body}
            </p>
          </div>
          <div className="md:col-span-5 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#E8351A]/30 to-[#E8351A]/5 rounded-sm blur-md opacity-75 group-hover:opacity-100 transition duration-300" />
            <div className="relative border border-white/10 rounded-sm overflow-hidden aspect-[4/3] bg-black">
              <Image
                src="/enterprise_collaboration.png"
                alt="OMNISYNC AI Enterprise Collaboration"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
