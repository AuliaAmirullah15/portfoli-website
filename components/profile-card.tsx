import Image from "next/image";
import profilePhoto from "@/assets/images/profile.jpeg";
import { GmtClock } from "@/components/gmt-clock";
import { LinkedInIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/lib/profile";

export function ProfileCard() {
  return (
    <section
      aria-labelledby="profile-name"
      className="mx-auto w-full max-w-xl px-6 py-16"
    >
      <div className="flex items-start justify-between">
        <div className="size-24 overflow-hidden rounded-2xl border-2 border-black dark:border-white">
          <Image
            src={profilePhoto}
            alt={`Portrait of ${profile.name}`}
            priority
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
        <h1 id="profile-name" className="text-3xl font-bold tracking-tight">
          {profile.name}
        </h1>
        <GmtClock />
      </div>
      <p className="mt-1 text-neutral-500 dark:text-neutral-400">
        {profile.role}
      </p>

      <a
        href={profile.contactHref}
        className="mt-5 inline-block rounded-full bg-black px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-black"
      >
        Work with me
      </a>

      <p className="mt-8 leading-relaxed text-neutral-700 dark:text-neutral-300">
        {profile.summary}
      </p>
    </section>
  );
}
