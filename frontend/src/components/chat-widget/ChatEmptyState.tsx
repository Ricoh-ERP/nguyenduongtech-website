/**
 * ChatEmptyState
 *
 * Displayed when the conversation has no messages.
 * Branded welcome screen with quick-reply chips.
 */

"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChatQuickReplies } from "./ChatQuickReplies";
import type { AIChatConfig } from "@/src/types/strapi";

interface ChatEmptyStateProps {
  onQuickReply: (prompt: string) => void;
  aiChatConfig?: AIChatConfig | null;
}

export function ChatEmptyState({
  onQuickReply,
  aiChatConfig,
}: ChatEmptyStateProps) {
  const t = useTranslations("chat");

  return (
    <div className="flex flex-col items-center text-center px-4 pt-6 pb-2">
      {/* Clinic icon / avatar */}
      <div
        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 overflow-hidden relative ${
          aiChatConfig?.aiAvatar?.url
            ? "bg-transparent shadow-none"
            : "bg-gradient-to-br from-[#E8351A] to-[#a8220f] shadow-[0_4px_16px_rgba(232,53,26,0.25)]"
        }`}
      >
        {aiChatConfig?.aiAvatar?.url ? (
          <Image
            src={aiChatConfig.aiAvatar.url}
            alt={
              aiChatConfig.aiAvatar.alt || aiChatConfig.aiName || "AI Avatar"
            }
            fill
            sizes="64px"
            className="object-cover"
          />
        ) : (
          <svg
            className="w-8 h-8 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2" />
            <path d="M20 14h2" />
            <path d="M15 13v2" />
            <path d="M9 13v2" />
          </svg>
        )}
      </div>

      {/* Greeting / Welcome message */}
      {aiChatConfig?.welcomeMessage ? (
        <div className="text-sm text-gray-300 mb-5 max-w-[280px] leading-relaxed whitespace-pre-line">
          {aiChatConfig.welcomeMessage}
        </div>
      ) : (
        <>
          <h3 className="text-base font-semibold text-white mb-1">
            {t("welcome_title")}
          </h3>
          <p className="text-sm text-gray-400 mb-1 leading-snug">
            {t("welcome_subtitle")}
          </p>
          <p className="text-xs text-gray-500 mb-5 max-w-[250px] leading-relaxed">
            {t("welcome_body")}
          </p>
        </>
      )}

      {/* Quick replies */}
      <div className="w-full">
        <p className="text-xs text-gray-500 mb-2 text-left font-semibold font-mono uppercase tracking-wider">
          {t("common_questions_label")}
        </p>
        <ChatQuickReplies
          onSelect={onQuickReply}
          className="justify-start"
          customReplies={aiChatConfig?.commonQuestions}
        />
      </div>
    </div>
  );
}
