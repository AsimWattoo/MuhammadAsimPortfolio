"use client";

import { useRef } from "react";
import { Briefcase, GraduationCap, ArrowRight } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionCurve } from "@/components/SectionCurve";

const EXPERIENCES = [
  {
    role: "Full Stack AI Engineer",
    company: "MultiVision World",
    period: "April 2026 – August 2026",
    highlights: [
      "Engineered an enterprise GRC Compliance platform using Nest.js and Next.js alongside a dedicated FastAPI AI microservice.",
      "Created staging and production Docker Compose setups with automated Jenkins and GitHub CI/CD pipelines for testing and deployment.",
      "Integrated RAG with OpenSearch and Claude API for policy generation, conflict detection, framework control reviews, and automated findings.",
    ],
    stack: [
      "Nest.js",
      "Next.js",
      "FastAPI",
      "OpenSearch",
      "Claude API",
      "Docker",
      "Jenkins",
    ],
  },
  {
    role: "AI Engineer",
    company: "Upwork (Contract / Independent)",
    period: "September 2025 – Present",
    highlights: [
      "Build and deploy production RAG applications and AI automations in Python, TypeScript, and SQL.",
      "Turn AI prototypes into scalable, reliable features inside existing platforms with real-time data processing.",
      "Deploy workloads across AWS (ECS, Fargate, Lambda, SQS, SES, S3, CloudFront) and Azure (AKS, ACR, PostgreSQL, Blob Storage, Azure AI Foundry).",
      "Cut Lab Explanation Report creation time from ~2 hours to under 5 minutes and reduced cost from ~$40 to ~$0.10 per report.",
    ],
    stack: [
      "Python",
      "TypeScript",
      "SQL",
      "AWS ECS & Lambda",
      "Azure AKS",
      "RAG",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "Fiverr (Contract / Independent)",
    period: "July 2020 – September 2025",
    highlights: [
      "Built and deployed web applications and ERP systems in TypeScript and JavaScript with robust data integration APIs.",
      "Developed LLM-powered analytics platforms using vector databases to deliver actionable business insights.",
      "Scaled real-time chat platforms and web tools with Docker and AWS.",
    ],
    stack: ["TypeScript", "JavaScript", "Vector DBs", "Docker", "AWS", "APIs"],
  },
];

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".exp-reveal", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        if (timelineWrapRef.current && timelineLineRef.current) {
          gsap.fromTo(
            timelineLineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timelineWrapRef.current,
                start: "top 70%",
                end: "bottom 55%",
                scrub: 0.25,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      data-parallax-section
      className="relative z-20 bg-[#F2EFE9] pt-14 pb-24 sm:pt-20 sm:pb-32 lg:pt-28 lg:pb-40"
    >
      <SectionCurve fill="#F2EFE9" variant="left-sweep" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E4D40]">
              02 — Experience &amp; Education
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
              Where I&apos;ve Built &amp; Shipped
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
            A track record of turning complex LLM and data workflows into
            dependable software used by real teams and customers.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Timeline with Self-Drawing Progress Line */}
          <div
            ref={timelineWrapRef}
            className="exp-timeline-wrap relative space-y-5 pl-7 sm:pl-9 lg:col-span-8"
          >
            <div
              aria-hidden="true"
              className="absolute top-[38px] bottom-3 left-[10px] w-[2px] -translate-x-1/2 bg-[#E5E0D8] sm:left-[12px]"
            >
              <div
                ref={timelineLineRef}
                className="h-full w-full origin-top bg-[#1E4D40] will-change-transform"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.role}`}
                className="exp-reveal relative rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-6 sm:p-8 transition-colors duration-200 hover:border-[#1E4D40]/40"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[19px] top-8 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#1E4D40] bg-[#FAF8F5] sm:-left-[25px]"
                />
                <div className="flex flex-col gap-2 border-b border-[#E5E0D8] pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F0ED] text-[#1E4D40]">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#18181B]">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#1E4D40]">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs text-[#52525B]">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52525B]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E4D40]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-1">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#FAF8F5] border border-[#E5E0D8] px-3 py-1 font-mono-tech text-[11px] text-[#52525B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Education & Leadership Sidebar */}
          <div className="space-y-5 lg:col-span-4">
            <div className="exp-reveal rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7F0ED] text-[#1E4D40]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#52525B]">
                  Education
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#18181B]">
                B.S. in Software Engineering
              </h3>
              <p className="mt-1 text-sm font-medium text-[#1E4D40]">
                COMSATS University Islamabad
              </p>
              <p className="mt-2 font-mono-tech text-xs text-[#52525B]">
                Graduated January 2023
              </p>
            </div>

            <div className="exp-reveal rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-6">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-[#1E4D40]">
                Engineering Leadership
              </p>
              <div className="mt-4 space-y-4">
                <div className="border-b border-[#E5E0D8] pb-4">
                  <p className="font-display text-lg font-semibold text-[#18181B]">
                    Vera Health Assistant
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    Lead Engineer (Team of 2) — Multi-namespace RAG, tiered
                    GPT-5.6 / GPT-4o routing, and structured evaluation metrics.
                  </p>
                </div>
                <div className="border-b border-[#E5E0D8] pb-4">
                  <p className="font-display text-lg font-semibold text-[#18181B]">
                    TrustedICs Chip Design
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    Lead Engineer (Team of 4) — Kubernetes-routed agentic EDA
                    platform with live streaming and code review ownership.
                  </p>
                </div>
                <div>
                  <a
                    href="#projects"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#1E4D40] hover:underline"
                  >
                    See selected case studies below
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
