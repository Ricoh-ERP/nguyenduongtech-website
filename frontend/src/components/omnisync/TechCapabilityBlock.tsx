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
            className="bg-white border border-gray-200 rounded p-6 hover:shadow-lg transition-all duration-300 flex flex-col gap-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded bg-[#E8351A]/10 flex items-center justify-center">
                {cap.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900">{cap.title}</h3>
            </div>

            <ul className="space-y-3 flex-grow">
              {cap.items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-gray-600 leading-snug"
                >
                  <span className="text-[#E8351A] font-bold mt-0.5">•</span>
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
