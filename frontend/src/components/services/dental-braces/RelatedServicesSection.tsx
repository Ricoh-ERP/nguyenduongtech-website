"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatedSectionHeader } from "@/src/components/ui/AnimatedSectionHeader";
import { PerformanceAnimation } from "@/src/components/ui/PerformanceAnimation";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/src/components/ui/carousel";

interface RelatedServicesSectionProps {
  services?: any[];
  data?: {
    h2?: string;
    items?: any[];
  };
}

export function RelatedServicesSection({
  services,
  data,
}: RelatedServicesSectionProps) {
  const displayServices =
    services && services.length > 0 ? services : data?.items || [];
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSectionHeader
          title={data?.h2 || ""}
          className="mb-8 sm:mb-10 md:mb-12"
        />
        <div className="w-full">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full relative mt-8"
          >
            <CarouselContent className="-ml-4 sm:-ml-5">
              {displayServices.map((item: any, i: number) => (
                <CarouselItem
                  key={i}
                  className="pl-4 sm:pl-5 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 h-full"
                >
                  <PerformanceAnimation
                    preset="slide-up-subtle"
                    whileInView={true}
                    delay={i * 0.05}
                    className="h-full"
                  >
                    <a
                      href={item?.href || ""}
                      className="bg-white rounded-3xl border border-slate-100 shadow-md overflow-hidden flex flex-col transition-all group cursor-pointer h-full hover:translate-y-[-5px] hover:shadow-xl duration-500"
                    >
                      <div className="relative h-44 overflow-hidden shrink-0">
                        <Image
                          src={item?.image || ""}
                          alt={item?.title || ""}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-w-768px) 100vw, 25vw"
                        />
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <h3 className="font-bold text-[#165197] mb-2 text-xs sm:text-sm md:text-base line-clamp-2">
                          {item?.title || ""}
                        </h3>
                        <p className="text-sm sm:text-base md:text-lg text-[#165197]/80 leading-relaxed flex-1 mb-3 line-clamp-3">
                          {item?.desc || ""}
                        </p>
                        <span className="text-xs sm:text-sm md:text-base font-bold text-primary-600 flex items-center gap-1 group-hover:gap-2 transition-all mt-auto pt-2">
                          Learn More <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </a>
                  </PerformanceAnimation>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-3 mt-10">
              <CarouselPrevious className="static translate-y-0 h-10 w-10 sm:h-12 sm:w-12 border-2 border-slate-200 hover:border-primary-500 hover:bg-primary-50 hover:text-primary-600 text-slate-400 bg-white" />
              <CarouselNext className="static translate-y-0 h-10 w-10 sm:h-12 sm:w-12 border-2 border-slate-200 hover:border-primary-500 hover:bg-primary-50 hover:text-primary-600 text-slate-400 bg-white" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
