"use client";

import { useEffect, useState } from "react";

const sections = [
  ["Overview", "case-section-01"],
  ["Problems", "case-section-02"],
  ["Solution", "case-section-03"],
  ["Outcomes", "case-section-04"],
] as const;

export function SectionNavLinks() {
  const [activeId, setActiveId] = useState<string>(sections[0][1]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );

    sections.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const activeIndex = sections.findIndex(([, id]) => id === activeId);

  return (
    <ol className="relative space-y-2 border-l border-neutral-200 pl-3 dark:border-neutral-800">
      {sections.map(([label, id]) => {
        const isActive = activeId === id;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={isActive ? "location" : undefined}
              className={`flex h-7 items-center rounded-sm text-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                isActive
                  ? "font-semibold text-foreground"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              {id === sections[0][1] && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-px top-0 h-7 w-0.5 rounded-full bg-amber-600 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:bg-amber-400"
                  style={{ transform: `translateY(${activeIndex * 2.25}rem)` }}
                />
              )}
              {label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
