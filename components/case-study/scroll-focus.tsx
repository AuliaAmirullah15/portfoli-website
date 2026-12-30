"use client";

import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { useLenis } from "lenis/react";

export function ScrollFocus({
  children,
  className = "",
  focusPosition = 0.48,
}: {
  children: ReactNode;
  className?: string;
  focusPosition?: number;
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

    let frame = 0;
    let activeIndex = 0;
    let hasMeasuredScroll = false;
    const layoutCenter = (item: HTMLElement) => {
      const rect = item.getBoundingClientRect();
      const transform = getComputedStyle(item).transform;
      const visualShift = transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42;
      return rect.top + rect.height / 2 - visualShift;
    };
    const focusCenters = () => {
      const centers = items.map(layoutCenter);
      const rows: number[][] = [];

      items.forEach((item, index) => {
        const top = centers[index] - item.offsetHeight / 2;
        const row = rows.find((candidate) => {
          const first = candidate[0];
          const firstTop = centers[first] - items[first].offsetHeight / 2;
          return Math.abs(top - firstTop) < 4 && Math.abs(item.offsetHeight - items[first].offsetHeight) < 4;
        });
        if (row) row.push(index);
        else rows.push([index]);
      });

      for (const row of rows) {
        if (row.length < 2) continue;
        // Stagger same-row cards in the focus calculation so vertical scrolling can highlight each one.
        row.sort((a, b) => items[a].getBoundingClientRect().left - items[b].getBoundingClientRect().left);
        row.forEach((index, order) => { centers[index] += order * 72; });
      }

      return centers;
    };
    const update = () => {
      frame = 0;
      const focusLine = window.innerHeight * focusPosition;
      let closestIndex = 0;
      let nearest = Number.POSITIVE_INFINITY;
      const centers = focusCenters();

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
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    scheduleRef.current = scheduleUpdate;
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame) window.cancelAnimationFrame(frame);
      scheduleRef.current = null;
      delete root.dataset.scrollFocusEnhanced;
      items.forEach((item) => delete item.dataset.scrollFocusActive);
    };
  }, [focusPosition]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
