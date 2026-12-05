"use client";

import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowLeft, Send, CheckCircle } from "lucide-react";

type InquiryType = "ready-made" | "custom-build" | "partnership" | "other";

export default function InquiryForm({
  locale = "vi",
  initialInquiryType = "ready-made",
}: {
  locale?: string;
  initialInquiryType?: InquiryType;
}) {
  const t = useTranslations("contact");
  const inquiryTypeLabels: Record<InquiryType, string> = {
    "ready-made": t("types.ready-made"),
    "custom-build": t("types.custom-build"),
    partnership: t("types.partnership"),
    other: t("types.other"),
  };
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState({
    company_name: "",
    contact_person: "",
    email: "",
    phone: "",
    industry: "",
    inquiry_type: initialInquiryType,
    project_description: "",
    budget_range: "under_50M",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setFormData((current) => current.inquiry_type === initialInquiryType
      ? current
      : { ...current, inquiry_type: initialInquiryType });
  }, [initialInquiryType]);

  const validateStep = (currentStep: number) => {
    const stepErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.company_name.trim()) stepErrors.company_name = "Required";
      if (!formData.contact_person.trim())
        stepErrors.contact_person = "Required";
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
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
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
    setSubmitError("");
    try {
      const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL?.replace(/\/$/, "");
      if (!strapiUrl) throw new Error("Strapi URL is not configured");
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
        throw new Error(`Contact request failed (${response.status})`);
      }
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitError(
        locale === "vi"
          ? "Chưa gửi được yêu cầu. Vui lòng thử lại hoặc liên hệ trực tiếp với chúng tôi."
          : "We couldn't send your request. Please try again or contact us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg rounded-md border border-[#d6e3eb] bg-white p-7 text-center shadow-sm animate-kf-scale-in sm:p-9">
        <CheckCircle className="mx-auto mb-4 h-14 w-14 text-[#087e89]" />
        <h3 className="mb-2 font-header text-2xl font-extrabold tracking-tight text-[#102a43]">
          {t("success")}
        </h3>
        <p className="text-sm leading-relaxed text-[#536b7d]">
          {locale === "vi"
            ? "Đội ngũ chuyên gia Nguyễn Dương solutions sẽ phản hồi yêu cầu của bạn qua email trong thời gian sớm nhất."
            : "Nguyen Duong solutions' architects will contact you via email shortly."}
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl rounded-md border border-[#d6e3eb] bg-white p-4 shadow-sm sm:p-6">
      {/* Progress Stepper */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 right-0 top-1/2 z-0 h-0.5 -translate-y-1/2 bg-[#e3edf2]" />
        <div
          className="absolute left-0 top-1/2 z-0 h-0.5 -translate-y-1/2 bg-[#168eae] transition-all duration-300"
          style={{ width: `${((step - 1) / 2) * 100}%` }}
        />

        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold border z-10 transition-all duration-300 ${
              step >= s
                ? "border-[#087e89] bg-[#087e89] text-white"
                : "border-[#d6e3eb] bg-white text-[#718899]"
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
            <h3 className="border-b border-[#dce7ed] pb-2 font-header text-lg font-extrabold tracking-tight text-[#163a54]">
              {locale === "vi"
                ? "Bước 1: Thông tin doanh nghiệp"
                : "Step 1: Corporate Details"}
            </h3>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                {t("company")} *
              </label>
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors placeholder:text-[#8aa0ae] focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15 ${
                  errors.company_name ? "border-red-500" : "border-[#d6e3eb]"
                }`}
                placeholder={
                  locale === "vi"
                    ? "Nguyễn Dương solutions"
                    : "Nguyen Duong solutions"
                }
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                {t("person")} *
              </label>
              <input
                type="text"
                name="contact_person"
                value={formData.contact_person}
                onChange={handleChange}
                className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors placeholder:text-[#8aa0ae] focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15 ${
                  errors.contact_person ? "border-red-500" : "border-[#d6e3eb]"
                }`}
                placeholder="Nguyễn Văn A"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                  {t("email")} *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors placeholder:text-[#8aa0ae] focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15 ${
                    errors.email ? "border-red-500" : "border-[#d6e3eb]"
                  }`}
                  placeholder="solution@nguyenduongtech.com"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                  {t("phone")}
                </label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-md border border-[#d6e3eb] bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors placeholder:text-[#8aa0ae] focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15"
                  placeholder="0903710018"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                {t("industry")}
              </label>
              <input
                type="text"
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full rounded-md border border-[#d6e3eb] bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors placeholder:text-[#8aa0ae] focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15"
                placeholder="Xây dựng / Thương mại điện tử / Y tế"
              />
            </div>
          </div>
        )}

        {/* Step 2: Project Scope & Collaboration Model */}
        {step === 2 && (
          <div className="space-y-4 animate-kf-fade-in">
            <h3 className="border-b border-[#dce7ed] pb-2 font-header text-lg font-extrabold tracking-tight text-[#163a54]">
              {locale === "vi"
                ? "Bước 2: Yêu cầu giải pháp"
                : "Step 2: Project Scope"}
            </h3>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                {t("type")} *
              </label>
              <select
                name="inquiry_type"
                value={formData.inquiry_type}
                onChange={handleChange}
                className="w-full rounded-md border border-[#d6e3eb] bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15"
              >
                <option value="ready-made">{t("types.ready-made")}</option>
                <option value="custom-build">{t("types.custom-build")}</option>
                <option value="partnership">{t("types.partnership")}</option>
                <option value="other">{t("types.other")}</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                {t("desc")}
              </label>
              <textarea
                name="project_description"
                value={formData.project_description}
                onChange={handleChange}
                rows={5}
                className="w-full rounded-md border border-[#d6e3eb] bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors placeholder:text-[#8aa0ae] focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15"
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
            <h3 className="border-b border-[#dce7ed] pb-2 font-header text-lg font-extrabold tracking-tight text-[#163a54]">
              {locale === "vi"
                ? "Bước 3: Ngân sách & Xác nhận"
                : "Step 3: Financial Framework"}
            </h3>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#536b7d]">
                {t("budget")}
              </label>
              <select
                name="budget_range"
                value={formData.budget_range}
                onChange={handleChange}
                className="w-full rounded-md border border-[#d6e3eb] bg-white px-3 py-2.5 text-sm text-[#102a43] outline-none transition-colors focus:border-[#168eae] focus:ring-2 focus:ring-[#168eae]/15"
              >
                <option value="under_50M">{t("budgets.under_50M")}</option>
                <option value="between_50M_200M">
                  {t("budgets.between_50M_200M")}
                </option>
                <option value="between_200M_500M">
                  {t("budgets.between_200M_500M")}
                </option>
                <option value="above_500M">{t("budgets.above_500M")}</option>
              </select>
            </div>

            <div className="space-y-2 rounded-md border border-[#dce7ed] bg-[#f1f6fa] p-4 text-sm text-[#536b7d]">
              <p>
                <strong>{t("company")}:</strong> {formData.company_name}
              </p>
              <p>
                <strong>{t("person")}:</strong> {formData.contact_person}
              </p>
              <p>
                <strong>{t("email")}:</strong> {formData.email}
              </p>
              <p>
                <strong>{t("type")}:</strong>{" "}
                {inquiryTypeLabels[formData.inquiry_type]}
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {submitError && (
          <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {submitError}
          </p>
        )}

        <div className="flex items-center justify-between border-t border-[#dce7ed] pt-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="flex items-center gap-1.5 rounded-md border border-[#d6e3eb] px-4 py-2 font-bold text-sm text-[#536b7d] transition-colors hover:bg-[#f1f6fa]"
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
              className="flex items-center gap-1.5 rounded-md border border-[#087e89] bg-[#087e89] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#086c78]"
            >
              {locale === "vi" ? "Tiếp tục" : "Next"}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-1.5 rounded-md border border-[#087e89] bg-[#087e89] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#086c78] disabled:cursor-not-allowed disabled:opacity-50"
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
