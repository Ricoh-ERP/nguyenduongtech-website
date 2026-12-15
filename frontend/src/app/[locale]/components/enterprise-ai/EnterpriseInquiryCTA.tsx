"use client";

import { ArrowRight } from "lucide-react";
import { openHomepageInquiryModal } from "@/src/components/omnisync/HomepageInquiryModal";

export default function EnterpriseInquiryCTA({ locale }: { locale: string }) {
  const isVi = locale.startsWith("vi");

  return <button type="button" onClick={() => openHomepageInquiryModal({ inquiryType: "custom-build" })} className="inline-flex min-h-12 items-center justify-center gap-3 border border-[#83d1d0] bg-[#087e89] px-5 text-site-copy font-bold text-white transition-colors hover:border-white hover:bg-[#096c76] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none">
    {isVi ? "Tư vấn triển khai AI doanh nghiệp" : "Discuss an enterprise AI project"}
    <ArrowRight className="h-4 w-4" aria-hidden="true" />
  </button>;
}
