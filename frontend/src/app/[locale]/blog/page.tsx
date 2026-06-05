import React from "react";
import { getBlogPosts } from "@/src/lib/api/queries";
import BlogCard from "@/src/components/omnisync/BlogCard";
import { getTranslations } from "next-intl/server";
import { BookOpen } from "lucide-react";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function BlogIndexPage({ params }: PageProps) {
  const { locale } = await params;
  const posts = await getBlogPosts(locale);
  const t = await getTranslations({ locale, namespace: "nav" });

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-16">
      
      {/* Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <div className="w-12 h-12 rounded bg-[#E8351A]/10 text-[#E8351A] flex items-center justify-center mx-auto">
          <BookOpen className="w-6 h-6" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          {locale === "vi" ? "Tin tức & Tri thức AI" : "AI Insights & Blog"}
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          {locale === "vi"
            ? "Chia sẻ các xu hướng, báo cáo nghiên cứu và giải pháp thực tế về an toàn lao động và tự động hóa chuỗi cung ứng bằng Trí tuệ Nhân tạo."
            : "Explore enterprise AI trends, safety compliance blueprints, and proprietary R&D breakthroughs from our engineering team."}
        </p>
      </section>

      {/* Grid Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <BlogCard
            key={post.id}
            title={post.title}
            author={post.author}
            category={post.category}
            publishedAt={post.publishedAt}
            slug={post.slug}
            locale={locale}
          />
        ))}
      </section>

    </div>
  );
}
