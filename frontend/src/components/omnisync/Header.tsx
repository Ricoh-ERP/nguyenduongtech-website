"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, LogIn } from "lucide-react";
import {
  HomepageDesktopNavigation,
  HomepageMobileNavigation,
} from "./HomepageNavigation";

const PORTAL_URL = "https://ndsystem.neurosus.com/";

export default function Header({ locale = "vi" }: { locale?: string }) {
  const pathname = usePathname();
  const isHomepage = pathname === `/${locale}` || pathname === `/${locale}/`;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLocaleChange = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale;
    window.location.href = segments.join("/");
  };

  const loginLabel = locale === "vi" ? "Đăng nhập" : "Sign in";
  const loginClass =
    "font-header inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#0a5c5c] bg-[#0a5c5c] px-3 py-2 text-site-copy-sm font-bold uppercase tracking-wide text-white shadow-sm transition-colors hover:border-[#087e89] hover:bg-[#087e89] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0a5c5c] focus-visible:ring-offset-2";

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 h-20 border-b backdrop-blur-md transition-colors duration-300 ${
        isHomepage
          ? "border-[#dce7ed] bg-[#f7fafc]/95"
          : "border-white/10 bg-[#030c1b]/95"
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          aria-label="ND System home"
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/brand/nd-system-logo.png"
            alt="ND System"
            width={2172}
            height={724}
            sizes="(max-width: 640px) 126px, 142px"
            priority
            className="h-auto w-[126px] object-contain sm:w-[142px]"
          />
        </Link>

        <div className="hidden min-w-0 flex-1 justify-center lg:flex">
          <HomepageDesktopNavigation locale={locale} compact />
          <HomepageDesktopNavigation locale={locale} />
        </div>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <div
            className={`font-header flex items-center gap-2 rounded border px-2.5 py-1 text-xs font-bold ${
              isHomepage
                ? "border-[#d6e3eb] bg-white/70 text-[#536b7d]"
                : "border-white/10 bg-white/5 text-gray-400"
            }`}
            aria-label={locale === "vi" ? "Ngôn ngữ" : "Language"}
          >
            <Globe
              className={`h-3.5 w-3.5 ${
                isHomepage ? "text-[#718899]" : "text-gray-500"
              }`}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => handleLocaleChange("vi")}
              aria-current={locale === "vi" ? "true" : undefined}
              className={locale === "vi" ? "font-extrabold text-[#087e89]" : "hover:text-[#087e89]"}
            >
              VI
            </button>
            <span className={isHomepage ? "text-[#a9bac6]" : "text-gray-600"}>
              |
            </span>
            <button
              type="button"
              onClick={() => handleLocaleChange("en")}
              aria-current={locale === "en" ? "true" : undefined}
              className={locale === "en" ? "font-extrabold text-[#087e89]" : "hover:text-[#087e89]"}
            >
              EN
            </button>
          </div>

          {!isHomepage && (
            <Link
              href={`/${locale}#contact`}
              className="font-header whitespace-nowrap rounded-md border border-[#168eae] bg-gradient-to-r from-[#0c929b] to-[#168eae] px-3 py-2 text-site-copy-sm font-bold uppercase tracking-wide text-white shadow-sm transition hover:brightness-105"
            >
              {locale === "vi" ? "Liên hệ" : "Contact"}
            </Link>
          )}

          <a href={PORTAL_URL} className={loginClass}>
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            {loginLabel}
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <div
            className={`font-header flex items-center gap-1.5 rounded border px-1.5 py-1 text-site-copy-sm font-bold ${
              isHomepage
                ? "border-[#d6e3eb] bg-white/70 text-[#536b7d]"
                : "border-white/10 bg-white/5 text-gray-400"
            }`}
          >
            <button
              type="button"
              onClick={() => handleLocaleChange("vi")}
              aria-label="Tiếng Việt"
              aria-current={locale === "vi" ? "true" : undefined}
              className={locale === "vi" ? "font-extrabold text-[#087e89]" : "hover:text-[#087e89]"}
            >
              VI
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => handleLocaleChange("en")}
              aria-label="English"
              aria-current={locale === "en" ? "true" : undefined}
              className={locale === "en" ? "font-extrabold text-[#087e89]" : "hover:text-[#087e89]"}
            >
              EN
            </button>
          </div>

          <a
            href={PORTAL_URL}
            aria-label={loginLabel}
            className={`${loginClass} px-2 py-2 min-[380px]:px-2.5`}
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            <span className="hidden min-[380px]:inline">{loginLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className={`rounded p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087e89] ${
              isHomepage
                ? "text-[#39596f] hover:text-[#087e89]"
                : "text-gray-300 hover:text-white"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          className={`absolute left-0 right-0 top-20 z-40 flex max-h-[calc(100dvh-5rem)] flex-col gap-4 overflow-y-auto border-b px-4 py-5 shadow-xl lg:hidden ${
            isHomepage
              ? "border-[#dce7ed] bg-[#f7fafc]"
              : "border-white/10 bg-[#030c1b]"
          }`}
        >
          <HomepageMobileNavigation
            locale={locale}
            onNavigate={() => setMobileMenuOpen(false)}
          />

          {!isHomepage && (
            <Link
              href={`/${locale}#contact`}
              onClick={() => setMobileMenuOpen(false)}
              className="font-header rounded-md border border-[#168eae] bg-gradient-to-r from-[#0c929b] to-[#168eae] py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white transition hover:brightness-105"
            >
              {locale === "vi" ? "Liên hệ" : "Contact"}
            </Link>
          )}

          <a
            href={PORTAL_URL}
            className={`${loginClass} w-full py-3 text-xs`}
            onClick={() => setMobileMenuOpen(false)}
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            {loginLabel}
          </a>
        </div>
      )}
    </header>
  );
}
