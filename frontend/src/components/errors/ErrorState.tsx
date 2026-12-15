"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowUpRight, RotateCcw } from "lucide-react";

type ErrorStateProps = {
  code: "404" | "500";
  onRetry?: () => void;
  fullViewport?: boolean;
};

const copy = {
  vi: {
    eyebrow: "ND SYSTEM / TRẠNG THÁI ĐIỀU HƯỚNG",
    notFoundTitle: "Không tìm thấy trang này",
    notFoundBody:
      "Đường dẫn có thể đã thay đổi hoặc trang bạn cần không còn tồn tại. Hãy quay về trang chủ để tiếp tục.",
    serverTitle: "Đã xảy ra lỗi hệ thống",
    serverBody:
      "Yêu cầu chưa thể hoàn tất lúc này. Bạn có thể thử tải lại trang hoặc quay về trang chủ.",
    home: "Về trang chủ",
    retry: "Thử lại",
    back: "Quay lại",
    status404: "KHÔNG TÌM THẤY",
    status500: "LỖI MÁY CHỦ",
  },
  en: {
    eyebrow: "ND SYSTEM / ROUTE STATUS",
    notFoundTitle: "We can’t find that page",
    notFoundBody:
      "The address may have changed, or the page may no longer exist. Return to the homepage to continue.",
    serverTitle: "Something went wrong",
    serverBody:
      "Your request could not be completed right now. Try again or return to the homepage.",
    home: "Go to homepage",
    retry: "Try again",
    back: "Go back",
    status404: "PAGE NOT FOUND",
    status500: "SERVER ERROR",
  },
} as const;

export default function ErrorState({
  code,
  onRetry,
  fullViewport = false,
}: ErrorStateProps) {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] === "en" ? "en" : "vi";
  const t = copy[locale];
  const isNotFound = code === "404";

  return (
    <main
      className={`relative isolate flex ${fullViewport ? "min-h-screen" : "min-h-[calc(100svh-5rem)]"} items-center overflow-hidden bg-[#f1f6fa] px-5 py-16 text-[#102a43] sm:px-8`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_25%,rgba(82,189,197,0.15),transparent_38%),linear-gradient(135deg,#f8fbfd_0%,#edf4f8_52%,#e5eff5_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.24] [background-image:linear-gradient(rgba(8,126,137,0.11)_1px,transparent_1px),linear-gradient(90deg,rgba(8,126,137,0.11)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]"
      />

      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 border-l-2 border-[#0c929b] bg-white/70 px-3 py-2 font-mono text-site-meta font-semibold tracking-[0.16em] text-[#527084] shadow-[0_4px_18px_rgba(16,42,67,0.05)] sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0c929b] shadow-[0_0_10px_rgba(12,146,155,0.65)]" />
            {t.eyebrow}
          </div>

          <p className="mb-3 font-mono text-xs font-bold tracking-[0.22em] text-[#087e89] sm:text-sm">
            {isNotFound ? t.status404 : t.status500}
          </p>
          <h1 className="max-w-xl text-3xl font-bold leading-[1.12] tracking-[-0.035em] text-[#102a43] sm:text-4xl lg:text-[3.25rem]">
            {isNotFound ? t.notFoundTitle : t.serverTitle}
          </h1>
          <p className="mt-5 max-w-xl text-site-copy-lg leading-7 text-[#526b7c] sm:text-base">
            {isNotFound ? t.notFoundBody : t.serverBody}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/${locale}`}
              className="inline-flex min-h-11 items-center gap-2 bg-[#0a5c5c] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#087e89] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a5c5c] focus-visible:ring-offset-2"
            >
              {t.home}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {onRetry ? (
              <button
                type="button"
                onClick={onRetry}
                className="inline-flex min-h-11 items-center gap-2 border border-[#c8d9e2] bg-white/70 px-5 py-3 text-sm font-semibold text-[#31566d] transition-colors hover:border-[#0c929b] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a5c5c] focus-visible:ring-offset-2"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {t.retry}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => window.history.back()}
                className="inline-flex min-h-11 items-center gap-2 border border-[#c8d9e2] bg-white/70 px-5 py-3 text-sm font-semibold text-[#31566d] transition-colors hover:border-[#0c929b] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a5c5c] focus-visible:ring-offset-2"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {t.back}
              </button>
            )}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center"
        >
          <div className="absolute inset-[9%] border border-[#b8d2dd] bg-white/45 shadow-[0_28px_70px_rgba(16,42,67,0.09)]" />
          <div className="absolute inset-[15%] border border-dashed border-[#a9c7d2]" />
          <div className="absolute left-1/2 top-[9%] h-[82%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#7cbcc4]/70 to-transparent" />
          <div className="absolute left-[9%] top-1/2 h-px w-[82%] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#7cbcc4]/70 to-transparent" />
          <div className="absolute left-[18%] top-[18%] h-2 w-2 bg-[#0c929b] shadow-[0_0_12px_rgba(12,146,155,0.65)]" />
          <div className="absolute bottom-[18%] right-[18%] h-2 w-2 bg-[#ed9b43] shadow-[0_0_12px_rgba(237,155,67,0.45)]" />
          <div className="relative flex flex-col items-center">
            <span className="font-mono text-[clamp(5.5rem,18vw,9.5rem)] font-semibold leading-none tracking-[-0.09em] text-[#0b6370] drop-shadow-[0_12px_22px_rgba(11,99,112,0.12)]">
              {code}
            </span>
            <div className="mt-5 flex items-center gap-2 border-t border-[#b8d2dd] px-5 pt-3 font-mono text-site-meta font-semibold tracking-[0.2em] text-[#668193] sm:text-xs">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0c929b]" />
              {isNotFound ? "ROUTE_UNAVAILABLE" : "REQUEST_INTERRUPTED"}
            </div>
          </div>
          <span className="absolute right-[11%] top-[13%] font-mono text-site-meta tracking-widest text-[#8aa6b4]">
            ND / 01
          </span>
          <span className="absolute bottom-[12%] left-[11%] font-mono text-site-meta tracking-widest text-[#8aa6b4]">
            SYSTEM STATUS
          </span>
        </div>
      </section>
    </main>
  );
}
