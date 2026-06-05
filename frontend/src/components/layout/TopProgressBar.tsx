"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

/**
 * TopProgressBar Component
 *
 * YouTube/Medium-style top progress bar for page transitions.
 * Shows loading feedback during navigation and button actions.
 */
export function TopProgressBar() {
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  // Reset or complete on pathname change (navigation complete)
  useEffect(() => {
    if (isLoading) {
      window.dispatchEvent(new Event("navigationEnd"));
    }
  }, [pathname]);

  useEffect(() => {
    if (!isLoading) return;

    // Simulate progress growth
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev; // Hold at 90%
        return prev + Math.random() * 8;
      });
    }, 150);

    // Auto-complete safety timeout:
    // If the progress bar runs for more than 1.5 seconds without route changes or explicit completion,
    // auto-complete it so it never gets stuck on static actions.
    const safetyTimeout = setTimeout(() => {
      window.dispatchEvent(new Event("navigationEnd"));
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimeout);
    };
  }, [isLoading]);

  // Listen to start and end events, and set up global click listener
  useEffect(() => {
    const handleStart = () => {
      setIsLoading(true);
      setProgress(0);
    };

    const handleEnd = () => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
      }, 300);
    };

    window.addEventListener("navigationStart", handleStart);
    window.addEventListener("navigationEnd", handleEnd);

    // Global click listener to automatically trigger progress bar on buttons and links
    const handleGlobalClick = (e: MouseEvent) => {
      let element = e.target as HTMLElement | null;
      while (element && element !== document.body) {
        const tagName = element.tagName.toLowerCase();

        // 1. If it's a button
        if (tagName === "button" || element.getAttribute("role") === "button") {
          // Ignore if the button is disabled
          if ((element as HTMLButtonElement).disabled) {
            element = element.parentElement;
            continue;
          }

          window.dispatchEvent(new Event("navigationStart"));
          break;
        }

        // 2. If it's a link
        if (tagName === "a") {
          const href = element.getAttribute("href");

          // Ignore if empty, external, anchor link, mailto/tel protocol, etc.
          if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("javascript:") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            href.includes("//") ||
            element.getAttribute("target") === "_blank"
          ) {
            element = element.parentElement;
            continue;
          }

          window.dispatchEvent(new Event("navigationStart"));
          break;
        }

        element = element.parentElement;
      }
    };

    document.addEventListener("click", handleGlobalClick, { capture: true });

    return () => {
      window.removeEventListener("navigationStart", handleStart);
      window.removeEventListener("navigationEnd", handleEnd);
      document.removeEventListener("click", handleGlobalClick, {
        capture: true,
      });
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: progress / 100, opacity: 1 }}
          exit={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#E8351A] via-[#FF5A40] to-[#E8351A] z-[9999] origin-left shadow-lg shadow-[#E8351A]/50"
          style={{ transformOrigin: "left" }}
        />
      )}
    </AnimatePresence>
  );
}
