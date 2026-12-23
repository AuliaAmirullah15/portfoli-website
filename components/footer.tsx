import { ArrowUpIcon } from "@/components/icons";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { profile } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="pb-10">
      <PageGrid>
        <div
          className={`${contentColumns} flex items-center justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400`}
        >
          <p>
            &copy; {new Date().getFullYear()} Made by {profile.name}
          </p>
          <a
            href="#main-content"
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-black dark:hover:text-white"
          >
            Back to top
            <ArrowUpIcon className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
          </a>
        </div>
      </PageGrid>
    </footer>
  );
}
