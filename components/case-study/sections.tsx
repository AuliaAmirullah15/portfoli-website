import Link from "next/link";
import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import clickAndCollectLogo from "@/assets/images/logos/click-and-collect.svg";
import deliverooLogo from "@/assets/images/logos/deliveroo.png";
import justEatLogo from "@/assets/images/logos/just-eat.png";
import uberEatsLogo from "@/assets/images/logos/uber-eats.png";
import kitchenBoard from "@/assets/images/projects/kitchen-management-system.png";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/icons";
import { contentColumns, PageGrid, wideColumns } from "@/components/page-grid";
import { HighlightText } from "@/components/case-study/highlight-text";
import { Reveal } from "@/components/reveal";
import { SolutionWalkthrough } from "@/components/case-study/solution-walkthrough";
import { KmsMigrationWalkthrough, KmsOrderEvents } from "@/components/case-study/kms-rollout-walkthrough";
import { ScrollFocus } from "@/components/case-study/scroll-focus";
import type { CaseStudy } from "@/lib/case-studies";

const muted = "text-neutral-500 dark:text-neutral-400";
const body = "text-neutral-700 dark:text-neutral-300";
const label = `font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${muted}`;
const designResponses = [
  "I architected one kitchen app, independent partner microservices and TLS connections from the services and each shop backend to the NATS cloud hub.",
  "With order handling running locally, I chose NATS JetStream for durable messages and replay, so the shop consumer can resume its pull and catch up after a disconnect.",
  "I split partner work into separate services and designed a recovery path for each.",
  "I designed a reusable .NET library for the Greggs order model, so any .NET service could share the contract while partner JSON stayed at the cloud boundary.",
  "I designed the outbox and scheduled Service Bus retries so failed imports could resume across shops.",
  "I planned indexes around common queries to reduce load, with sharding as an option if the data grows.",
];

const problemScopes = [
  "Shop screens",
  "Connectivity",
  "Cloud services",
  "New channels",
  "Menu imports",
  "Database",
];

const overviewCards = [
  { label: "The problem", headline: "Multiple screens", detail: "Switching between tools slowed colleagues down and increased order errors." },
  { label: "The design", headline: "Loosely coupled services", detail: "One order model for the kitchen, with room for more channels." },
  { label: "In use", headline: "2,178 shops", detail: "Live across Greggs shops on 25 December 2026." },
];
const kioskOverviewCards = [
  { label: "Customer journey", headline: "Browse to collect", detail: "Menu, customisation, dietary details, payment and order number." },
  { label: "Shared features", headline: "Packages via OnePub", detail: "Order sharing, loyalty, promotions and analytics shared across Kiosk, POS and drive-through." },
  { label: "Live footprint", headline: "7 shops", detail: "The kiosk is running across seven Greggs shops." },
];

function ProblemSketch({ index }: { index: number }) {
  const panel = "rounded-xl bg-neutral-50 text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200";
  const smallLabel = "font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400";

  if (index === 0) {
    return (
      <div aria-hidden="true" className={`${panel} flex min-h-[150px] items-center justify-center gap-3 p-3`}>
        <div className="w-[64%] rounded-xl border-[5px] border-neutral-800 bg-neutral-800 p-1.5 shadow-sm dark:border-neutral-700 dark:bg-neutral-700">
          <div className="rounded-md bg-white p-2 text-neutral-800">
            <p className="font-mono text-[8px] font-bold uppercase tracking-wide text-[#00558f]">Kitchen app</p>
            <div className="mt-1.5 space-y-1">
              <div className="rounded bg-[#00558f] px-1.5 py-1 text-[9px] text-white">Click + Collect</div>
              <div className="rounded bg-[#65ba34] px-1.5 py-1 text-[9px] font-medium text-neutral-950">Uber Eats</div>
            </div>
          </div>
          <div className="mx-auto mt-1 h-1 w-8 rounded-full bg-neutral-500" />
        </div>
        <div className="w-[32%] rounded-xl border-[5px] border-neutral-800 bg-neutral-800 p-1.5 shadow-sm dark:border-neutral-700 dark:bg-neutral-700">
          <div className="min-h-[82px] rounded-md bg-white p-2 text-neutral-800">
            <p className="font-mono text-[8px] font-bold uppercase text-orange-700">Just Eat pad</p>
            <div className="mt-2 space-y-1"><div className="h-1.5 rounded bg-neutral-200" /><div className="h-1.5 w-3/4 rounded bg-neutral-200" /><div className="mt-2 rounded bg-orange-600 px-1 py-1 text-center text-[8px] font-semibold text-white">Orders</div></div>
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div aria-hidden="true" className={`${panel} flex min-h-[150px] items-center justify-center p-3`}>
        <svg viewBox="0 0 320 145" className="h-auto w-full">
          <path d="M44 76c-16 0-25-10-25-22 0-13 10-22 24-22 7-17 30-19 41-5 18-6 36 7 35 24 14 0 24 9 24 22 0 14-10 23-25 23H44z" fill="#eaf5ff" stroke="#0078d4" strokeWidth="3" />
          <text x="83" y="76" textAnchor="middle" fill="#004e8c" fontSize="14" fontWeight="600">Cloud</text>
          <path d="M145 74h48" fill="none" stroke="#7b8794" strokeWidth="3" strokeDasharray="6 7" />
          <path d="m170 63 14 22m0-22-14 22" className="stroke-red-700 dark:stroke-red-400" strokeWidth="3" />
          <text x="257" y="25" textAnchor="middle" fill="#6b7280" fontSize="10" fontWeight="700" letterSpacing="1">SHOP</text>
          <rect x="216" y="34" width="83" height="76" rx="7" fill="#00558f" />
          <rect x="221" y="40" width="73" height="62" rx="3" fill="white" />
          <text x="257" y="54" textAnchor="middle" fill="#00558f" fontSize="8" fontWeight="700">CLICK + COLLECT</text>
          <rect x="230" y="61" width="55" height="9" rx="2" fill="#e5e7eb" />
          <rect x="230" y="74" width="55" height="9" rx="2" fill="#e5e7eb" />
          <rect x="230" y="87" width="33" height="8" rx="2" fill="#fbbf24" />
          <text x="160" y="132" textAnchor="middle" className="fill-red-800 dark:fill-red-300" fontSize="11" fontWeight="600">Connection lost. Orders at risk.</text>
        </svg>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div aria-hidden="true" className={`${panel} flex min-h-[150px] items-center gap-4 p-4`}>
        <div className="shrink-0 rounded-lg border-2 border-[#0078d4] bg-[#eaf5ff] p-2 dark:bg-[#102c44]">
          <div className="space-y-1.5"><span className="block h-2 w-8 rounded-sm bg-[#0078d4]" /><span className="block h-2 w-8 rounded-sm bg-[#0078d4]" /><span className="block h-2 w-8 rounded-sm bg-[#0078d4]" /></div>
          <p className="mt-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-[#004e8c] dark:text-blue-200">Shared service</p>
        </div>
        <div className="min-w-0 flex-1">
          <p className={smallLabel}>RAM use</p>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"><div className="h-full w-[88%] rounded-full bg-amber-600 dark:bg-amber-400" /></div>
          <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[10px] font-medium"><span>Orders</span><span>Menus</span><span>Availability</span><span>Finance</span></div>
          <p className="mt-2 text-[10px] text-neutral-600 dark:text-neutral-400">One memory spike could affect them all.</p>
        </div>
      </div>
    );
  }

  if (index === 3) {
    return (
      <div aria-hidden="true" className={`${panel} flex min-h-[150px] flex-col justify-center p-4`}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className={smallLabel}>Partner JSON</p>
            <pre className="mt-2 whitespace-pre-wrap font-mono text-[10px] leading-relaxed text-neutral-700 dark:text-neutral-300">{`{\n  "partner": ...\n  "items": ...\n}`}</pre>
          </div>
          <div>
            <p className={smallLabel}>Cloud model</p>
            <pre className="mt-2 whitespace-pre-wrap font-mono text-[10px] leading-relaxed text-neutral-700 dark:text-neutral-300">{`{\n  "order": ...\n  "lines": ...\n}`}</pre>
          </div>
        </div>
        <div className="mt-2 border-t border-neutral-300 pt-2 text-xs font-medium dark:border-neutral-700">Shop edge must understand the cloud model</div>
      </div>
    );
  }

  if (index === 4) {
    return (
      <div aria-hidden="true" className={`${panel} flex min-h-[150px] flex-col justify-center p-4`}>
        <p className={smallLabel}>Shops with the latest menu</p>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700"><span className="w-1/4 bg-amber-500" /></div>
        <div className="mt-2 flex justify-between gap-2 text-xs font-medium"><span>500 updated</span><span>1,500+ waiting</span></div>
        <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">The old import had no recovery path.</p>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`${panel} flex min-h-[150px] items-center gap-3 p-4`}>
      <div className="shrink-0 rounded-lg border-2 border-[#0078d4] bg-[#eaf5ff] p-2 dark:bg-[#102c44]">
        <div className="space-y-1.5"><span className="block h-2 w-10 rounded-sm bg-[#439934]" /><span className="block h-2 w-10 rounded-sm bg-[#439934]" /><span className="block h-2 w-10 rounded-sm bg-[#439934]" /></div>
        <p className="mt-2 font-mono text-[9px] font-medium uppercase tracking-[0.12em] text-[#004e8c] dark:text-blue-200">Database</p>
      </div>
      <div className="min-w-0 flex-1">
        <p className={smallLabel}>Query without an index</p>
        <div className="mt-2 flex h-2 gap-0.5">{Array.from({ length: 12 }, (_, i) => <span key={i} className={`h-full flex-1 rounded-sm ${i < 10 ? "bg-amber-500" : "bg-neutral-200 dark:bg-neutral-700"}`} />)}</div>
        <p className="mt-2 text-xs font-medium">More rows scanned</p>
        <p className="mt-1 text-[10px] text-neutral-600 dark:text-neutral-400">Higher CPU and RAM use</p>
      </div>
    </div>
  );
}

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
    <section
      id={`case-section-${number}`}
      aria-labelledby={id}
      className="mt-24 scroll-mt-10 sm:mt-32"
    >
      <PageGrid className="gap-y-8">
        <Reveal animate className={contentColumns}>
          <h2 id={id} className="-ms-[0.055em] text-[clamp(36px,5vw,52px)] font-medium leading-[1.08] tracking-[-0.035em]">{title}</h2>
        </Reveal>
        {children}
      </PageGrid>
    </section>
  );
}

function KmsScreenComparison({ hero }: { hero: CaseStudy["hero"] }) {
  return (
    <figure className="grid items-center gap-5 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900 sm:p-6 xl:grid-cols-[minmax(11rem,0.75fr)_auto_minmax(0,1.5fr)] xl:gap-6">
      <ul aria-label="Where orders were shown before KMS" className="grid gap-4">
        <li className="flex items-center gap-3">
          <svg viewBox="0 0 64 48" className="h-12 w-16 shrink-0" aria-hidden="true">
            <rect x="5" y="4" width="54" height="35" rx="5" fill="#00558f" />
            <rect x="10" y="9" width="44" height="24" rx="2" fill="#eaf5ff" />
            <path d="M16 16h13m-13 5h19m-19 5h11" stroke="#00558f" strokeWidth="2" strokeLinecap="round" />
            <rect x="40" y="15" width="9" height="12" rx="1" fill="#fbbf24" />
            <path d="M32 39v5m-9 0h18" stroke="#00558f" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span className="text-sm font-semibold">Kitchen Click &amp; Collect app</span>
        </li>
        <li className="flex items-center gap-3">
          <svg viewBox="0 0 64 48" className="h-12 w-16 shrink-0" aria-hidden="true">
            <rect x="12" y="4" width="40" height="28" rx="4" fill="#404040" />
            <rect x="16" y="8" width="32" height="20" rx="2" fill="#f5f5f5" />
            <path d="M21 14h10m-10 5h16m-16 5h12" stroke="#737373" strokeWidth="2" strokeLinecap="round" />
            <path d="M32 32v5" stroke="#737373" strokeWidth="2" />
            <rect x="9" y="37" width="46" height="8" rx="2" fill="#737373" />
            <path d="M26 41h12" stroke="#fafafa" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div>
            <p className="text-sm font-semibold">POS till</p>
            <p className={`mt-0.5 text-xs ${muted}`}>Till orders were only visible here</p>
          </div>
        </li>
        <li className="flex items-center gap-3">
          <svg viewBox="0 0 64 48" className="h-12 w-16 shrink-0" aria-hidden="true">
            <rect x="17" y="2" width="30" height="44" rx="5" fill="#404040" />
            <rect x="21" y="6" width="22" height="33" rx="2" fill="#fff7ed" />
            <path d="M25 13h14m-14 5h10m-10 5h14" stroke="#c2410c" strokeWidth="2" strokeLinecap="round" />
            <rect x="25" y="29" width="14" height="5" rx="1" fill="#ea580c" />
          </svg>
          <span className="text-sm font-semibold">Just Eat pad</span>
        </li>
      </ul>

      <ArrowRightIcon className="mx-auto rotate-90 text-neutral-500 dark:text-neutral-400 xl:rotate-0" />

      <div>
        <Image
          src={hero.image}
          alt="KMS order board showing touch screen, Uber Eats, Deliveroo, Just Eat and Click & Collect orders together"
          placeholder={hero.image.blurDataURL ? "blur" : "empty"}
          sizes="(min-width: 1280px) 420px, (min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw"
          className="aspect-video w-full rounded-lg bg-black object-contain"
        />
        <p className="mt-3 text-sm font-semibold">All orders on one screen (KMS)</p>
      </div>
      <figcaption className="sr-only">Orders from three separate screens came together in one kitchen view, including orders that colleagues could previously see only at the till.</figcaption>
    </figure>
  );
}

function KioskOrderChannel({ hero }: { hero: CaseStudy["hero"] }) {
  const imageSizes = "(min-width: 1280px) 340px, (min-width: 1024px) 50vw, (min-width: 768px) 66vw, 100vw";
  const channels = [
    {
      name: "POS till",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><rect x="4" y="3" width="16" height="10" rx="2" /><path d="M12 13v4M4 17h16l1 4H3z" /></svg>,
    },
    {
      name: "Drive-through",
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true"><path d="m5 11 2-5h10l2 5M4 11h16l1 2v5H3v-5zm3 7v2m10-2v2M7 14h1m8 0h1" /></svg>,
    },
    ...[
      { name: "Click & Collect", logo: clickAndCollectLogo },
      { name: "Uber Eats", logo: uberEatsLogo },
      { name: "Just Eat", logo: justEatLogo },
      { name: "Deliveroo", logo: deliverooLogo },
    ].map(({ name, logo }) => ({
      name,
      icon: <Image src={logo} alt="" width={22} height={22} className="size-[22px] object-contain" />,
    })),
  ];

  return (
    <figure className="grid items-center gap-5 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900 sm:p-6 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)]">
      <div className="min-w-0">
        <Image
          src={hero.image}
          alt={hero.alt}
          placeholder="blur"
          sizes={imageSizes}
          className="mx-auto aspect-[4/3] max-h-64 w-full rounded-lg object-contain"
        />
        <p className="mt-3 text-sm font-semibold text-foreground">Kiosk, the new ordering channel</p>
        <p className={`mt-1 text-sm ${muted}`}>Customers order and pay at the touchscreen.</p>
        <div className="mt-4 border-t border-neutral-200 pt-3 dark:border-neutral-700">
          <p className="text-xs font-semibold text-foreground">Other channels brought into KMS</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-2 gap-y-2">
            {channels.map(({ name, icon }) => (
              <li key={name} className="flex min-w-0 items-center gap-1.5 text-xs leading-tight text-neutral-700 dark:text-neutral-300">
                <span className="grid size-7 shrink-0 place-items-center rounded-md border border-neutral-200 bg-white text-neutral-800 dark:border-neutral-600">{icon}</span>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ArrowRightIcon className="mx-auto rotate-90 text-neutral-500 dark:text-neutral-400 xl:rotate-0" />
      <div className="min-w-0">
        <Image
          src={kitchenBoard}
          alt="KMS kitchen board with orders from shop and delivery channels"
          placeholder="blur"
          sizes={imageSizes}
          className="aspect-video w-full rounded-lg bg-black object-contain"
        />
        <figcaption className="mt-3 text-sm font-semibold text-foreground">All orders on one screen (KMS)</figcaption>
      </div>
    </figure>
  );
}

export function Overview({ study }: { study: CaseStudy }) {
  const cards = study.overview.cards ?? (study.slug === "greggs-kiosk" ? kioskOverviewCards : overviewCards);
  return (
    <Section number="01" title="Overview">
      <Reveal className={contentColumns}>
        <div className="grid gap-3 sm:grid-cols-3">
          {cards.map((card, index) => (
            <article key={card.label} className={`rounded-2xl border p-5 sm:p-6 ${index === 2 ? "border-neutral-800 bg-neutral-900 text-white dark:border-neutral-700" : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"}`}>
              <p className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${index === 2 ? "text-white/65" : label}`}>{card.label}</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{card.headline}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${index === 2 ? "text-white/75" : muted}`}>{card.detail}</p>
            </article>
          ))}
        </div>
        <Reveal animate className={`mt-5 max-w-3xl space-y-4 text-base leading-relaxed ${body}`}>
          {study.overview.paragraphs.map((paragraph, index) => (
            <Fragment key={paragraph}>
              <p><HighlightText kiosk={study.slug === "greggs-kiosk"} text={paragraph} /></p>
              {index === 0 && study.slug === "kitchen-management-system" && <KmsScreenComparison hero={study.hero} />}
              {index === 0 && study.slug === "greggs-kiosk" && <KioskOrderChannel hero={study.hero} />}
            </Fragment>
          ))}
        </Reveal>
      </Reveal>
    </Section>
  );
}

export function Problems({ study }: { study: CaseStudy }) {
  const kiosk = study.slug === "greggs-kiosk";
  const website = study.slug === "greggs-website";
  const scopes = kiosk
    ? ["Customer flow", "Shared features", "Order contract", "Accessibility", "Allergen guide", "Shop delivery"]
    : problemScopes;
  const responses = kiosk
    ? [
        "I shaped the browse-to-collect prototype, including meal deals and upselling; it later informed the UI/UX designer’s design.",
        "I extracted the existing POS logic into versioned packages, integrated publishing with OnePub, and deployed releases for Kiosk, POS and drive-through to reuse.",
        "I led the shared Flutter order model package, published to OnePub for Kiosk, POS and drive-through.",
        "I helped build an accessibility mode that moves the interactive controls into the lower half of the screen.",
        "I gave the app a stable local URL through HAProxy. When the guide moves, we roll out the new route by cohort through the kiosk’s system configuration.",
        "We published kiosk snaps through Azure DevOps and rolled them out by cohort. Each Ubuntu Core kiosk refreshed from its assigned Snap Store channel overnight.",
      ]
    : designResponses;
  return (
    <Section number="02" title="Problems">
      <Reveal className={contentColumns}>
        <Reveal animate delay={50}>
          <p className={`max-w-3xl text-sm leading-relaxed ${muted}`}>
            These are the problems we set out to fix.
          </p>
        </Reveal>
        <ScrollFocus className="mt-6 sm:mt-8">
          <ol className="space-y-6 sm:space-y-8">
            {study.problems.map((problem, index) => (
              <li key={problem.title} className="scroll-mt-12">
                <article data-scroll-focus-item className={`problem-reading-step grid gap-5 rounded-3xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6 ${website && !problem.image ? "" : kiosk ? "md:grid-cols-[minmax(260px,0.9fr)_1.1fr] lg:grid-cols-[minmax(300px,0.9fr)_1.1fr]" : "md:grid-cols-[minmax(260px,0.8fr)_1.2fr]"} md:items-center md:gap-8 lg:p-8`}>
                {(!website || problem.image) && (
                <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
                  {problem.image ? (
                    <figure className="bg-neutral-100 dark:bg-neutral-900">
                      <Image src={problem.image.image} alt={problem.image.caption} placeholder={problem.image.image.blurDataURL ? "blur" : "empty"} sizes="(min-width: 768px) 420px, 100vw" className={`${kiosk ? "h-48" : "h-44"} w-full object-contain`} />
                      <figcaption className="px-3 pb-2 text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">{problem.image.caption}</figcaption>
                    </figure>
                  ) : <ProblemSketch index={index} />}
                </div>
                )}
                <div className="py-1">
                    <p className={label}>{problem.scope ?? scopes[index]}</p>
                  <h3 className="mt-2 text-2xl font-medium leading-tight tracking-tight">{problem.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${body}`}><HighlightText kiosk={study.slug === "greggs-kiosk"} text={problem.detail} /></p>
                  <div className="mt-4">
                    <span className="inline-flex rounded-full bg-neutral-200 px-2.5 py-1 text-[10px] font-semibold text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">My response</span>
                    <p className={`mt-2 text-sm leading-relaxed ${body}`}><HighlightText kiosk={kiosk} text={problem.response ?? responses[index]} /></p>
                  </div>
                </div>
                </article>
              </li>
            ))}
          </ol>
        </ScrollFocus>
      </Reveal>
    </Section>
  );
}

export function Solution({ study }: { study: CaseStudy }) {
  const website = study.slug === "greggs-website";
  return (
    <Section number="03" title="Solution">
      <Reveal animate delay={50} className={contentColumns}>
        <p className={`text-base leading-relaxed ${body}`}>
          <HighlightText kiosk={study.slug === "greggs-kiosk"} text={study.solution.intro} />
        </p>
        <div className="mt-6">
          <p className={label}>Architecture walkthrough</p>
          <h3 className="mt-1 text-xl font-medium tracking-tight">{website ? "How content and customer journeys fit together" : study.slug === "greggs-kiosk" ? "From kiosk checkout to the kitchen" : "How an order moves through the system"}</h3>
        </div>
      </Reveal>
      <Reveal className={wideColumns}>
        <div className="space-y-4">
          <SolutionWalkthrough study={study} />
          {study.slug === "kitchen-management-system" && <KmsOrderEvents />}
          {website ? (
            <a href="https://www.greggs.co.uk/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium transition-colors hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:border-neutral-700">
              Visit the live Greggs website <ArrowUpRightIcon />
            </a>
          ) : study.slug === "kitchen-management-system" && (
          <div className="border-t border-neutral-200 pt-5 dark:border-neutral-800">
            <p className={`mb-4 text-sm ${muted}`}>I’ve made two simulations to show these flows in more detail.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/work/kitchen-management-system/delivery-journey" target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col rounded-3xl border border-neutral-200 bg-neutral-50 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-neutral-400 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-4 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600 dark:focus-visible:ring-offset-neutral-950 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className={label}>Order flow simulation</p>
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-neutral-300 transition group-hover:border-neutral-500 group-hover:bg-neutral-200 group-hover:text-neutral-950 dark:border-neutral-700"><ArrowUpRightIcon /></span>
                </div>
                <div aria-hidden="true" className="mt-5 grid grid-cols-[1fr_20px_1fr_20px_1fr] items-center gap-1 rounded-2xl border border-neutral-200 bg-white px-3 py-4 dark:border-neutral-700 dark:bg-neutral-950">
                  {["Partner", "Cloud NATS", "Shop"].map((node, index) => <span key={node} className="contents"><span className="rounded-lg bg-neutral-100 px-2 py-2 text-center text-[10px] font-semibold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">{node}</span>{index < 2 && <span className="h-px bg-amber-500/70" />}</span>)}
                </div>
                <h4 className="mt-5 text-xl font-semibold tracking-tight">Delivery journey</h4>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>Follow an order from a delivery partner to the kitchen, then see the status return to the cloud.</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-foreground">Try the journey <ArrowUpRightIcon className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></span>
              </Link>
              <Link href="/work/kitchen-management-system/delivery-engineering" target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col rounded-3xl border border-neutral-800 bg-neutral-900 p-5 text-white transition duration-300 hover:-translate-y-0.5 hover:border-neutral-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-4 dark:border-neutral-700 dark:focus-visible:ring-offset-neutral-950 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/65">Architecture simulation</p>
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-white/25 transition group-hover:border-neutral-200 group-hover:bg-neutral-200 group-hover:text-neutral-950"><ArrowUpRightIcon /></span>
                </div>
                <div aria-hidden="true" className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/5 p-3">
                  {["Partner services", "JetStream", "Shop edge"].map((node) => <span key={node} className="rounded-lg border border-white/10 px-2 py-3 text-center text-[10px] font-semibold text-white/85">{node}</span>)}
                </div>
                <h4 className="mt-5 text-xl font-semibold tracking-tight">Delivery engineering</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">Explore the services, data stores and failure paths that keep orders moving.</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-white">Open the full diagram <ArrowUpRightIcon className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></span>
              </Link>
            </div>
          </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

export function Migration() {
  return (
    <Section number="migration" title="Migration">
      <Reveal animate className={contentColumns}>
        <p className={`text-base leading-relaxed ${body}`}>
          We moved shops to KMS in stages while keeping orders flowing and giving downstream teams the same reporting feed. Follow the routes before rollout, during parallel running and at final cutover.
        </p>
      </Reveal>
      <div className={wideColumns}>
        <KmsMigrationWalkthrough />
      </div>
    </Section>
  );
}

export function Outcomes({ study }: { study: CaseStudy }) {
  const showMetric = study.slug === "kitchen-management-system";
  const kiosk = study.slug === "greggs-kiosk";
  const learnings = study.outcome.learnings ?? (kiosk
    ? [
        "Visiting other retailers’ kiosks with the team gave us real customer journeys to compare. I learnt to use the prototype to make those discussions concrete and agree with stakeholders what the first release needed to do.",
        "I learnt to follow the order beyond checkout. Reusing POS logic and the in-store order model through OnePub kept behaviour consistent across apps, while NATS request/reply let the kiosk detect when an order submission got no response. I also learnt to plan configuration changes as releases in their own right. Even moving the allergen guide still needed a rollout by shop cohort.",
      ]
    : ["I learnt to plan for recovery, data growth and resource use from the start. Working through failure cases with the team helped us keep the kitchen available when cloud services or partners were down."]);
  return (
    <Section number="04" title="Outcomes">
      <Reveal animate delay={50} className={contentColumns}>
        <p className={`max-w-3xl text-base leading-relaxed ${body}`}><HighlightText kiosk={study.slug === "greggs-kiosk"} text={study.outcome.summary} /></p>
      </Reveal>
      <ScrollFocus stackedOnly focusPosition={0.42} className={`${contentColumns} grid grid-cols-1 gap-5 sm:grid-cols-2 ${showMetric ? "lg:grid-cols-6" : ""}`}>
        {study.outcome.results.map((result, index) => (
          <article
            key={result.title}
            data-scroll-focus-item
            className={`outcome-card group relative flex flex-col overflow-hidden rounded-2xl border p-5 transition-[box-shadow,border-color,background-color] duration-300 ${index === 0 ? "border-neutral-800 bg-neutral-900 text-white dark:border-neutral-700 dark:bg-neutral-900" : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"} ${showMetric ? (index === 0 ? "sm:col-span-2 lg:col-span-3 lg:row-span-2 lg:justify-center" : index >= 3 ? "lg:col-span-2" : "lg:col-span-3") : ""}`}
          >
            <div className="relative z-10">
              {showMetric && index === 0 ? (
                <>
                  <p className="text-[clamp(48px,7vw,82px)] font-medium leading-none tracking-[-0.06em]">Up to 98%</p>
                  <h3 className="mt-2 text-xl font-medium leading-tight sm:text-2xl">fewer missing orders</h3>
                </>
              ) : (
                <h3 className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl"><HighlightText kiosk={study.slug === "greggs-kiosk"} text={result.title} /></h3>
              )}
            </div>
            <p className={`relative z-10 mt-2 text-sm leading-relaxed ${index === 0 ? "text-white/80" : body}`}>
              {index === 0 ? result.detail : <HighlightText kiosk={study.slug === "greggs-kiosk"} text={result.detail} />}
            </p>
            {result.figure && (
              <figure className="mt-4">
                <a
                  href={result.figure.image.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the full-size image for ${result.title} in a new tab`}
                  className="group/screenshot relative block overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:border-neutral-700 dark:bg-neutral-900"
                >
                  <Image
                    src={result.figure.image}
                    alt=""
                    placeholder={result.figure.image.blurDataURL ? "blur" : "empty"}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className={`w-full object-contain ${result.figure.image.height > result.figure.image.width ? "h-40" : "h-auto"}`}
                  />
                  <span aria-hidden="true" className="absolute right-2 top-2 grid size-8 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-sm motion-safe:transition-transform motion-safe:group-hover/screenshot:-translate-y-0.5">
                    <ArrowUpRightIcon />
                  </span>
                </a>
                <figcaption className={`mt-2 text-xs leading-relaxed ${muted}`}>{result.figure.caption}</figcaption>
              </figure>
            )}
            {result.flow && (
              <ol aria-label="How it works" className="mt-4 grid gap-1 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs font-medium dark:border-neutral-700 dark:bg-neutral-900">
                {result.flow.map((step, stepIndex, steps) => (
                  <li key={step} className="grid justify-items-center gap-1 text-center">
                    {stepIndex > 0 && <ArrowRightIcon className="rotate-90 text-neutral-400" />}
                    <span className={`w-full rounded-md px-2 py-1.5 ${stepIndex === steps.length - 1 ? "bg-foreground text-background" : "bg-background text-foreground"}`}>{step}</span>
                  </li>
                ))}
              </ol>
            )}
          </article>
        ))}
      </ScrollFocus>
      <Reveal animate className={contentColumns}>
        <div className="rounded-2xl border-l-2 border-neutral-400 bg-neutral-50 px-5 py-4 dark:border-neutral-600 dark:bg-neutral-950">
          <p className={label}>What I learnt</p>
          {learnings.map((learning) => (
            <p key={learning} className={`mt-2 text-sm leading-relaxed ${body}`}>
              {kiosk ? <HighlightText kiosk text={learning} /> : learning}
            </p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
