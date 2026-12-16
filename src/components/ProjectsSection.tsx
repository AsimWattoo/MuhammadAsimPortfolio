"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Search, PlayCircle, X, ChevronDown } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project, Testimonial } from "@/types/portfolio";
import { ProjectModal } from "@/components/ProjectModal";
import { SectionCurve } from "@/components/SectionCurve";

interface ProjectsSectionProps {
  projects: Project[];
  testimonials: Testimonial[];
}

const FEATURED_IDS = [
  "authortales",
  "youth-revisited-chatbot",
  "youth-revisited-voice-agent",
  "lab-report-automation",
  "bbpp-voice-receptionist",
  "bbpp-invoice-parsing-automation",
];

const MOBILE_FEATURED_COUNT = 3;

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
      (project.tags.includes("Automation") ||
        project.tags.includes("Workflow") ||
        project.tags.includes("Scraping") ||
        project.tags.includes("Data Entry") ||
        project.tags.includes("Email")) &&
      !project.tags.includes("Voice") &&
      !project.tags.includes("Chatbot")
    );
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
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isFiltering = activeFilter !== "all" || searchQuery.trim().length > 0;

  const { primaryProjects, extraProjects } = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = projects.filter((project) => {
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

    if (isFiltering) {
      return { primaryProjects: filtered, extraProjects: [] as Project[] };
    }

    const curated = filtered.filter((p) => FEATURED_IDS.includes(p.id));
    const primary = isMobile ? curated.slice(0, MOBILE_FEATURED_COUNT) : curated;
    const primaryIds = new Set(primary.map((p) => p.id));
    const extra = filtered.filter((p) => !primaryIds.has(p.id));
    return { primaryProjects: primary, extraProjects: extra };
  }, [projects, activeFilter, searchQuery, isFiltering, isMobile]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".projects-header", {
          y: 18,
          opacity: 0,
          duration: 0.65,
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

  const selectedTestimonial = useMemo(() => {
    if (!selectedProject?.testimonialId) return undefined;
    return testimonials.find((t) => t.id === selectedProject.testimonialId);
  }, [selectedProject, testimonials]);

  return (
    <>
      <section
        id="projects"
        ref={sectionRef}
        data-parallax-section
        className="relative z-30 bg-[#0F2922] pt-14 pb-24 sm:pt-20 sm:pb-32 lg:pt-28 lg:pb-40"
      >
      <SectionCurve fill="#0F2922" variant="center-bulge" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="projects-header mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#86C7B3]">
              03 — Selected Case Studies
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#FAF8F5] sm:text-4xl">
              Production Systems in Detail
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#C7D6D0]">
              Click any project to inspect its architecture, screenshots, demo
              video, and client outcome.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-72">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9BB8AE]" />
            <input
              id="project-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by tool or domain..."
              className="min-h-[44px] w-full rounded-full border border-[#235446] bg-[#16382F] py-2.5 pl-10 pr-9 text-sm text-[#FAF8F5] placeholder:text-[#9BB8AE]/80 focus:border-[#86C7B3] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#9BB8AE] hover:text-[#FAF8F5]"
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
                className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-[#FAF8F5] text-[#0F2922]"
                    : "border border-[#235446] bg-[#16382F] text-[#D7E4DF] hover:border-[#86C7B3]/60 hover:text-[#FAF8F5]"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {primaryProjects.length === 0 ? (
          <div className="rounded-3xl border border-[#235446] bg-[#16382F] p-12 text-center">
            <p className="font-display text-lg font-semibold text-[#FAF8F5]">
              No matching systems found
            </p>
            <p className="mt-2 text-sm text-[#C7D6D0]">
              Try clearing your search or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter("all");
                setSearchQuery("");
              }}
              className="mt-5 min-h-[44px] cursor-pointer rounded-full border border-[#235446] bg-[#FAF8F5] px-5 py-2 text-xs font-medium text-[#0F2922] hover:bg-[#E7F0ED]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {primaryProjects.map((project) => {
                const cover = project.image || project.images?.[0];
                const hasVideo = Boolean(
                  project.video || (project.videos && project.videos.length > 0)
                );

                return (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-[#E6E1D6] shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECE7DD] hover:shadow-xl"
                  >
                    {/* Cover */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DDD7CA]">
                      {cover ? (
                        <Image
                          src={cover}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#4A4A52]">
                          {project.category}
                        </div>
                      )}

                      <div className="absolute top-3 left-3">
                        <span className="rounded-full bg-[#EAE5DC]/92 px-3 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#18181B] backdrop-blur-sm">
                          {project.market}
                        </span>
                      </div>

                      {hasVideo && (
                        <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-[#1E4D40]/95 px-3 py-1 font-mono-tech text-[10px] text-[#FAF8F5] backdrop-blur-sm">
                          <PlayCircle className="h-3 w-3" />
                          <span>Demo</span>
                        </div>
                      )}
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#1E4D40]">
                            {project.category}
                          </span>
                          <ArrowUpRight className="h-4 w-4 text-[#4A4A52] transition-colors group-hover:text-[#1E4D40]" />
                        </div>

                        <h3 className="font-display text-xl font-semibold leading-snug text-[#18181B] transition-colors group-hover:text-[#1E4D40]">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4A4A52]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#D5CEC0] pt-4">
                        {project.tools.slice(0, 4).map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-[#D5CEC0] bg-[#EFECE4] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#4A4A52]"
                          >
                            {tool}
                          </span>
                        ))}
                        {project.tools.length > 4 && (
                          <span className="rounded-full bg-[#D7E4DF] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#1E4D40]">
                            +{project.tools.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {!isFiltering && extraProjects.length > 0 && (
              <div
                aria-hidden={!showAll}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  showAll
                    ? "grid-rows-[1fr] opacity-100"
                    : "pointer-events-none grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-6 pt-6 md:grid-cols-2 lg:grid-cols-3">
                    {extraProjects.map((project) => {
                      const cover = project.image || project.images?.[0];
                      const hasVideo = Boolean(
                        project.video || (project.videos && project.videos.length > 0)
                      );

                      return (
                        <article
                          key={project.id}
                          onClick={() => setSelectedProject(project)}
                          className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl bg-[#E6E1D6] shadow-lg shadow-black/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECE7DD] hover:shadow-xl"
                        >
                          {/* Cover */}
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#DDD7CA]">
                            {cover ? (
                              <Image
                                src={cover}
                                alt={project.title}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center font-mono-tech text-xs text-[#4A4A52]">
                                {project.category}
                              </div>
                            )}

                            <div className="absolute top-3 left-3">
                              <span className="rounded-full bg-[#EAE5DC]/92 px-3 py-1 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-[#18181B] backdrop-blur-sm">
                                {project.market}
                              </span>
                            </div>

                            {hasVideo && (
                              <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-[#1E4D40]/95 px-3 py-1 font-mono-tech text-[10px] text-[#FAF8F5] backdrop-blur-sm">
                                <PlayCircle className="h-3 w-3" />
                                <span>Demo</span>
                              </div>
                            )}
                          </div>

                          {/* Body */}
                          <div className="flex flex-1 flex-col justify-between p-6">
                            <div>
                              <div className="mb-2 flex items-center justify-between">
                                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#1E4D40]">
                                  {project.category}
                                </span>
                                <ArrowUpRight className="h-4 w-4 text-[#4A4A52] transition-colors group-hover:text-[#1E4D40]" />
                              </div>

                              <h3 className="font-display text-xl font-semibold leading-snug text-[#18181B] transition-colors group-hover:text-[#1E4D40]">
                                {project.title}
                              </h3>

                              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4A4A52]">
                                {project.description}
                              </p>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#D5CEC0] pt-4">
                              {project.tools.slice(0, 4).map((tool) => (
                                <span
                                  key={tool}
                                  className="rounded-full border border-[#D5CEC0] bg-[#EFECE4] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#4A4A52]"
                                >
                                  {tool}
                                </span>
                              ))}
                              {project.tools.length > 4 && (
                                <span className="rounded-full bg-[#D7E4DF] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#1E4D40]">
                                  +{project.tools.length - 4}
                                </span>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Calm Expand/Collapse Archive Toggle */}
        {!isFiltering && projects.length > (isMobile ? MOBILE_FEATURED_COUNT : FEATURED_IDS.length) && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#235446] bg-[#16382F] px-6 py-3 text-sm font-medium text-[#FAF8F5] transition-colors duration-200 hover:border-[#86C7B3] hover:bg-[#1B453A]"
            >
              <span>
                {showAll
                  ? "Show Curated Highlights Only"
                  : `View All ${projects.length} Shipped Systems`}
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

      <ProjectModal
        key={selectedProject?.id ?? "closed"}
        project={selectedProject}
        testimonial={selectedTestimonial}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
