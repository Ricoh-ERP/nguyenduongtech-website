/**
 * useChatMessageSender — Hook
 *
 * Handles sending a message via the chatSocketService.
 * Manages optimistic UI updates and guards against duplicate sends.
 */

"use client";

import { useRef } from "react";
import { chatSocketService } from "@/src/services/chatSocketService";
import type { ChatMessage } from "./useChatSocket";

const DENTAL_CHAT_AVAILABLE_FILES = [
  "file-1779272882130-p8c0tfhh2",
  "file-1779272916328-ss4p7hkt0",
  "file-1779272955902-tbq7xlgfk",
  "file-1779272977185-uhytc6dr0",
  "file-1779273001226-t8pp8j6w0",
  "file-1779273029669-y5y01q6oy",
  "file-1779273066143-upx3zxwuu",
  "file-1779273079360-cimjzxb2k",
  "file-1779273103996-iwg684qkf",
  "file-1779273128051-dn2cjtjb2",
];

interface UseChatMessageSenderOptions {
  onMessageAdd: (message: ChatMessage) => void;
  onLoadingChange: (loading: boolean) => void;
  sessionId: string;
}

interface UseChatMessageSenderReturn {
  sendMessage: (
    text: string,
    images?: { url: string; base64: string }[],
  ) => Promise<boolean>;
  isSendingRef: React.MutableRefObject<boolean>;
}

export function useChatMessageSender({
  onMessageAdd,
  onLoadingChange,
  sessionId,
}: UseChatMessageSenderOptions): UseChatMessageSenderReturn {
  const isSendingRef = useRef(false);

  const sendMessage = async (
    text: string,
    images?: { url: string; base64: string }[],
  ): Promise<boolean> => {
    const trimmed = text.trim();
    if (!trimmed && (!images || images.length === 0)) return false;

    // Guard against duplicate sends
    if (isSendingRef.current) return false;
    isSendingRef.current = true;

    // 1. Optimistic UI: show the user's message immediately
    onMessageAdd({
      role: "user",
      content: trimmed,
      id: `user-${Date.now()}`,
      images: images?.map((img) => img.url),
    });
    onLoadingChange(true);

    // 2. Send over WebSocket
    try {
      chatSocketService.execute({
        version: "v1.0",
        query: trimmed,
        session_id: sessionId,
        user_id: sessionId,
        channel_id: "dental_website",
        available_files: DENTAL_CHAT_AVAILABLE_FILES,
        llm_model: "neura-2.0-flash",
        images: images?.map((img) => img.base64),
      });
      return true;
    } catch (error) {
      console.error("[useChatMessageSender] Send failed:", error);
      onLoadingChange(false);
      isSendingRef.current = false;

      onMessageAdd({
        role: "error",
        content: "Failed to send message. Please try again.",
        id: `err-send-${Date.now()}`,
      });

      return false;
    }
  };

  return { sendMessage, isSendingRef };
}
