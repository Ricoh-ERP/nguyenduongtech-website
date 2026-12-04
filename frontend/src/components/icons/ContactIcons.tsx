/**
 * Contact Icons for Floating Contact System
 *
 * Dynamic image-based icons using images from Strapi CMS
 * Large icons (80px) for icon-only display without circle background
 */

import React from "react";
import Image from "next/image";

interface IconProps {
  className?: string;
}

interface DynamicIconProps extends IconProps {
  src: string;
  alt: string;
}

/**
 * Dynamic Contact Icon Component
 *
 * Renders contact icons from Strapi CMS icon URLs
 * Used by FloatingButtonItem to display contact method icons
 */
export function DynamicContactIcon({
  src,
  alt,
  className = "w-14 h-14",
}: DynamicIconProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={56}
      height={56}
      className={className}
      unoptimized
    />
  );
}

export function ZaloIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.49 10.272v-.45h1.347v6.322h-.77a.576.576 0 0 1-.577-.573v.001a3.27 3.27 0 0 1-1.938.632 3.284 3.284 0 0 1-3.284-3.282 3.284 3.284 0 0 1 3.284-3.282 3.27 3.27 0 0 1 1.937.632zM6.919 7.79v.205c0 .382-.051.694-.3 1.06l-.03.034a8 8 0 0 0-.242.285L2.024 14.8h4.895v.768a.576.576 0 0 1-.577.576H0v-.362c0-.443.11-.641.25-.847L4.858 9.23H.192V7.79zm8.551 8.354a.48.48 0 0 1-.48-.48V7.79h1.441v8.354zM20.693 9.6a3.306 3.306 0 1 1 .002 6.612 3.306 3.306 0 0 1-.002-6.612m-10.14 5.253a1.932 1.932 0 1 0 0-3.863 1.932 1.932 0 0 0 0 3.863m10.14-.003a1.945 1.945 0 1 0 0-3.89 1.945 1.945 0 0 0 0 3.89" />
    </svg>
  );
}

export function ChevronUpIcon({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}
