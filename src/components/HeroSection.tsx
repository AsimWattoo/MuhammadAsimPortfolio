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
        // Initial calm entrance
        gsap.from(".hero-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        });

        gsap.from(".hero-portrait-card", {
          y: 28,
          scale: 0.97,
          opacity: 0,
          duration: 0.9,
          delay: 0.15,
          ease: "power3.out",
        });

        // Subtle count-up for key metrics
        gsap.utils.toArray<HTMLElement>(".hero-count").forEach((el) => {
          const target = Number(el.dataset.target || "0");
          const prefix = el.dataset.prefix || "";
          const suffix = el.dataset.suffix || "";
          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration: 1.4,
            delay: 0.35,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(counter.val)}${suffix}`;
            },
          });
        });

        // Ambient glow and inner portrait parallax
        gsap.to(".hero-ambient-layer", {
          yPercent: 22,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.fromTo(
          ".hero-portrait-img",
          { scale: 1.07, yPercent: -4 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      id="intro"
      ref={heroRef}
      data-parallax-section
      className="relative z-10 overflow-hidden bg-[#FAF8F5] pt-28 pb-20 sm:pt-32 sm:pb-28 lg:pt-40 lg:pb-36"
    >
      {/* Ambient Parallax Background Layer */}
      <div
        aria-hidden="true"
        className="hero-ambient-layer pointer-events-none absolute inset-x-0 -top-24 h-[520px] opacity-60"
      >
        <div className="mx-auto h-full max-w-5xl rounded-full bg-radial from-[#1E4D40]/[0.08] via-[#1E4D40]/[0.02] to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Column */}
          <div className="hero-text-layer lg:col-span-7">
            <p className="hero-reveal font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E4D40]">
              01 — Introduction
            </p>

            <h1 className="hero-reveal mt-4 font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#18181B] sm:text-5xl lg:text-[3.4rem]">
              Applied AI Engineer{" "}
              <span className="text-[#1E4D40]">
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
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-[#1E4D40] px-6 py-3 text-sm font-medium text-[#FAF8F5] transition-colors duration-200 hover:bg-[#163B31]"
              >
                Start the Walkthrough
                <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>

              <a
                href="/Muhammad-Asim-AI-Engineer-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
              >
                <FileText className="h-4 w-4" />
                Read Resume (PDF)
              </a>

              <a
                href="https://www.linkedin.com/in/muhammad-asim-wattoo/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] cursor-pointer items-center gap-1.5 rounded-full px-3 py-3 text-sm font-medium text-[#52525B] transition-colors duration-200 hover:text-[#1E4D40]"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Quiet Key Facts with Count-Up */}
            <div className="hero-reveal mt-10 grid grid-cols-3 gap-3 border-t border-[#E5E0D8] pt-7 sm:mt-12 sm:gap-6 sm:pt-8">
              <div>
                <p className="font-display text-lg font-semibold text-[#18181B] sm:text-2xl lg:text-3xl">
                  <span className="hero-count" data-target="4" data-suffix="+ Years">
                    4+ Years
                  </span>
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#52525B] sm:text-xs">
                  AI &amp; Full-Stack Delivery
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[#1E4D40] sm:text-2xl lg:text-3xl">
                  <span
                    className="hero-count"
                    data-target="400"
                    data-prefix="$"
                    data-suffix="K+"
                  >
                    $400K+
                  </span>
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#52525B] sm:text-xs">
                  13K+ Orders on AWS
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-[#18181B] sm:text-2xl lg:text-3xl">
                  <span className="hero-count" data-target="96" data-suffix="% Faster">
                    96% Faster
                  </span>
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#52525B] sm:text-xs">
                  ~2h → &lt;5m Report Pipelines
                </p>
              </div>
            </div>
          </div>

          {/* Right Portrait Card with Inner Image Parallax */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[3rem] bg-gradient-to-br from-[#1E4D40]/[0.07] via-transparent to-[#E5E0D8]/40 blur-sm"
            />
            <div className="hero-portrait-card rounded-[2.25rem] border border-[#E5E0D8] bg-[#FFFFFF] p-4 shadow-sm">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[1.65rem] bg-[#F2EFE9]">
                <Image
                  src="/assets/images/muhammad-asim.jpeg"
                  alt="Portrait of Muhammad Asim, Applied AI Engineer"
                  fill
                  priority
                  className="hero-portrait-img object-cover object-top will-change-transform"
                  sizes="(max-width: 1024px) 100vw, 440px"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-2 pb-1">
                <div>
                  <p className="font-display text-lg font-semibold text-[#18181B]">
                    Muhammad Asim
                  </p>
                  <p className="text-xs text-[#52525B]">
                    B.S. Software Engineering • COMSATS
                  </p>
                </div>
                <span className="rounded-full bg-[#E7F0ED] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#1E4D40]">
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
