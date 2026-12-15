import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Muhammad Asim — Applied AI Engineer | 4+ Years in RAG, Agents & Cloud",
  description:
    "Applied AI Engineer with 4+ years of experience building production RAG pipelines, multi-agent workflows, voice AI, and full-stack cloud applications on AWS and Azure ($400K+ volume, 96% faster pipelines, 5.0★ across 11 client reviews).",
  openGraph: {
    title: "Muhammad Asim — Applied AI Engineer",
    description:
      "4+ years building production RAG pipelines, multi-agent workflows, voice AI, and full-stack cloud systems on AWS & Azure. 5.0★ rated across 11 client reviews.",
    type: "website",
    locale: "en_US",
    siteName: "Muhammad Asim — Applied AI Engineer",
    images: [
      {
        url: "/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Muhammad Asim — Applied AI Engineer | 4+ Years, 5.0★ Reviews, Core Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Asim — Applied AI Engineer",
    description:
      "4+ years building production RAG pipelines, multi-agent workflows, voice AI, and full-stack cloud systems. 5.0★ across 11 client reviews.",
    images: ["/assets/images/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF8F5] text-[#18181B] font-sans selection:bg-[#1E4D40] selection:text-[#FAF8F5]">
        {children}
      </body>
    </html>
  );
}
