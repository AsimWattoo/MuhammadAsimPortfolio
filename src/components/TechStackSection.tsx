"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Activity,
  Braces,
  ChevronDown,
  Cpu,
  FileText,
  PhoneCall,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionCurve } from "@/components/SectionCurve";

type SkillCategory =
  | "all"
  | "ai"
  | "engineering"
  | "data"
  | "cloud"
  | "automation";

interface SkillItem {
  name: string;
  detail: string;
  category: Exclude<SkillCategory, "all">;
  logoSrc?: string;
  icon?: LucideIcon;
}

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Agents" },
  { id: "engineering", label: "Languages & Frameworks" },
  { id: "data", label: "Data & Vector Search" },
  { id: "cloud", label: "Cloud & DevOps" },
  { id: "automation", label: "Automation & Ops" },
];

const SKILLS: SkillItem[] = [
  // AI & Agents
  {
    name: "OpenAI",
    detail: "GPT-5.6, GPT-4o & Embeddings",
    category: "ai",
    logoSrc: "/assets/technologies/open-ai-dark.png",
  },
  {
    name: "Claude AI",
    detail: "Sonnet 5 & Policy RAG",
    category: "ai",
    logoSrc: "/assets/technologies/claude.png",
  },
  {
    name: "Gemini",
    detail: "Multimodal & Triage",
    category: "ai",
    logoSrc: "/assets/technologies/gemini-dark.png",
  },
  {
    name: "LangGraph",
    detail: "Stateful Agent Workflows",
    category: "ai",
    logoSrc: "/assets/technologies/logos/langgraph.svg",
  },
  {
    name: "LangChain",
    detail: "LLM Chains & Tooling",
    category: "ai",
    logoSrc: "/assets/technologies/logos/langchain.svg",
  },
  {
    name: "Model Context Protocol",
    detail: "MCP Servers & OAuth 2.1",
    category: "ai",
    logoSrc: "/assets/technologies/logos/mcp.svg",
  },
  {
    name: "RAG Systems",
    detail: "Hybrid Search & Re-Ranking",
    category: "ai",
    icon: Search,
  },
  {
    name: "Structured Outputs",
    detail: "Constrained JSON Schemas",
    category: "ai",
    icon: Braces,
  },
  {
    name: "AI Guardrails",
    detail: "Tiered Routing & Safety",
    category: "ai",
    icon: ShieldCheck,
  },
  {
    name: "Agent Evaluation",
    detail: "Accuracy & LLM-Judge Evals",
    category: "ai",
    icon: Activity,
  },
  {
    name: "Prompt Engineering",
    detail: "Deterministic Reasoning",
    category: "ai",
    icon: Sparkles,
  },
  {
    name: "Vapi.ai",
    detail: "24/7 Voice Receptionists",
    category: "ai",
    logoSrc: "/assets/technologies/vapi.ai.png",
  },
  {
    name: "Retell.ai",
    detail: "Low-Latency Voice Agents",
    category: "ai",
    icon: PhoneCall,
  },
  {
    name: "Nano Banana 2",
    detail: "Consistent Image Generation",
    category: "ai",
    icon: Cpu,
  },

  // Languages & Frameworks
  {
    name: "Python",
    detail: "AI & Backend Services",
    category: "engineering",
    logoSrc: "/assets/technologies/python.png",
  },
  {
    name: "FastAPI",
    detail: "High-Speed AI Microservices",
    category: "engineering",
    logoSrc: "/assets/technologies/logos/fastapi.svg",
  },
  {
    name: "TypeScript",
    detail: "Full-Stack Type Safety",
    category: "engineering",
    logoSrc: "/assets/technologies/typescript.png",
  },
  {
    name: "JavaScript",
    detail: "Web & Async Runtimes",
    category: "engineering",
    logoSrc: "/assets/technologies/javascript.png",
  },
  {
    name: "Next.js",
    detail: "App Router & SSR",
    category: "engineering",
    logoSrc: "/assets/technologies/logos/nextjs.svg",
  },
  {
    name: "Node.js",
    detail: "Scalable APIs & Workers",
    category: "engineering",
    logoSrc: "/assets/technologies/node js.png",
  },
  {
    name: "Nest.js",
    detail: "Enterprise GRC Backends",
    category: "engineering",
    logoSrc: "/assets/technologies/logos/nestjs.svg",
  },
  {
    name: "Express.js",
    detail: "REST & Webhook Services",
    category: "engineering",
    logoSrc: "/assets/technologies/logos/expressjs.svg",
  },
  {
    name: "React",
    detail: "Interactive Interfaces",
    category: "engineering",
    logoSrc: "/assets/technologies/logos/react.svg",
  },
  {
    name: "Socket.io",
    detail: "Real-Time Streaming",
    category: "engineering",
    logoSrc: "/assets/technologies/logos/socketio.svg",
  },
  {
    name: "Tailwind CSS",
    detail: "Responsive Design Systems",
    category: "engineering",
    logoSrc: "/assets/technologies/logos/tailwindcss.svg",
  },

  // Data & Vector Search
  {
    name: "Pinecone",
    detail: "Managed Vector Retrieval",
    category: "data",
    logoSrc: "/assets/technologies/logos/pinecone.svg",
  },
  {
    name: "OpenSearch",
    detail: "Semantic + Lexical Search",
    category: "data",
    logoSrc: "/assets/technologies/logos/opensearch.svg",
  },
  {
    name: "PostgreSQL",
    detail: "Relational & SQL Data",
    category: "data",
    logoSrc: "/assets/technologies/logos/postgresql.svg",
  },
  {
    name: "MongoDB",
    detail: "NoSQL Document Store",
    category: "data",
    logoSrc: "/assets/technologies/logos/mongodb.svg",
  },
  {
    name: "MySQL",
    detail: "Structured ETL Pipelines",
    category: "data",
    logoSrc: "/assets/technologies/logos/mysql.svg",
  },
  {
    name: "Firebase",
    detail: "Auth & Real-Time Sync",
    category: "data",
    logoSrc: "/assets/technologies/logos/firebase.svg",
  },
  {
    name: "Airtable",
    detail: "Operational Databases",
    category: "data",
    logoSrc: "/assets/technologies/logos/airtable.svg",
  },

  // Cloud & DevOps
  {
    name: "AWS",
    detail: "ECS Fargate, Lambda, SQS, S3",
    category: "cloud",
    logoSrc: "/assets/technologies/logos/aws.svg",
  },
  {
    name: "Azure",
    detail: "AKS, ACR & AI Foundry",
    category: "cloud",
    logoSrc: "/assets/technologies/logos/azure.svg",
  },
  {
    name: "Docker & Compose",
    detail: "Containerized Deployments",
    category: "cloud",
    logoSrc: "/assets/technologies/logos/docker.svg",
  },
  {
    name: "Kubernetes",
    detail: "Cluster & Session Routing",
    category: "cloud",
    logoSrc: "/assets/technologies/logos/kubernetes.svg",
  },
  {
    name: "Jenkins & CI/CD",
    detail: "Jenkins, GitHub & CodeBuild",
    category: "cloud",
    logoSrc: "/assets/technologies/logos/jenkins.svg",
  },
  {
    name: "GitHub Actions",
    detail: "Automated Testing & Deploy",
    category: "cloud",
    logoSrc: "/assets/technologies/logos/githubactions.svg",
  },
  {
    name: "SIP & WebRTC",
    detail: "Carrier Telephony & Audio",
    category: "cloud",
    logoSrc: "/assets/technologies/logos/webrtc.svg",
  },

  // Automation & Ops
  {
    name: "n8n",
    detail: "Autonomous Workflows",
    category: "automation",
    logoSrc: "/assets/technologies/n8n-dark.png",
  },
  {
    name: "Make.com",
    detail: "Operations Automation",
    category: "automation",
    logoSrc: "/assets/technologies/make-com-dark.png",
  },
  {
    name: "Twilio",
    detail: "Telephony & SMS Routing",
    category: "automation",
    logoSrc: "/assets/technologies/logos/twilio.svg",
  },
  {
    name: "WhatsApp API",
    detail: "Omnichannel Support Triage",
    category: "automation",
    logoSrc: "/assets/technologies/logos/whatsapp.svg",
  },
  {
    name: "AWS Textract",
    detail: "Document & Invoice OCR",
    category: "automation",
    logoSrc: "/assets/technologies/logos/aws.svg",
  },
  {
    name: "Gotenberg",
    detail: "Automated PDF Generation",
    category: "automation",
    icon: FileText,
  },
  {
    name: "Google Workspace",
    detail: "Sheets, Drive & Gmail APIs",
    category: "automation",
    logoSrc: "/assets/technologies/logos/googleworkspace.svg",
  },
  {
    name: "GoHighLevel",
    detail: "CRM & Lead Pipelines",
    category: "automation",
    logoSrc: "/assets/technologies/go-high-level.png",
  },
  {
    name: "Resend",
    detail: "Transactional Email APIs",
    category: "automation",
    logoSrc: "/assets/technologies/logos/resend.svg",
  },
  {
    name: "Stripe API",
    detail: "Billing & Subscriptions",
    category: "automation",
    logoSrc: "/assets/technologies/logos/stripe.svg",
  },
];

export function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isFiltering = activeCategory !== "all" || searchQuery.trim().length > 0;
  const initialLimit = isMobile ? 6 : 12;

  const { primarySkills, extraSkills } = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = SKILLS.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.detail.toLowerCase().includes(q)
      );
    });

    if (isFiltering) {
      return { primarySkills: matched, extraSkills: [] as typeof SKILLS };
    }
    return {
      primarySkills: matched.slice(0, initialLimit),
      extraSkills: matched.slice(initialLimit),
    };
  }, [activeCategory, searchQuery, isFiltering, initialLimit]);

  const categoryCounts = useMemo(() => {
    const counts: Record<SkillCategory, number> = {
      all: SKILLS.length,
      ai: 0,
      engineering: 0,
      data: 0,
      cloud: 0,
      automation: 0,
    };
    for (const skill of SKILLS) {
      counts[skill.category] += 1;
    }
    return counts;
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".skills-header", {
          y: 18,
          opacity: 0,
          duration: 0.6,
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
      id="stack"
      ref={sectionRef}
      data-parallax-section
      className="relative z-40 bg-[#F2EFE9] pt-14 pb-24 sm:pt-20 sm:pb-32 lg:pt-28 lg:pb-40"
    >
      <SectionCurve fill="#F2EFE9" variant="right-sweep" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="skills-header mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#1E4D40]">
              04 — Technical Craft
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#18181B] sm:text-4xl">
              Skills, Tools &amp; Technologies
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#52525B]">
              Filter by domain or search to inspect the AI frameworks,
              languages, databases, and cloud infrastructure I ship with.
            </p>
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="skills-search" className="sr-only">
              Search skills and technologies
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525B]" />
            <input
              id="skills-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AWS, MCP, RAG, Python..."
              className="min-h-[44px] w-full rounded-full border border-[#E5E0D8] bg-[#FFFFFF] py-2.5 pl-10 pr-9 text-sm text-[#18181B] placeholder:text-[#52525B]/70 focus:border-[#1E4D40] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#52525B] hover:text-[#18181B]"
                aria-label="Clear skills search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[#1E4D40] text-[#FAF8F5]"
                    : "border border-[#E5E0D8] bg-[#FFFFFF] text-[#52525B] hover:border-[#1E4D40]/40 hover:text-[#18181B]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono-tech text-[10px] ${
                    isActive ? "text-[#FAF8F5]/80" : "text-[#52525B]/75"
                  }`}
                >
                  {categoryCounts[tab.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Cohesive Filterable Grid */}
        {primarySkills.length === 0 ? (
          <div className="rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-10 text-center">
            <p className="font-display text-lg font-medium text-[#18181B]">
              No matching skills found
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 min-h-[44px] cursor-pointer rounded-full border border-[#E5E0D8] px-4 py-2 text-xs font-medium text-[#1E4D40] hover:bg-[#FAF8F5]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {primarySkills.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="flex items-center gap-3.5 rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-4 transition-colors duration-200 hover:border-[#1E4D40]/40"
                  >
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E0D8] bg-[#FAF8F5]">
                      {item.logoSrc ? (
                        <Image
                          src={item.logoSrc}
                          alt={item.name}
                          fill
                          className="object-contain p-1.5"
                          sizes="40px"
                        />
                      ) : Icon ? (
                        <Icon className="h-4 w-4 text-[#1E4D40]" />
                      ) : null}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#18181B]">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-[#52525B]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {!isFiltering && extraSkills.length > 0 && (
              <div
                aria-hidden={!showAll}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showAll
                    ? "grid-rows-[1fr] opacity-100"
                    : "pointer-events-none grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 gap-3.5 pt-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {extraSkills.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.name}
                          className="flex items-center gap-3.5 rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-4 transition-colors duration-200 hover:border-[#1E4D40]/40"
                        >
                          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E5E0D8] bg-[#FAF8F5]">
                            {item.logoSrc ? (
                              <Image
                                src={item.logoSrc}
                                alt={item.name}
                                fill
                                className="object-contain p-1.5"
                                sizes="40px"
                              />
                            ) : Icon ? (
                              <Icon className="h-4 w-4 text-[#1E4D40]" />
                            ) : null}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#18181B]">
                              {item.name}
                            </p>
                            <p className="truncate text-xs text-[#52525B]">
                              {item.detail}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {!isFiltering && SKILLS.length > initialLimit && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
            >
              <span>
                {showAll
                  ? "Show Fewer Skills"
                  : `Show All ${SKILLS.length} Skills`}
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
