"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useLenis } from "lenis/react";

export function ScrollFocus({
  children,
  className = "",
  focusPosition = 0.48,
  stackedOnly = false,
}: {
  children: ReactNode;
  className?: string;
  focusPosition?: number;
  stackedOnly?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scheduleRef = useRef<(() => void) | null>(null);
  const onLenisScroll = useCallback(() => scheduleRef.current?.(), []);
  useLenis(onLenisScroll, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = Array.from(
      root.querySelectorAll<HTMLElement>("[data-scroll-focus-item]"),
    );
    if (!items.length) return;

    const multiColumn = stackedOnly ? window.matchMedia("(min-width: 40rem)") : null;
    let frame = 0;
    let activeIndex = 0;
    let hasMeasuredScroll = false;
    const layoutCenter = (item: HTMLElement) => {
      const rect = item.getBoundingClientRect();
      const transform = getComputedStyle(item).transform;
      const visualShift = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
      return rect.top + rect.height / 2 - visualShift;
    };
    const clearFocus = () => {
      delete root.dataset.scrollFocusEnhanced;
      items.forEach((item) => delete item.dataset.scrollFocusActive);
    };
    const update = () => {
      frame = 0;
      if (multiColumn?.matches) {
        clearFocus();
        return;
      }
      const focusLine = window.innerHeight * focusPosition;
      let closestIndex = 0;
      let nearest = Number.POSITIVE_INFINITY;
      const centers = items.map(layoutCenter);

      for (const [index, center] of centers.entries()) {
        const distance = Math.abs(center - focusLine);
        if (distance < nearest) {
          nearest = distance;
          closestIndex = index;
        }
      }

      if (hasMeasuredScroll) {
        const currentDistance = Math.abs(centers[activeIndex] - focusLine);
        // Keep the current card through small changes caused by easing and scroll momentum.
        if (closestIndex !== activeIndex && currentDistance - nearest > 28) {
          activeIndex = closestIndex;
        }
      } else {
        // Start each guided list at its first item; outcomes lead with the 98% result.
        hasMeasuredScroll = true;
      }

      const active = items[activeIndex];
      items.forEach((item) => {
        item.dataset.scrollFocusActive = String(item === active);
      });
      root.dataset.scrollFocusEnhanced = "true";
    };
    const scheduleUpdate = () => {
      if (!frame && !multiColumn?.matches) frame = window.requestAnimationFrame(update);
    };
    const onLayoutChange = () => {
      if (frame) window.cancelAnimationFrame(frame);
      update();
    };

    scheduleRef.current = scheduleUpdate;
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    multiColumn?.addEventListener("change", onLayoutChange);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      multiColumn?.removeEventListener("change", onLayoutChange);
      if (frame) window.cancelAnimationFrame(frame);
      scheduleRef.current = null;
      clearFocus();
    };
  }, [focusPosition, stackedOnly]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
