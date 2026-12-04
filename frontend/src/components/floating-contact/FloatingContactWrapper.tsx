/**
 * Floating Contact Wrapper Component
 *
 * Always-visible contact system with continuous "living UI" animations
 * Now fetches contact methods from CMS API
 */

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FloatingButtonItem } from "./FloatingButtonItem";
import { ScrollTopButton } from "./ScrollTopButton";
import type { ContactMethod, AIChatConfig } from "@/src/types/strapi";
import { MotionDiv } from "@/src/components/ui/MotionDiv";
import { ChatWidget } from "@/src/components/chat-widget";

interface FloatingContactWrapperProps {
  contactMethods: ContactMethod[];
  aiChatConfig?: AIChatConfig | null;
}

export function FloatingContactWrapper({
  contactMethods,
  aiChatConfig,
}: FloatingContactWrapperProps) {
  const pathname = usePathname();
  const isHomepage = /^\/(vi|en)\/?$/.test(pathname);
  const visibleContactMethods = contactMethods.filter(
    (item) => item.type !== "zalo",
  );

  useEffect(() => {}, [contactMethods]);

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed right-3 bottom-3 z-50 flex flex-col items-end gap-1.5 sm:right-6 sm:bottom-6 sm:gap-3"
    >
      {/* Contact Buttons */}
      <div className="flex flex-col items-end gap-1.5 sm:gap-3">
        {visibleContactMethods.map((item, index) => (
          <FloatingButtonItem key={item.type} item={item} index={index} lightTheme={isHomepage} />
        ))}
      </div>

      {/* Primary AI Dental Assistant Chat */}
      <ChatWidget aiChatConfig={aiChatConfig} initiallyOpen={!isHomepage} lightTheme={isHomepage} />

      {/* Scroll to Top Button */}
      <ScrollTopButton label="Back to top" index={visibleContactMethods.length} />
    </MotionDiv>
  );
}

// Responsive adjustments for mobile
export function FloatingContactWrapperMobile({
  contactMethods,
  aiChatConfig,
}: FloatingContactWrapperProps) {
  return (
    <div className="md:hidden">
      <style jsx>{`
        .floating-contact-mobile .w-14 {
          width: 3rem; /* 48px */
        }
        .floating-contact-mobile .h-14 {
          height: 3rem; /* 48px */
        }
        .floating-contact-mobile .gap-3 {
          gap: 0.5rem; /* 8px */
        }
        .floating-contact-mobile .right-6 {
          right: 1rem; /* 16px */
        }
        .floating-contact-mobile .bottom-6 {
          bottom: 1rem; /* 16px */
        }
      `}</style>
      <div className="floating-contact-mobile">
        <FloatingContactWrapper
          contactMethods={contactMethods}
          aiChatConfig={aiChatConfig}
        />
      </div>
    </div>
  );
}
