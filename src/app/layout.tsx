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

export const metadata: Metadata = {
  title: "Muhammad Asim — Applied AI Engineer",
  description:
    "Applied AI Engineer with 4+ years of experience building production RAG pipelines, multi-agent systems, voice AI, and full-stack cloud applications.",
  openGraph: {
    title: "Muhammad Asim — Applied AI Engineer",
    description:
      "A guided overview of Muhammad Asim's engineering experience, production AI systems, and technical craft.",
    type: "website",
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
