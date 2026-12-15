"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ExternalLink, Quote, Play, Layers } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Project, Testimonial } from "@/types/portfolio";

interface ProjectModalProps {
  project: Project | null;
  testimonial?: Testimonial;
  onClose: () => void;
}

export function ProjectModal({
  project,
  testimonial,
  onClose,
}: ProjectModalProps) {
  const defaultMedia = (() => {
    if (!project) return null;
    const videoSrc = project.video || project.videos?.[0];
    const imageSrc = project.image || project.images?.[0];
    if (videoSrc) return { type: "video" as const, src: videoSrc };
    if (imageSrc) return { type: "image" as const, src: imageSrc };
    return null;
  })();

  const [activeMedia, setActiveMedia] = useState<{
    type: "image" | "video";
    src: string;
  } | null>(defaultMedia);

  const panelRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!project || !panelRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          panelRef.current,
          { y: 14, scale: 0.97, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.28, ease: "power2.out" }
        );
      });
    },
    { scope: panelRef, dependencies: [project?.id] }
  );

  useEffect(() => {
    if (!project) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const allImages = Array.from(
    new Set(
      [...(project.image ? [project.image] : []), ...(project.images || [])].filter(
        Boolean
      )
    )
  );
  const allVideos = Array.from(
    new Set(
      [...(project.video ? [project.video] : []), ...(project.videos || [])].filter(
        Boolean
      )
    )
  );

  const feedbackQuote = project.feedback
    ? {
        name: project.feedback.clientName,
        role: project.feedback.role,
        quote: project.feedback.comment,
      }
    : testimonial
      ? {
          name: testimonial.name,
          role: testimonial.role !== "N/A" ? testimonial.role : "Verified Client",
          quote: testimonial.content,
        }
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/60 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        ref={panelRef}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5E0D8] bg-[#FFFFFF]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-lg bg-[#E7F0ED] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#1E4D40]">
              {project.category}
            </span>
            <span className="font-mono-tech text-xs text-[#52525B]">
              {project.market}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FAF8F5] text-[#18181B] transition-colors duration-200 hover:border-[#1E4D40] hover:text-[#1E4D40]"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#18181B] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                {project.description}
              </p>
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#1E4D40] px-4 py-2.5 text-xs font-medium text-[#FAF8F5] transition-colors duration-200 hover:bg-[#163B31]"
              >
                Visit Live
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Main Media Viewer */}
          {activeMedia && (
            <div className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-[#FAF8F5]">
              {activeMedia.type === "video" ? (
                <video
                  key={activeMedia.src}
                  src={activeMedia.src}
                  controls
                  playsInline
                  className="max-h-[420px] w-full bg-[#18181B] object-contain"
                />
              ) : (
                <div className="relative aspect-video w-full bg-[#F2EFE9]">
                  <Image
                    src={activeMedia.src}
                    alt={project.title}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 100vw, 850px"
                  />
                </div>
              )}
            </div>
          )}

          {/* Media Thumbnails */}
          {(allVideos.length > 0 || allImages.length > 1) && (
            <div className="flex gap-2.5 overflow-x-auto pb-2">
              {allVideos.map((vid) => {
                const isSelected =
                  activeMedia?.type === "video" && activeMedia.src === vid;
                return (
                  <button
                    key={vid}
                    type="button"
                    onClick={() => setActiveMedia({ type: "video", src: vid })}
                    className={`flex h-16 w-24 shrink-0 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border text-xs transition-colors ${
                      isSelected
                        ? "border-[#1E4D40] bg-[#E7F0ED] text-[#1E4D40]"
                        : "border-[#E5E0D8] bg-[#FAF8F5] text-[#52525B] hover:text-[#18181B]"
                    }`}
                  >
                    <Play className="h-4 w-4" />
                    <span className="font-mono-tech text-[10px]">Video</span>
                  </button>
                );
              })}

              {allImages.map((img, idx) => {
                const isSelected =
                  activeMedia?.type === "image" && activeMedia.src === img;
                return (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveMedia({ type: "image", src: img })}
                    className={`relative h-16 w-24 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition-all ${
                      isSelected
                        ? "border-[#1E4D40] ring-2 ring-[#1E4D40]/30"
                        : "border-[#E5E0D8] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} screenshot ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#52525B]">
              <Layers className="h-3.5 w-3.5 text-[#1E4D40]" />
              <span>Architecture &amp; Tools</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-[#E5E0D8] bg-[#FAF8F5] px-3 py-1.5 font-mono-tech text-xs text-[#18181B]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Client Feedback */}
          {feedbackQuote && (
            <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF8F5] p-5">
              <div className="mb-2 flex items-center gap-2 text-[#1E4D40]">
                <Quote className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-wider">
                  Client Feedback
                </span>
              </div>
              <p className="text-sm italic leading-relaxed text-[#18181B]">
                &ldquo;{feedbackQuote.quote}&rdquo;
              </p>
              <p className="mt-3 font-mono-tech text-xs text-[#52525B]">
                — {feedbackQuote.name} ({feedbackQuote.role})
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
