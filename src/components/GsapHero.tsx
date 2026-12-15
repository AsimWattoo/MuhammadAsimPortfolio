"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function GsapHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".gsap-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-zinc-50"
    >
      <span className="gsap-stagger mb-4 inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1 text-xs font-medium tracking-wide text-emerald-400">
        Next.js + Tailwind CSS + GSAP
      </span>
      <h1 className="gsap-stagger max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
        Ready to build something{" "}
        <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          animated
        </span>
        .
      </h1>
      <p className="gsap-stagger mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-lg">
        Edit{" "}
        <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-sm text-zinc-200">
          src/app/page.tsx
        </code>{" "}
        and{" "}
        <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-sm text-zinc-200">
          src/components/GsapHero.tsx
        </code>{" "}
        to get started.
      </p>
    </section>
  );
}
