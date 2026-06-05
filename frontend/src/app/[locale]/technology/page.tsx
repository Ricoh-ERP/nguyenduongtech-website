import React from "react";
import { getTranslations } from "next-intl/server";
import LayerArchitectureDiagram from "@/src/components/omnisync/LayerArchitectureDiagram";
import { Cpu } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function TechnologyPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "technology" });

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto">
          <Cpu className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {t("title")}
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          {t("subtitle")}
        </p>
      </section>

      {/* Interactive Stack Diagram */}
      <section className="bg-white border border-gray-200 rounded-lg p-6 lg:p-12 shadow-sm">
        <LayerArchitectureDiagram locale={locale} />
      </section>

      {/* R&D Architecture Integrity Disclaimer */}
      <section className="max-w-3xl mx-auto bg-[#0D0D0D] border border-gray-800 rounded-lg p-8 text-white space-y-4 text-center">
        <span className="text-[10px] font-mono font-bold tracking-widest text-[#E8351A] uppercase block">
          ARCHITECTURE INTEGRITY
        </span>
        <h2 className="text-xl font-bold">
          {locale === "vi" ? "Kiểm Soát Tách Biệt Toàn Diện" : "Complete Isolation Control"}
        </h2>
        <p className="text-xs text-gray-400 leading-relaxed max-w-xl mx-auto">
          {locale === "vi"
            ? "Mọi luồng dữ liệu khách hàng đều được xử lý và phân tách tuyệt đối tại tầng lưu trữ Vector DB độc lập, tích hợp các bộ lọc an toàn Guardrails AI để đáp ứng tiêu chuẩn quản trị khắt khe nhất của các tổ chức tài chính và tập đoàn xây dựng."
            : "All client data flows are parsed and stored in isolated Vector DB workspaces, monitored by safety filters and Guardrails AI to guarantee the highest security standards for financial organizations and construction conglomerates."}
        </p>
      </section>

    </div>
  );
}
