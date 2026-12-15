"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, FileText, Globe, Terminal } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

interface HeroSectionProps {
  projectCount: number;
}

export function HeroSection({ projectCount }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.from(".hero-card", {
        scale: 0.96,
        opacity: 0,
        duration: 0.85,
        delay: 0.2,
        ease: "power3.out",
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-[rgba(244,243,238,0.08)] bg-architectural-grid pt-28 pb-20 lg:pt-36 lg:pb-28"
    >
      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-[#C8FF2E]/[0.06] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="hero-reveal mb-6 inline-flex items-center gap-2.5 rounded-full border border-[rgba(244,243,238,0.14)] bg-[#0E0F13] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#22B07D] animate-pulse" />
              <span className="font-mono-tech text-[11px] uppercase tracking-widest text-[#F4F3EE]">
                Open to AI Engineer Roles • Remote / Hybrid
              </span>
            </div>

            <h1 className="hero-reveal font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-[#F4F3EE] sm:text-6xl xl:text-7xl">
              Applied{" "}
              <span className="text-[#C8FF2E]">AI Engineer</span>{" "}
              Shipping Production Systems.
            </h1>

            <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#9A9891] sm:text-lg">
              I&apos;m <span className="font-semibold text-[#F4F3EE]">Muhammad Asim</span>,
              an Applied AI Engineer with 4+ years of experience in Full-Stack
              Development, Python, RAG, and Multi-Agent Orchestration. I turn
              research-grade LLM prototypes into scalable, cloud-deployed
              products on AWS and Azure.
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="/Muhammad-Asim-AI-Engineer-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C8FF2E] px-6 py-3.5 text-sm font-semibold text-[#070709] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" />
                Download Resume (PDF)
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,243,238,0.16)] bg-[#0E0F13] px-5 py-3.5 text-sm font-medium text-[#F4F3EE] transition-colors hover:border-[#C8FF2E]/50 hover:text-[#C8FF2E]"
              >
                Explore {projectCount} Projects
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/muhammad-asim-wattoo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,243,238,0.12)] bg-[#0E0F13] px-5 py-3.5 text-sm font-medium text-[#9A9891] transition-colors hover:border-[#C8FF2E]/50 hover:text-[#F4F3EE]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Telemetry Strip */}
            <div className="hero-reveal mt-12 grid grid-cols-3 gap-4 border-t border-[rgba(244,243,238,0.1)] pt-8">
              <div>
                <p className="font-display text-2xl font-bold text-[#F4F3EE] sm:text-3xl">
                  4+ Yrs
                </p>
                <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#9A9891]">
                  AI &amp; Full-Stack Exp
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#C8FF2E] sm:text-3xl">
                  $400K+
                </p>
                <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#9A9891]">
                  13K+ Orders Scaled
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F4F3EE] sm:text-3xl">
                  ~2h → 5m
                </p>
                <p className="mt-1 font-mono-tech text-[11px] uppercase tracking-wider text-[#9A9891]">
                  LLM Cost &amp; Speedup
                </p>
              </div>
            </div>
          </div>

          {/* Right Dossier Card */}
          <div className="lg:col-span-5">
            <div className="hero-card relative rounded-2xl border border-[rgba(244,243,238,0.12)] bg-[#0E0F13] p-5 shadow-2xl">
              <div className="mb-4 flex items-center justify-between border-b border-[rgba(244,243,238,0.08)] pb-3">
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#9A9891]">
                  <Terminal className="h-3.5 w-3.5 text-[#C8FF2E]" />
                  <span>CANDIDATE_PROFILE.JSON</span>
                </div>
                <span className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[#22B07D]">
                  <Globe className="h-3 w-3" />
                  Remote / Global
                </span>
              </div>

              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl border border-[rgba(244,243,238,0.08)] bg-[#14161C]">
                <Image
                  src="/assets/images/muhammad-asim.jpeg"
                  alt="Muhammad Asim — AI Engineer & Principal AI Systems Architect"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070709] via-[#070709]/70 to-transparent p-5">
                  <p className="font-display text-xl font-bold text-[#F4F3EE]">
                    Muhammad Asim
                  </p>
                  <p className="font-mono-tech text-xs text-[#C8FF2E]">
                    Applied AI Engineer • B.S. Software Engineering
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "RAG & LangGraph",
                  "AI Agents",
                  "Python & FastAPI",
                  "Next.js & TypeScript",
                  "AWS & Kubernetes",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-[rgba(244,243,238,0.1)] bg-[#14161C] px-2.5 py-1 font-mono-tech text-[11px] text-[#9A9891]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
