import Image from "next/image";
import type { ReactNode } from "react";
import { contentColumns, PageGrid, wideColumns } from "@/components/page-grid";
import { Reveal } from "@/components/reveal";
import { FigureCarousel } from "@/components/case-study/figure-carousel";
import type { CaseFigure, CaseStudy } from "@/lib/case-studies";

const muted = "text-neutral-500 dark:text-neutral-400";
const body = "text-neutral-700 dark:text-neutral-300";
const line = "border-neutral-200 dark:border-neutral-800";
const label = `font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${muted}`;

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  const id = `section-${number}`;
  return (
    <section id={`case-section-${number}`} aria-labelledby={id} className={`mt-20 scroll-mt-10 border-t pt-12 ${line}`}>
      <PageGrid className="gap-y-8">
        <Reveal className={contentColumns}>
          <h2 id={id} className="flex items-baseline gap-4">
            <span className={label}>{number}</span>
            <span className="text-3xl font-medium tracking-tight">{title}</span>
          </h2>
        </Reveal>
        {children}
      </PageGrid>
    </section>
  );
}

function Figure({ figure, wide }: { figure: CaseFigure; wide?: boolean }) {
  return (
    <Reveal className={wide ? "sm:col-span-2" : ""}>
      <figure>
        <div
          className={`overflow-hidden rounded-xl border bg-neutral-950 ${line}`}
        >
          <Image
            src={figure.image}
            alt={figure.caption}
            placeholder="blur"
            sizes="(min-width: 1024px) 1180px, 100vw"
            className="h-auto w-full"
          />
        </div>
        <figcaption className={`mt-3 text-sm leading-relaxed ${muted}`}>
          {figure.caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function Overview({ study }: { study: CaseStudy }) {
  return (
    <Section number="01" title="Overview">
      <Reveal className={contentColumns}>
        <div className={`space-y-4 text-lg leading-relaxed ${body}`}>
          {study.overview.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
      <Reveal className={contentColumns}>
        <dl className={`grid gap-8 border-t pt-8 sm:grid-cols-2 ${line}`}>
          {study.overview.stats.map((stat) => (
            <div key={stat.value}>
              <dt className="text-5xl font-medium tracking-tight">
                {stat.value}
              </dt>
              <dd className={`mt-2 text-sm leading-relaxed ${muted}`}>
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

export function Architecture({ study }: { study: CaseStudy }) {
  const { summary, layers } = study.architecture;
  return (
    <Section number="02" title="Architecture">
      <Reveal className={contentColumns}>
        <p className={`text-lg leading-relaxed ${body}`}>{summary}</p>
      </Reveal>
      <Reveal className={contentColumns}>
        <ol
          className={`divide-y border-y ${line} divide-neutral-200 dark:divide-neutral-800`}
        >
          {layers.map((layer, i) => (
            <li
              key={layer.name}
              className="grid grid-cols-[2.5rem_1fr] gap-x-2 py-6"
            >
              <span className={`${label} pt-1`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-medium">
                  {layer.name}
                  <span className={`ml-2 font-normal ${muted}`}>
                    {layer.role}
                  </span>
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${body}`}>
                  {layer.detail}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {layer.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-[#F0F0F0] px-2.5 py-1 text-xs text-black"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

export function Decisions({ study }: { study: CaseStudy }) {
  return (
    <Section number="03" title="Key decisions">
      <Reveal className={contentColumns}>
        <ol
          className={`divide-y border-y ${line} divide-neutral-200 dark:divide-neutral-800`}
        >
          {study.decisions.map((decision) => (
            <li key={decision.title} className="py-7">
              <h3 className="text-lg font-medium">{decision.title}</h3>
              <p className={`mt-3 text-sm ${muted}`}>
                <span className={`${label} mr-2`}>Chose</span>
                {decision.chose}
              </p>
              <p className={`mt-1 text-sm ${muted}`}>
                <span className={`${label} mr-2`}>Over</span>
                {decision.over.join(" \u00b7 ")}
              </p>
              <p className={`mt-4 leading-relaxed ${body}`}>{decision.why}</p>
              <p className={`mt-4 text-sm leading-relaxed ${body}`}>
                <span className={`${label} mr-2`}>The cost</span>
                {decision.tradeoff}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

export function Screens({ study }: { study: CaseStudy }) {
  return (
    <Section number="04" title="The screens">
      {study.screens.map((group) => (
        <div
          key={group.title}
          className="col-span-12 grid grid-cols-12 gap-x-5 gap-y-6"
        >
          <Reveal className={contentColumns}>
            <h3 className={label}>{group.title}</h3>
            <p className={`mt-3 text-lg leading-relaxed ${body}`}>
              {group.intro}
            </p>
          </Reveal>
          <div className={`${wideColumns} mt-2`}>
            <Reveal>
              <FigureCarousel figures={group.figures} />
            </Reveal>
          </div>
        </div>
      ))}
    </Section>
  );
}

export function Outcome({ study }: { study: CaseStudy }) {
  return (
    <Section number="05" title="Where it stands">
      <Reveal className={contentColumns}>
        <p className={`text-lg leading-relaxed ${body}`}>{study.outcome}</p>
      </Reveal>
      <Reveal className={contentColumns}>
        <dl
          className={`grid gap-x-6 gap-y-6 border-t pt-8 sm:grid-cols-2 ${line}`}
        >
          {study.stack.map((group) => (
            <div key={group.label}>
              <dt className={label}>{group.label}</dt>
              <dd className="mt-2 text-sm">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
