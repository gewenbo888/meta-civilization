import type { Metadata } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://meta-civilization.psyverse.fun"),
  title: "META-CIVILIZATION · 元文明",
  description:
    "Civilization has begun to study itself. A bilingual planetary-scale archive of how AI, computation, simulation, and global networks let civilization model, observe, and recursively redesign itself for the first time.",
  keywords: [
    "meta-civilization", "civilization OS", "AGI", "world models", "digital twin",
    "collective intelligence", "recursive self-improvement", "civilization simulation",
    "AI alignment", "planetary intelligence", "元文明", "文明操作系统",
    "递归自我进化", "人工智能", "集体智能",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "META-CIVILIZATION · 元文明" }],
    title: "META-CIVILIZATION · 元文明",
    description: "Civilization has begun to study itself. 文明第一次开始研究自己。",
    url: "https://meta-civilization.psyverse.fun/",
    siteName: "Psyverse", type: "website",
    locale: "en_US", alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "META-CIVILIZATION",
    description: "Civilization has begun to study itself.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#050608" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <LangProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LangProvider>
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
