"use client";

import React from "react";
import * as Icons from "lucide-react";

interface FeatureHighlightProps {
  iconName?: string;
  title: string;
  body: string;
}

export default function FeatureHighlight({
  iconName = "Cpu",
  title,
  body,
}: FeatureHighlightProps) {
  // Dynamically resolve icon from name
  const IconComponent = (Icons as any)[iconName] || Icons.Cpu;

  return (
    <div className="bg-gradient-to-b from-[#121212] to-[#0D0D0D] border border-white/5 rounded-sm p-6 shadow-lg hover:border-[#E8351A]/60 transition-colors duration-300 flex flex-col gap-4">
      <div className="w-12 h-12 rounded-sm bg-[#E8351A]/10 flex items-center justify-center text-[#E8351A] border border-[#E8351A]/20">
        <IconComponent className="w-6 h-6" />
      </div>
      <div>
        <h4 className="text-lg font-black text-white mb-2 font-sans tracking-tight">
          {title}
        </h4>
        <p className="text-sm text-gray-400 leading-relaxed font-light">
          {body}
        </p>
      </div>
    </div>
  );
}
