import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import Header from "@/src/components/omnisync/Header";
import Footer from "@/src/components/omnisync/Footer";
import { TopProgressBar } from "@/src/components/layout/TopProgressBar";
import { FloatingContactWrapper } from "@/src/components/floating-contact";
import { getContactMethods, getAIChatConfig } from "@/src/lib/api/queries";
import "../globals.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const title =
    locale === "vi"
      ? "Nguyễn Dương solutions - Hệ Điều Hành AI Doanh Nghiệp Thế Hệ Mới"
      : "Nguyen Duong solutions - Next-Gen Enterprise AI Operating System";

  const description =
    locale === "vi"
      ? "Nguyễn Dương solutions đồng hành cùng doanh nghiệp Việt tối ưu hóa vận hành, quản trị thông minh và tăng trưởng vượt trội thông qua 4 lớp giải pháp AI tích hợp sâu."
      : "Nguyen Duong solutions empowers Vietnamese enterprises to optimize operations, govern intelligently, and scale exponentially via 4 integrated AI solution layers.";

  return {
    title,
    description,
    metadataBase: new URL("https://nguyenduong.solutions"),
    icons: {
      icon: [
        {
          url: "/icon.png",
          type: "image/png",
        },
        {
          url: "/icon.png",
          sizes: "192x192",
          type: "image/png",
        },
      ],
      apple: [
        {
          url: "/icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://nguyenduong.solutions/${locale}`,
      images: [
        {
          url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=630&q=80",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
  };
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  const messages = await getMessages({ locale });
  const contactMethods = await getContactMethods(locale);
  const aiChatConfig = await getAIChatConfig(locale);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased flex flex-col min-h-screen bg-[#0D0D0D] text-[#F7F5F2] selection:bg-[#E8351A] selection:text-white"
        suppressHydrationWarning
      >
        <NextIntlClientProvider locale={locale} messages={messages}>
          <TopProgressBar />
          <Header locale={locale} />
          <main className="flex-grow pt-20">{children}</main>
          <Footer locale={locale} />
          <FloatingContactWrapper
            contactMethods={contactMethods}
            aiChatConfig={aiChatConfig}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
