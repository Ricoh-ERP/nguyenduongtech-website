"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import InquiryForm from "@/src/components/omnisync/InquiryForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/src/components/ui/dialog";

const OPEN_INQUIRY_EVENT = "nd-system:open-inquiry";

export function openHomepageInquiryModal() {
  window.dispatchEvent(new Event(OPEN_INQUIRY_EVENT));
}

export default function HomepageInquiryModal({
  locale,
}: {
  locale: string;
}) {
  const t = useTranslations("contact");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [initialInquiryType, setInitialInquiryType] = useState<
    "ready-made" | "custom-build" | "partnership" | "other"
  >("ready-made");

  useEffect(() => {
    const openModal = () => setOpen(true);
    const syncFromHash = () => {
      if (pathname !== `/${locale}` && pathname !== `/${locale}/`) return;
      if (window.location.hash !== "#contact") return;

      const track = new URLSearchParams(window.location.search).get("track");
      if (
        track === "ready-made" ||
        track === "custom-build" ||
        track === "partnership" ||
        track === "other"
      ) {
        setInitialInquiryType(track);
      }
      openModal();
    };

    syncFromHash();
    window.addEventListener(OPEN_INQUIRY_EVENT, openModal);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener(OPEN_INQUIRY_EVENT, openModal);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [locale, pathname]);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen && window.location.hash === "#contact") {
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-md border border-[#d6e3eb] bg-[#f7fafc] p-0 text-[#102a43] shadow-[0_24px_80px_rgba(16,42,67,0.24)] sm:w-[calc(100%-3rem)]">
        <DialogHeader className="shrink-0 border-b border-[#dce7ed] bg-white px-5 py-5 pr-14 text-left sm:px-7 sm:py-6 sm:pr-16">
          <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[.16em] text-[#087e89]">
            {locale === "vi" ? "Nguyễn Dương Solutions · Tư vấn tích hợp" : "Nguyen Duong Solutions · Integration consulting"}
          </p>
          <DialogTitle className="font-header text-xl font-extrabold tracking-tight text-[#102a43] sm:text-2xl">
            {t("title")}
          </DialogTitle>
          <DialogDescription className="max-w-xl text-sm leading-relaxed text-[#5a7182]">
            {t("subtitle")}
          </DialogDescription>
        </DialogHeader>
        <div className="min-h-0 overflow-y-auto px-3 py-4 sm:px-6 sm:py-5">
          <InquiryForm
            locale={locale}
            initialInquiryType={initialInquiryType}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
