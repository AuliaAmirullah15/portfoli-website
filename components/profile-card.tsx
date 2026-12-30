import Image from "next/image";
import profilePhoto from "@/assets/images/profile.jpeg";
import { GmtClock } from "@/components/gmt-clock";
import { LinkedInIcon } from "@/components/icons";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/profile";

export function ProfileCard() {
  return (
    <section aria-labelledby="profile-name" className="py-16">
      <PageGrid>
        <div className={contentColumns}>
          <div className="flex items-start justify-between">
            <div className="size-24 overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-900">
              <Image
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                priority
                placeholder="blur"
                className="size-full origin-[53%_50%] scale-[1.3] object-cover"
              />
            </div>
            <div className="flex items-center gap-3">
              <a
                href={profile.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-neutral-500 transition-colors hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-white"
              >
                <LinkedInIcon className="size-6" />
              </a>
              <ThemeToggle />
            </div>
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <h1 id="profile-name" className="text-arrival page-title-arrival text-3xl font-bold tracking-tight">
              {profile.name}
            </h1>
            <GmtClock />
          </div>
          <p className="text-arrival page-intro-arrival mt-1 text-neutral-500 dark:text-neutral-400">
            {profile.role}
          </p>

          <a
            href={profile.contactHref}
            className="group relative isolate mt-5 inline-block overflow-hidden rounded-full bg-black px-5 py-2 text-sm font-medium text-white transition-[translate,box-shadow] duration-300 [--shine:rgb(255_255_255/0.4)] hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgb(0_0_0/0.45)] motion-reduce:transition-none dark:bg-white dark:text-black dark:[--shine:rgb(0_0_0/0.15)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-[-30%] left-0 w-[42%] -translate-x-[170%] -skew-x-[14deg] bg-linear-to-r from-transparent via-[var(--shine)] to-transparent group-hover:translate-x-[330%] group-hover:transition-transform group-hover:duration-[800ms] group-hover:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:hidden"
            />
            <span className="relative">Work with me</span>
          </a>

          <p className="text-arrival page-intro-arrival mt-8 leading-relaxed text-neutral-700 dark:text-neutral-300">
            {profile.summary}
          </p>
        </div>
      </PageGrid>
    </section>
  );
}
