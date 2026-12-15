/**
 * Floating Button Item Component
 *
 * 2026 Trendy Style with Priority Attention Hierarchy:
 * - Phone (Primary): Strong attention with ringing effect + expanding rings
 * - Facebook/Zalo (Secondary): Soft floating + subtle pulse
 * - Always-colored icons (not gray)
 * - Flying stars on hover
 */

"use client";

import { motion, type Transition } from "framer-motion";
import { useState } from "react";
import type { ContactMethod } from "@/src/types/strapi";
import { Tooltip } from "@/src/components/ui/Tooltip";
import { DynamicContactIcon, ZaloIcon } from "@/src/components/icons/ContactIcons";
import { MessageSquare } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { FloatingEmailIcon, FloatingPhoneIcon } from "@/src/components/icons/FloatingActionIcons";
import {
  useInteractionStates,
  getStaggeredDelay,
} from "@/src/hooks/useAttentionAnimations";
import { FlyingStars, ExpandingRings } from "./animations";
import { useMobileAnimation } from "@/src/hooks/useMobileAnimation";
import { MotionDiv } from "@/src/components/ui/MotionDiv";

interface FloatingButtonItemProps {
  item: ContactMethod;
  index: number;
  lightTheme?: boolean;
}

// Drop shadow filters matching actual icon colors from images
const dropShadowFilters: Record<string, string> = {
  blue: "drop-shadow(0 0 30px rgba(59,130,246,0.6))", // Blue glow (phone, facebook)
  green: "drop-shadow(0 0 30px rgba(34,197,94,0.6))", // Green glow (whatsapp)
  gradient: "drop-shadow(0 0 30px rgba(236,72,153,0.6))", // Pink/gradient glow (instagram)
};

export function FloatingButtonItem({ item, index, lightTheme = false }: FloatingButtonItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showStars, setShowStars] = useState(false);
  const { handlers } = useInteractionStates();

  // Priority detection
  const isPhonePrimary = item.type === "phone";
  const isEmail = item.type === "email";
  const hasSemanticIcon = ["phone", "zalo", "email"].includes(item.type);
  const isSecondary =
    item.type === "facebook" ||
    item.type === "zalo" ||
    item.type === "whatsapp" ||
    item.type === "instagram";

  // Staggered delay for natural rhythm
  const animationDelay = getStaggeredDelay(index);
  const attentionColor = lightTheme ? "green" : item.color || "blue";

  const semanticButtonClass = lightTheme
    ? isPhonePrimary
      ? "bg-gradient-to-br from-[#15A87C] to-[#08796F] shadow-[0_9px_22px_rgba(8,121,111,0.28)]"
      : isEmail
        ? "bg-gradient-to-br from-[#F1A849] to-[#D16B29] shadow-[0_9px_22px_rgba(209,107,41,0.24)]"
        : "bg-gradient-to-br from-[#168eae] to-[#087e89] shadow-[0_9px_22px_rgba(22,142,174,0.24)]"
    : isPhonePrimary
      ? "bg-gradient-to-br from-[#E8351A] to-[#a8220f]"
      : isEmail
        ? "bg-gradient-to-br from-[#E59A31] to-[#A95B14]"
        : "bg-gradient-to-br from-amber-400 to-amber-600";

  // Mobile detection for reduced animation intensity
  const { isMobile, shouldSimplify } = useMobileAnimation();

  const handleClick = () => {
    if (item.href.startsWith("tel:")) {
      window.location.href = item.href;
    } else {
      window.open(item.href, "_blank", "noopener,noreferrer");
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    setShowStars(true);
    handlers.onMouseEnter();

    // Hide stars after animation completes
    setTimeout(() => setShowStars(false), 800);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    handlers.onMouseLeave();
  };

  // 🔴 PRIMARY PHONE BUTTON - STRONG ATTENTION (70%)
  const getPhonePrimaryAnimation = () => {
    if (!isPhonePrimary) return {};

    return {
      // Shake + Rotate (burst ringing then pause) - Array length is 11
      rotate: isMobile
        ? [0, 10, -10, 8, -8, 5, -5, 0, 0, 0, 0]
        : [0, 15, -15, 12, -12, 8, -8, 0, 0, 0, 0],

      // Pulse Scale matches the ringing burst timing - Array length is 6
      scale: isMobile ? [1, 1.1, 1.1, 1, 1, 1] : [1, 1.15, 1.15, 1, 1, 1],
    };
  };

  // 🔵 SECONDARY BUTTONS - SOFT ATTENTION (20%)
  const getSecondaryAnimation = () => {
    if (!isSecondary) return {};

    return {
      // Micro Rotation
      rotate: [0, 2, 0, -2, 0],
    };
  };

  // Get animation based on priority
  const getAnimation = () => {
    if (isPhonePrimary) return getPhonePrimaryAnimation();
    if (isSecondary) return getSecondaryAnimation();
    return {};
  };

  // Get transition timing based on priority
  const getTransition = (): Transition => {
    // Disable infinite animations on mobile/slow devices
    if (shouldSimplify) return { duration: 0.3 };

    if (isPhonePrimary) {
      return {
        rotate: {
          duration: 2.5, // 2.5s cycle per ring sequence
          repeat: Infinity,
          ease: "linear",
          delay: animationDelay,
          times: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.5, 0.7, 1], // Ring fast, then pause
        },
        scale: {
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: animationDelay,
          times: [0, 0.1, 0.35, 0.5, 0.7, 1], // Grow during the ring, stay, shrink back
        },
      };
    }

    if (isSecondary) {
      return {
        rotate: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: animationDelay + 0.5,
        },
      };
    }

    return {};
  };

  return (
    // MotionDiv: on mobile → plain <div>, buttons immediately visible (no opacity:0 start)
    // on desktop → motion.div with fade+slide entrance
    <MotionDiv
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      whileHover={
        shouldSimplify
          ? undefined
          : {
              y: -8,
              transition: { duration: 0.3, ease: "easeOut" },
            }
      }
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Tooltip content={item.label} isVisible={isHovered} position="left">
        <div className="relative flex h-11 w-11 items-center justify-center sm:h-14 sm:w-14">
          {/* 🔴 EXPANDING RINGS - Only for Phone (Primary) — Disable on mobile to save CPU */}
          {isPhonePrimary && !shouldSimplify && (
            <ExpandingRings
              color={
                attentionColor as
                  | "blue"
                  | "green"
                  | "gradient"
                  | "yellow"
              }
              count={3}
            />
          )}

          {/* 🔵 SUBTLE PULSE RING - Only for Secondary */}
          {isSecondary && (
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          border: `2px solid ${
            item.type === "zalo" || item.color === "blue"
                    ? "rgba(59, 130, 246, 0.2)"
                    : item.color === "green"
                      ? "rgba(34, 197, 94, 0.2)"
                      : "rgba(236, 72, 153, 0.2)" // gradient/instagram
                }`,
              }}
              animate={{
                scale: [1, 1.6],
                opacity: [0.2, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: animationDelay,
                ease: "easeOut",
              }}
            />
          )}

          {/* Main Button with Priority-Based Animations - Icon Only (No Circle) */}
          <motion.button
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handlers.onMouseDown}
            onMouseUp={handlers.onMouseUp}
            // Priority-based continuous animations
            animate={getAnimation()}
            transition={getTransition()}
            // Hover State (enhanced interaction)
            whileHover={{
              scale: isPhonePrimary ? 1.12 : 1.08, // Phone gets stronger hover
              rotate: isPhonePrimary ? 5 : 3,
              transition: { duration: 0.2 },
            }}
            // Click Feedback
            whileTap={{
              scale: 0.92,
              transition: { duration: 0.1 },
            }}
            className="relative h-11 w-11 transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent sm:h-14 sm:w-14"
            style={{
              filter: lightTheme
                ? isPhonePrimary
                  ? "drop-shadow(0 8px 18px rgba(8, 121, 111, 0.24))"
                  : isEmail
                    ? "drop-shadow(0 8px 18px rgba(209, 107, 41, 0.2))"
                    : "drop-shadow(0 8px 18px rgba(22, 142, 174, 0.18))"
                : dropShadowFilters[item.type === "zalo" ? "blue" : item.color || "blue"],
            }}
            aria-label={item.label}
          >
            {/* Icon - Full Size */}
            <div className="flex items-center justify-center w-full h-full relative z-10">
              {item.iconUrl && !hasSemanticIcon ? (
                <DynamicContactIcon src={item.iconUrl} alt={item.label} />
              ) : (
                <div className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white shadow-lg sm:h-14 sm:w-14",
                  item.type === "zalo" ? "bg-[#0068ff]" : semanticButtonClass
                )}>
                  {isPhonePrimary && <FloatingPhoneIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
                  {item.type === "zalo" && <ZaloIcon className="w-7 h-7" />}
                  {isEmail && <FloatingEmailIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
                  {item.type !== "phone" && item.type !== "zalo" && item.type !== "email" && (
                    <MessageSquare className="h-5 w-5" />
                  )}
                </div>
              )}
            </div>

            {/* Flying Stars on Hover */}
            <FlyingStars
              isVisible={showStars}
              color={
              (item.type === "zalo" ? "blue" : item.color || "blue") as
                  | "blue"
                  | "green"
                  | "gradient"
                  | "yellow"
              }
            />
          </motion.button>
        </div>
      </Tooltip>
    </MotionDiv>
  );
}
