"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ExternalLink, Quote, Play, Layers } from "lucide-react";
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070709]/85 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[rgba(244,243,238,0.16)] bg-[#0E0F13] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[rgba(244,243,238,0.1)] bg-[#0E0F13]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#C8FF2E]/30 bg-[#C8FF2E]/10 px-3 py-0.5 font-mono-tech text-[11px] text-[#C8FF2E]">
              {project.category}
            </span>
            <span className="font-mono-tech text-xs text-[#9A9891]">
              {project.market}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(244,243,238,0.14)] bg-[#14161C] text-[#F4F3EE] transition-colors hover:border-[#C8FF2E] hover:text-[#C8FF2E]"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F3EE] sm:text-3xl">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9A9891] sm:text-base">
                {project.description}
              </p>
            </div>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#C8FF2E] px-4 py-2 text-xs font-semibold text-[#070709] transition-transform hover:scale-[1.03]"
              >
                Visit Live
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          {/* Main Media Viewer */}
          {activeMedia && (
            <div className="overflow-hidden rounded-xl border border-[rgba(244,243,238,0.12)] bg-[#070709]">
              {activeMedia.type === "video" ? (
                <video
                  key={activeMedia.src}
                  src={activeMedia.src}
                  controls
                  playsInline
                  className="max-h-[420px] w-full bg-black object-contain"
                />
              ) : (
                <div className="relative aspect-video w-full bg-[#14161C]">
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
                    className={`flex h-16 w-24 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border text-xs transition-colors ${
                      isSelected
                        ? "border-[#C8FF2E] bg-[#C8FF2E]/10 text-[#C8FF2E]"
                        : "border-[rgba(244,243,238,0.12)] bg-[#14161C] text-[#9A9891] hover:text-[#F4F3EE]"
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
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition-all ${
                      isSelected
                        ? "border-[#C8FF2E] ring-1 ring-[#C8FF2E]"
                        : "border-[rgba(244,243,238,0.12)] opacity-70 hover:opacity-100"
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
            <div className="mb-3 flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#9A9891]">
              <Layers className="h-3.5 w-3.5 text-[#C8FF2E]" />
              <span>Architecture &amp; Tools</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-[rgba(244,243,238,0.12)] bg-[#14161C] px-3 py-1.5 font-mono-tech text-xs text-[#F4F3EE]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Client Feedback */}
          {feedbackQuote && (
            <div className="rounded-xl border border-[rgba(244,243,238,0.1)] bg-[#070709] p-5">
              <div className="mb-2 flex items-center gap-2 text-[#C8FF2E]">
                <Quote className="h-4 w-4" />
                <span className="font-mono-tech text-[11px] uppercase tracking-wider">
                  Client Feedback
                </span>
              </div>
              <p className="text-sm italic leading-relaxed text-[#F4F3EE]/90">
                &ldquo;{feedbackQuote.quote}&rdquo;
              </p>
              <p className="mt-3 font-mono-tech text-xs text-[#9A9891]">
                — {feedbackQuote.name} ({feedbackQuote.role})
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
