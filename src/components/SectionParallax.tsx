"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export function SectionParallax({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const sections = gsap.utils.toArray<HTMLElement>(
          "[data-parallax-section]",
          container
        );

        // Each section (except the final footer) slows to ~75% scroll speed
        // only once its bottom enters the viewport ("bottom bottom" -> "bottom top"),
        // allowing the next higher-z-index section to scroll smoothly on top of it.
        sections.slice(0, -1).forEach((section) => {
          gsap.fromTo(
            section,
            { y: 0 },
            {
              y: () => window.innerHeight * 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "bottom bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });

      let rafId = 0;
      const resizeObserver = new ResizeObserver(() => {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      });
      resizeObserver.observe(container);

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
      };
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative overflow-x-clip">
      {children}
    </div>
  );
}
