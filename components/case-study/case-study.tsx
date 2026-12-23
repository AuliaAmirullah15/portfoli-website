import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import { contentColumns, PageGrid, wideColumns } from "@/components/page-grid";
import {
  Architecture,
  Decisions,
  Outcome,
  Overview,
  Screens,
} from "@/components/case-study/sections";
import { ThemeToggle } from "@/components/theme-toggle";
import type { CaseStudy } from "@/lib/case-studies";

const muted = "text-neutral-500 dark:text-neutral-400";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <main id="main-content" className="pb-24">
      <PageGrid className="pt-8">
        <div className={`${wideColumns} flex items-center justify-between`}>
          <Link
            href="/#selected-work"
            className={`group inline-flex items-center gap-2 text-sm transition-colors hover:text-black dark:hover:text-white ${muted}`}
          >
            <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" />
            Selected work
          </Link>
          <ThemeToggle />
        </div>
      </PageGrid>

      <PageGrid className="pt-16">
        <div className={contentColumns}>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            Case study
          </p>
          <h1 className="mt-4 text-[clamp(36px,6vw,64px)] font-medium leading-[1.04] tracking-[-0.035em]">
            {study.title}
          </h1>
          <p className={`mt-5 text-xl leading-relaxed ${muted}`}>
            {study.tagline}
          </p>
          <dl className="mt-10 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {study.meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </PageGrid>

      <PageGrid className="mt-14">
        <div
          className={`${wideColumns} overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800`}
        >
          <Image
            src={study.hero.image}
            alt={study.hero.alt}
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 1180px, 100vw"
            className="h-auto w-full"
          />
        </div>
      </PageGrid>

      <Overview study={study} />
      <Architecture study={study} />
      <Decisions study={study} />
      <Screens study={study} />
      <Outcome study={study} />

      <PageGrid className="mt-16">
        <div className={contentColumns}>
          <Link
            href="/#selected-work"
            className="group inline-flex items-center gap-2 rounded-full border border-foreground px-4 py-1.5 text-sm font-medium transition-colors duration-200 hover:bg-foreground hover:text-background"
          >
            <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" />
            Back to selected work
          </Link>
        </div>
      </PageGrid>
    </main>
  );
}
