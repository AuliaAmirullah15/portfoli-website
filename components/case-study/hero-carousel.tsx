"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useState } from "react";

type Slide = {
  images?: { image: StaticImageData; alt: string }[];
  image?: StaticImageData;
  text: string;
  alt: string;
};

export function HeroCarousel({
  slides,
  layout = "gallery",
}: {
  slides: Slide[];
  layout?: "gallery" | "full-bleed";
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const activeIndex = slides.length > 0 ? index % slides.length : 0;
  const slide = slides[activeIndex];
  const images = slide?.images ?? (slide?.image ? [{ image: slide.image, alt: slide.alt }] : []);
  const edgeToEdge = layout === "full-bleed" && images.length === 1;

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  if (!slide || images.length === 0) return null;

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
      <div className={`relative overflow-hidden rounded-2xl ${edgeToEdge ? "aspect-video bg-black" : "h-[480px] border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 sm:h-[560px] lg:h-[640px]"}`}>
        <div className={`grid h-full items-center ${edgeToEdge ? "grid-cols-1" : images.length > 1 ? "grid-cols-2 gap-4 px-5 py-6 sm:gap-8 sm:px-10 lg:gap-12 lg:px-16" : "grid-cols-1 px-6 py-6 sm:px-10"}`}>
          {images.map((item) => (
            <div key={`${index}-${item.alt}`} className="relative h-full min-w-0">
              <div className={`absolute ${edgeToEdge ? "inset-0" : "inset-3 sm:inset-4"}`}>
                <Image
                  fill
                  src={item.image}
                  alt={item.alt}
                  priority={index === 0}
                  placeholder="blur"
                  sizes={images.length > 1 ? "(min-width: 1024px) 520px, 45vw" : "(min-width: 1024px) 1180px, 100vw"}
                  className={`animate-fade-in motion-reduce:animate-none ${edgeToEdge ? "object-cover" : "object-contain"}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <p key={slide.text} aria-live="polite" className="text-arrival mt-4 max-w-3xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-base">
        {slide.text}
      </p>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex flex-1 gap-1.5" aria-label={`Slide ${activeIndex + 1} of ${slides.length}`}>
          {slides.map((item, i) => (
            <button key={`${item.alt}-${i}`} type="button" aria-label={`Show slide ${i + 1}: ${item.alt}`} aria-current={i === activeIndex ? "true" : undefined} onClick={() => setIndex(i)} className="group h-3 flex-1 py-1">
              <span className="block h-0.5 overflow-hidden rounded-full bg-neutral-300 dark:bg-neutral-700">
                {i === activeIndex && <span key={`${i}-${activeIndex}`} className={`block h-full bg-foreground ${paused ? "w-full" : "animate-carousel-progress"}`} />}
              </span>
            </button>
          ))}
        </div>
        <span className="shrink-0 text-xs text-neutral-500 dark:text-neutral-400">Image {activeIndex + 1} of {slides.length}</span>
      </div>
    </section>
  );
}
