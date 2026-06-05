"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowLeft, Send, CheckCircle } from "lucide-react";

export default function InquiryForm({ locale = "vi" }: { locale?: string }) {
  const t = useTranslations("contact");
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: "",
    industry: "",
    inquiry_type: "ready-made",
    project_description: "",
    budget_range: "under-50M",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validateStep = (currentStep: number) => {
    const stepErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.company_name.trim()) stepErrors.company_name = "Required";
      if (!formData.contact_person.trim()) stepErrors.contact_person = "Required";
      if (!formData.email.trim()) {
        stepErrors.email = "Required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        stepErrors.email = "Invalid email";
      }
    }
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setSubmitting(true);
    try {
      const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
      const token = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;

      const response = await fetch(`${strapiUrl}/api/contact-inquiries`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ data: formData }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit inquiry");
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      alert("Failed to submit inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white border border-gray-200 rounded p-8 text-center max-w-lg mx-auto shadow-md animate-kf-scale-in">
        <CheckCircle className="w-16 h-16 text-[#00C896] mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{t("success")}</h3>
        <p className="text-gray-500 text-sm">
          {locale === "vi" 
            ? "Đội ngũ chuyên gia Nguyễn Dương Solutions sẽ phản hồi yêu cầu của bạn qua email trong thời gian sớm nhất." 
            : "Nguyen Duong Solutions' architects will contact you via email shortly."}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto bg-white border border-gray-200 rounded-lg p-6 lg:p-8 shadow-md">
      {/* Progress Stepper */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 -translate-y-1/2 z-0" />
        <div
          className="absolute left-0 top-1/2 h-0.5 bg-[#E8351A] -translate-y-1/2 z-0 transition-all duration-300"
          style={{ width: `${((step - 1) / 2) * 100}%` }}
        />

        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold border z-10 transition-all duration-300 ${
              step >= s
                ? "bg-[#E8351A] border-[#E8351A] text-white"
                : "bg-white border-gray-300 text-gray-400"
            }`}
          >
            {s}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Step 1: Corporate Details */}
        {step === 1 && (
          <div className="space-y-4 animate-kf-fade-in">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
              {locale === "vi" ? "Bước 1: Thông tin doanh nghiệp" : "Step 1: Corporate Details"}
            </h3>
            
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                {t("company")} *
              </label>
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none ${
                  errors.company_name ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Nguyễn Dương Solutions LLC"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                {t("person")} *
              </label>
              <input
                type="text"
                name="contact_person"
                value={formData.contact_person}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none ${
                  errors.contact_person ? "border-red-500" : "border-gray-300"
                }`}
                placeholder="Nguyễn Văn A"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                  {t("email")} *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="contact@nguyenduong.ai"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                  {t("phone")}
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none"
                  placeholder="0901234567"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                {t("industry")}
              </label>
              <input
                type="text"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none"
                placeholder="Xây dựng / Thương mại điện tử / Y tế"
              />
            </div>
          </div>
        )}

        {/* Step 2: Project Scope & Collaboration Model */}
        {step === 2 && (
          <div className="space-y-4 animate-kf-fade-in">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
              {locale === "vi" ? "Bước 2: Yêu cầu giải pháp" : "Step 2: Project Scope"}
            </h3>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                {t("type")} *
              </label>
              <select
                name="inquiry_type"
                value={formData.inquiry_type}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none"
              >
                <option value="ready-made">{t("types.ready-made")}</option>
                <option value="custom-build">{t("types.custom-build")}</option>
                <option value="partnership">{t("types.partnership")}</option>
                <option value="other">{t("types.other")}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                {t("desc")}
              </label>
              <textarea
                name="project_description"
                value={formData.project_description}
                onChange={handleChange}
                rows={5}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none text-sm"
                placeholder={
                  locale === "vi"
                    ? "Mô tả chi tiết bài toán kinh doanh, quy trình hiện tại và kết quả kỳ vọng..."
                    : "Describe your business challenge, legacy data stack, and expected outcomes..."
                }
              />
            </div>
          </div>
        )}

        {/* Step 3: Financial Framework & Confirmation */}
        {step === 3 && (
          <div className="space-y-4 animate-kf-fade-in">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">
              {locale === "vi" ? "Bước 3: Ngân sách & Xác nhận" : "Step 3: Financial Framework"}
            </h3>

            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-500 font-semibold mb-1">
                {t("budget")}
              </label>
              <select
                name="budget_range"
                value={formData.budget_range}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-1 focus:ring-[#E8351A] focus:outline-none"
              >
                <option value="under-50M">{t("budgets.under-50M")}</option>
                <option value="50M-200M">{t("budgets.50M-200M")}</option>
                <option value="200M-500M">{t("budgets.200M-500M")}</option>
                <option value="above-500M">{t("budgets.above-500M")}</option>
              </select>
            </div>

            <div className="bg-gray-50 p-4 rounded border border-gray-200 space-y-2 text-sm text-gray-600">
              <p><strong>{t("company")}:</strong> {formData.company_name}</p>
              <p><strong>{t("person")}:</strong> {formData.contact_person}</p>
              <p><strong>{t("email")}:</strong> {formData.email}</p>
              <p><strong>{t("type")}:</strong> {t(`types.${formData.inquiry_type}` as any)}</p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="flex items-center gap-1.5 px-4 py-2 border border-gray-300 rounded font-bold text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {locale === "vi" ? "Quay lại" : "Back"}
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#E8351A] hover:bg-[#C12711] text-white rounded font-bold text-sm transition-colors"
            >
              {locale === "vi" ? "Tiếp tục" : "Next"}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-[#E8351A] hover:bg-[#C12711] text-white rounded font-bold text-sm transition-colors disabled:opacity-50"
            >
              {submitting ? t("submitting") : t("submit")}
              <Send className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
