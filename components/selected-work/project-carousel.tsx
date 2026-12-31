"use client";

import { ProjectLink } from "@/components/project-page-transition";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { ProjectLogo } from "@/components/selected-work/project-logo";
import type { Project } from "@/lib/projects";

const SWIPE_THRESHOLD_PX = 50;
const DRAG_START_PX = 8;
const END_RESISTANCE = 0.3;

// Active slide matches the content columns in page-grid.tsx (6 of 12 on lg, 8 of 12 on md, 12 on phones).
const slideWidth =
  "[--gap:20px] [--grid-w:calc(min(100cqw,1488px)_-_48px)] [--slide-w:var(--grid-w)] md:[--slide-w:calc(var(--grid-w)_*_2/3_-_6.667px)] lg:[--slide-w:calc(var(--grid-w)_/_2_-_10px)]";

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const pointerId = useRef<number | null>(null);
  const didDrag = useRef(false);

  const lastIndex = projects.length - 1;
  const project = projects[index];

  const goTo = (next: number) =>
    setIndex(Math.min(Math.max(next, 0), lastIndex));

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    pointerId.current = e.pointerId;
    startX.current = e.clientX;
    didDrag.current = false;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerId.current !== e.pointerId) return;
    const dx = e.clientX - startX.current;
    if (!didDrag.current) {
      if (Math.abs(dx) < DRAG_START_PX) return;
      didDrag.current = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const pastEnd = (index === 0 && dx > 0) || (index === lastIndex && dx < 0);
    setDragX(pastEnd ? dx * END_RESISTANCE : dx);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerId.current !== e.pointerId) return;
    if (e.type === "pointerup" && didDrag.current) {
      const dx = e.clientX - startX.current;
      if (dx <= -SWIPE_THRESHOLD_PX) goTo(index + 1);
      else if (dx >= SWIPE_THRESHOLD_PX) goTo(index - 1);
    }
    pointerId.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "ArrowRight") goTo(index + 1);
  };

  return (
    <div className="@container">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected work"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={(e) => { if (!didDrag.current) endDrag(e); }}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (e.detail > 0 && didDrag.current) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className={`w-full cursor-grab touch-pan-y select-none overflow-hidden outline-offset-4 active:cursor-grabbing motion-safe:animate-fade-in ${slideWidth}`}
      >
        <div
          className={`flex gap-[var(--gap)] pl-[calc(50%-var(--slide-w)/2)] ${
            isDragging
              ? ""
              : "transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
          }`}
          style={{
            transform: `translateX(calc(${-index} * (var(--slide-w) + var(--gap)) + ${dragX}px))`,
          }}
        >
          {projects.map((p, i) => (
            <div
              key={p.id}
              aria-hidden={i !== index}
              className={`relative aspect-[4/3] w-[var(--slide-w)] shrink-0 overflow-hidden rounded-2xl bg-neutral-100 transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none dark:bg-neutral-900 ${
                i === index ? "opacity-100" : "scale-95 opacity-40"
              }`}
            >
              <Image
                src={p.image}
                alt={`${p.title} preview`}
                fill
                placeholder={p.image.blurDataURL ? "blur" : "empty"}
                sizes="(min-width: 1024px) 710px, (min-width: 768px) 66vw, 100vw"
                draggable={false}
                className="object-cover"
              />
              {i === index && <SlideLink project={p} />}
            </div>
          ))}
        </div>
      </div>

      <PageGrid className="mt-6">
        <div
          className={`${contentColumns} grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3`}
        >
          <h3
            key={`${project.id}-title`}
            className="text-arrival flex items-center gap-3 text-lg font-semibold"
          >
            <ProjectLogo project={project} />
            {project.title}
          </h3>
          <div className="flex items-center rounded-full bg-[#F0F0F0] p-1">
            <button
              type="button"
              aria-label="Previous project"
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
              className="flex size-8 items-center justify-center rounded-full text-black transition-colors hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ArrowLeftIcon />
            </button>
            <button
              type="button"
              aria-label="Next project"
              disabled={index === lastIndex}
              onClick={() => goTo(index + 1)}
              className="flex size-8 items-center justify-center rounded-full text-black transition-colors hover:bg-white disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <ArrowRightIcon />
            </button>
          </div>
          <p
            key={`${project.id}-description`}
            aria-live="polite"
            className="text-arrival col-span-2 leading-relaxed text-neutral-700 dark:text-neutral-300"
          >
            {project.description}
          </p>
          {project.caseStudy && (
            <ProjectLink
              key={`${project.id}-link`}
              href={`/work/${project.id}`}
              className="group animate-fade-in col-span-2 inline-flex w-fit items-center gap-1.5 rounded-full border border-foreground px-4 py-1.5 text-sm font-medium transition-colors duration-200 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-reduce:animate-none"
            >
              View case study
              <ArrowRightIcon className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1" />
            </ProjectLink>
          )}
        </div>
      </PageGrid>
    </div>
  );
}

function SlideLink({ project }: { project: Project }) {
  const className = "group absolute inset-0 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-foreground active:cursor-grabbing";
  const cue = (
    <span aria-hidden="true" className="pointer-events-none absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-white/90 bg-white/95 text-neutral-900 shadow-sm motion-safe:transition-[opacity,translate] motion-safe:duration-300 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:-translate-y-0.5">
      {project.caseStudy ? <ArrowRightIcon /> : <ArrowUpRightIcon />}
    </span>
  );

  if (project.caseStudy) {
    return (
      <ProjectLink href={`/work/${project.id}`} className={className}>
        <span className="sr-only">Read the {project.title} case study</span>
        {cue}
      </ProjectLink>
    );
  }

  if (!project.url) return null;
  return (
    <a href={project.url} target="_blank" rel="noreferrer" className={className}>
      <span className="sr-only">Open {project.title} in a new tab</span>
      {cue}
    </a>
  );
}
