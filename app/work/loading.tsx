import { ArrowLeftIcon } from "@/components/icons";
import { contentColumns, PageGrid, wideColumns } from "@/components/page-grid";
import { ProjectLink } from "@/components/project-page-transition";

export default function WorkLoading() {
  return (
    <main id="main-content" className="pb-24">
      <PageGrid className="pt-8">
        <div className={wideColumns}>
          <ProjectLink href="/#selected-work" direction="return" className="inline-flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <ArrowLeftIcon className="size-4" />
            Selected work
          </ProjectLink>
        </div>
      </PageGrid>

      <PageGrid className="pt-16">
        <div className={contentColumns}>
          <p role="status" className="flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-amber-500 dark:bg-amber-400" />
            Loading project…
          </p>
          <div aria-hidden="true" className="mt-4">
            <div className="loading-skeleton h-10 w-4/5 max-w-md rounded-xl sm:h-14" />
            <div className="loading-skeleton mt-5 h-4 w-full max-w-lg rounded-full" />
            <div className="loading-skeleton mt-3 h-4 w-2/3 rounded-full" />
          </div>
        </div>
      </PageGrid>

      <PageGrid className="mt-14">
        <div aria-hidden="true" className={wideColumns}>
          <div className="loading-skeleton h-[480px] rounded-2xl border border-neutral-200 dark:border-neutral-800 sm:h-[560px] lg:h-[640px]" />
        </div>
      </PageGrid>
    </main>
  );
}
