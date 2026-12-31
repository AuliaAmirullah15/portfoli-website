import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { ProjectLink } from "@/components/project-page-transition";
import { projects, type Project } from "@/lib/projects";

const card = "group overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 transition-colors hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground dark:border-neutral-800 dark:bg-neutral-900";
const arrow = "motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-focus-visible:translate-x-1";

function ProjectDestination({ project, className, children }: { project: Project; className: string; children: ReactNode }) {
  if (project.caseStudy) {
    return <ProjectLink href={`/work/${project.id}`} className={className}>{children}</ProjectLink>;
  }

  return <a href={project.url} className={className} target="_blank" rel="noreferrer">{children}</a>;
}

function Preview({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-neutral-100 dark:bg-neutral-800 ${featured ? "aspect-video xl:aspect-auto xl:min-h-48" : "aspect-video"}`}>
      <Image
        src={project.image}
        alt=""
        fill
        sizes={featured ? "(min-width: 1280px) 370px, (min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"}
        placeholder={project.image.blurDataURL ? "blur" : "empty"}
        className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
      />
    </div>
  );
}

export function ProjectNavigation({ slug }: { slug: string }) {
  const currentIndex = projects.findIndex((project) => project.id === slug);
  const next = currentIndex >= 0
    ? projects.slice(currentIndex + 1).find((project) => project.caseStudy || project.url)
    : undefined;
  const remaining = projects.filter((project) => project.id !== slug && project.id !== next?.id);
  const related = [
    ...remaining.filter((project) => project.caseStudy),
    ...remaining.filter((project) => !project.caseStudy && project.url),
  ].slice(0, 2);

  return (
    <nav aria-label="More projects" className="mt-20">
      <PageGrid>
        <div className={`${contentColumns} space-y-10 border-t border-neutral-200 pt-10 dark:border-neutral-800`}>
          {next && (
            <ProjectDestination project={next} className={`${card} grid xl:grid-cols-[1fr_0.9fr]`}>
              <Preview project={next} featured />
              <div className="flex min-w-0 flex-col justify-center p-6 sm:p-8">
                <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Next project</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{next.title}</h2>
                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">{next.description}</p>
                <span className="mt-5 flex items-center gap-2 text-sm font-semibold">
                  {next.caseStudy ? "Read the case study" : "View live project (opens in a new tab)"}
                  {next.caseStudy ? <ArrowRightIcon className={arrow} /> : <ArrowUpRightIcon className={arrow} />}
                </span>
              </div>
            </ProjectDestination>
          )}

          <div>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-xl font-medium tracking-tight">More selected work</h2>
              <ProjectLink href="/#selected-work" direction="return" className="text-sm font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground dark:text-neutral-300 dark:decoration-neutral-600">
                See all projects
              </ProjectLink>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((project) => (
                <ProjectDestination key={project.id} project={project} className={`${card} block`}>
                  <Preview project={project} />
                  <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5">
                    <div>
                      <h3 className="font-semibold tracking-tight">{project.title}</h3>
                      <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                        {project.caseStudy ? "Case study" : "Live project (opens in a new tab)"}
                      </p>
                    </div>
                    {project.caseStudy ? <ArrowRightIcon className={arrow} /> : <ArrowUpRightIcon className={arrow} />}
                  </div>
                </ProjectDestination>
              ))}
            </div>
          </div>
        </div>
      </PageGrid>
    </nav>
  );
}
