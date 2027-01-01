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
    const anchors = items.map((item) => item.closest<HTMLElement>("[data-scroll-focus-anchor]") ?? item);
    let frame = 0;
    let activeIndex = -1;
    const layoutBounds = (item: HTMLElement, anchor: HTMLElement) => {
      const rect = anchor.getBoundingClientRect();
      if (anchor !== item) return { top: rect.top, bottom: rect.bottom };

      const transform = getComputedStyle(item).transform;
      const visualShift = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
      const center = rect.top + rect.height / 2 - visualShift;
      const halfHeight = item.offsetHeight / 2;
      return { top: center - halfHeight, bottom: center + halfHeight };
    };
    const clearFocus = () => {
      activeIndex = -1;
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
      for (const [index, item] of items.entries()) {
        const { top, bottom } = layoutBounds(item, anchors[index]);
        // A card owns its full reading area. In a gap, use the closest edge.
        const distance = Math.max(top - focusLine, focusLine - bottom, 0);
        if (distance < nearest) {
          nearest = distance;
          closestIndex = index;
        }
      }

      if (closestIndex === activeIndex) return;
      activeIndex = closestIndex;
      items.forEach((item, index) => {
        item.dataset.scrollFocusActive = String(index === activeIndex);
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
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(scheduleUpdate);
    observer?.observe(root);
    anchors.forEach((anchor) => observer?.observe(anchor));

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      multiColumn?.removeEventListener("change", onLayoutChange);
      observer?.disconnect();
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
