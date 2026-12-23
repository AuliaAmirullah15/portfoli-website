"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import type { CaseFigure } from "@/lib/case-studies";

export function FigureCarousel({ figures }: { figures: CaseFigure[] }) {
  const [index, setIndex] = useState(0);
  const figure = figures[index];
  const move = (direction: number) =>
    setIndex((current) => (current + direction + figures.length) % figures.length);

  return (
    <div className="min-w-0">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Project screens"
        className="relative overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800"
      >
        <Image
          key={figure.caption}
          src={figure.image}
          alt={figure.caption}
          placeholder="blur"
          sizes="(min-width: 1024px) 1180px, 100vw"
          className="animate-fade-in h-auto w-full motion-reduce:animate-none"
        />
        <div className="absolute inset-x-0 bottom-0 flex justify-end gap-2 p-3">
          <button
            type="button"
            aria-label="Previous screen"
            onClick={() => move(-1)}
            className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur transition-colors hover:bg-black"
          >
            <ArrowLeftIcon className="size-4" />
          </button>
          <button
            type="button"
            aria-label="Next screen"
            onClick={() => move(1)}
            className="flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur transition-colors hover:bg-black"
          >
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <p aria-live="polite" className="text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          {figure.caption}
        </p>
        <span className="shrink-0 font-mono text-xs text-neutral-500" aria-label={`Slide ${index + 1} of ${figures.length}`}>
          {String(index + 1).padStart(2, "0")} / {String(figures.length).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-4 flex gap-1.5" aria-label="Choose a screen">
        {figures.map((item, i) => (
          <button
            key={item.caption}
            type="button"
            aria-label={`Show screen ${i + 1}: ${item.caption}`}
            aria-current={i === index ? "true" : undefined}
            onClick={() => setIndex(i)}
            className={`h-1 rounded-full transition-all ${i === index ? "w-8 bg-foreground" : "w-3 bg-neutral-300 dark:bg-neutral-700"}`}
          />
        ))}
      </div>
    </div>
  );
}
