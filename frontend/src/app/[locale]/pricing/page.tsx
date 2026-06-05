import React from "react";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { DollarSign, Check, Info } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function PricingPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });

  const track1Features = [
    locale === "vi" ? "Sử dụng các giải pháp sẵn có (VisionGuard, OmniFlow, DentaMind)" : "Ready-made deployments (VisionGuard, OmniFlow, DentaMind)",
    locale === "vi" ? "Thời gian triển khai nhanh trong vòng 3 - 5 ngày làm việc" : "Rapid setup within 3 to 5 business days",
    locale === "vi" ? "Hỗ trợ kỹ thuật 8/5 qua email và cổng ticket hỗ trợ" : "8/5 standard support ticket helpdesk",
    locale === "vi" ? "Cập nhật tính năng và bản sửa lỗi tự động miễn phí" : "Free automated security patches & minor updates",
  ];

  const track2Features = [
    locale === "vi" ? "Phát triển và huấn luyện thuật toán độc quyền riêng biệt" : "Train custom proprietary algorithms on your data",
    locale === "vi" ? "Tích hợp sâu hệ thống di sản cốt lõi (ERP, CRM, MES)" : "Full legacy integrations (ERP, CRM, MES, WMS)",
    locale === "vi" ? "Bàn giao 100% mã nguồn và quyền sở hữu trí tuệ hoàn toàn" : "100% source code & intellectual property transfer",
    locale === "vi" ? "Hỗ trợ vận hành kỹ thuật 24/7 với cam kết SLA nghiêm ngặt" : "24/7 dedicated support & strict operation SLA agreements",
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto">
          <DollarSign className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          {t("subtitle")}
        </p>
      </section>

      {/* Pricing Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        
        {/* Track 01 */}
        <div className="bg-white border border-gray-200 rounded-lg p-8 flex flex-col justify-between shadow-sm hover:border-[#E8351A]/50 transition-colors duration-300">
          <div>
            <span className="text-xs font-mono font-bold text-gray-400 block uppercase mb-1">
              TRACK 01
            </span>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-2">
              {t("track1_title")}
            </h3>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              {t("track1_desc")}
            </p>
            <div className="border-t border-gray-100 py-6">
              <ul className="space-y-4">
                {track1Features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-[#E8351A] mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-6">
            <Link
              href={`/${locale}/contact?track=ready-made`}
              className="block w-full text-center py-3 bg-[#0D0D0D] hover:bg-[#E8351A] text-white rounded font-bold text-sm transition-colors"
            >
              {t("cta")}
            </Link>
          </div>
        </div>

        {/* Track 02 */}
        <div className="bg-[#0D0D0D] border border-gray-800 text-white rounded-lg p-8 flex flex-col justify-between shadow-md hover:border-[#E8351A] transition-colors duration-300">
          <div>
            <span className="text-xs font-mono font-bold text-[#E8351A] block uppercase mb-1">
              TRACK 02
            </span>
            <h3 className="text-2xl font-extrabold text-white mb-2">
              {t("track2_title")}
            </h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              {t("track2_desc")}
            </p>
            <div className="border-t border-gray-800 py-6">
              <ul className="space-y-4">
                {track2Features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-[#E8351A] mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-6">
            <Link
              href={`/${locale}/contact?track=custom-build`}
              className="block w-full text-center py-3 bg-white hover:bg-[#E8351A] hover:text-white text-black rounded font-bold text-sm transition-colors"
            >
              {t("cta")}
            </Link>
          </div>
        </div>

      </section>

      {/* Advisory Info */}
      <section className="bg-gray-100 border border-gray-200 rounded-lg p-6 max-w-4xl mx-auto flex items-start gap-3.5 text-xs text-gray-500">
        <Info className="w-5 h-5 text-[#E8351A] shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-gray-900 mb-1">
            {locale === "vi" ? "Hỗ trợ đặc biệt cho Startup & R&D" : "Advisory & Pilot Program Support"}
          </p>
          <p className="leading-relaxed">
            {locale === "vi"
              ? "Nguyễn Dương Solutions LLC có các chính sách tài trợ hạ tầng máy học và dùng thử (pilot program) 30 ngày cho các doanh nghiệp xây dựng hoặc thương mại điện tử đủ điều kiện. Hãy liên hệ với chuyên gia của chúng tôi để được hướng dẫn chi tiết."
              : "Nguyen Duong Solutions LLC provides machine learning infrastructure credits and 30-day pilot programs for eligible construction and ecommerce firms. Reach out to our advisory team for criteria and applications."}
          </p>
        </div>
      </section>

    </div>
  );
}
