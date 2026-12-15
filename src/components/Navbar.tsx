"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Skills", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#070709]/85 backdrop-blur-xl border-b border-[rgba(244,243,238,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F4F3EE]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(244,243,238,0.16)] bg-[#0E0F13] font-mono-tech text-xs font-semibold text-[#C8FF2E]">
            MA
          </span>
          <span className="font-display text-base font-bold tracking-tight">
            Muhammad Asim
          </span>
          <span className="hidden sm:inline-block font-mono-tech text-[11px] text-[#9A9891]">
            / AI Engineer
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#9A9891] transition-colors hover:text-[#F4F3EE]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/Muhammad-Asim-AI-Engineer-CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,243,238,0.16)] bg-[#0E0F13] px-3.5 py-2 text-xs font-medium text-[#F4F3EE] transition-colors hover:border-[#C8FF2E] hover:text-[#C8FF2E]"
          >
            <FileText className="h-3.5 w-3.5" />
            Resume
          </a>
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#C8FF2E] px-4 py-2 text-xs font-semibold text-[#070709] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Contact Me
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-[rgba(244,243,238,0.14)] bg-[#0E0F13] text-[#F4F3EE]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-b border-[rgba(244,243,238,0.1)] bg-[#070709]/95 backdrop-blur-xl px-6 py-5">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#F4F3EE]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/Muhammad-Asim-AI-Engineer-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-full border border-[rgba(244,243,238,0.16)] bg-[#0E0F13] px-4 py-2.5 text-sm font-medium text-[#F4F3EE]"
            >
              <FileText className="h-4 w-4" />
              View Resume (PDF)
            </a>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#C8FF2E] px-4 py-2.5 text-sm font-semibold text-[#070709]"
            >
              Contact Me
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
