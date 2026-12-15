"use client";

import { useRef } from "react";
import { PhoneCall, Bot, Workflow, Layers } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";

const CAPABILITIES = [
  {
    index: "01",
    title: "24/7 Voice AI Receptionists",
    description:
      "Production telephony agents built with Vapi.ai and Twilio that answer every inbound call, qualify leads, book appointments, and sync debriefs straight to your CRM.",
    icon: PhoneCall,
    tags: ["Vapi.ai", "Twilio", "Realtime Voice", "CRM Sync"],
  },
  {
    index: "02",
    title: "Multi-Agent & RAG Engines",
    description:
      "Zero-hallucination semantic search and structured-output pipelines using OpenAI, Claude, Gemini, and Pinecone to turn internal docs and PDFs into instant answers.",
    icon: Bot,
    tags: ["OpenAI", "Claude", "Pinecone", "Vector RAG"],
  },
  {
    index: "03",
    title: "Autonomous Ops & OCR",
    description:
      "End-to-end n8n and Make.com workflows with AWS Textract invoice parsing, Gotenberg PDF report generation, and automated email/WhatsApp triage.",
    icon: Workflow,
    tags: ["n8n", "AWS Textract", "Gotenberg", "WhatsApp"],
  },
  {
    index: "04",
    title: "Full-Stack AI Platforms",
    description:
      "High-performance web applications, custom headless CMSs, and AI-powered SaaS products engineered with Next.js, React, Node.js, TypeScript, and PostgreSQL.",
    icon: Layers,
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
];

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".cap-card", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="border-b border-[rgba(244,243,238,0.08)] bg-[#0E0F13] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF2E]">
              Core Architecture
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EE] sm:text-4xl">
              What I Engineer
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9A9891]">
            Practical, production-hardened AI systems designed to follow strict
            business rules—never brittle demos.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.index}
                className="cap-card group flex flex-col justify-between rounded-2xl border border-[rgba(244,243,238,0.1)] bg-[#070709] p-6 transition-colors hover:border-[#C8FF2E]/40"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(244,243,238,0.12)] bg-[#14161C] text-[#C8FF2E] transition-transform group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono-tech text-xs text-[#9A9891]">
                      {cap.index}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#F4F3EE]">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9A9891]">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[rgba(244,243,238,0.08)] pt-4">
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#14161C] px-2 py-0.5 font-mono-tech text-[11px] text-[#9A9891]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
