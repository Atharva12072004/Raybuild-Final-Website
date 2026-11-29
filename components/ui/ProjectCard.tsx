"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import type { Project } from "@/content/projects";

interface ProjectCardProps {
  project: Project;
  division: "solar" | "construction";
  index?: number;
  compact?: boolean;
}

export default function ProjectCard({
  project,
  division,
  index = 0,
  compact = false,
}: ProjectCardProps) {
  const isSolar = division === "solar";

  const openLeadPopup = () => {
    window.dispatchEvent(
      new CustomEvent(`raybuild-open-${division}-lead-popup`, {
        detail: { projectTitle: project.title },
      })
    );
  };

  return (
    <Reveal delay={(index % 3) * 0.06} className="h-full">
      <article
        role="button"
        tabIndex={0}
        onClick={openLeadPopup}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openLeadPopup();
          }
        }}
        aria-label={`Enquire about ${project.title}`}
        className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 ${
          isSolar
            ? "hover:border-amber-300/90 focus-visible:ring-amber-500"
            : "hover:border-sky-300/90 focus-visible:ring-sky-600"
        }`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
          <Image
            src={project.image}
            alt={project.title}
            fill
            quality={75}
            sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 32vw"
            referrerPolicy="no-referrer"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-50 transition-opacity duration-300 group-hover:opacity-75"
            aria-hidden="true"
          />
        </div>

        <div className={`flex flex-1 flex-col ${compact ? "p-5" : "p-6"}`}>
          <span
            className={`text-xs font-semibold ${
              isSolar ? "text-amber-700" : "text-sky-700"
            }`}
          >
            {project.meta}
          </span>
          <h3
            className={`mt-1.5 font-display font-bold text-slate-950 transition-colors ${
              compact ? "text-lg" : "text-xl"
            } ${isSolar ? "group-hover:text-amber-700" : "group-hover:text-sky-700"}`}
          >
            {project.title}
          </h3>
          {!compact && (
            <p className="mt-2.5 text-sm leading-6 text-slate-600">{project.description}</p>
          )}
          <div
            className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold ${
              isSolar ? "text-amber-700" : "text-[#1E3A5F]"
            }`}
          >
            <span>Enquire About Similar Project</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
