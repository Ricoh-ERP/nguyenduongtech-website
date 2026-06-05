import React from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

interface SolutionFAQsProps {
  locale: string;
  faqs: FAQItem[];
}

/**
 * SolutionFAQs component.
 * Renders technical and operational accordions for typical solution deployment concerns.
 */
export default function SolutionFAQs({ locale, faqs }: SolutionFAQsProps) {
  return (
    <section className="max-w-4xl mx-auto px-4 py-8">
      <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
        <span className="text-xs font-mono font-bold tracking-widest text-[#E8351A] uppercase">
          {locale === "vi"
            ? "HỎI ĐÁP THƯỜNG GẶP"
            : "FREQUENTLY ASKED QUESTIONS"}
        </span>
        <h2 className="text-3xl font-extrabold text-white tracking-tight font-sans">
          {locale === "vi"
            ? "Giải Đáp Thắc Mắc Kỹ Thuật"
            : "Detailed Technical Inquiries"}
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            className="group bg-[#121212] border border-white/5 rounded-sm overflow-hidden transition-all shadow-xl"
          >
            <summary className="flex items-center justify-between p-6 cursor-pointer text-left list-none select-none">
              <span className="text-sm font-bold text-white font-sans tracking-tight pr-4">
                {faq.q}
              </span>
              <span className="shrink-0 transition-transform duration-300 group-open:rotate-180">
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </span>
            </summary>
            <div className="px-6 pb-6 pt-2 border-t border-white/5 text-xs text-gray-400 leading-relaxed font-light">
              {faq.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
