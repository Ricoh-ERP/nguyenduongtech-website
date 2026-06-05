import React from "react";
import { ShieldCheck } from "lucide-react";

interface SecurityItem {
  title: string;
  desc: string;
}

interface SolutionSecurityProps {
  locale: string;
  security: SecurityItem[];
}

/**
 * SolutionSecurity component.
 * Renders compliance, security protocols, and trust configurations.
 */
export default function SolutionSecurity({
  locale,
  security,
}: SolutionSecurityProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {locale === "vi"
            ? "BẢO MẬT & QUẢN TRỊ"
            : "ENTERPRISE TRUST & GOVERNANCE"}
        </span>
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-sans">
          {locale === "vi"
            ? "Bảo Vệ Tài Sản Dữ Liệu Doanh Nghiệp"
            : "Air-Gapped Privacy & Security Standards"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {security.map((sec, idx) => (
          <div
            key={idx}
            className="bg-[#121212] border border-white/5 p-8 rounded-sm space-y-4 shadow-xl"
          >
            <div className="w-10 h-10 rounded-sm bg-[#E8351A]/10 border border-[#E8351A]/20 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-[#E8351A]" />
            </div>
            <h3 className="text-base font-bold text-white font-sans uppercase tracking-tight">
              {sec.title}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {sec.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
