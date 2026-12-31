"use client";

import { ProjectLink } from "@/components/project-page-transition";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { ProjectLogo } from "@/components/selected-work/project-logo";
import type { Project } from "@/lib/projects";

const PREVIEW_WIDTH = 288;
const PREVIEW_OFFSET = 24;
const FOLLOW_EASING = 0.15;

const smooth =
  "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function ProjectRow({ project }: { project: Project }) {
  const LinkArrow = project.caseStudy ? ArrowRightIcon : ArrowUpRightIcon;
  const content = (
    <>
      <div className="min-w-0">
        <h3
          className={`flex items-center gap-3 text-lg font-semibold transition-transform group-hover:translate-x-2 ${smooth}`}
        >
          <ProjectLogo project={project} />
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          {project.description}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
        <span className="whitespace-nowrap">
          {project.kind} &bull; {project.status}
        </span>
        {(project.url || project.caseStudy) && (
          <LinkArrow
            className={`text-black transition-transform group-hover:translate-x-2 dark:text-white ${smooth}`}
          />
        )}
      </div>
    </>
  );

  const className = "group flex items-center justify-between gap-6 py-5";

  if (project.caseStudy) {
    return (
      <ProjectLink href={`/work/${project.id}`} className={className}>
        {content}
      </ProjectLink>
    );
  }

  return project.url ? (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} (opens in a new tab)`}
      className={className}
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

export function ProjectList({ projects }: { projects: Project[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  // The preview trails the cursor with easing while a row is hovered.
  useEffect(() => {
    if (!activeId) return;
    let frame = 0;
    const tick = () => {
      current.current.x +=
        (target.current.x - current.current.x) * FOLLOW_EASING;
      current.current.y +=
        (target.current.y - current.current.y) * FOLLOW_EASING;
      const left = Math.min(
        current.current.x + PREVIEW_OFFSET,
        window.innerWidth - PREVIEW_WIDTH - 16,
      );
      previewRef.current?.style.setProperty(
        "transform",
        `translate3d(${left}px, ${current.current.y}px, 0) translateY(-50%)`,
      );
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [activeId]);

  const track = (e: React.PointerEvent) => {
    target.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <PageGrid>
      <ul
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          track(e);
          current.current = { ...target.current };
        }}
        onPointerMove={(e) => e.pointerType === "mouse" && track(e)}
        onPointerLeave={() => setActiveId(null)}
        className={`${contentColumns} group/list divide-y divide-neutral-200 dark:divide-neutral-800`}
      >
        {projects.map((project, i) => (
          <li
            key={project.id}
            onPointerEnter={(e) =>
              e.pointerType === "mouse" && setActiveId(project.id)
            }
            className={`transition-opacity group-hover/list:opacity-40 group-hover/list:hover:opacity-100 ${smooth}`}
          >
            <div
              style={{ animationDelay: `${i * 70}ms` }}
              className="animate-fade-in motion-reduce:animate-none"
            >
              <ProjectRow project={project} />
            </div>
          </li>
        ))}
      </ul>

      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 hidden [@media(hover:hover)]:block"
      >
        <div
          className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#F0F0F0] shadow-2xl transition-[opacity,scale] ${smooth} ${
            activeId ? "scale-100 opacity-100" : "scale-90 opacity-0"
          }`}
          style={{ width: PREVIEW_WIDTH }}
        >
          {projects.map((project) => (
            <Image
              key={project.id}
              src={project.image}
              alt=""
              fill
              placeholder={project.image.blurDataURL ? "blur" : "empty"}
              sizes={`${PREVIEW_WIDTH}px`}
              className={`object-cover transition-opacity ${smooth} ${
                project.id === activeId ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
    </PageGrid>
  );
}
