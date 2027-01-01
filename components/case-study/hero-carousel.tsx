"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

type Slide = {
  title: string;
  images: { image: StaticImageData; alt: string }[];
  text: string;
};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function subscribeToVisibility(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export function HeroCarousel({
  slides,
  layout = "gallery",
}: {
  slides: Slide[];
  layout?: "gallery" | "full-bleed";
}) {
  const slideId = useId();
  const pickerRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playback, setPlayback] = useState<boolean | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
  const pageVisible = useSyncExternalStore(
    subscribeToVisibility,
    () => document.visibilityState === "visible",
    () => true,
  );
  const showControls = slides.length > 1;
  const autoplay = playback ?? !reducedMotion;
  const rotating = showControls && autoplay && pageVisible;
  const activeIndex = slides.length ? index % slides.length : 0;
  const slide = slides[activeIndex];
  const images = slide?.images ?? [];
  const edgeToEdge = layout === "full-bleed" && images.length === 1;

  useEffect(() => {
    const picker = pickerRef.current;
    const selected = picker?.querySelector("[aria-current=true]");
    if (!picker || !selected || picker.scrollWidth <= picker.clientWidth) return;

    const rail = picker.getBoundingClientRect();
    const button = selected.getBoundingClientRect();
    const left = button.left - rail.left - 4;
    const right = button.right - rail.right + 4;
    const delta = left < 0 ? left : Math.max(right, 0);
    if (Math.abs(delta) > 1) {
      picker.scrollBy({ left: delta, behavior: reducedMotion ? "instant" : "smooth" });
    }
  }, [activeIndex, reducedMotion]);

  if (!slide || images.length === 0) return null;

  const selectSlide = (position: number) => {
    const nextIndex = (position + slides.length) % slides.length;
    setIndex(nextIndex);
    setAnnouncement(`Slide ${nextIndex + 1} of ${slides.length}. ${slides[nextIndex].text}`);
  };

  return (
    <section
      aria-label="Project highlights"
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (!showControls || event.altKey || event.metaKey || event.ctrlKey) return;
        const direction = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
        if (direction) {
          event.preventDefault();
          const nextIndex = (activeIndex + direction + slides.length) % slides.length;
          const picker = pickerRef.current;
          if (picker?.contains(event.target as Node)) {
            picker.querySelectorAll("button")[nextIndex]?.focus({ preventScroll: true });
          }
          selectSlide(nextIndex);
        }
      }}
    >
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-background dark:border-neutral-800">
        <div
          id={slideId}
          role="group"
          aria-roledescription="slide"
          aria-label={`${slide.title}, ${activeIndex + 1} of ${slides.length}`}
          aria-describedby={`${slideId}-caption`}
          className={`relative overflow-hidden ${edgeToEdge ? "aspect-video bg-black" : "h-[clamp(260px,82vw,480px)] bg-neutral-100 dark:bg-neutral-900 sm:h-[560px] lg:h-[640px]"}`}
        >
          <div className={`grid h-full items-center ${edgeToEdge ? "grid-cols-1" : images.length > 1 ? "grid-cols-2 gap-2 px-2 py-3 sm:gap-8 sm:px-10 sm:py-6 lg:gap-12 lg:px-16" : "grid-cols-1 px-3 py-3 sm:px-10 sm:py-6"}`}>
            {images.map((item) => (
              <div key={`${activeIndex}-${item.alt}`} className="relative h-full min-w-0">
                <div className={`absolute ${edgeToEdge ? "inset-0" : "inset-2 sm:inset-4"}`}>
                  <Image
                    fill
                    src={item.image}
                    alt={item.alt}
                    priority={activeIndex === 0}
                    placeholder={item.image.blurDataURL ? "blur" : "empty"}
                    sizes={images.length > 1 ? "(min-width: 1024px) 520px, 45vw" : "(min-width: 1024px) 1180px, 100vw"}
                    className={`animate-fade-in motion-reduce:animate-none ${edgeToEdge ? "object-cover" : "object-contain"}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p id={`${slideId}-caption`} className="mt-4 text-base leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-lg">
        {slide.text}
      </p>
      {showControls && (
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 sm:mt-4 sm:gap-5">
          <button
            type="button"
            aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
            aria-controls={slideId}
            onClick={() => setPlayback(!autoplay)}
            className={`inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-foreground px-2 text-base font-medium text-background transition-opacity hover:opacity-80 sm:px-3.5 ${focusRing}`}
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="size-4 shrink-0" aria-hidden="true">
              {autoplay ? <path d="M5 4h3v12H5zm7 0h3v12h-3z" /> : <path d="M6 4.5v11l9-5.5z" />}
            </svg>
            <span className="hidden sm:inline">{autoplay ? "Pause" : "Play"}</span>
          </button>
          <div
            ref={pickerRef}
            role="group"
            aria-label="Choose a slide"
            className="grid min-w-0 auto-cols-[minmax(7.25rem,1fr)] grid-flow-col gap-1.5 overflow-x-auto p-1 [scrollbar-width:none] sm:auto-cols-[minmax(8rem,1fr)] sm:gap-3"
          >
            {slides.map((item, position) => {
              const selected = position === activeIndex;
              const number = String(position + 1).padStart(2, "0");
              return (
                <button
                  key={`${item.title}-${position}`}
                  type="button"
                  aria-label={`Show slide ${position + 1}: ${item.title}`}
                  aria-controls={slideId}
                  aria-current={selected ? "true" : undefined}
                  onClick={() => selectSlide(position)}
                  title={item.title}
                  className={`group flex min-h-11 min-w-0 flex-col justify-end gap-2 rounded-lg px-1.5 py-1.5 text-left transition-colors hover:text-foreground sm:px-2 ${focusRing} ${selected ? "text-foreground" : "text-neutral-600 dark:text-neutral-400"}`}
                >
                  <span aria-hidden="true" className="flex w-full items-baseline gap-1.5 leading-tight">
                    <span className="shrink-0 font-mono text-[11px] font-medium tabular-nums sm:text-[13px]">{number}</span>
                    <span className="min-w-0 break-words text-[13px] font-semibold sm:text-[15px]">{item.title}</span>
                  </span>
                  <span aria-hidden="true" className="h-1 w-full shrink-0 overflow-hidden rounded-full bg-neutral-200 transition-colors group-hover:bg-neutral-300 dark:bg-neutral-800 dark:group-hover:bg-neutral-700">
                    {selected ? (
                      <span
                        className="block h-full origin-left animate-carousel-progress rounded-full bg-foreground motion-reduce:[animation-timing-function:steps(5,end)]"
                        style={{ animationPlayState: rotating ? "running" : "paused" }}
                        onAnimationEnd={() => setIndex((activeIndex + 1) % slides.length)}
                      />
                    ) : position < activeIndex && (
                      <span className="block h-full rounded-full bg-neutral-400 dark:bg-neutral-500" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
          <p role="status" className="sr-only">{announcement}</p>
        </div>
      )}
    </section>
  );
}
