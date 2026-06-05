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
    { label: t("solutions_list.visionguard"), href: `/${locale}/solutions/visionguard` },
    { label: t("solutions_list.omniflow"), href: `/${locale}/solutions/omniflow` },
    { label: t("solutions_list.dentamind"), href: `/${locale}/solutions/dentamind` },
    { label: t("solutions_list.custom"), href: `/${locale}/solutions/custom` },
  ];

  // Switch locale helper
  const handleLocaleChange = (newLocale: string) => {
    const segments = pathname.split("/");
    segments[1] = newLocale; // Replace locale segment
    const newPath = segments.join("/");
    router.push(newPath);
  };

  const isActive = (href: string) => {
    if (href === `/${locale}`) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-white/95 backdrop-blur border-b border-gray-200 z-50 transition-smooth">
      <div className="max-w-6xl mx-auto h-full px-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <span className="text-xl font-black tracking-tighter text-[#E8351A] font-mono">
            OMNISYNC<span className="text-gray-900 font-sans font-light">.AI</span>
          </span>
          <span className="text-[9px] font-mono font-bold bg-gray-100 text-gray-500 border border-gray-200 px-1.5 py-0.5 rounded hidden sm:inline-block">
            NGUYỄN DƯƠNG SOLUTIONS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href={`/${locale}`}
            className={`text-sm font-bold transition-colors hover:text-[#E8351A] ${
              pathname === `/${locale}` ? "text-[#E8351A]" : "text-gray-700"
            }`}
          >
            {t("home")}
          </Link>

          <Link
            href={`/${locale}/about`}
            className={`text-sm font-bold transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/about`) ? "text-[#E8351A]" : "text-gray-700"
            }`}
          >
            {t("about")}
          </Link>

          {/* Solutions Dropdown */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onMouseEnter={() => setDropdownOpen(true)}
              className={`text-sm font-bold transition-colors hover:text-[#E8351A] flex items-center gap-1 ${
                pathname.includes("/solutions") ? "text-[#E8351A]" : "text-gray-700"
              }`}
            >
              <span>{t("solutions")}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            
            {dropdownOpen && (
              <div
                onMouseLeave={() => setDropdownOpen(false)}
                className="absolute top-full -left-4 w-56 bg-white border border-gray-200 rounded shadow-lg py-2 mt-2 animate-kf-menu-open"
              >
                {solutions.map((sol, idx) => (
                  <Link
                    key={idx}
                    href={sol.href}
                    onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#E8351A] transition-colors"
                  >
                    {sol.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href={`/${locale}/technology`}
            className={`text-sm font-bold transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/technology`) ? "text-[#E8351A]" : "text-gray-700"
            }`}
          >
            {t("technology")}
          </Link>

          <Link
            href={`/${locale}/case-studies`}
            className={`text-sm font-bold transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/case-studies`) ? "text-[#E8351A]" : "text-gray-700"
            }`}
          >
            {t("cases")}
          </Link>

          <Link
            href={`/${locale}/pricing`}
            className={`text-sm font-bold transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/pricing`) ? "text-[#E8351A]" : "text-gray-700"
            }`}
          >
            {t("pricing")}
          </Link>

          <Link
            href={`/${locale}/blog`}
            className={`text-sm font-bold transition-colors hover:text-[#E8351A] ${
              pathname.startsWith(`/${locale}/blog`) ? "text-[#E8351A]" : "text-gray-700"
            }`}
          >
            {t("blog")}
          </Link>
        </nav>

        {/* Right Section: Language switcher & CTA */}
        <div className="hidden md:flex items-center gap-4">
          {/* Language Switcher */}
          <div className="flex items-center gap-2 border border-gray-200 rounded px-2.5 py-1 text-xs font-bold font-mono text-gray-600 bg-gray-50">
            <Globe className="w-3.5 h-3.5 text-gray-400" />
            <button
              onClick={() => handleLocaleChange("vi")}
              className={`hover:text-[#E8351A] ${locale === "vi" ? "text-[#E8351A] font-extrabold" : ""}`}
            >
              VI
            </button>
            <span className="text-gray-300">|</span>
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
            className="bg-[#E8351A] hover:bg-[#C12711] text-white px-4 py-2 rounded font-bold text-xs transition-colors"
          >
            {t("contact")}
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Language Switcher Mobile */}
          <div className="flex items-center gap-2 border border-gray-200 rounded px-2 py-0.5 text-xs font-mono font-bold text-gray-600 bg-gray-50">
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
            className="text-gray-700 hover:text-[#E8351A] focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white border-b border-gray-200 py-6 px-4 flex flex-col gap-4 shadow-xl z-40 md:hidden animate-kf-menu-open">
          <Link
            href={`/${locale}`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-bold text-gray-700 hover:text-[#E8351A]"
          >
            {t("home")}
          </Link>
          <Link
            href={`/${locale}/about`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-bold text-gray-700 hover:text-[#E8351A]"
          >
            {t("about")}
          </Link>
          
          {/* Solutions sub items in mobile list */}
          <div className="pl-2 border-l-2 border-gray-100 flex flex-col gap-2.5">
            <span className="text-xs font-mono uppercase tracking-wider text-gray-400 font-semibold">
              {t("solutions")}
            </span>
            {solutions.map((sol, i) => (
              <Link
                key={i}
                href={sol.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-gray-600 hover:text-[#E8351A]"
              >
                {sol.label}
              </Link>
            ))}
          </div>

          <Link
            href={`/${locale}/technology`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-bold text-gray-700 hover:text-[#E8351A]"
          >
            {t("technology")}
          </Link>
          <Link
            href={`/${locale}/case-studies`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-bold text-gray-700 hover:text-[#E8351A]"
          >
            {t("cases")}
          </Link>
          <Link
            href={`/${locale}/pricing`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-bold text-gray-700 hover:text-[#E8351A]"
          >
            {t("pricing")}
          </Link>
          <Link
            href={`/${locale}/blog`}
            onClick={() => setMobileMenuOpen(false)}
            className="font-bold text-gray-700 hover:text-[#E8351A]"
          >
            {t("blog")}
          </Link>

          <Link
            href={`/${locale}/contact`}
            onClick={() => setMobileMenuOpen(false)}
            className="bg-[#E8351A] hover:bg-[#C12711] text-white text-center py-2.5 rounded font-bold text-sm transition-colors mt-2"
          >
            {t("contact")}
          </Link>
        </div>
      )}
    </header>
  );
}
