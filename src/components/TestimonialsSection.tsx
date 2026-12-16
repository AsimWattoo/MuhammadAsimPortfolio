"use client";

import { useRef, useState } from "react";
import { ChevronDown, Quote } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionCurve } from "@/components/SectionCurve";
import type { Testimonial } from "@/types/portfolio";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [showAll, setShowAll] = useState(false);

  const featured = testimonials.filter((t) => t.featured).slice(0, 3);
  const featuredIds = new Set(featured.map((f) => f.id));
  const extraTestimonials = testimonials.filter((t) => !featuredIds.has(t.id));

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
      data-parallax-section
      className="relative z-50 bg-[#FAF8F5] pt-14 pb-24 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-36"
    >
      <SectionCurve fill="#FAF8F5" variant="gentle-wave" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E4D40]">
              Working With Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
              What Stakeholders Say
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52525B]">
            Feedback from founders and directors who relied on these systems in
            daily operations.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <div
              key={item.id}
              className="testimonial-card flex flex-col justify-between rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-6 transition-colors duration-200 hover:border-[#1E4D40]/40"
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

        {extraTestimonials.length > 0 && (
          <div
            aria-hidden={!showAll}
            className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showAll
                ? "grid-rows-[1fr] opacity-100"
                : "pointer-events-none grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="grid gap-5 pt-5 md:grid-cols-2 lg:grid-cols-3">
                {extraTestimonials.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-6 transition-colors duration-200 hover:border-[#1E4D40]/40"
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
          </div>
        )}

        {testimonials.length > featured.length && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
            >
              <span>
                {showAll
                  ? "Show Featured Reviews Only"
                  : `View All ${testimonials.length} Reviews`}
              </span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  showAll ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
