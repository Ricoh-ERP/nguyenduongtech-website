import React from "react";
import { notFound } from "navigation";
import { getBlogPostBySlug } from "@/src/lib/api/queries";
import Link from "next/link";
import { ArrowLeft, User, Calendar, Folder } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const post = await getBlogPostBySlug(slug, locale);

  if (!post) {
    return notFound();
  }

  // Format category name for humans
  const formatCategory = (cat: string) => {
    return cat
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-16 space-y-8">
      
      {/* Back Link */}
      <div>
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gray-500 hover:text-[#E8351A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{locale === "vi" ? "QUAY LẠI TIN TỨC" : "BACK TO BLOG INDEX"}</span>
        </Link>
      </div>

      {/* Meta Headers */}
      <header className="space-y-4">
        <div className="flex flex-wrap gap-4 items-center text-xs font-mono text-gray-500">
          <span className="flex items-center gap-1">
            <Folder className="w-3.5 h-3.5 text-[#E8351A]" />
            <span>{formatCategory(post.category)}</span>
          </span>
          <span className="flex items-center gap-1">
            <User className="w-3.5 h-3.5 text-[#E8351A]" />
            <span>{post.author}</span>
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#E8351A]" />
            <span>
              {new Date(post.publishedAt).toLocaleDateString(locale === "vi" ? "vi-VN" : "en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
          {post.title}
        </h1>

        {post.seo_description && (
          <p className="text-base text-gray-500 italic border-l-2 border-gray-300 pl-4 py-1">
            {post.seo_description}
          </p>
        )}
      </header>

      {/* Article Body */}
      <section className="prose prose-red max-w-none text-gray-700 leading-relaxed text-sm space-y-6 pt-6 border-t border-gray-200">
        {post.body.split("\n\n").map((para, i) => (
          <p key={i} className="whitespace-pre-line">
            {para}
          </p>
        ))}
      </section>

    </article>
  );
}
