import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import Header from "@/src/components/omnisync/Header";
import Footer from "@/src/components/omnisync/Footer";
import "../globals.css";

export const metadata: Metadata = {
  title: "OMNISYNC AI - Next-Gen Enterprise AI Operating System",
  description:
    "OMNISYNC AI empowers Vietnamese enterprises to optimize operations, govern intelligently, and scale exponentially via 4 integrated AI solution layers.",
  metadataBase: new URL("https://nguyenduong.ai"),
  openGraph: {
    title: "OMNISYNC AI - Next-Gen Enterprise AI Operating System",
    description:
      "OMNISYNC AI empowers Vietnamese enterprises to optimize operations, govern intelligently, and scale exponentially.",
    type: "website",
  },
};

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Outfit:wght@100..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen bg-[#F7F5F2] text-gray-900 selection:bg-[#E8351A] selection:text-white">
        <NextIntlClientProvider messages={messages}>
          <Header locale={locale} />
          <main className="flex-grow pt-20">{children}</main>
          <Footer locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
