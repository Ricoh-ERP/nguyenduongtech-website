import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import Header from "@/src/components/omnisync/Header";
import Footer from "@/src/components/omnisync/Footer";
import { TopProgressBar } from "@/src/components/layout/TopProgressBar";
import { FloatingContactWrapper } from "@/src/components/floating-contact";
import { getContactMethods, getAIChatConfig } from "@/src/lib/api/queries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const title =
    locale === "vi"
      ? "ND System | Số hóa thực chiến cho doanh nghiệp sản xuất"
      : "ND System | Practical Digitalization for Manufacturers";

  const description =
    locale === "vi"
      ? "Triển khai số hóa thực chiến cho doanh nghiệp sản xuất: kết nối dữ liệu hiện trường thời gian thực với IoT, hệ sinh thái ứng dụng, Data Warehouse và AI Transformation."
      : "Practical digital transformation for manufacturers, connecting real-time shop-floor data with IoT, business applications, data warehouses, and AI transformation.";

  return {
    title,
    description,
    metadataBase: new URL("https://nguyenduongtech.com"),
    icons: {
      icon: [
        {
          url: "/brand/nd-system-mark.png",
          type: "image/png",
        },
        {
          url: "/brand/nd-system-mark.png",
          sizes: "192x192",
          type: "image/png",
        },
      ],
      apple: [
        {
          url: "/brand/nd-system-mark.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://nguyenduongtech.com/${locale}`,
      images: [
        {
          url: "/brand/nd-system-mark.png",
          width: 1254,
          height: 1254,
          alt: "ND System",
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&family=Roboto:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="antialiased flex flex-col min-h-screen bg-[#f1f6fa] text-[#102a43] selection:bg-[#b9e5e8] selection:text-[#102a43]"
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
