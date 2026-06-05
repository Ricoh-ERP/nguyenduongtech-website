"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  Workflow,
  Cpu,
  Database,
  Sparkles,
  AlertCircle,
} from "lucide-react";

interface Layer {
  id: number;
  num: string;
  name: string;
  nameEn: string;
  icon: React.ReactNode;
  accentColor: string;
  glowColor: string;
  bgColor: string;
  textColor: string;
  components: string[];
  description: string;
  descriptionEn: string;
}

export default function LayerArchitectureDiagram({
  locale = "vi",
}: {
  locale?: string;
}) {
  const [activeLayer, setActiveLayer] = useState<number>(4); // Default L4

  const layers: Layer[] = [
    {
      id: 4,
      num: "L4",
      name: "Governance (Quản trị & Giám sát)",
      nameEn: "Governance (Control & Auditing)",
      icon: <ShieldCheck className="w-5 h-5" />,
      accentColor: "#E8351A", // OMNISYNC Orange-Red
      glowColor: "rgba(232, 53, 26, 0.4)",
      bgColor: "bg-[#E8351A]/10",
      textColor: "text-[#E8351A]",
      components: [
        "Guardrails AI (Lọc nội dung độc hại & leak)",
        "LLM Eval (Đánh giá độ chính xác & ảo giác)",
        "Audit Loggers (Lưu vết nhật ký tuân thủ)",
        "Rate-limiting & Token budget controls",
      ],
      description:
        "Đảm bảo tính tuân thủ pháp lý, bảo mật dữ liệu khách hàng, kiểm soát chi phí API và ngăn chặn rò rỉ thông tin nhạy cảm trước khi gửi tới mô hình AI.",
      descriptionEn:
        "Ensures legal compliance, customer data privacy, API cost controls, and prevents sensitive information leaks before communicating with AI models.",
    },
    {
      id: 3,
      num: "L3",
      name: "Workflow (Tự động hóa luồng nghiệp vụ)",
      nameEn: "Workflow (Business Process Automation)",
      icon: <Workflow className="w-5 h-5" />,
      accentColor: "#F59E0B", // Orange-Yellow
      glowColor: "rgba(245, 158, 11, 0.4)",
      bgColor: "bg-amber-500/10",
      textColor: "text-amber-500",
      components: [
        "Agentic Orchestrators (LlamaIndex / LangGraph)",
        "Task Schedulers (Lập lịch tự động gửi tin)",
        "Webhook Event Listeners (Định tuyến sự kiện)",
        "Human-in-the-loop checkpoints",
      ],
      description:
        "Kết nối thuật toán AI với quy trình kinh doanh thực tế. Định tuyến tự động các tác vụ phức tạp cần sự phối hợp giữa AI và nhân viên.",
      descriptionEn:
        "Integrates AI with business operations. Automatically routes complex tasks requiring collaboration between AI agents and human workers.",
    },
    {
      id: 2,
      num: "L2",
      name: "AI Capabilities (Thuật toán lõi)",
      nameEn: "AI Capabilities (Core Algorithms)",
      icon: <Cpu className="w-5 h-5" />,
      accentColor: "#3B82F6", // Blue
      glowColor: "rgba(59, 130, 246, 0.4)",
      bgColor: "bg-blue-500/10",
      textColor: "text-blue-500",
      components: [
        "Proprietary OCR (Nhận diện chữ Việt nâng cao)",
        "NLP / LLM intent routing (Phân loại ý định)",
        "Embeddings API (Vector hóa tri thức)",
        "Speech-to-Text & Text-to-Speech",
      ],
      description:
        "Nơi xử lý các tác vụ nhận thức thông minh. Sử dụng kết hợp các mô hình mã nguồn mở tối ưu cho tiếng Việt và API đám mây thương mại.",
      descriptionEn:
        "Handles smart cognitive tasks. Uses a combination of open-source models fine-tuned for Vietnamese and commercial cloud APIs.",
    },
    {
      id: 1,
      num: "L1",
      name: "Data Infrastructure (Hạ tầng dữ liệu)",
      nameEn: "Data Infrastructure (Unified Data Fabric)",
      icon: <Database className="w-5 h-5" />,
      accentColor: "#10B981", // Emerald
      glowColor: "rgba(16, 185, 129, 0.4)",
      bgColor: "bg-emerald-500/10",
      textColor: "text-emerald-500",
      components: [
        "Vector DB (Pgvector / Qdrant)",
        "PostgreSQL (Dữ liệu giao dịch cốt lõi)",
        "CDC Pipelines (Đồng bộ tri thức thời gian thực)",
        "API Proxies (Kết nối ERP, CRM, Core-Banking)",
      ],
      description:
        "Lớp móng vững chắc thu thập, chuẩn hóa và lưu trữ tri thức doanh nghiệp. Cung cấp dữ liệu ngữ cảnh chính xác cho các lớp xử lý phía trên.",
      descriptionEn:
        "The bedrock layout for ingesting, structuring, and storing corporate knowledge. Feeds clean contextual data to the upper layers.",
    },
  ];

  // Helper to draw isometric slabs for layers
  const renderIsometricSlab = (layer: Layer, index: number) => {
    const isHoveredOrActive = activeLayer === layer.id;
    // Y offsets for isometric layout
    const baseOffsets = [290, 205, 120, 35]; // L1 -> L4
    const yOffset = baseOffsets[index];

    // Lift layer up on hover/active to simulate spring expansion
    const transformStyle = isHoveredOrActive
      ? `translateY(-12px)`
      : `translateY(0px)`;

    return (
      <g
        key={layer.id}
        className="transition-all duration-500 ease-out cursor-pointer"
        style={{ transform: transformStyle }}
        onMouseEnter={() => setActiveLayer(layer.id)}
        onClick={() => setActiveLayer(layer.id)}
      >
        {/* Glow Shadow Under Slab */}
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

        {/* slab thickness / bottom sides */}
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

        {/* top face parallelogram */}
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
          {layer.num}:{" "}
          {locale === "vi"
            ? layer.name.split(" (")[0]
            : layer.nameEn.split(" (")[0]}
        </text>

        {/* Subtech indicators floating next to it on active */}
        {isHoveredOrActive && (
          <g className="animate-kf-fade-in pointer-events-none">
            {/* Draw pointer line */}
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

  const selectedLayer = layers.find((l) => l.id === activeLayer) || layers[0];

  return (
    <div className="w-full max-w-6xl mx-auto py-6 px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Interactive 3D SVG Isometric Stack Container */}
        <div className="lg:col-span-7 flex flex-col justify-center items-center bg-[#121212]/30 border border-white/5 p-8 rounded-sm relative overflow-hidden">
          {/* Subtle grid background for tech depth */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]" />

          <div className="w-full max-w-[500px]">
            <svg
              viewBox="0 0 500 400"
              className="w-full h-auto overflow-visible"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Stack from bottom (L1) to top (L4) */}
              {renderIsometricSlab(layers[3], 0)} {/* L1 (Data) */}
              {renderIsometricSlab(layers[2], 1)} {/* L2 (Capabilities) */}
              {renderIsometricSlab(layers[1], 2)} {/* L3 (Workflow) */}
              {renderIsometricSlab(layers[0], 3)} {/* L4 (Governance) */}
            </svg>
          </div>

          <div className="text-center mt-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 font-bold">
              {locale === "vi"
                ? "💡 RÊ CHUỘT VÀO CÁC LỚP KIẾN TRÚC ĐỂ KHÁM PHÁ"
                : "💡 HOVER OR CLICK LAYERS TO EXPLORE SPECIFICATIONS"}
            </span>
          </div>
        </div>

        {/* Detailed High-Density Capability Panel */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/10 rounded-sm p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          {/* Subtle Accent Glow based on active layer */}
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
                {selectedLayer.icon}
                <span>{selectedLayer.num}</span>
              </span>
              <span className="text-gray-500 font-mono text-xs uppercase tracking-wider font-semibold">
                {locale === "vi"
                  ? "KIẾN TRÚC NGHIỆP VỤ"
                  : "ENTERPRISE ARCHITECTURE"}
              </span>
            </div>

            {/* Title */}
            <h4 className="text-2xl font-black text-white tracking-tight leading-tight">
              {locale === "vi" ? selectedLayer.name : selectedLayer.nameEn}
            </h4>

            {/* Description */}
            <p className="text-gray-400 text-sm leading-relaxed font-light">
              {locale === "vi"
                ? selectedLayer.description
                : selectedLayer.descriptionEn}
            </p>

            {/* Feature lists / components */}
            <div className="space-y-3 pt-2">
              <h5 className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold border-b border-white/10 pb-1.5">
                {locale === "vi"
                  ? "CÁC THÀNH PHẦN TÍCH HỢP CHÍNH:"
                  : "KEY INTEGRATED NODES:"}
              </h5>

              <ul className="grid grid-cols-1 gap-2.5">
                {selectedLayer.components.map((comp, i) => (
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
            <span>Powered by Nguyễn Dương solutions</span>
            <span className="uppercase tracking-wider">
              SECURE & SYSTEMATIC AI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
