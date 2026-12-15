"use client";

import { useRef } from "react";
import { Quote } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Testimonial } from "@/types/portfolio";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = testimonials.filter((t) => t.featured).slice(0, 3);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".testimonial-card", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="border-b border-[#E5E0D8] bg-[#FAF8F5] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E4D40]">
              Working With Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-[#18181B] sm:text-4xl">
              What Stakeholders Say
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52525B]">
            Feedback from founders and directors who relied on these systems in
            daily operations.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item.id}
              className="testimonial-card flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF] p-6"
            >
              <div>
                <Quote className="mb-4 h-5 w-5 text-[#1E4D40]" />
                <p className="text-sm leading-relaxed text-[#52525B]">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E0D8] pt-4">
                <p className="font-display text-base font-semibold text-[#18181B]">
                  {item.name}
                </p>
                <p className="font-mono-tech text-xs text-[#52525B]">
                  {item.role !== "N/A" ? item.role : "Verified Client"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
