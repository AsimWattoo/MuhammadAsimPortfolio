"use client";

import { useRef } from "react";
import { Quote, Star } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Testimonial } from "@/types/portfolio";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = testimonials.filter((t) => t.featured);

  useGSAP(
    () => {
      gsap.from(".testimonial-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="border-b border-[rgba(244,243,238,0.08)] bg-[#070709] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF2E]">
              Verified Client Impact
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EE] sm:text-4xl">
              Endorsements
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#9A9891]">
            Direct feedback from founders and managing directors running
            production AI systems built by Muhammad Asim.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item.id}
              className="testimonial-card flex flex-col justify-between rounded-2xl border border-[rgba(244,243,238,0.1)] bg-[#0E0F13] p-6 transition-colors hover:border-[rgba(244,243,238,0.22)]"
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <Quote className="h-5 w-5 text-[#C8FF2E]" />
                  <div className="flex items-center gap-1 text-[#C8FF2E]">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#C8FF2E] text-[#C8FF2E]"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#F4F3EE]/90">
                  &ldquo;{item.content}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-[rgba(244,243,238,0.08)] pt-4">
                <p className="font-display text-sm font-bold text-[#F4F3EE]">
                  {item.name}
                </p>
                <p className="font-mono-tech text-xs text-[#9A9891]">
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
