import React from "react";

interface FeatureItem {
  title: string;
  tech: string;
  ops: string;
  biz: string;
}

interface SolutionCapabilitiesProps {
  locale: string;
  features: FeatureItem[];
}

/**
 * SolutionCapabilities component.
 * Renders technical and business outcomes cards for the core feature set of the solution.
 */
export default function SolutionCapabilities({
  locale,
  features,
}: SolutionCapabilitiesProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {locale === "vi" ? "TÍNH NĂNG CHI TIẾT" : "PRODUCT CAPABILITIES"}
        </span>
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-sans">
          {locale === "vi"
            ? "Thông Số Kỹ Thuật & Giá Trị Vận Hành"
            : "Deep Technical & Operational Value"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feat, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 p-8 rounded-sm space-y-6 shadow-xl relative group"
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#E8351A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-lg font-bold text-white font-sans">
              {feat.title}
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-gray-500 font-mono block uppercase mb-1">
                  {locale === "vi"
                    ? "THUẬT TOÁN & KỸ THUẬT:"
                    : "ALGORITHM / TECH SPEC:"}
                </span>
                <p className="text-gray-300 leading-relaxed font-light">
                  {feat.tech}
                </p>
              </div>
              <div>
                <span className="text-gray-500 font-mono block uppercase mb-1">
                  {locale === "vi"
                    ? "HOẠT ĐỘNG THỰC TẾ:"
                    : "OPERATIONAL BEHAVIOR:"}
                </span>
                <p className="text-gray-300 leading-relaxed font-light">
                  {feat.ops}
                </p>
              </div>
              <div>
                <span className="text-[#E8351A] font-mono block uppercase mb-1">
                  {locale === "vi"
                    ? "GIÁ TRỊ DOANH NGHIỆP:"
                    : "BUSINESS OUTCOME:"}
                </span>
                <p className="text-white font-bold leading-relaxed">
                  {feat.biz}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
