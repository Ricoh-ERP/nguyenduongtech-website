"use client";

import React from "react";
import { Cpu, Terminal, ShieldAlert } from "lucide-react";

export default function TechCapabilityBlock({
  locale = "vi",
}: {
  locale?: string;
}) {
  const capabilities = [
    {
      title: locale === "vi" ? "App & Operations" : "App & Operations",
      icon: <Terminal className="w-6 h-6 text-[#E8351A]" />,
      items:
        locale === "vi"
          ? [
              "Bố cục nhận diện văn bản (OCR) tiếng Việt độ chính xác cao.",
              "Phân tích ý định người dùng (Intent Parsing) thời gian thực.",
              "Tự động tạo hóa đơn và đối soát thanh toán mượt mà.",
              "Bản đồ nhiệt giám sát hiện trường (Heatmap Dashboards).",
            ]
          : [
              "High-precision Vietnamese document parsing (OCR).",
              "Real-time customer intent analysis & parsing.",
              "Automated invoicing & financial payment checkouts.",
              "Interactive live monitoring heatmap dashboards.",
            ],
    },
    {
      title: locale === "vi" ? "AI & IoT Edge" : "AI & IoT Edge",
      icon: <Cpu className="w-6 h-6 text-[#E8351A]" />,
      items:
        locale === "vi"
          ? [
              "Huấn luyện thuật toán sâu trên tập dữ liệu riêng biệt.",
              "Phân tích trực tiếp luồng camera IP (RTSP stream).",
              "Phát hiện xâm nhập vùng nguy hiểm trong < 100ms.",
              "Phân loại hình ảnh lâm sàng & chẩn đoán nha khoa.",
            ]
          : [
              "Proprietary algorithm training on custom datasets.",
              "Direct processing of raw RTSP IP camera streams.",
              "Intrusion & safety breach detection in < 100ms.",
              "Clinical image categorization and triage support.",
            ],
    },
    {
      title: locale === "vi" ? "Cloud & Security" : "Cloud & Security",
      icon: <ShieldAlert className="w-6 h-6 text-[#E8351A]" />,
      items:
        locale === "vi"
          ? [
              "Cô lập cơ sở dữ liệu Vector DB cho từng khách hàng.",
              "Hệ thống giám sát ngân sách token và giới hạn tần suất.",
              "Nhật ký kiểm toán hoạt động (Compliance Audit Logs).",
              "Mã hóa đầu cuối dữ liệu hội thoại và dữ liệu nhạy cảm.",
            ]
          : [
              "Strict Vector DB tenant data isolation frameworks.",
              "Token rate-limiting and cost optimization controls.",
              "Enterprise compliance and action auditing logs.",
              "End-to-end data encryption for conversations & PII.",
            ],
    },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-12 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {capabilities.map((cap, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-b from-[#121212]/90 to-[#0D0D0D]/90 border border-white/5 rounded-sm p-6 hover:border-[#E8351A]/30 transition-all duration-300 flex flex-col gap-6 shadow-2xl relative group"
          >
            {/* Top right subtle accent glow */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#E8351A]/5 rounded-bl-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center border border-[#E8351A]/20">
                {cap.icon}
              </div>
              <h3 className="text-lg font-black text-white font-sans tracking-tight">
                {cap.title}
              </h3>
            </div>

            <ul className="space-y-3 flex-grow">
              {cap.items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-400 font-light leading-relaxed"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E8351A] mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
