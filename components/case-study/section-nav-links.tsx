"use client";

import { useEffect, useState } from "react";

const sections = [
  ["Overview", "case-section-01"],
  ["Architecture", "case-section-02"],
  ["Key decisions", "case-section-03"],
  ["The screens", "case-section-04"],
  ["Outcome", "case-section-05"],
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

  return (
    <ol className="space-y-2 border-l border-neutral-200 pl-3 dark:border-neutral-800">
      {sections.map(([label, id]) => {
        const isActive = activeId === id;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={isActive ? "location" : undefined}
              className={`block py-1 text-sm transition-colors hover:text-foreground ${
                isActive
                  ? "font-semibold text-foreground"
                  : "text-neutral-500 dark:text-neutral-400"
              }`}
            >
              {label}
            </a>
          </li>
        );
      })}
    </ol>
  );
}
