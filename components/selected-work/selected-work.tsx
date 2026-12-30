"use client";

import { useState } from "react";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { Reveal } from "@/components/reveal";
import { ProjectCarousel } from "@/components/selected-work/project-carousel";
import { ProjectList } from "@/components/selected-work/project-list";
import {
  ViewToggle,
  type WorkView,
} from "@/components/selected-work/view-toggle";
import { projects } from "@/lib/projects";

export function SelectedWork() {
  const [view, setView] = useState<WorkView>("card");

  return (
    <section
      id="selected-work"
      aria-labelledby="selected-work-title"
      className="pb-16"
    >
      <PageGrid>
        <div className={`${contentColumns} flex items-center justify-between`}>
          <Reveal animate>
            <h2
              id="selected-work-title"
              className="text-xl font-normal tracking-tight"
            >
              Selected Work
            </h2>
          </Reveal>
          <ViewToggle value={view} onChange={setView} />
        </div>
      </PageGrid>

      <div className="mt-6">
        {view === "card" ? (
          <ProjectCarousel projects={projects} />
        ) : (
          <ProjectList projects={projects} />
        )}
      </div>
    </section>
  );
}
