"use client";

import { useRef } from "react";
import Image from "next/image";
import { Cpu, Code2, CloudCog } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Technology } from "@/types/portfolio";

interface TechStackSectionProps {
  technologies: Technology[];
}

const SKILL_DOMAINS = [
  {
    index: "01",
    title: "AI & Agentic Systems",
    icon: Cpu,
    skills: [
      "Production AI",
      "Retrieval-Augmented Generation (RAG)",
      "Hybrid Search (Semantic + Lexical)",
      "LangGraph",
      "LangChain",
      "AI Agents & Orchestration",
      "Prompt Engineering",
      "LLM-Judge Re-Ranking",
      "Guardrails & Tiered Routing",
      "OpenAI (GPT-5.6 / GPT-4o / Embeddings)",
      "Claude API (Sonnet 5)",
      "Gemini",
      "Nano Banana 2",
      "Vapi.ai Voice Agents",
    ],
  },
  {
    index: "02",
    title: "Programming, APIs & Data",
    icon: Code2,
    skills: [
      "Python",
      "FastAPI",
      "TypeScript",
      "JavaScript",
      "Next.js",
      "Node.js",
      "Nest.js",
      "React",
      "API Development",
      "Real-Time Streaming",
      "SQL",
      "PostgreSQL",
      "NoSQL (MongoDB)",
      "Pinecone",
      "OpenSearch",
    ],
  },
  {
    index: "03",
    title: "Cloud, DevOps & Automation",
    icon: CloudCog,
    skills: [
      "AWS (ECS Fargate, Lambda, SQS, S3, SES, CloudFront, ALB, CodePipeline, CodeBuild)",
      "Azure (AKS, ACR, PostgreSQL, Blob Storage, Azure AI Foundry)",
      "Docker & Docker Compose",
      "Kubernetes",
      "CI/CD (Jenkins, GitHub)",
      "Scalable Architecture",
      "n8n",
      "Make.com",
      "Twilio",
      "AWS Textract",
    ],
  },
];

export function TechStackSection({ technologies }: TechStackSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".skill-domain-card", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".tech-pill", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.035,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".tech-logo-grid",
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="stack"
      ref={sectionRef}
      className="border-b border-[rgba(244,243,238,0.08)] bg-[#0E0F13] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF2E]">
              Technical Capabilities &amp; Tooling
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EE] sm:text-4xl">
              Skills &amp; Engineering Stack
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9A9891]">
            4+ years of production experience bridging research-grade LLM
            prototypes and scalable, cloud-deployed AI applications.
          </p>
        </div>

        {/* 3-Column CV Skills Matrix */}
        <div className="grid gap-6 lg:grid-cols-3">
          {SKILL_DOMAINS.map((domain) => {
            const Icon = domain.icon;
            return (
              <div
                key={domain.index}
                className="skill-domain-card flex flex-col rounded-2xl border border-[rgba(244,243,238,0.1)] bg-[#070709] p-6 transition-colors hover:border-[#C8FF2E]/40"
              >
                <div className="mb-5 flex items-center justify-between border-b border-[rgba(244,243,238,0.08)] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(244,243,238,0.12)] bg-[#14161C] text-[#C8FF2E]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F4F3EE]">
                      {domain.title}
                    </h3>
                  </div>
                  <span className="font-mono-tech text-xs text-[#9A9891]">
                    {domain.index}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[rgba(244,243,238,0.1)] bg-[#14161C] px-2.5 py-1.5 font-mono-tech text-[11px] leading-snug text-[#F4F3EE]/90 transition-colors hover:border-[#C8FF2E]/40 hover:text-[#C8FF2E]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Technology Logos */}
        <div className="tech-logo-grid mt-10 border-t border-[rgba(244,243,238,0.08)] pt-10">
          <p className="mb-5 font-mono-tech text-xs uppercase tracking-wider text-[#9A9891]">
            Core Platforms &amp; Runtimes
          </p>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="tech-pill flex items-center gap-3 rounded-xl border border-[rgba(244,243,238,0.1)] bg-[#070709] px-4 py-3 transition-colors hover:border-[#C8FF2E]/40"
              >
                <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-md bg-white/95 p-1">
                  <Image
                    src={tech.src}
                    alt={tech.name}
                    fill
                    className="object-contain p-0.5"
                    sizes="28px"
                  />
                </div>
                <span className="truncate text-sm font-medium text-[#F4F3EE]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
