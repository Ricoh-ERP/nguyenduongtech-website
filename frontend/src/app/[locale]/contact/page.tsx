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
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-12">
      
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto">
          <Mail className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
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
