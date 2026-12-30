import Image from "next/image";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { Reveal } from "@/components/reveal";
import { experience } from "@/lib/experience";

export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="pb-16">
      <PageGrid>
        <div className={contentColumns}>
          <Reveal animate>
            <h2
              id="experience-title"
              className="text-xl font-normal tracking-tight"
            >
              Experience
            </h2>
          </Reveal>

          <div className="group/exp mt-6 space-y-10">
            {experience.map((company) => (
              <div
                key={company.name}
                className="transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/exp:opacity-50 group-hover/exp:hover:opacity-100 motion-reduce:transition-none"
              >
                <Reveal animate>
                  <h3 className="flex items-center gap-3 text-lg font-semibold">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-neutral-200 bg-white p-1 dark:border-neutral-700">
                      <Image
                        src={company.logo}
                        alt=""
                        sizes="32px"
                        className="size-8 object-contain"
                      />
                    </span>
                    {company.name}
                  </h3>
                </Reveal>
                <div className="mt-3 space-y-5">
                  {company.roles.map((role, i) => (
                    <Reveal
                      key={`${role.title}-${role.period}`}
                      animate
                      delay={Math.min(i * 45, 90)}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-medium">{role.title}</p>
                        <p className="shrink-0 text-sm text-neutral-500 dark:text-neutral-400">
                          {role.period}
                        </p>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {role.description}
                      </p>
                    </Reveal>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageGrid>
    </section>
  );
}
