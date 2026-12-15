"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-reveal", {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power2.out",
        });

        gsap.from(".hero-portrait", {
          scale: 0.98,
          opacity: 0,
          duration: 0.85,
          delay: 0.15,
          ease: "power2.out",
        });
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      id="intro"
      ref={heroRef}
      className="border-b border-[#E5E0D8] pt-32 pb-20 lg:pt-40 lg:pb-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7">
            <p className="hero-reveal font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E4D40]">
              01 — Introduction
            </p>

            <h1 className="hero-reveal mt-4 font-display text-4xl font-medium leading-[1.12] tracking-tight text-[#18181B] sm:text-5xl lg:text-[3.4rem]">
              Applied AI Engineer{" "}
              <span className="italic text-[#1E4D40]">
                bridging research prototypes
              </span>{" "}
              and reliable production systems.
            </h1>

            <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
              I&apos;m{" "}
              <span className="font-semibold text-[#18181B]">
                Muhammad Asim
              </span>
              . Over the past 4+ years, I&apos;ve helped engineering teams and
              growing businesses design, build, and scale RAG pipelines,
              multi-agent workflows, voice AI receptionists, and full-stack
              cloud applications on AWS and Azure.
            </p>

            {/* Primary Hiring Actions */}
            <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#experience"
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#1E4D40] px-6 py-3 text-sm font-medium text-[#FAF8F5] transition-colors duration-200 hover:bg-[#163B31]"
              >
                Start the Walkthrough
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="/Muhammad-Asim-AI-Engineer-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
              >
                <FileText className="h-4 w-4" />
                Read Resume (PDF)
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-asim-wattoo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-3 text-sm font-medium text-[#52525B] transition-colors duration-200 hover:text-[#1E4D40]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Quiet Key Facts */}
            <div className="hero-reveal mt-12 grid grid-cols-3 gap-6 border-t border-[#E5E0D8] pt-8">
              <div>
                <p className="font-display text-2xl font-semibold text-[#18181B] sm:text-3xl">
                  4+ Years
                </p>
                <p className="mt-1 text-xs text-[#52525B]">
                  AI &amp; Full-Stack Delivery
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#1E4D40] sm:text-3xl">
                  $400K+
                </p>
                <p className="mt-1 text-xs text-[#52525B]">
                  13K+ Orders on AWS
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[#18181B] sm:text-3xl">
                  96% Faster
                </p>
                <p className="mt-1 text-xs text-[#52525B]">
                  ~2h → &lt;5m Report Pipelines
                </p>
              </div>
            </div>
          </div>

          {/* Right Portrait Card */}
          <div className="lg:col-span-5">
            <div className="hero-portrait rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-4 shadow-sm">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-[#F2EFE9]">
                <Image
                  src="/assets/images/muhammad-asim.jpeg"
                  alt="Portrait of Muhammad Asim, Applied AI Engineer"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 440px"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-2 pb-1">
                <div>
                  <p className="font-display text-lg font-semibold text-[#18181B]">
                    Muhammad Asim
                  </p>
                  <p className="text-xs text-[#52525B]">
                    B.S. Software Engineering • COMSATS
                  </p>
                </div>
                <span className="rounded-lg bg-[#E7F0ED] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[#1E4D40]">
                  Python · TS · AWS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
