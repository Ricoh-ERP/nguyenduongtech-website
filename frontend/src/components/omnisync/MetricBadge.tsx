"use client";

import React, { useEffect, useState } from "react";

interface MetricBadgeProps {
  value: string;
  unit?: string;
  label: string;
}

export default function MetricBadge({ value, unit = "", label }: MetricBadgeProps) {
  const [displayValue, setDisplayValue] = useState<string>("0");

  useEffect(() => {
    // Parse numeric value if possible for animation
    const numericMatch = value.match(/^[+-]?\d+/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const startVal = 0;
    const endVal = parseInt(numericMatch[0], 10);
    const prefix = value.startsWith("+") ? "+" : value.startsWith("-") ? "-" : "";
    const suffix = value.replace(numericMatch[0], "");

    let startTimestamp: number | null = null;
    const duration = 1200; // ms

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const current = Math.floor(progress * (endVal - startVal) + startVal);
      setDisplayValue(`${prefix}${current}${suffix}`);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [value]);

  return (
    <div className="bg-[#0D0D0D] border border-gray-800 rounded-lg p-6 text-center shadow-lg hover:border-[#E8351A]/60 transition-colors duration-300">
      <div className="text-4xl lg:text-5xl font-black text-white mb-2 font-mono tracking-tight flex items-center justify-center gap-0.5">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
          {displayValue}
        </span>
        {unit && <span className="text-[#E8351A] text-2xl lg:text-3xl font-extrabold">{unit}</span>}
      </div>
      <div className="text-xs uppercase font-mono tracking-widest text-gray-500 font-semibold leading-relaxed">
        {label}
      </div>
    </div>
  );
}
