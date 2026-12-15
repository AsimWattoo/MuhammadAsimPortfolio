"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Send, X } from "lucide-react";

interface FloatingActionsProps {
  whatsappNumber: string;
  defaultMessage?: string;
}

export function FloatingActions({
  whatsappNumber,
  defaultMessage = "Hi Muhammad Asim, I saw your portfolio and would like to connect.",
}: FloatingActionsProps) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [message, setMessage] = useState(defaultMessage);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      setShowBackToTop(progress >= 0.2);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isChatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsChatOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isChatOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, "");
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    message.trim() || defaultMessage
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {/* WhatsApp Widget + Button — smoothly shifts up when Back-to-Top appears */}
      <div
        className={`flex flex-col items-end transition-transform duration-300 ease-out ${
          showBackToTop ? "translate-y-0" : "translate-y-[60px]"
        }`}
      >
        {isChatOpen && (
          <div
            role="dialog"
            aria-label="WhatsApp chat widget"
            className="mb-3 w-[calc(100vw-2.5rem)] max-w-[330px] overflow-hidden rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF] shadow-xl"
          >
            <div className="flex items-center justify-between bg-[#1E4D40] px-4 py-3 text-[#FAF8F5]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/technologies/logos/whatsapp.svg"
                    alt=""
                    className="h-4 w-4"
                  />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold">Muhammad Asim</p>
                  <p className="text-[11px] text-[#FAF8F5]/80">
                    Start a WhatsApp chat
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsChatOpen(false)}
                aria-label="Close WhatsApp chat widget"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#FAF8F5]/80 transition-colors hover:bg-white/10 hover:text-[#FAF8F5]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 bg-[#FAF8F5] p-4">
              <div className="rounded-xl rounded-tl-sm border border-[#E5E0D8] bg-[#FFFFFF] p-3 text-xs leading-relaxed text-[#18181B] shadow-2xs">
                Hi there! Have a role or AI engineering project in mind? Write
                your message below to start a conversation on WhatsApp.
              </div>

              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                aria-label="WhatsApp message"
                className="w-full resize-none rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] p-3 text-xs text-[#18181B] placeholder:text-[#52525B]/70 focus:border-[#1E4D40] focus:outline-none"
              />

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsChatOpen(false)}
                className="inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1E4D40] px-4 py-2.5 text-xs font-medium text-[#FAF8F5] transition-colors duration-200 hover:bg-[#163B31]"
              >
                <Send className="h-3.5 w-3.5" />
                Start Conversation
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsChatOpen((prev) => !prev)}
          aria-label={isChatOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
          aria-expanded={isChatOpen}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#E5E0D8] bg-[#FFFFFF] shadow-md transition-transform duration-200 hover:scale-105 hover:border-[#25D366]"
        >
          {isChatOpen ? (
            <X className="h-5 w-5 text-[#18181B]" />
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src="/assets/technologies/logos/whatsapp.svg"
              alt="WhatsApp"
              className="h-6 w-6"
            />
          )}
        </button>
      </div>

      {/* Back to Top Button — appears smoothly underneath after 20% scroll */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#E5E0D8] bg-[#1E4D40] text-[#FAF8F5] shadow-md transition-all duration-300 ease-out hover:bg-[#163B31] ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-2 scale-75 opacity-0"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
