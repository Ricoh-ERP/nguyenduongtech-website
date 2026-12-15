"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ARCHITECTURE_LAYERS,
  ArchitectureLayer,
} from "@/src/lib/constants/architecture";
import { getArchitectureIcon } from "@/src/lib/utils/architecture";

type LocalizedLabels = {
  subHeader: string;
  componentsHeader: string;
  poweredBy: string;
  badgeLabel: string;
  imageCaption: string;
  chooseLayer: string;
};

const LABELS: Record<"vi" | "en", LocalizedLabels> = {
  vi: {
    subHeader: "KIẾN TRÚC NGHIỆP VỤ",
    componentsHeader: "CÁC THÀNH PHẦN TÍCH HỢP CHÍNH",
    poweredBy: "Powered by Nguyễn Dương solutions",
    badgeLabel: "SECURE & SYSTEMATIC AI",
    imageCaption: "HÌNH ẢNH MINH HỌA",
    chooseLayer: "CHỌN MỘT LỚP ĐỂ KHÁM PHÁ",
  },
  en: {
    subHeader: "ENTERPRISE ARCHITECTURE",
    componentsHeader: "KEY INTEGRATED NODES",
    poweredBy: "Powered by Nguyen Duong solutions",
    badgeLabel: "SECURE & SYSTEMATIC AI",
    imageCaption: "ILLUSTRATIVE IMAGE",
    chooseLayer: "SELECT A LAYER TO EXPLORE",
  },
};

/** Illustrative image URLs selected to match each architecture layer. */
const LAYER_IMAGES: Record<
  number,
  { url: string; source: string; alt: string }
> = {
  1: {
    url: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
    source: "https://unsplash.com/s/photos/data-center",
    alt: "Server racks representing enterprise data infrastructure",
  },
  2: {
    url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&q=80",
    source: "https://unsplash.com/s/photos/artificial-intelligence",
    alt: "Abstract network of glowing nodes representing AI capabilities",
  },
  3: {
    url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    source: "https://unsplash.com/s/photos/business-workflow",
    alt: "Business workflow automation dashboard",
  },
  4: {
    url: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1600&q=80",
    source: "https://unsplash.com/s/photos/cyber-security",
    alt: "Digital security concept representing AI governance and protection",
  },
};

/** Interactive four-layer architecture selector with contextual imagery. */
export default function LayerArchitectureDiagram({
  locale = "vi",
}: {
  locale?: string;
}) {
  const [activeLayer, setActiveLayer] = useState<number>(4);
  const [imageFailed, setImageFailed] = useState(false);
  const activeLocale = locale?.startsWith("en") ? "en" : "vi";
  const uiLabels = LABELS[activeLocale];
  const selectedLayer: ArchitectureLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === activeLayer) ??
    ARCHITECTURE_LAYERS[0];
  const image = LAYER_IMAGES[selectedLayer.id];
  const layerIcon = getArchitectureIcon(selectedLayer.iconName, "w-5 h-5");

  function selectLayer(layerId: number) {
    setActiveLayer(layerId);
    setImageFailed(false);
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <div className="grid min-h-[500px] grid-cols-1 gap-5 lg:grid-cols-[0.78fr_1.55fr]">
        <nav
          aria-label={uiLabels.chooseLayer}
          className="flex flex-col rounded-sm border border-white/10 bg-[#101010] p-5 sm:p-6"
        >
          <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <span className="text-site-meta font-mono font-bold uppercase tracking-[0.2em] text-gray-500">
              {uiLabels.subHeader}
            </span>
            <span className="text-site-meta font-mono tracking-widest text-[#E8351A]">
              04 / LAYERS
            </span>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const isActive = layer.id === selectedLayer.id;
              const icon = getArchitectureIcon(layer.iconName, "h-4 w-4");

              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectLayer(layer.id)}
                  onMouseEnter={() => selectLayer(layer.id)}
                  className={`group flex min-h-[88px] w-full items-center gap-4 rounded-sm border px-4 py-3 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8351A] ${
                    isActive
                      ? "border-[#E8351A]/70 bg-[#E8351A]/10 shadow-[inset_3px_0_0_#E8351A,0_0_24px_rgba(232,53,26,0.08)]"
                      : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                  }`}
                  style={{
                    borderLeftColor: isActive ? layer.accentColor : undefined,
                  }}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors"
                    style={{
                      color: layer.accentColor,
                      borderColor: `${layer.accentColor}${isActive ? "70" : "30"}`,
                      backgroundColor: `${layer.accentColor}${isActive ? "20" : "0A"}`,
                    }}
                  >
                    {icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="mb-1 block font-mono text-site-meta font-bold tracking-[0.16em] text-gray-500">
                      {layer.num}
                    </span>
                    <span
                      className={`block text-sm font-semibold leading-snug transition-colors ${
                        isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200"
                      }`}
                    >
                      {layer.name[activeLocale].split(" (")[0]}
                    </span>
                  </span>
                  <span
                    className={`font-mono text-xs transition-all ${
                      isActive ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
                    }`}
                    style={{ color: layer.accentColor }}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 border-t border-white/10 pt-4 text-site-meta font-mono uppercase tracking-[0.16em] text-gray-600">
            {uiLabels.chooseLayer}
          </p>
        </nav>

        <article className="relative isolate flex min-h-[500px] flex-col overflow-hidden rounded-sm border border-white/10 bg-[#090909]">
          {!imageFailed ? (
            <Image
              key={image.url}
              src={image.url}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 65vw"
              quality={80}
              className="object-cover transition-transform duration-700"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(232,53,26,0.22),transparent_45%),linear-gradient(135deg,#171717,#070707)]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />
          <div
            className="absolute inset-0 opacity-30 transition-colors duration-500"
            style={{
              background: `linear-gradient(120deg, ${selectedLayer.accentColor}22, transparent 58%)`,
            }}
          />

          <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:p-9 lg:p-10">
            <div className="flex items-start justify-between gap-4">
              <span
                className="inline-flex items-center gap-2 border px-3 py-2 font-mono text-site-meta font-bold uppercase tracking-[0.16em] backdrop-blur-sm"
                style={{
                  color: selectedLayer.accentColor,
                  borderColor: `${selectedLayer.accentColor}70`,
                  backgroundColor: "rgba(0,0,0,0.5)",
                }}
              >
                {layerIcon}
                {selectedLayer.num}
                <span className="text-white/50">/</span>
                {uiLabels.imageCaption}
              </span>
              <span className="hidden border border-white/15 bg-black/40 px-3 py-2 font-mono text-site-meta uppercase tracking-widest text-white/60 backdrop-blur-sm sm:inline-flex">
                OMNISYNC AI
              </span>
            </div>

            <div className="max-w-2xl space-y-5">
              <div className="space-y-3">
                <p
                  className="font-mono text-site-meta font-bold uppercase tracking-[0.22em]"
                  style={{ color: selectedLayer.accentColor }}
                >
                  {uiLabels.subHeader} · {selectedLayer.num}
                </p>
                <h3 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {selectedLayer.name[activeLocale]}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-gray-200 sm:text-base">
                  {selectedLayer.description[activeLocale]}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/20 pt-4">
                <h4 className="font-mono text-site-meta font-bold uppercase tracking-[0.18em] text-white/55">
                  {uiLabels.componentsHeader}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {selectedLayer.components[activeLocale].map((component) => (
                    <li
                      key={component}
                      className="border border-white/15 bg-black/35 px-3 py-2 text-site-meta leading-snug text-gray-100 backdrop-blur-sm sm:text-xs"
                    >
                      {component}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-site-meta font-mono uppercase tracking-wider text-white/50">
                <span>{uiLabels.poweredBy}</span>
                <a
                  href={image.source}
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
                >
                  {uiLabels.imageCaption} ↗
                </a>
                <span>{uiLabels.badgeLabel}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
