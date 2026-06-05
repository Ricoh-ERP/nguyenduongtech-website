import React from "react";
import { getTranslations } from "next-intl/server";
import InquiryForm from "@/src/components/omnisync/InquiryForm";
import { Mail } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <div className="max-w-4xl mx-auto px-4 py-20 space-y-12 bg-[#0D0D0D]">
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto border border-[#E8351A]/20">
          <Mail className="w-6 h-6" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight font-sans">
          {t("title")}
        </h1>
        <p className="text-base sm:text-lg text-gray-400 leading-relaxed font-light">
          {t("subtitle")}
        </p>
      </section>

      {/* Inquiry Form Wrapper */}
      <section>
        <InquiryForm locale={locale} />
      </section>
    </div>
  );
}
