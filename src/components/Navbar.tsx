"use client";

import { useState, useEffect, useRef } from "react";
import { FileText, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const CHAPTERS = [
  { id: "intro", num: "01", label: "Overview", href: "#intro" },
  { id: "experience", num: "02", label: "Experience", href: "#experience" },
  { id: "projects", num: "03", label: "Case Studies", href: "#projects" },
  { id: "stack", num: "04", label: "Skills", href: "#stack" },
  { id: "contact", num: "05", label: "Next Steps", href: "#contact" },
];

export function Navbar() {
  const [activeChapter, setActiveChapter] = useState("intro");
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const offsets = CHAPTERS.map((ch) => {
        const el = document.getElementById(ch.id);
        if (!el) return { id: ch.id, top: Infinity };
        return { id: ch.id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveChapter(offsets[0].id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="fixed top-3 left-3 right-3 z-[70] mx-auto max-w-6xl sm:top-4 sm:left-4 sm:right-4">
      <div className="relative overflow-hidden rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF]/88 shadow-sm backdrop-blur-md lg:rounded-full">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6">
          <a
            href="#intro"
            className="flex items-center gap-3 text-[#18181B] cursor-pointer"
          >
            <BrandLogo className="h-9 w-9 shrink-0" />
            <div className="leading-tight">
              <span className="block font-display text-base font-semibold tracking-tight">
                Muhammad Asim
              </span>
              <span className="block text-[11px] text-[#52525B]">
                Applied AI Engineer
              </span>
            </div>
          </a>

          {/* Guided Chapter Navigation */}
          <nav
            aria-label="Portfolio chapters"
            className="hidden lg:flex items-center gap-1"
          >
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id;
              return (
                <a
                  key={chapter.id}
                  href={chapter.href}
                  className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-[#E7F0ED] text-[#1E4D40]"
                      : "text-[#52525B] hover:bg-[#F2EFE9] hover:text-[#18181B]"
                  }`}
                >
                  <span className="mr-1.5 font-mono-tech text-[10px] opacity-65">
                    {chapter.num}
                  </span>
                  {chapter.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="/Muhammad-Asim-AI-Engineer-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-[#FAF8F5] px-4 py-2 text-xs font-medium text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#1E4D40] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition-colors duration-200 hover:bg-[#163B31]"
            >
              Get in Touch
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] text-[#18181B]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Calm Reading Progress Line */}
        <div className="h-[2px] w-full bg-[#F2EFE9]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-[#1E4D40] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mt-2 max-h-[calc(100vh-5.5rem)] overflow-y-auto rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF]/95 p-5 shadow-lg backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-2">
            {CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={chapter.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#18181B] hover:bg-[#F2EFE9]"
              >
                <span>{chapter.label}</span>
                <span className="font-mono-tech text-xs text-[#52525B]">
                  {chapter.num}
                </span>
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-[#E5E0D8] pt-3">
              <a
                href="/Muhammad-Asim-AI-Engineer-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm font-medium text-[#18181B]"
              >
                <FileText className="h-4 w-4" />
                View Resume (PDF)
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1E4D40] px-4 py-2.5 text-sm font-medium text-[#FAF8F5]"
              >
                Get in Touch
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
