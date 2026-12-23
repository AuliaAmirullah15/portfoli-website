import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectLogo({ project }: { project: Project }) {
  return (
    <span className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg">
      {project.logo ? (
        <Image
          src={project.logo}
          alt=""
          fill
          sizes="32px"
          className={`object-contain ${project.monochromeLogo ? "p-1 dark:invert" : ""}`}
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-full items-center justify-center bg-[#F0F0F0] text-sm font-semibold text-black"
        >
          {project.title.charAt(0)}
        </span>
      )}
    </span>
  );
}
