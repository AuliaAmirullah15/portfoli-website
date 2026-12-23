import Image from "next/image";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { Reveal } from "@/components/reveal";
import { experience } from "@/lib/experience";

export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="pb-16">
      <PageGrid>
        <div className={contentColumns}>
          <Reveal>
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
                <Reveal>
                  <h3 className="flex items-center gap-3 text-lg font-semibold">
                    <Image
                      src={company.logo}
                      alt=""
                      className="h-8 w-auto shrink-0 scale-50 rounded-lg opacity-0 transition-[scale,opacity] delay-200 duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none"
                    />
                    {company.name}
                  </h3>
                </Reveal>
                <div className="mt-3 space-y-5">
                  {company.roles.map((role, i) => (
                    <Reveal
                      key={`${role.title}-${role.period}`}
                      delay={120 + i * 120}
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
