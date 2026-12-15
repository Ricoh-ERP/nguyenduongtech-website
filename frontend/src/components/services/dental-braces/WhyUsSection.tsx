"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/src/lib/utils";
import { Star } from "lucide-react";
import { AnimatedSectionHeader } from "@/src/components/ui/AnimatedSectionHeader";
import { PerformanceAnimation } from "@/src/components/ui/PerformanceAnimation";
import { renderServiceIcon } from "@/src/lib/utils/service-icons";

interface PillarItem {
  icon?: any;
  title?: string;
  desc?: string;
}

interface ReviewItem {
  name?: string;
  country?: string;
  stars?: number;
  text?: string;
}

interface WhyUsSectionProps {
  data?: {
    badge?: string;
    h2?: string;
    pillars?: PillarItem[];
    image?: string;
    reviews?: ReviewItem[];
  };
}

const renderBracesIcon = (
  icon: any,
  className: string = "w-6 h-6",
  title: string = "",
  desc: string = "",
  invertActive: boolean = false,
) => {
  if (
    typeof icon === "string" &&
    (icon.startsWith("http") ||
      icon.startsWith("/") ||
      icon.includes("/uploads/"))
  ) {
    return (
      <Image
        src={icon}
        alt="Icon"
        width={24}
        height={24}
        className={cn(
          "w-full h-full object-contain",
          invertActive && "brightness-0 invert",
        )}
      />
    );
  }
  if (typeof icon === "string" && icon.length <= 4) {
    return <span className="text-2xl shrink-0">{icon}</span>;
  }
  return renderServiceIcon(icon, className, title, desc);
};

export function WhyUsSection({ data }: WhyUsSectionProps) {
  return (
    <section
      id="why-us"
      className="relative py-16 lg:py-24 overflow-hidden bg-slate-50"
    >
      {/* Ambient Trust Background Glows */}
      <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#165197]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-sky-200/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* LEFT COLUMN: Dense Trust Stack */}
          <div className="relative">
            <div className="flex flex-col">
              {/* Headline & Badge */}
              <AnimatedSectionHeader
                badge={data?.badge || ""}
                title={data?.h2 || ""}
                align="left"
                className="mb-8 sm:mb-10 md:mb-12"
              />

              {/* Dense Stacked Cards */}
              <div className="space-y-3">
                {(data?.pillars || []).map((p: any, i: number) => (
                  <PerformanceAnimation
                    key={i}
                    preset="slide-up-subtle"
                    whileInView={true}
                    delay={i * 0.08}
                  >
                    <div className="group flex flex-col gap-3.5 bg-white/70 backdrop-blur-md rounded-2xl p-4 lg:p-5 border border-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-all duration-300 h-full">
                      {/* Row 1: Icon + Title */}
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 shrink-0 rounded-full bg-sky-50 border border-sky-100 flex items-center justify-center group-hover:scale-105 group-hover:bg-blue-50 transition-all duration-300">
                          {renderBracesIcon(
                            p?.icon,
                            "w-5 h-5 text-[#165197]",
                            p?.title || "",
                            p?.desc || "",
                          )}
                        </div>
                        <h3 className="font-bold text-[#165197] text-lg sm:text-xl group-hover:text-[#165197]/80 transition-colors">
                          {p?.title || ""}
                        </h3>
                      </div>
                      {/* Row 2: Content */}
                      <div>
                        <p className="text-sm sm:text-base md:text-lg text-[#165197]/70 leading-relaxed pr-2">
                          {p?.desc || ""}
                        </p>
                      </div>
                    </div>
                  </PerformanceAnimation>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Social Proof & Hero Visual */}
          <div className="relative pt-6 lg:pt-0 flex flex-col justify-center">
            {/* Hero Trust Image with Zoom Envelope */}
            <PerformanceAnimation
              preset="scale-in"
              whileInView={true}
              delay={0.3}
              className="relative z-0 rounded-3xl overflow-hidden shadow-xl shadow-blue-900/10 mb-[-50px] lg:mb-[-80px] aspect-[4/3] max-w-[90%] mx-auto lg:ml-auto group"
            >
              <div className="absolute inset-0 bg-[#165197]/10 z-10 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700" />
              <Image
                src={
                  data?.image ||
                  "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800"
                }
                alt="SG International Dental team"
                fill
                className="object-cover transition-transform duration-[10s] group-hover:scale-110 ease-out"
                sizes="(max-w-1024px) 100vw, 50vw"
              />

              {/* Floating Meta Badge */}
              <div className="absolute bottom-5 right-5 z-20 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-md border border-white flex items-center gap-1.5 transform transition-transform group-hover:scale-105">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs font-bold text-[#165197] tracking-tight">
                  4.9 Overall Rating
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent z-0 pointer-events-none" />
            </PerformanceAnimation>

            {/* Compressed Testimonial Stack */}
            <div className="relative z-20 flex flex-col items-center">
              {(data?.reviews || []).map((r: any, i: number) => {
                const rotations = ["-rotate-1", "rotate-1", "-rotate-2"];
                const translations = [
                  "lg:mr-6 self-start",
                  "lg:ml-8 self-end",
                  "lg:mr-2 self-center",
                ];

                return (
                  <PerformanceAnimation
                    key={i}
                    preset="slide-up-subtle"
                    whileInView={true}
                    delay={0.4 + i * 0.1}
                    className={cn(
                      "bg-white/95 backdrop-blur-xl rounded-2xl p-5 lg:p-6 shadow-[0_8px_30px_-8px_rgba(0,0,0,0.12)] border border-slate-100 max-w-[95%] sm:max-w-md transition-all duration-300 relative",
                      rotations[i % 3],
                      translations[i % 3],
                      i !== 0 && "-mt-8",
                      "hover:rotate-0 hover:z-30 hover:scale-[1.03] hover:shadow-xl",
                    )}
                  >
                    {/* Avatar / Rating Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-[#165197] flex items-center justify-center shadow-inner text-white font-bold text-xs tracking-widest">
                          {(r?.name || "").substring(0, 1)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#165197] tracking-tight leading-none">
                            {r?.name || ""}
                          </p>
                          <p className="text-site-meta sm:text-site-meta text-[#165197]/70 font-bold uppercase tracking-wider mt-1 leading-none">
                            {r?.country || ""}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: r?.stars || 0 }).map((_, j) => (
                          <Star
                            key={j}
                            className="w-3 h-3 text-amber-400 fill-amber-400"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review Content */}
                    <p className="text-xs sm:text-sm text-[#165197]/80 italic leading-relaxed">
                      &quot;{r?.text || ""}&quot;
                    </p>
                  </PerformanceAnimation>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
