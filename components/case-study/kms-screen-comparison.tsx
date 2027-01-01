import Image from "next/image";
import { ArrowDownIcon, ArrowUpIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import type { CaseStudy } from "@/lib/case-studies";

const retiredScreens = [
  {
    name: "Kitchen Click & Collect app",
    icon: (
      <svg viewBox="0 0 64 48" className="h-12 w-16 max-w-full shrink-0" aria-hidden="true">
        <rect x="5" y="4" width="54" height="35" rx="5" fill="#00558f" />
        <rect x="10" y="9" width="44" height="24" rx="2" fill="#eaf5ff" />
        <path d="M16 16h13m-13 5h19m-19 5h11" stroke="#00558f" strokeWidth="2" strokeLinecap="round" />
        <rect x="40" y="15" width="9" height="12" rx="1" fill="#fbbf24" />
        <path d="M32 39v5m-9 0h18" stroke="#00558f" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Just Eat pad",
    icon: (
      <svg viewBox="0 0 64 48" className="h-12 w-16 max-w-full shrink-0" aria-hidden="true">
        <rect x="17" y="2" width="30" height="44" rx="5" fill="#404040" />
        <rect x="21" y="6" width="22" height="33" rx="2" fill="#fff7ed" />
        <path d="M25 13h14m-14 5h10m-10 5h14" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
        <rect x="25" y="29" width="14" height="5" rx="1" fill="#ea580c" />
      </svg>
    ),
  },
] as const;

const till = {
  name: "POS till",
  icon: (
    <svg viewBox="0 0 64 48" className="h-12 w-16 max-w-full shrink-0" aria-hidden="true">
      <rect x="12" y="4" width="40" height="28" rx="4" fill="#404040" />
      <rect x="16" y="8" width="32" height="20" rx="2" fill="#f5f5f5" />
      <path d="M21 14h10m-10 5h16m-16 5h12" stroke="#737373" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 32v5" stroke="#737373" strokeWidth="2" />
      <rect x="9" y="37" width="46" height="8" rx="2" fill="#737373" />
      <path d="M26 41h12" stroke="#fafafa" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

const orderChannelGroups = [
  { id: "kms-in-store-orders", label: "In-store orders", channels: ["POS till", "Kiosk", "Drive-through"] },
  { id: "kms-cloud-orders", label: "Cloud orders", channels: ["Click & Collect", "Uber Eats", "Just Eat", "Deliveroo"] },
];

export function KmsScreenComparison({ hero }: { hero: CaseStudy["hero"] }) {
  return (
    <Reveal animate>
      <figure aria-labelledby="kms-board-label" className="rounded-2xl border border-neutral-200 bg-neutral-50 p-3 text-center dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
        <div className="grid gap-x-3 gap-y-3 sm:grid-cols-[3fr_2fr] sm:gap-y-0">
          <div className="rounded-xl border border-dashed border-neutral-300 bg-neutral-100 p-3 dark:border-neutral-700 dark:bg-neutral-900">
            <p id="kms-replaced-label" className="mx-auto flex min-h-8 w-fit items-center justify-center rounded-md bg-neutral-800 px-3 py-1 text-sm font-extrabold uppercase tracking-wide text-white dark:bg-neutral-200 dark:text-neutral-950 sm:text-base">
              Replaced by KMS
            </p>
            <ul aria-labelledby="kms-replaced-label" className="mt-2 grid grid-cols-2 gap-3">
              {retiredScreens.map(({ name, icon }) => (
                <li key={name} className="flex flex-col items-center gap-1 text-sm font-semibold leading-snug text-neutral-600 dark:text-neutral-400 [&>svg]:opacity-60 [&>svg]:grayscale">
                  {icon}
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-sky-200 bg-sky-50 p-3 dark:border-sky-800 dark:bg-sky-950/40">
            <p className="grid min-h-8 place-items-center text-xs font-semibold text-sky-900 dark:text-sky-200">Shares orders with KMS</p>
            <div className="mt-2 flex flex-col items-center gap-1 text-sm font-semibold leading-snug">
              {till.icon}
              <span>{till.name}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-sky-900 dark:text-sky-200">
              Colleagues can complete POS orders on either screen.
            </p>
          </div>
          <div aria-hidden="true" className="flex items-center justify-center py-1 text-sky-700 dark:text-sky-300 sm:col-start-2">
            <ArrowDownIcon />
            <ArrowUpIcon />
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-neutral-700 bg-neutral-950 text-white">
          <div className="px-3 py-3 sm:px-5">
            <p id="kms-board-label" className="text-base font-semibold">All orders on one KMS screen</p>
            <div className="mt-3 space-y-2.5">
              {orderChannelGroups.map(({ id, label, channels }) => (
                <div key={id}>
                  <p id={id} className="text-xs font-semibold text-neutral-300">{label}</p>
                  <ul aria-labelledby={id} className="mt-1 flex flex-wrap justify-center gap-1.5">
                    {channels.map((channel) => (
                      <li key={channel} className="rounded-full bg-neutral-800 px-2.5 py-1 text-xs font-medium text-neutral-100">{channel}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <Image
            src={hero.image}
            alt="KMS order board showing touch screen, Uber Eats, Deliveroo, Just Eat and Click & Collect orders together"
            placeholder={hero.image.blurDataURL ? "blur" : "empty"}
            sizes="(min-width: 1536px) 660px, (min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw"
            className="aspect-video w-full bg-black object-contain"
          />
        </div>
      </figure>
    </Reveal>
  );
}
