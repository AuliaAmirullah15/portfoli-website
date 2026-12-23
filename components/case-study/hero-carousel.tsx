"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

type Slide = { image: StaticImageData; text: string; alt: string };

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[index];

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  return (
    <section
      aria-label="Project highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      className="relative"
    >
      <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800">
        <Image
          key={`${index}-${slide.alt}`}
          src={slide.image}
          alt={slide.alt}
          priority={index === 0}
          placeholder="blur"
          sizes="(min-width: 1024px) 1180px, 100vw"
          className="animate-fade-in h-auto w-full motion-reduce:animate-none"
        />
      </div>
      <p key={slide.text} aria-live="polite" className="animate-fade-in mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 motion-reduce:animate-none dark:text-neutral-300 sm:text-base">
        {slide.text}
      </p>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex flex-1 gap-1.5" aria-label={`Slide ${index + 1} of ${slides.length}`}>
          {slides.map((item, i) => (
            <button key={`${item.alt}-${i}`} type="button" aria-label={`Show slide ${i + 1}: ${item.alt}`} aria-current={i === index ? "true" : undefined} onClick={() => setIndex(i)} className="group h-3 flex-1 py-1">
              <span className="block h-0.5 overflow-hidden rounded-full bg-neutral-300 dark:bg-neutral-700">
                {i === index && <span key={`${i}-${index}`} className={`block h-full bg-foreground ${paused ? "w-full" : "animate-carousel-progress"}`} />}
              </span>
            </button>
          ))}
        </div>
        <span className="shrink-0 font-mono text-[10px] text-neutral-500">{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
