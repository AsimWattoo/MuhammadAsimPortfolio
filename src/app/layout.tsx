import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Muhammad Asim — AI Engineer & Principal AI Systems Architect",
  description:
    "Portfolio of Muhammad Asim, Founder & Principal AI Systems Architect at Axontick. Building production Voice AI agents, RAG pipelines, multi-agent workflows, and full-stack AI platforms.",
  openGraph: {
    title: "Muhammad Asim — AI Engineer & Principal AI Systems Architect",
    description:
      "Production Voice AI receptionists, multi-agent workflows, RAG systems, and full-stack AI platforms.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#070709] text-[#F4F3EE] font-sans selection:bg-[#C8FF2E] selection:text-[#070709]">
        {children}
      </body>
    </html>
  );
}
