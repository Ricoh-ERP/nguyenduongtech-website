import React from "react";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/src/lib/api/queries";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, User, Calendar, Folder } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string; locale: string }>;
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug, locale } = await params;
  const post = await getBlogPostBySlug(slug, locale);
  const t = await getTranslations({ locale, namespace: "blog" });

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
    <article className="max-w-3xl mx-auto px-4 py-20 space-y-8 bg-[#0D0D0D]">
      {/* Back Link */}
      <div>
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gray-400 hover:text-[#E8351A] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t("back_to_index")}</span>
        </Link>
      </div>

      {/* Meta Headers */}
      <header className="space-y-4">
        <div className="flex flex-wrap gap-4 items-center text-xs font-mono text-gray-400">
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
              {new Date(post.publishedAt).toLocaleDateString(
                locale === "vi" ? "vi-VN" : "en-US",
                {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                },
              )}
            </span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight font-sans">
          {post.title}
        </h1>

        {post.seo_description && (
          <p className="text-base text-gray-400 italic border-l-2 border-[#E8351A] pl-4 py-1 font-light">
            {post.seo_description}
          </p>
        )}
      </header>

      {/* Cover Image */}
      {post.coverImage && (
        <div className="relative w-full h-[320px] sm:h-[400px] overflow-hidden rounded-sm border border-white/5 shadow-2xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 768px"
          />
        </div>
      )}

      {/* Article Body */}
      <section className="prose prose-invert prose-red max-w-none text-gray-300 leading-relaxed text-base space-y-6 pt-6 border-t border-white/5 font-light">
        {post.body.split("\n\n").map((para, i) => (
          <p key={i} className="whitespace-pre-line">
            {para}
          </p>
        ))}
      </section>
    </article>
  );
}
