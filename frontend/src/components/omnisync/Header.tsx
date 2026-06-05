"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Menu, X, ChevronDown, Globe } from "lucide-react";

export default function Header({ locale = "vi" }: { locale?: string }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  // Nav items list
  const navItems = [
    { label: t("home"), href: `/${locale}` },
    { label: t("about"), href: `/${locale}/about` },
    { label: t("technology"), href: `/${locale}/technology` },
    { label: t("cases"), href: `/${locale}/case-studies` },
    { label: t("pricing"), href: `/${locale}/pricing` },
    { label: t("blog"), href: `/${locale}/blog` },
  ];

  const solutions = [
    {
      label: t("solutions_list.visionguard"),
      href: `/${locale}/solutions/visionguard`,
    },
    {
      label: t("solutions_list.omniflow"),
      href: `/${locale}/solutions/omniflow`,
    },
    {
      label: t("solutions_list.dentamind"),
      href: `/${locale}/solutions/dentamind`,
    },
    { label: t("solutions_list.custom"), href: `/${locale}/solutions/custom` },
  ];

  // Switch locale helper
  const handleLocaleChange = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale; // Replace locale segment
    const newPath = segments.join("/");
    window.location.href = newPath;
  };

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-[#0D0D0D]/80 backdrop-blur-md border-b border-white/10 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="flex items-center gap-1.5 shrink-0"
        >
          <span className="text-lg font-black tracking-tight text-[#E8351A] font-sans whitespace-nowrap">
            {t("logo_title")}
            <span className="text-white font-sans font-light ml-1">
              {t("logo_subtitle")}
            </span>
          </span>
        </Link>

        {/* Full Desktop Navigation (>= 1280px) */}
        <nav className="hidden xl:flex items-center gap-4 xl:gap-5 ml-6">
          <Link
            href={`/${locale}`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname === `/${locale}` ? "text-[#E8351A]" : "text-gray-300"
            }`}
          >
            {t("home")}
          </Link>

          <Link
            href={`/${locale}/about`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/about`)
                ? "text-[#E8351A]"
                : "text-gray-300"
            }`}
          >
            {t("about")}
          </Link>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] flex items-center gap-1 ${
                pathname.includes("/solutions")
                  ? "text-[#E8351A]"
                  : "text-gray-300"
              }`}
            >
              <span>{t("solutions")}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {dropdownOpen && (
              <div
                onMouseLeave={() => setDropdownOpen(false)}
                className="absolute top-full -left-4 w-56 bg-[#121212] border border-white/10 rounded-sm shadow-xl py-2 mt-2 animate-kf-menu-open z-50"
              >
                {solutions.map((sol, idx) => (
                  <Link
                    key={idx}
                    href={sol.href}
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#E8351A]/10 hover:text-[#E8351A] transition-colors"
                  >
                    {sol.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={`/${locale}/technology`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/technology`)
                ? "text-[#E8351A]"
                : "text-gray-300"
            }`}
          >
            {t("technology")}
          </Link>

          <Link
            href={`/${locale}/case-studies`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/case-studies`)
                ? "text-[#E8351A]"
                : "text-gray-300"
            }`}
          >
            {t("cases")}
          </Link>

          <Link
            href={`/${locale}/pricing`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/pricing`)
                ? "text-[#E8351A]"
                : "text-gray-300"
            }`}
          >
            {t("pricing")}
          </Link>

          <Link
            href={`/${locale}/blog`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/blog`)
                ? "text-[#E8351A]"
                : "text-gray-300"
            }`}
          >
            {t("blog")}
          </Link>
        </nav>

        {/* Compact Desktop Navigation (1024px to 1279px) */}
        <nav className="hidden lg:flex xl:hidden items-center gap-3 lg:gap-4 ml-4">
          <Link
            href={`/${locale}`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname === `/${locale}` ? "text-[#E8351A]" : "text-gray-300"
            }`}
          >
            {t("home")}
          </Link>

          <Link
            href={`/${locale}/about`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/about`)
                ? "text-[#E8351A]"
                : "text-gray-300"
            }`}
          >
            {t("about")}
          </Link>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] flex items-center gap-1 ${
                pathname.includes("/solutions")
                  ? "text-[#E8351A]"
                  : "text-gray-300"
              }`}
            >
              <span>{t("solutions")}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {dropdownOpen && (
              <div
                onMouseLeave={() => setDropdownOpen(false)}
                className="absolute top-full -left-4 w-56 bg-[#121212] border border-white/10 rounded-sm shadow-xl py-2 mt-2 animate-kf-menu-open z-50"
              >
                {solutions.map((sol, idx) => (
                  <Link
                    key={idx}
                    href={sol.href}
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-300 hover:bg-[#E8351A]/10 hover:text-[#E8351A] transition-colors"
                  >
                    {sol.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={`/${locale}/technology`}
            className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/technology`)
                ? "text-[#E8351A]"
                : "text-gray-300"
            }`}
          >
            {t("technology")}
          </Link>

          {/* "More" / "Xem thêm" Dropdown */}
          <div className="relative">
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              onMouseEnter={() => setMoreOpen(true)}
              className={`text-sm font-extrabold tracking-tight whitespace-nowrap transition-colors hover:text-[#E8351A] flex items-center gap-1 ${
                pathname.includes("/case-studies") ||
                pathname.includes("/pricing") ||
                pathname.includes("/blog")
                  ? "text-[#E8351A]"
                  : "text-gray-300"
              }`}
            >
              <span>{t("more")}</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {moreOpen && (
              <div
                onMouseLeave={() => setMoreOpen(false)}
                className="absolute top-full -left-4 w-56 bg-[#121212] border border-white/10 rounded-sm shadow-xl py-2 mt-2 animate-kf-menu-open z-50"
              >
                <Link
                  href={`/${locale}/case-studies`}
                  onClick={() => setMoreOpen(false)}
                  className={`block px-4 py-2 text-sm transition-colors ${
                    pathname.startsWith(`/${locale}/case-studies`)
                      ? "text-[#E8351A] bg-[#E8351A]/10"
                      : "text-gray-300 hover:bg-[#E8351A]/10 hover:text-[#E8351A]"
                  }`}
                >
                  {t("cases")}
                </Link>
                <Link
                  href={`/${locale}/pricing`}
                  onClick={() => setMoreOpen(false)}
                  className={`block px-4 py-2 text-sm transition-colors ${
                    pathname.startsWith(`/${locale}/pricing`)
                      ? "text-[#E8351A] bg-[#E8351A]/10"
                      : "text-gray-300 hover:bg-[#E8351A]/10 hover:text-[#E8351A]"
                  }`}
                >
                  {t("pricing")}
                </Link>
                <Link
                  href={`/${locale}/blog`}
                  onClick={() => setMoreOpen(false)}
                  className={`block px-4 py-2 text-sm transition-colors ${
                    pathname.startsWith(`/${locale}/blog`)
                      ? "text-[#E8351A] bg-[#E8351A]/10"
                      : "text-gray-300 hover:bg-[#E8351A]/10 hover:text-[#E8351A]"
                  }`}
                >
                  {t("blog")}
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Right Section: Language switcher & CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          {/* Language Switcher */}
          <div className="flex items-center gap-2 border border-white/10 rounded-sm px-2.5 py-1 text-xs font-bold font-mono text-gray-400 bg-white/5">
            <Globe className="w-3.5 h-3.5 text-gray-500" />
            <button
              onClick={() => handleLocaleChange("vi")}
              className={`hover:text-[#E8351A] ${locale === "vi" ? "text-[#E8351A] font-extrabold" : ""}`}
            >
              VI
            </button>
            <span className="text-gray-600">|</span>
            <button
              onClick={() => handleLocaleChange("en")}
              className={`hover:text-[#E8351A] ${locale === "en" ? "text-[#E8351A] font-extrabold" : ""}`}
            >
              EN
            </button>
          </div>

          {/* CTA Button */}
          <Link
            href={`/${locale}/contact`}
            className="bg-[#E8351A] hover:bg-[#C12711] text-white px-4 py-2 rounded-sm font-extrabold text-xs transition-colors shadow-lg shadow-red-500/10 border border-[#E8351A] hover:border-transparent whitespace-nowrap"
          >
            {t("contact")}
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          {/* Language Switcher Mobile */}
          <div className="flex items-center gap-2 border border-white/10 rounded-sm px-2 py-0.5 text-xs font-mono font-bold text-gray-400 bg-white/5">
            <button
              onClick={() => handleLocaleChange("vi")}
              className={`${locale === "vi" ? "text-[#E8351A]" : ""}`}
            >
              VI
            </button>
            <span>|</span>
            <button
              onClick={() => handleLocaleChange("en")}
              className={`${locale === "en" ? "text-[#E8351A]" : ""}`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-300 hover:text-white focus:outline-none"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-[#0D0D0D] border-b border-white/10 py-6 px-4 flex flex-col gap-4 shadow-xl z-40 lg:hidden animate-kf-menu-open">
          <Link
            href={`/${locale}`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-extrabold text-gray-300 hover:text-[#E8351A]"
          >
            {t("home")}
          </Link>
          <Link
            href={`/${locale}/about`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-extrabold text-gray-300 hover:text-[#E8351A]"
          >
            {t("about")}
          </Link>

          {/* Solutions sub items in mobile list */}
          <div className="pl-2 border-l-2 border-white/10 flex flex-col gap-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-gray-500 font-bold">
              {t("solutions")}
            </span>
            {solutions.map((sol, i) => (
              <Link
                key={i}
                href={sol.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold text-gray-400 hover:text-[#E8351A]"
              >
                {sol.label}
              </Link>
            ))}
          </div>

          <Link
            href={`/${locale}/technology`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-extrabold text-gray-300 hover:text-[#E8351A]"
          >
            {t("technology")}
          </Link>
          <Link
            href={`/${locale}/case-studies`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-extrabold text-gray-300 hover:text-[#E8351A]"
          >
            {t("cases")}
          </Link>
          <Link
            href={`/${locale}/pricing`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-extrabold text-gray-300 hover:text-[#E8351A]"
          >
            {t("pricing")}
          </Link>
          <Link
            href={`/${locale}/blog`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-extrabold text-gray-300 hover:text-[#E8351A]"
          >
            {t("blog")}
          </Link>

          <Link
            href={`/${locale}/contact`}
            onClick={() => setMobileMenuOpen(false)}
            className="bg-[#E8351A] hover:bg-[#C12711] text-white text-center py-2.5 rounded-sm font-extrabold text-sm transition-colors mt-2 border border-[#E8351A]"
          >
            {t("contact")}
          </Link>
        </div>
      )}
    </header>
  );
}
