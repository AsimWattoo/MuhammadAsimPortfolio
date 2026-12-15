"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Search, PlayCircle, X } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project, Testimonial } from "@/types/portfolio";
import { ProjectModal } from "@/components/ProjectModal";

interface ProjectsSectionProps {
  projects: Project[];
  testimonials: Testimonial[];
}

const FILTER_GROUPS = [
  { id: "all", label: "All Systems" },
  { id: "voice-chat", label: "Voice & Chat AI" },
  { id: "automation", label: "Automation & OCR" },
  { id: "platforms", label: "AI Platforms & Web" },
] as const;

type FilterId = (typeof FILTER_GROUPS)[number]["id"];

function matchesFilterGroup(project: Project, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "voice-chat") {
    return (
      project.tags.includes("Voice") ||
      project.tags.includes("Chatbot") ||
      project.category === "Voice Automation" ||
      project.category === "Chatbot"
    );
  }
  if (filter === "automation") {
    return (
      project.tags.includes("Automation") ||
      project.tags.includes("Workflow") ||
      project.tags.includes("Scraping") ||
      project.tags.includes("Data Entry") ||
      project.tags.includes("Email")
    ) && !project.tags.includes("Voice") && !project.tags.includes("Chatbot");
  }
  return (
    project.tags.includes("Website") ||
    project.tags.includes("Development") ||
    project.tags.includes("CMS")
  );
}

export function ProjectsSection({
  projects,
  testimonials,
}: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (!matchesFilterGroup(project, activeFilter)) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.market.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.tools.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [projects, activeFilter, searchQuery]);

  useGSAP(
    () => {
      gsap.from(".projects-header", {
        y: 24,
        opacity: 0,
        duration: 0.65,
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

  const selectedTestimonial = useMemo(() => {
    if (!selectedProject?.testimonialId) return undefined;
    return testimonials.find((t) => t.id === selectedProject.testimonialId);
  }, [selectedProject, testimonials]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="border-b border-[rgba(244,243,238,0.08)] bg-[#070709] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="projects-header mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#C8FF2E]">
              Selected Work // {projects.length} Shipped Systems
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EE] sm:text-5xl">
              Production Portfolio
            </h2>
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A9891]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search AI, n8n, Vapi, Next.js..."
              className="w-full rounded-full border border-[rgba(244,243,238,0.14)] bg-[#0E0F13] py-2.5 pl-10 pr-9 text-sm text-[#F4F3EE] placeholder:text-[#9A9891]/70 focus:border-[#C8FF2E] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9891] hover:text-[#F4F3EE]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {FILTER_GROUPS.map((group) => {
            const isActive = activeFilter === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveFilter(group.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                  isActive
                    ? "bg-[#C8FF2E] text-[#070709] font-semibold"
                    : "border border-[rgba(244,243,238,0.12)] bg-[#0E0F13] text-[#9A9891] hover:border-[rgba(244,243,238,0.3)] hover:text-[#F4F3EE]"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[rgba(244,243,238,0.1)] bg-[#0E0F13] p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#F4F3EE]">
              No matching systems found
            </p>
            <p className="mt-2 text-sm text-[#9A9891]">
              Try clearing your search or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all");
                setSearchQuery("");
              }}
              className="mt-5 rounded-full border border-[rgba(244,243,238,0.16)] px-4 py-2 text-xs font-medium text-[#C8FF2E] hover:bg-[#14161C]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const cover = project.image || project.images?.[0];
              const hasVideo = Boolean(
                project.video || (project.videos && project.videos.length > 0)
              );

              return (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[rgba(244,243,238,0.1)] bg-[#0E0F13] transition-all duration-300 hover:-translate-y-1 hover:border-[#C8FF2E]/45"
                >
                  {/* Cover */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[rgba(244,243,238,0.08)] bg-[#14161C]">
                    {cover ? (
                      <Image
                        src={cover}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#9A9891]">
                        {project.category}
                      </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="rounded-full border border-[rgba(244,243,238,0.16)] bg-[#070709]/85 px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#F4F3EE] backdrop-blur-md">
                        {project.market}
                      </span>
                    </div>

                    {hasVideo && (
                      <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-[#070709]/85 px-2.5 py-1 font-mono-tech text-[10px] text-[#C8FF2E] backdrop-blur-md">
                        <PlayCircle className="h-3 w-3" />
                        <span>Demo</span>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#C8FF2E]">
                          {project.category}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#9A9891] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8FF2E]" />
                      </div>

                      <h3 className="font-display text-lg font-bold leading-snug text-[#F4F3EE] group-hover:text-[#C8FF2E] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#9A9891]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[rgba(244,243,238,0.08)] pt-4">
                      {project.tools.slice(0, 4).map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-[rgba(244,243,238,0.08)] bg-[#14161C] px-2 py-0.5 font-mono-tech text-[11px] text-[#9A9891]"
                        >
                          {tool}
                        </span>
                      ))}
                      {project.tools.length > 4 && (
                        <span className="rounded-md bg-[#14161C] px-2 py-0.5 font-mono-tech text-[11px] text-[#C8FF2E]">
                          +{project.tools.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        key={selectedProject?.id ?? "closed"}
        project={selectedProject}
        testimonial={selectedTestimonial}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
