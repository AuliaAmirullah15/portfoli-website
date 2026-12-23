import Image from "next/image";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { experience } from "@/lib/experience";

export function Experience() {
  return (
    <section aria-labelledby="experience-title" className="pb-16">
      <PageGrid>
        <div className={contentColumns}>
          <h2
            id="experience-title"
            className="text-xl font-normal tracking-tight"
          >
            Experience
          </h2>

          <div className="mt-6 space-y-10">
            {experience.map((company) => (
              <div key={company.name}>
                <h3 className="flex items-center gap-3 text-lg font-bold">
                  <Image
                    src={company.logo}
                    alt=""
                    className="h-8 w-auto shrink-0 rounded-lg"
                  />
                  {company.name}
                </h3>
                <div className="mt-3 space-y-5">
                  {company.roles.map((role) => (
                    <div key={`${role.title}-${role.period}`}>
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-medium">{role.title}</p>
                        <p className="shrink-0 text-sm text-neutral-500 dark:text-neutral-400">
                          {role.period}
                        </p>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                        {role.description}
                      </p>
                    </div>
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
