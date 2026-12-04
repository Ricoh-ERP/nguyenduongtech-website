"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const videoSrc = "/hero/nd-system-factory-overview.mp4";
const posterSrc = "/hero/nd-system-factory-overview-poster.webp";

export default function HeroMedia({ locale }: { locale: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPoster, setShowPoster] = useState(false);
  const isVi = !locale.startsWith("en");

  useEffect(() => {
    const video = videoRef.current;
    let mounted = true;
    if (video) {
      video.muted = true;
      void video.play().catch(() => {
        if (mounted) setShowPoster(true);
      });
    }
    return () => {
      mounted = false;
      video?.pause();
    };
  }, []);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute -inset-5 bg-[#168eae]/10 blur-3xl" aria-hidden="true" />
      <div className="relative overflow-hidden border border-[#c9dce5] bg-[#183448] shadow-xl shadow-[#214b65]/10">
        <div className="relative aspect-video overflow-hidden bg-[#183448]">
          {showPoster ? (
            <Image
              src={posterSrc}
              alt={isVi ? "Minh họa hệ thống nhà máy thông minh bảy tầng" : "Illustration of the seven-layer smart factory system"}
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          ) : (
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={() => setShowPoster(true)}
              onError={() => setShowPoster(true)}
              aria-label={isVi ? "Video giới thiệu hệ thống nhà máy thông minh ND SYSTEM" : "ND SYSTEM smart factory overview video"}
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>
    </div>
  );
}
