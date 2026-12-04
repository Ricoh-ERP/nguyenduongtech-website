/**
 * ChatLauncherButton
 *
 * The floating action button that opens/closes the chat panel.
 * Positioned to integrate with the existing floating contact icon stack.
 *
 * Visual style:
 * - Primary dental blue gradient background
 * - Tooth icon with subtle pulse ring when closed
 * - Smooth open/close icon morph
 * - Unread badge (optional)
 */

"use client";

import Image from "next/image";
import { cn } from "@/src/lib/utils";
import type { AIChatConfig } from "@/src/types/strapi";

interface ChatLauncherButtonProps {
  isOpen: boolean;
  onClick: () => void;
  unreadCount?: number;
  aiChatConfig?: AIChatConfig | null;
  lightTheme?: boolean;
}

export function ChatLauncherButton({
  isOpen,
  onClick,
  unreadCount = 0,
  aiChatConfig,
  lightTheme = false,
}: ChatLauncherButtonProps) {
  const hasAvatar = !!aiChatConfig?.aiAvatar?.url;

  return (
    <div className="relative">
      {/* Pulse ring — only when closed and not having a custom avatar */}
      {!isOpen && !hasAvatar && (
        <>
          <span className={`absolute inset-0 rounded-full ${lightTheme ? "bg-[#168eae]" : "bg-[#E8351A]"} animate-ping opacity-25 pointer-events-none`} />
          <span className={`absolute inset-[-4px] rounded-full ${lightTheme ? "bg-[#168eae]" : "bg-[#E8351A]"} animate-ping opacity-10 pointer-events-none [animation-delay:0.4s]`} />
        </>
      )}

      <button
        onClick={onClick}
        aria-label={isOpen ? "Close chat" : "Open OMNISYNC AI Assistant"}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className={cn(
          "relative h-11 w-11 rounded-full flex items-center justify-center overflow-hidden sm:h-14 sm:w-14",
          "transition-all duration-300 ease-out",
          "hover:scale-110 active:scale-95",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
          isOpen
            ? lightTheme
              ? "bg-[#087e89] border border-white/30 shadow-[0_8px_20px_rgba(8,126,137,0.3)]"
              : "bg-[#121212] border border-white/10 shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
            : hasAvatar
              ? "bg-transparent border-0 shadow-none"
              : lightTheme
                ? "bg-gradient-to-br from-[#168eae] to-[#087e89] shadow-[0_8px_24px_rgba(22,142,174,0.25)] hover:shadow-[0_12px_32px_rgba(22,142,174,0.38)]"
                : "bg-gradient-to-br from-[#E8351A] to-[#a8220f] shadow-[0_8px_24px_rgba(232,53,26,0.35)] hover:shadow-[0_12px_32px_rgba(232,53,26,0.55)]",
        )}
      >
        {/* Icon — morphs between robot/avatar and X */}
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-200",
            isOpen ? "opacity-100 rotate-0" : "opacity-0 rotate-90",
          )}
          aria-hidden="true"
        >
          {/* Close X */}
          <svg
            className="w-5 h-5 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </span>

        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center transition-all duration-200 w-full h-full",
            isOpen ? "opacity-0 -rotate-90" : "opacity-100 rotate-0",
          )}
          aria-hidden="true"
        >
          {hasAvatar ? (
            <Image
              src={aiChatConfig.aiAvatar!.url}
              alt={
                aiChatConfig.aiAvatar!.alt ||
                aiChatConfig.aiName ||
                "AI Assistant"
              }
              fill
              sizes="(max-width: 639px) 44px, 56px"
              className="object-cover rounded-full"
            />
          ) : (
            /* Chat / robot icon */
            <span className="flex items-center justify-center w-full h-full">
              <svg
                className="w-7 h-7 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 8V4H8" />
                <rect width="16" height="12" x="4" y="8" rx="2" />
                <path d="M2 14h2" />
                <path d="M20 14h2" />
                <path d="M15 13v2" />
                <path d="M9 13v2" />
              </svg>
            </span>
          )}
        </span>
      </button>

      {/* Unread badge */}
      {unreadCount > 0 && !isOpen && (
        <span
          className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 leading-none shadow"
          aria-label={`${unreadCount} new message${unreadCount !== 1 ? "s" : ""}`}
        >
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </div>
  );
}
