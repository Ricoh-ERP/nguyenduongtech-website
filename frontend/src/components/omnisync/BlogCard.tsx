"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface BlogCardProps {
  title: string;
  author: string;
  category: string;
  coverImage?: string;
  publishedAt: string;
  slug: string;
  locale?: string;
}

export default function BlogCard({
  title,
  author,
  category,
  coverImage,
  publishedAt,
  slug,
  locale = "vi",
}: BlogCardProps) {
  const defaultImage = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600";
  const displayImage = coverImage || defaultImage;

  // Format category name for humans
  const formatCategory = (cat: string) => {
    return cat
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="bg-white border border-gray-200 rounded overflow-hidden group hover:shadow-lg transition-all duration-300 flex flex-col h-full justify-between">
      <div>
        {/* Cover Image */}
        <div className="relative h-48 w-full overflow-hidden bg-gray-100">
          <Image
            src={displayImage}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute top-4 left-4">
            <span className="text-xs font-mono font-bold bg-[#0D0D0D] text-white px-2.5 py-1 rounded border border-gray-800">
              {formatCategory(category)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <span className="text-xs text-gray-400 font-mono">
            {new Date(publishedAt).toLocaleDateString(locale === "vi" ? "vi-VN" : "en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </span>
          <h3 className="text-lg font-bold text-gray-900 mt-2 mb-3 line-clamp-2 leading-tight group-hover:text-[#E8351A] transition-colors">
            <Link href={`/${locale}/blog/${slug}`}>{title}</Link>
          </h3>
        </div>
      </div>

      {/* Author & Action */}
      <div className="px-6 pb-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-mono text-gray-500">
        <span>By {author}</span>
        <Link
          href={`/${locale}/blog/${slug}`}
          className="text-[#E8351A] hover:text-[#C12711] font-bold flex items-center gap-0.5"
        >
          {locale === "vi" ? "Đọc tiếp" : "Read More"} &rarr;
        </Link>
      </div>
    </div>
  );
}
