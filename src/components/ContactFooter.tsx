"use client";

import { ArrowUpRight, FileText, Mail, MessageSquare } from "lucide-react";

interface ContactFooterProps {
  whatsappNumber: string;
}

export function ContactFooter({ whatsappNumber }: ContactFooterProps) {
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    "Hi Muhammad Asim, I reviewed your AI Engineer portfolio and would like to discuss an engineering role."
  )}`;

  return (
    <footer id="contact" className="bg-[#F2EFE9]/60 pt-20 pb-12 lg:pt-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-8 sm:p-12 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E4D40]">
                05 — Next Steps
              </p>
              <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#18181B] sm:text-4xl">
                Let&apos;s talk about your AI engineering team.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                If you&apos;re looking for an Applied AI Engineer who can take
                RAG, multi-agent workflows, and full-stack AI products from
                prototype to production, I&apos;d love to connect.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <a
                href="mailto:asimwattoo6@gmail.com"
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1E4D40] px-6 py-3.5 text-sm font-medium text-[#FAF8F5] transition-colors duration-200 hover:bg-[#163B31] sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                asimwattoo6@gmail.com
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-5 py-2.5 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href="/Muhammad-Asim-AI-Engineer-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-5 py-2.5 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
                >
                  <FileText className="h-4 w-4" />
                  Resume PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-[#E5E0D8] pt-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-base font-semibold text-[#18181B]">
              Muhammad Asim
            </p>
            <p className="font-mono-tech text-xs text-[#52525B]">
              Applied AI Engineer • B.S. Software Engineering • +92 311 7995371
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/muhammad-asim-wattoo/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] text-[#52525B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
              aria-label="LinkedIn Profile"
            >
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
            <a
              href="https://github.com/AsimWattoo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] text-[#52525B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
              aria-label="GitHub Profile"
            >
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
