import { ProjectLink } from "@/components/project-page-transition";
import { ArrowLeftIcon, ProjectIcon } from "@/components/icons";
import { contentColumns, PageGrid, wideColumns } from "@/components/page-grid";
import {
  Outcomes,
  Overview,
  Problems,
  Solution,
} from "@/components/case-study/sections";
import { ThemeToggle } from "@/components/theme-toggle";
import { HeroCarousel } from "@/components/case-study/hero-carousel";
import { CaseStudyPlatforms } from "@/components/case-study/platforms";
import { SectionNavLinks } from "@/components/case-study/section-nav-links";
import type { CaseStudy } from "@/lib/case-studies";

const muted = "text-neutral-500 dark:text-neutral-400";

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const slides = study.slug === "greggs-kiosk"
    ? [
        { images: [{ image: study.hero.image, alt: study.hero.alt }], alt: study.hero.alt, text: study.tagline },
        ...Array.from({ length: Math.ceil(study.highlights.length / 2) }, (_, index) => {
          const figures = study.highlights.slice(index * 2, index * 2 + 2);
          return {
            images: figures.map((figure) => ({ image: figure.image, alt: figure.caption })),
            alt: figures.map((figure) => figure.caption).join(" and "),
            text: figures.map((figure) => figure.caption).join(" · "),
          };
        }),
      ]
    : [
        { images: [{ image: study.hero.image, alt: study.hero.alt }], alt: study.hero.alt, text: study.tagline },
        ...study.highlights.map((figure) => ({
          images: [{ image: figure.image, alt: figure.caption }],
          alt: figure.caption,
          text: figure.caption,
        })),
      ];

  return (
    <main id="main-content" className="pb-24">
      <PageGrid className="pt-8">
        <div className={`${wideColumns} flex items-center justify-between`}>
          <ProjectLink
            href="/#selected-work"
            direction="return"
           className={`group inline-flex items-center gap-2 text-sm transition-colors hover:text-black dark:hover:text-white ${muted}`}
          >
            <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" />
            Selected work
          </ProjectLink>
          <ThemeToggle />
        </div>
      </PageGrid>

      <PageGrid className="pt-16">
        <div className={contentColumns}>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            Case study
          </p>
          <h1 className="text-arrival page-title-arrival mt-4 flex items-start gap-3 text-[clamp(36px,6vw,64px)] font-medium leading-[1.04] tracking-[-0.035em] sm:gap-4">
            <ProjectIcon slug={study.slug} className="mt-[0.06em] size-[0.9em] shrink-0" />
            <span>{study.title}</span>
          </h1>
          <p className={`text-arrival page-intro-arrival mt-5 text-xl leading-relaxed ${muted}`}>
            {study.tagline}
          </p>
          <dl className="mt-8 grid gap-x-5 gap-y-4 sm:mt-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.45fr)_minmax(0,0.75fr)]">
            {study.meta.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 border-t border-neutral-200 pt-6 dark:border-neutral-800">
            <CaseStudyPlatforms ids={study.platforms} />
          </div>
        </div>
      </PageGrid>

      <PageGrid className="mt-14">
        <div className={wideColumns}>
          <HeroCarousel
            slides={slides}
          />
        </div>
      </PageGrid>

      <div className="relative mx-auto w-full max-w-[calc(1440px+3rem)] px-6">
        <nav
          aria-label="Case study sections"
          className="relative z-10 hidden w-[90px] -mb-[180px] pt-8 xl:sticky xl:top-8 xl:block"
        >
          <div className="translate-y-32">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
              On this page
            </p>
            <SectionNavLinks />
          </div>
        </nav>
        <Overview study={study} />
        <Problems study={study} />
        <Solution study={study} />
        <Outcomes study={study} />
      </div>

      <PageGrid className="mt-16">
        <div className={contentColumns}>
          <ProjectLink
            href="/#selected-work"
            direction="return"
           className="group inline-flex items-center gap-2 rounded-full border border-foreground px-4 py-1.5 text-sm font-medium transition-colors duration-200 hover:bg-foreground hover:text-background"
          >
            <ArrowLeftIcon className="size-4 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none" />
            Back to selected work
          </ProjectLink>
        </div>
      </PageGrid>
    </main>
  );
}
