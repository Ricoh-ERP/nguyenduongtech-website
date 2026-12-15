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
import { AssistantRobotIcon } from "@/src/components/icons/FloatingActionIcons";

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
  const assistantAccent = lightTheme ? "bg-[#625DE1]" : "bg-[#E8351A]";

  return (
    <div className="relative">
      {/* Pulse ring — only when closed and not having a custom avatar */}
      {!isOpen && !hasAvatar && (
        <>
          <span className={`absolute inset-0 rounded-full ${assistantAccent} animate-ping opacity-25 pointer-events-none`} />
          <span className={`absolute inset-[-4px] rounded-full ${assistantAccent} animate-ping opacity-10 pointer-events-none [animation-delay:0.4s]`} />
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
              ? "bg-[#4C46C9] border border-white/40 shadow-[0_8px_22px_rgba(76,70,201,0.34)]"
              : "bg-[#121212] border border-white/10 shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
            : hasAvatar
              ? lightTheme
                ? "bg-white border-2 border-[#B8B5FF] shadow-[0_8px_24px_rgba(76,70,201,0.22)]"
                : "bg-transparent border-0 shadow-none"
              : lightTheme
                ? "bg-gradient-to-br from-[#6D69EF] via-[#5653D5] to-[#167D91] shadow-[0_9px_25px_rgba(80,78,202,0.34)] hover:shadow-[0_13px_32px_rgba(80,78,202,0.44)]"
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
              <AssistantRobotIcon className="h-7 w-7 sm:h-8 sm:w-8 drop-shadow-[0_1px_1px_rgba(15,23,42,0.12)]" />
            </span>
          )}
        </span>
      </button>

      {/* Unread badge */}
      {unreadCount > 0 && !isOpen && (
        <span
          className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-rose-500 text-white text-site-meta font-bold rounded-full flex items-center justify-center px-1 leading-none shadow"
          aria-label={`${unreadCount} new message${unreadCount !== 1 ? "s" : ""}`}
        >
          {unreadCount > 9 ? "9+" : unreadCount}
        </span>
      )}
    </div>
  );
}
