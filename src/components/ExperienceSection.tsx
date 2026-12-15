"use client";

import { useRef } from "react";
import { Briefcase, GraduationCap, CheckCircle2 } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

const EXPERIENCES = [
  {
    role: "Full Stack AI Engineer",
    company: "MultiVision World",
    period: "April 2026 – August 2026",
    highlights: [
      "Engineered an enterprise GRC Compliance platform using Nest.js and Next.js alongside a dedicated FastAPI AI microservice.",
      "Built staging and production Docker Compose environments with automated Jenkins and GitHub CI/CD pipelines for testing and deployment.",
      "Integrated RAG with OpenSearch and Claude API for policy generation, conflict detection, framework control reviews, and automated findings.",
    ],
    stack: ["Nest.js", "Next.js", "FastAPI", "OpenSearch", "Claude API", "Docker", "Jenkins"],
  },
  {
    role: "AI Engineer",
    company: "Upwork (Contract / Independent)",
    period: "September 2025 – Present",
    highlights: [
      "Build and deploy production RAG applications and AI automations in Python, TypeScript, and SQL.",
      "Turn AI prototypes into scalable, reliable features inside existing platforms with real-time data processing.",
      "Deploy cloud workloads across AWS (ECS, Fargate, Lambda, SQS, SES, S3, CloudFront) and Azure (AKS, ACR, PostgreSQL, Blob Storage, Azure AI Foundry).",
      "Cut Lab Explanation Report creation time from ~2 hours to under 5 minutes and reduced cost from ~$40 to ~$0.10 per report.",
    ],
    stack: ["Python", "TypeScript", "SQL", "AWS ECS/Lambda", "Azure AKS", "RAG"],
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

  useGSAP(
    () => {
      gsap.from(".exp-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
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
      id="experience"
      ref={sectionRef}
      className="border-b border-[rgba(244,243,238,0.08)] bg-[#070709] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF2E]">
              Career Track Record
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EE] sm:text-4xl">
              Work Experience &amp; Education
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#9A9891]">
            4+ years shipping production AI microservices, enterprise GRC
            platforms, and high-throughput full-stack systems.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="space-y-6 lg:col-span-8">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.role}`}
                className="exp-card rounded-2xl border border-[rgba(244,243,238,0.1)] bg-[#0E0F13] p-6 sm:p-7 transition-colors hover:border-[#C8FF2E]/35"
              >
                <div className="flex flex-col gap-2 border-b border-[rgba(244,243,238,0.08)] pb-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(244,243,238,0.12)] bg-[#14161C] text-[#C8FF2E]">
                      <Briefcase className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#F4F3EE] sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#C8FF2E]">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tech text-xs text-[#9A9891]">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9A9891]"
                    >
                      <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#22B07D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[rgba(244,243,238,0.08)] bg-[#14161C] px-2.5 py-1 font-mono-tech text-[11px] text-[#F4F3EE]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Education & Hiring Highlights Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="exp-card rounded-2xl border border-[rgba(244,243,238,0.1)] bg-[#0E0F13] p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(244,243,238,0.12)] bg-[#14161C] text-[#C8FF2E]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#9A9891]">
                  Education
                </span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#F4F3EE]">
                B.S. in Software Engineering
              </h3>
              <p className="mt-1 text-sm text-[#C8FF2E]">
                COMSATS University Islamabad
              </p>
              <p className="mt-2 font-mono-tech text-xs text-[#9A9891]">
                Graduated January 2023
              </p>
            </div>

            <div className="exp-card rounded-2xl border border-[#C8FF2E]/25 bg-[#0E0F13] p-6">
              <p className="font-mono-tech text-xs uppercase tracking-wider text-[#C8FF2E]">
                Verified Production Impact
              </p>
              <div className="mt-5 space-y-5">
                <div className="border-b border-[rgba(244,243,238,0.08)] pb-4">
                  <p className="font-display text-2xl font-bold text-[#F4F3EE]">
                    13K+ Orders / $400K+
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A9891]">
                    Processed by the AuthorTales microservices AI publishing
                    engine built on Next.js, Node.js, Docker, and AWS.
                  </p>
                </div>
                <div className="border-b border-[rgba(244,243,238,0.08)] pb-4">
                  <p className="font-display text-2xl font-bold text-[#C8FF2E]">
                    ~2 hrs → &lt;5 mins
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A9891]">
                    Reduced Lab Explanation Report generation latency and cut
                    per-report cost from ~$40 to ~$0.10.
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl font-bold text-[#F4F3EE]">
                    Team Leadership
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9A9891]">
                    Led engineering teams of 2–4 developers across LangGraph
                    health agents (Vera) and Kubernetes agentic platforms
                    (TrustedICs).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
