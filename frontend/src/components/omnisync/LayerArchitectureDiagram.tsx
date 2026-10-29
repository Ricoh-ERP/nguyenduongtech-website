"use client";

import React, { useState } from "react";
import {
  ARCHITECTURE_LAYERS,
  ArchitectureLayer,
} from "@/src/lib/constants/architecture";
import { getArchitectureIcon } from "@/src/lib/utils/architecture";

/**
 * Interface representing the structure of localized general UI text keys.
 */
interface LocalizedLabels {
  hoverPrompt: string;
  subHeader: string;
  componentsHeader: string;
  poweredBy: string;
  badgeLabel: string;
}

/**
 * Localized constant labels for the Layer Architecture Diagram.
 * Avoids inline hardcoded text in components.
 */
const LABELS: Record<string, LocalizedLabels> = {
  vi: {
    hoverPrompt: "💡 RÊ CHUỘT VÀO CÁC LỚP KIẾN TRÚC ĐỂ KHÁM PHÁ",
    subHeader: "KIẾN TRÚC NGHIỆP VỤ",
    componentsHeader: "CÁC THÀNH PHẦN TÍCH HỢP CHÍNH:",
    poweredBy: "Powered by Nguyễn Dương solutions",
    badgeLabel: "SECURE & SYSTEMATIC AI",
  },
  en: {
    hoverPrompt: "💡 HOVER OR CLICK LAYERS TO EXPLORE SPECIFICATIONS",
    subHeader: "ENTERPRISE ARCHITECTURE",
    componentsHeader: "KEY INTEGRATED NODES:",
    poweredBy: "Powered by Nguyen Duong solutions",
    badgeLabel: "SECURE & SYSTEMATIC AI",
  },
};

/**
 * Interactive 3D SVG isometric stack visualization representing OMNISYNC's 4-layer AI architecture.
 * Fully localized and built according to Clean Code standards.
 *
 * @param locale The active language locale ('vi' or 'en'). Default is 'vi'.
 */
export default function LayerArchitectureDiagram({
  locale = "vi",
}: {
  locale?: string;
}) {
  const [activeLayer, setActiveLayer] = useState<number>(4); // Default to L4 Governance layer
  const activeLocale = locale?.startsWith("en") ? "en" : "vi";
  const uiLabels = LABELS[activeLocale];

  /**
   * Helper function to render a single isometric slab inside the SVG container.
   *
   * @param layer The architecture layer specifications.
   * @param index The vertical position index in the SVG viewport.
   * @returns SVG Group element representing the interactive slab.
   */
  const renderIsometricSlab = (layer: ArchitectureLayer, index: number) => {
    const isHoveredOrActive = activeLayer === layer.id;
    // Y-axis offsets for vertical layout
    const baseOffsets = [290, 205, 120, 35]; // L1 -> L4
    const yOffset = baseOffsets[index];

    // Lift slab slightly on hover to simulate interactive depth
    const transformStyle = isHoveredOrActive
      ? "translateY(-12px)"
      : "translateY(0px)";

    const displayName = layer.name[activeLocale].split(" (")[0];

    return (
      <g
        key={layer.id}
        className="transition-all duration-500 ease-out cursor-pointer"
        style={{ transform: transformStyle }}
        onMouseEnter={() => setActiveLayer(layer.id)}
        onClick={() => setActiveLayer(layer.id)}
      >
        {/* Glow Shadow Under Active Slab */}
        {isHoveredOrActive && (
          <ellipse
            cx="250"
            cy={yOffset + 85}
            rx="160"
            ry="25"
            fill={layer.accentColor}
            opacity="0.12"
            className="blur-[8px] transition-all duration-500"
          />
        )}

        {/* Slab thickness bottom sides */}
        {/* Left Side Face */}
        <path
          d={`M 80 ${yOffset + 40} L 250 ${yOffset + 80} L 250 ${yOffset + 95} L 80 ${yOffset + 55} Z`}
          fill={isHoveredOrActive ? layer.accentColor : "#151515"}
          opacity={isHoveredOrActive ? "0.75" : "1"}
          stroke={layer.accentColor}
          strokeWidth="0.5"
          className="transition-all duration-500"
        />
        {/* Right Side Face */}
        <path
          d={`M 250 ${yOffset + 80} L 420 ${yOffset + 40} L 420 ${yOffset + 55} L 250 ${yOffset + 95} Z`}
          fill={isHoveredOrActive ? layer.accentColor : "#1C1C1C"}
          opacity={isHoveredOrActive ? "0.55" : "1"}
          stroke={layer.accentColor}
          strokeWidth="0.5"
          className="transition-all duration-500"
        />

        {/* Top Face Parallelogram */}
        <path
          d={`M 80 ${yOffset + 40} L 250 ${yOffset} L 420 ${yOffset + 40} L 250 ${yOffset + 80} Z`}
          fill={isHoveredOrActive ? "#1C1C1D" : "#121212"}
          stroke={
            isHoveredOrActive ? layer.accentColor : "rgba(255, 255, 255, 0.08)"
          }
          strokeWidth={isHoveredOrActive ? "1.5" : "1"}
          className="transition-all duration-500"
        />

        {/* Monospace label text on top face */}
        <text
          x="250"
          y={yOffset + 45}
          textAnchor="middle"
          fill={isHoveredOrActive ? "#FFFFFF" : "#888888"}
          className="font-mono text-[10px] font-bold tracking-widest uppercase pointer-events-none transition-colors duration-300"
        >
          {layer.num}: {displayName}
        </text>

        {/* Dotted pointer line on active */}
        {isHoveredOrActive && (
          <g className="animate-kf-fade-in pointer-events-none">
            <polyline
              points={`420,${yOffset + 40} 460,${yOffset + 20} 490,${yOffset + 20}`}
              fill="none"
              stroke={layer.accentColor}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <circle
              cx="490"
              cy={yOffset + 20}
              r="2.5"
              fill={layer.accentColor}
            />
          </g>
        )}
      </g>
    );
  };

  const selectedLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === activeLayer) ||
    ARCHITECTURE_LAYERS[0];
  const layerIcon = getArchitectureIcon(selectedLayer.iconName, "w-5 h-5");

  return (
    <div className="w-full max-w-6xl mx-auto py-6 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive 3D SVG Isometric Stack Container */}
        <div className="lg:col-span-7 flex flex-col justify-center items-center bg-[#121212]/30 border border-white/5 p-8 rounded-sm relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]" />

          <div className="w-full max-w-[500px]">
            <svg
              viewBox="0 0 500 400"
              className="w-full h-auto overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Stack from bottom L1 to top L4 */}
              {renderIsometricSlab(ARCHITECTURE_LAYERS[3], 0)} {/* L1 */}
              {renderIsometricSlab(ARCHITECTURE_LAYERS[2], 1)} {/* L2 */}
              {renderIsometricSlab(ARCHITECTURE_LAYERS[1], 2)} {/* L3 */}
              {renderIsometricSlab(ARCHITECTURE_LAYERS[0], 3)} {/* L4 */}
            </svg>
          </div>

          <div className="text-center mt-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 font-bold">
              {uiLabels.hoverPrompt}
            </span>
          </div>
        </div>

        {/* Detailed High-Density Capability Panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/10 rounded-sm p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div
            className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] pointer-events-none transition-all duration-500"
            style={{
              backgroundColor: selectedLayer.accentColor,
              opacity: 0.15,
            }}
          />

          <div className="space-y-6">
            {/* Header info */}
            <div className="flex items-center gap-3">
              <span
                className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm flex items-center gap-1.5 transition-colors duration-300"
                style={{
                  backgroundColor: `${selectedLayer.accentColor}15`,
                  color: selectedLayer.accentColor,
                }}
              >
                {layerIcon}
                <span>{selectedLayer.num}</span>
              </span>
              <span className="text-gray-500 font-mono text-xs uppercase tracking-wider font-semibold">
                {uiLabels.subHeader}
              </span>
            </div>

            {/* Title */}
            <h4 className="text-2xl font-black text-white tracking-tight leading-tight">
              {selectedLayer.name[activeLocale]}
            </h4>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              {selectedLayer.description[activeLocale]}
            </p>

            {/* Feature lists / components */}
            <div className="space-y-3 pt-2">
              <h5 className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold border-b border-white/10 pb-1.5">
                {uiLabels.componentsHeader}
              </h5>

              <ul className="grid grid-cols-1 gap-2.5">
                {selectedLayer.components[activeLocale].map((comp, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs text-gray-300 font-mono"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-sm mt-1.5 shrink-0 transition-colors duration-300"
                      style={{ backgroundColor: selectedLayer.accentColor }}
                    />
                    <span className="leading-tight">{comp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
            <span>{uiLabels.poweredBy}</span>
            <span className="uppercase tracking-wider">
              {uiLabels.badgeLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
