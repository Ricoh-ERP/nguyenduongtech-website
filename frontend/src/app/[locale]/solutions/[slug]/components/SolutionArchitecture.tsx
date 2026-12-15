import React from "react";

interface LayerItem {
  layer: string;
  details: string[];
}

interface SolutionArchitectureProps {
  locale: string;
  architecture: LayerItem[];
}

/**
 * SolutionArchitecture component.
 * Renders the localized 4-layer technical stack diagrams and features.
 */
export default function SolutionArchitecture({
  locale,
  architecture,
}: SolutionArchitectureProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {locale === "vi" ? "KIẾN TRÚC KỸ THUẬT" : "TECHNICAL ARCHITECTURE"}
        </span>
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-sans">
          {locale === "vi"
            ? "Khung Giải Pháp 4 Lớp Tích Hợp"
            : "4-Layer Unified AI Architecture"}
        </h2>
      </div>

      <div className="space-y-6 max-w-4xl mx-auto">
        {architecture.map((layer, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-r from-[#121212] to-[#0D0D0D] border border-white/5 p-6 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl"
          >
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#E8351A] font-bold">
                {layer.layer}
              </span>
              <p className="text-xs text-gray-400 font-light max-w-md">
                {locale === "vi"
                  ? "Tích hợp mượt mà các luồng xử lý và dữ liệu cốt lõi phục vụ bài toán cụ thể."
                  : "Pipes execution scripts and raw data blocks securely for dedicated model tracking."}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:justify-end">
              {layer.details.map((detail, dIdx) => (
                <span
                  key={dIdx}
                  className="text-site-meta font-mono bg-white/5 border border-white/10 px-3 py-1.5 rounded-sm text-gray-300"
                >
                  {detail}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
