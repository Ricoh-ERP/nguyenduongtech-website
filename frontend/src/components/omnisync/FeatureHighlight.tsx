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
    <div className="bg-white border border-gray-200 rounded p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4">
      <div className="w-12 h-12 rounded bg-[#E8351A]/10 flex items-center justify-center text-[#E8351A]">
        <IconComponent className="w-6 h-6" />
      </div>
      <div>
        <h4 className="text-lg font-bold text-gray-900 mb-2">{title}</h4>
        <p className="text-sm text-gray-500 leading-relaxed">{body}</p>
      </div>
    </div>
  );
}
