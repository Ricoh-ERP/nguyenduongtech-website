"use client";

import React, { useState } from "react";
import { ShieldCheck, Workflow, Cpu, Database, ChevronRight } from "lucide-react";

interface Layer {
  id: number;
  num: string;
  name: string;
  nameEn: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  components: string[];
  description: string;
  descriptionEn: string;
}

export default function LayerArchitectureDiagram({ locale = "vi" }: { locale?: string }) {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  const layers: Layer[] = [
    {
      id: 4,
      num: "L4",
      name: "Governance (Quản trị & Giám sát)",
      nameEn: "Governance (Control & Auditing)",
      icon: <ShieldCheck className="w-6 h-6" />,
      color: "from-red-500 to-orange-600",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/30",
      textColor: "text-red-500",
      components: [
        "Guardrails AI (Lọc nội dung độc hại)",
        "LLM Eval (Đánh giá độ chính xác)",
        "Audit Loggers (Nhật ký tuân thủ)",
        "Rate-limiting & Token budget controls"
      ],
      description: "Đảm bảo tính tuân thủ pháp lý, bảo mật dữ liệu khách hàng, kiểm soát chi phí API và ngăn chặn rò rỉ thông tin nhạy cảm trước khi gửi tới mô hình AI.",
      descriptionEn: "Ensures legal compliance, customer data privacy, API cost controls, and prevents sensitive information leaks before communicating with AI models."
    },
    {
      id: 3,
      num: "L3",
      name: "Workflow (Tự động hóa luồng nghiệp vụ)",
      nameEn: "Workflow (Business Process Automation)",
      icon: <Workflow className="w-6 h-6" />,
      color: "from-orange-500 to-yellow-600",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/30",
      textColor: "text-orange-500",
      components: [
        "Agentic Orchestrators (LlamaIndex / LangGraph)",
        "Task Schedulers (Lập lịch gửi email/zalo)",
        "Webhook Listeners (Kích hoạt sự kiện)",
        "Human-in-the-loop validation checkpoints"
      ],
      description: "Kết nối thuật toán AI với quy trình kinh doanh thực tế. Định tuyến tự động các tác vụ phức tạp cần sự phối hợp giữa AI và nhân viên.",
      descriptionEn: "Integrates AI with business operations. Automatically routes complex tasks requiring collaboration between AI agents and human workers."
    },
    {
      id: 2,
      num: "L2",
      name: "AI Capabilities (Thuật toán lõi)",
      nameEn: "AI Capabilities (Core Algorithms)",
      icon: <Cpu className="w-6 h-6" />,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/30",
      textColor: "text-blue-500",
      components: [
        "Proprietary OCR (Nhận diện tài liệu Việt ngữ)",
        "NLP / LLM routing (Phân loại ý định)",
        "Embeddings API (Vector hóa tri thức)",
        "Speech-to-Text & Text-to-Speech"
      ],
      description: "Nơi xử lý các tác vụ nhận thức thông minh. Sử dụng kết hợp các mô hình mã nguồn mở tối ưu cho tiếng Việt và API đám mây thương mại.",
      descriptionEn: "Handles smart cognitive tasks. Uses a combination of open-source models fine-tuned for Vietnamese and commercial cloud APIs."
    },
    {
      id: 1,
      num: "L1",
      name: "Data Infrastructure (Hạ tầng dữ liệu)",
      nameEn: "Data Infrastructure (Unified Data Fabric)",
      icon: <Database className="w-6 h-6" />,
      color: "from-emerald-500 to-teal-600",
      bgColor: "bg-emerald-500/10",
      borderColor: "border-emerald-500/30",
      textColor: "text-emerald-500",
      components: [
        "Vector DB (Pgvector / Qdrant)",
        "PostgreSQL (Dữ liệu giao dịch cốt lõi)",
        "CDC Pipelines (Đồng bộ dữ liệu thời gian thực)",
        "API Proxies (Kết nối ERP, CRM, MES)"
      ],
      description: "Lớp móng vững chắc thu thập, chuẩn hóa và lưu trữ tri thức doanh nghiệp. Cung cấp dữ liệu ngữ cảnh chính xác cho các lớp xử lý phía trên.",
      descriptionEn: "The bedrock layout for ingesting, structuring, and storing corporate knowledge. Feeds clean contextual data to the upper layers."
    }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Visual Stack Diagram */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {layers.map((layer) => {
            const isActive = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                onClick={() => setActiveLayer(isActive ? null : layer.id)}
                className={`w-full text-left p-6 rounded-lg border transition-all duration-300 relative overflow-hidden group ${
                  isActive 
                    ? "bg-[#0D0D0D] border-[#E8351A] shadow-lg shadow-red-500/10 scale-[1.01]" 
                    : "bg-white border-gray-200 hover:border-[#E8351A]/50 hover:bg-gray-50/50"
                }`}
              >
                {/* Visual indicator lines on hover/active */}
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${layer.color}`} />
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-2.5 rounded-md ${layer.bgColor} ${layer.textColor} group-hover:scale-110 transition-transform duration-300`}>
                      {layer.icon}
                    </div>
                    <div>
                      <span className="text-xs font-mono text-gray-500 font-semibold block mb-0.5">
                        {layer.num} — {locale === "vi" ? "LỚP KIẾN TRÚC" : "ARCHITECTURAL LAYER"}
                      </span>
                      <h3 className={`font-bold text-lg leading-tight transition-colors ${isActive ? "text-white" : "text-gray-900"}`}>
                        {locale === "vi" ? layer.name : layer.nameEn}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${
                    isActive ? "rotate-90 text-[#E8351A]" : "text-gray-400 group-hover:text-gray-600"
                  }`} />
                </div>

                {/* Mobile Inline Expansion */}
                {isActive && (
                  <div className="mt-4 pt-4 border-t border-gray-800 lg:hidden">
                    <p className="text-sm text-gray-300 leading-relaxed mb-4">
                      {locale === "vi" ? layer.description : layer.descriptionEn}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {layer.components.map((c, idx) => (
                        <span key={idx} className="text-xs font-mono bg-white/10 text-gray-200 px-2.5 py-1 rounded border border-white/5">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Detailed Explanation Panel (Desktop) */}
        <div className="lg:col-span-5 bg-[#0D0D0D] text-white p-8 rounded-lg border border-gray-800 shadow-xl min-h-[420px] flex flex-col justify-between hidden lg:flex">
          {activeLayer !== null ? (
            (() => {
              const layer = layers.find((l) => l.id === activeLayer)!;
              return (
                <div className="animate-kf-fade-in flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`text-xs font-mono uppercase tracking-wider px-2 py-1 rounded ${layer.bgColor} ${layer.textColor}`}>
                        {layer.num}
                      </span>
                      <span className="text-gray-400 font-mono text-xs">Nguyễn Dương Architectures</span>
                    </div>
                    <h4 className="text-xl font-bold mb-3 text-white">
                      {locale === "vi" ? layer.name : layer.nameEn}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {locale === "vi" ? layer.description : layer.descriptionEn}
                    </p>
                    <h5 className="text-xs font-mono uppercase tracking-wider text-gray-500 mb-3">
                      {locale === "vi" ? "Các thành phần tích hợp:" : "Integrated Components:"}
                    </h5>
                    <ul className="space-y-2">
                      {layer.components.map((comp, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300 font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#E8351A] mt-1.5 shrink-0" />
                          <span>{comp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-8 pt-4 border-t border-gray-800/80 text-xs text-gray-500 font-mono">
                    Click another layer to inspect capabilities.
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="flex flex-col items-center justify-center text-center my-auto">
              <ShieldCheck className="w-12 h-12 text-[#E8351A]/60 animate-kf-float mb-4" />
              <h4 className="text-lg font-bold mb-2">
                {locale === "vi" ? "Khám Phá Chi Tiết Kiến Trúc" : "Explore Architecture Details"}
              </h4>
              <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                {locale === "vi" 
                  ? "Nhấp vào bất kỳ lớp nào ở phía bên trái để xem các thành phần kỹ thuật chi tiết." 
                  : "Click any architectural layer on the left to inspect detailed system elements."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
