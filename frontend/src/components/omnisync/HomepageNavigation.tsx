"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  BrainCircuit,
  Boxes,
  ChevronDown,
  Code2,
  Cpu,
  Handshake,
  Layers,
  LayoutGrid,
  Printer,
  type LucideIcon,
} from "lucide-react";

interface HomepageNavigationProps {
  locale: string;
  compact?: boolean;
  onNavigate?: () => void;
}

interface MenuOption {
  id: string;
  vi: string;
  en: string;
  detail?: string;
  detailEn?: string;
  icon: LucideIcon;
}

const factoryOptions: MenuOption[] = [
  {
    id: "sfactory",
    vi: "Giải pháp Sfactory",
    en: "Sfactory Suite",
    detail: "APS • MES • WMS • QMS • AES",
    detailEn: "APS • MES • WMS • QMS • AES",
    icon: Cpu,
  },
  {
    id: "traceprint",
    vi: "TracePrint & Edge Printing",
    en: "TracePrint & Edge Printing",
    detail: "Mã hóa • In tem • Khắc DPM • RFID",
    detailEn: "Identify • Label • DPM • RFID",
    icon: Printer,
  },
  {
    id: "nd-smart-station",
    vi: "Smart Workstation Line",
    en: "Smart Workstation Line",
    detail: "Test • Binding • AI Vision • Bảo hành",
    detailEn: "Test • Binding • AI Vision • Warranty",
    icon: LayoutGrid,
  },
];

const moreOptions: MenuOption[] = [
  { id: "custom-software", vi: "ND-Build Studio", en: "ND-Build Studio", detail: "AI-Native · Phát triển theo yêu cầu", detailEn: "AI-native · Custom development", icon: Code2 },
  { id: "thiet-bi-co-loi", vi: "Hệ sinh thái thiết bị", en: "Equipment Ecosystem", icon: Boxes },
  { id: "doi-tac", vi: "Đối tác", en: "Partners", icon: Handshake },
  { id: "why-choose-us", vi: "Năng lực", en: "Capabilities", icon: BadgeCheck },
];

const aiOptions: MenuOption[] = [
  { id: "nd-ai-solutions", vi: "AI tùy biến theo nghiệp vụ", en: "Custom AI Solutions", detail: "Vision · Agent · LLM", detailEn: "Vision · Agent · LLM", icon: BrainCircuit },
];

function DropdownOptions({
  options,
  locale,
  onNavigate,
  compact = false,
}: {
  options: MenuOption[];
  locale: string;
  onNavigate?: () => void;
  compact?: boolean;
}) {
  const isEnglish = locale.startsWith("en");

  return (
    <div className={compact ? "flex flex-col gap-1 pl-4 pt-2" : "w-72 border border-[#d6e3eb] bg-white py-1 shadow-xl shadow-[#183b55]/15"}>
      {options.map(({ id, vi, en, detail, detailEn, icon: Icon }, index) => (
        <Link
          key={id}
          href={`/${locale}#${id}`}
          onClick={onNavigate}
          className={`flex items-center gap-3 px-4 py-2.5 text-[#405d70] transition-colors hover:bg-[#eaf5f6] hover:text-[#087e89] ${!compact && index ? "border-t border-[#e8eef2]" : ""}`}
        >
          <Icon className="h-4 w-4 shrink-0 text-[#087e89]" aria-hidden="true" />
          <span className="min-w-0">
          <span className={`font-header block font-bold leading-snug ${compact ? "text-site-copy" : "text-sm"}`}>{isEnglish ? en : vi}</span>
            {detail && <span className={`mt-0.5 block font-medium text-[#718899] ${compact ? "text-site-meta" : "text-site-meta lg:text-site-meta"}`}>{isEnglish ? detailEn ?? detail : detail}</span>}
          </span>
        </Link>
      ))}
    </div>
  );
}

function DesktopDropdown({
  id,
  label,
  icon: Icon,
  options,
  locale,
  open,
  onToggle,
  onOpen,
  onClose,
}: {
  id: string;
  label: string;
  icon: LucideIcon;
  options: MenuOption[];
  locale: string;
  open: boolean;
  onToggle: () => void;
  onOpen: () => void;
  onClose: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dismissedRef = useRef(false);
  const hoverOpenedRef = useRef(false);

  const cancelClose = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimerRef.current = setTimeout(() => {
      const container = containerRef.current;
      const focusIsInside = container?.contains(document.activeElement) ?? false;
      const pointerIsInside = container?.matches(":hover") ?? false;
      if (!focusIsInside && !pointerIsInside) onClose();
      closeTimerRef.current = null;
    }, 180);
  };

  useEffect(() => cancelClose, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        dismissedRef.current = false;
        cancelClose();
        hoverOpenedRef.current = !open;
        onOpen();
      }}
      onPointerLeave={() => {
        hoverOpenedRef.current = false;
        scheduleClose();
      }}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
        dismissedRef.current = false;
        scheduleClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          dismissedRef.current = true;
          cancelClose();
          onClose();
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-menu`}
        onClick={(event) => {
          // Pointer entry already opened the menu. Keep it open on that first
          // click; subsequent clicks still toggle it, and keyboard activation
          // always follows the explicit button state.
          if (event.detail > 0 && open && hoverOpenedRef.current) {
            hoverOpenedRef.current = false;
            return;
          }
          hoverOpenedRef.current = false;
          onToggle();
        }}
        className="font-header flex items-center gap-1 whitespace-nowrap text-site-nav font-bold uppercase tracking-tight text-[#405d70] transition-colors hover:text-[#087e89]"
      >
        <Icon className="h-3.5 w-3.5 text-[#087e89]" aria-hidden="true" />
        <span>{label}</span>
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <div
        id={`${id}-menu`}
        hidden={!open}
        className="absolute left-0 top-full z-50 pt-3"
      >
        <DropdownOptions options={options} locale={locale} onNavigate={onClose} />
      </div>
    </div>
  );
}

export function HomepageDesktopNavigation({ locale, compact = false }: HomepageNavigationProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const isEnglish = locale.startsWith("en");
  const moreLabel = isEnglish ? "More" : "Xem thêm";

  const linkClass = "font-header whitespace-nowrap text-site-nav font-bold uppercase tracking-tight text-[#405d70] transition-colors hover:text-[#087e89]";

  return (
    <nav
      aria-label={isEnglish ? "Homepage sections" : "Mục trên trang chủ"}
      className={`font-header hidden items-center gap-3 ml-3 ${compact ? "lg:flex xl:hidden" : "xl:flex"}`}
    >
      <Link className={linkClass} href={`/${locale}#gioi-thieu`}>
        {isEnglish ? "About" : "Giới thiệu"}
      </Link>
      <Link className={linkClass} href={`/${locale}#software`}>
        {isEnglish ? "Software" : "Phần mềm"}
      </Link>
      <DesktopDropdown
        id={`factory-solutions-${compact ? "compact" : "wide"}`}
        label={isEnglish ? "Smart Factory" : "Giải pháp nhà máy"}
        icon={Layers}
        options={factoryOptions}
        locale={locale}
        open={openMenu === "factory"}
        onToggle={() => setOpenMenu(openMenu === "factory" ? null : "factory")}
        onOpen={() => setOpenMenu("factory")}
        onClose={() => setOpenMenu((current) => current === "factory" ? null : current)}
      />
      <DesktopDropdown
        id={`ai-solutions-${compact ? "compact" : "wide"}`}
        label={isEnglish ? "AI Solutions" : "Giải pháp AI"}
        icon={BrainCircuit}
        options={aiOptions}
        locale={locale}
        open={openMenu === "ai"}
        onToggle={() => setOpenMenu(openMenu === "ai" ? null : "ai")}
        onOpen={() => setOpenMenu("ai")}
        onClose={() => setOpenMenu((current) => current === "ai" ? null : current)}
      />
      <DesktopDropdown
        id={`more-home-sections-${compact ? "compact" : "wide"}`}
        label={moreLabel}
        icon={Boxes}
        options={moreOptions}
        locale={locale}
        open={openMenu === "more"}
        onToggle={() => setOpenMenu(openMenu === "more" ? null : "more")}
        onOpen={() => setOpenMenu("more")}
        onClose={() => setOpenMenu((current) => current === "more" ? null : current)}
      />
    </nav>
  );
}

export function HomepageMobileNavigation({ locale, onNavigate }: HomepageNavigationProps) {
  const isEnglish = locale.startsWith("en");
  const linkClass = "font-header block py-2 text-sm font-medium text-[#39596f] transition-colors hover:text-[#087e89]";

  return (
    <div className="font-header flex flex-col divide-y divide-[#e4edf1]">
      <Link href={`/${locale}#gioi-thieu`} onClick={onNavigate} className={linkClass}>
        {isEnglish ? "About" : "Giới thiệu"}
      </Link>
      <Link href={`/${locale}#software`} onClick={onNavigate} className={linkClass}>
        {isEnglish ? "Software solutions" : "Giải pháp phần mềm"}
      </Link>
      <details className="group py-2">
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-sm font-semibold text-[#087e89] [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2"><Layers className="h-4 w-4" aria-hidden="true" />{isEnglish ? "Smart Factory Solutions" : "Giải pháp nhà máy thông minh"}</span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <DropdownOptions options={factoryOptions} locale={locale} onNavigate={onNavigate} compact />
      </details>
      <details className="group py-2">
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-sm font-semibold text-[#087e89] [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2"><BrainCircuit className="h-4 w-4" aria-hidden="true" />{isEnglish ? "AI Solutions" : "Giải pháp AI"}</span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <DropdownOptions options={aiOptions} locale={locale} onNavigate={onNavigate} compact />
      </details>
      <details className="group py-2">
        <summary className="flex cursor-pointer list-none items-center justify-between py-1 text-sm font-medium text-[#39596f] [&::-webkit-details-marker]:hidden">
          <span>{isEnglish ? "More" : "Xem thêm"}</span>
          <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <DropdownOptions options={moreOptions} locale={locale} onNavigate={onNavigate} compact />
      </details>
    </div>
  );
}
