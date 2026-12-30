import { ProjectLink } from "@/components/project-page-transition";
import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { contentColumns, PageGrid, wideColumns } from "@/components/page-grid";
import { HighlightText } from "@/components/case-study/highlight-text";
import { Reveal } from "@/components/reveal";
import { SolutionWalkthrough } from "@/components/case-study/solution-walkthrough";
import { ScrollFocus } from "@/components/case-study/scroll-focus";
import type { CaseStudy } from "@/lib/case-studies";

const muted = "text-neutral-500 dark:text-neutral-400";
const body = "text-neutral-700 dark:text-neutral-300";
const line = "border-neutral-200 dark:border-neutral-800";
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
            <p className="font-mono text-[8px] font-bold uppercase tracking-wide">Kitchen app</p>
            <div className="mt-1.5 space-y-1">
              <div className="rounded bg-neutral-100 px-1.5 py-1 text-[9px]">Click + Collect</div>
              <div className="rounded bg-neutral-100 px-1.5 py-1 text-[9px]">Uber Eats</div>
            </div>
          </div>
          <div className="mx-auto mt-1 h-1 w-8 rounded-full bg-neutral-500" />
        </div>
        <div className="w-[32%] rounded-xl border-[5px] border-neutral-800 bg-neutral-800 p-1.5 shadow-sm dark:border-neutral-700 dark:bg-neutral-700">
          <div className="min-h-[82px] rounded-md bg-white p-2 text-neutral-800">
            <p className="font-mono text-[8px] font-bold uppercase text-orange-700">Just Eat</p>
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
          <path d="M44 76c-16 0-25-10-25-22 0-13 10-22 24-22 7-17 30-19 41-5 18-6 36 7 35 24 14 0 24 9 24 22 0 14-10 23-25 23H44z" fill="white" stroke="#7b8794" strokeWidth="3" />
          <text x="83" y="76" textAnchor="middle" fill="#374151" fontSize="14" fontWeight="600">Cloud</text>
          <path d="M145 74h48" fill="none" stroke="#7b8794" strokeWidth="3" strokeDasharray="6 7" />
          <path d="m170 63 14 22m0-22-14 22" stroke="#b45309" strokeWidth="3" />
          <text x="257" y="25" textAnchor="middle" fill="#6b7280" fontSize="10" fontWeight="700" letterSpacing="1">SHOP</text>
          <rect x="216" y="34" width="83" height="76" rx="7" fill="#374151" />
          <rect x="221" y="40" width="73" height="62" rx="3" fill="white" />
          <text x="257" y="54" textAnchor="middle" fill="#374151" fontSize="8" fontWeight="700">CLICK + COLLECT</text>
          <rect x="230" y="61" width="55" height="9" rx="2" fill="#e5e7eb" />
          <rect x="230" y="74" width="55" height="9" rx="2" fill="#e5e7eb" />
          <rect x="230" y="87" width="33" height="8" rx="2" fill="#fbbf24" />
          <text x="160" y="132" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="600">Connection lost · orders at risk</text>
        </svg>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div aria-hidden="true" className={`${panel} flex min-h-[150px] items-center gap-4 p-4`}>
        <div className="shrink-0 rounded-lg border-2 border-neutral-500 bg-white p-2 dark:border-neutral-500 dark:bg-neutral-950">
          <div className="space-y-1.5"><span className="block h-2 w-8 rounded-sm bg-neutral-300 dark:bg-neutral-700" /><span className="block h-2 w-8 rounded-sm bg-neutral-300 dark:bg-neutral-700" /><span className="block h-2 w-8 rounded-sm bg-neutral-300 dark:bg-neutral-700" /></div>
          <p className={`${smallLabel} mt-2`}>Shared service</p>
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
      <div className="shrink-0 rounded-lg border-2 border-neutral-500 p-2">
        <div className="space-y-1.5"><span className="block h-2 w-10 rounded-sm bg-neutral-300 dark:bg-neutral-700" /><span className="block h-2 w-10 rounded-sm bg-neutral-300 dark:bg-neutral-700" /><span className="block h-2 w-10 rounded-sm bg-neutral-300 dark:bg-neutral-700" /></div>
        <p className={`${smallLabel} mt-2`}>Database</p>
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
      className={`mt-20 scroll-mt-10 border-t pt-12 ${line}`}
    >
      <PageGrid className="gap-y-8">
        <Reveal animate className={contentColumns}>
          <h2 id={id} className="text-3xl font-medium tracking-tight">{title}</h2>
        </Reveal>
        {children}
      </PageGrid>
    </section>
  );
}

export function Overview({ study }: { study: CaseStudy }) {
  const cards = study.slug === "greggs-kiosk" ? kioskOverviewCards : overviewCards;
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
          {study.overview.paragraphs.map((paragraph) => (
            <p key={paragraph}><HighlightText kiosk={study.slug === "greggs-kiosk"} text={paragraph} /></p>
          ))}
        </Reveal>
      </Reveal>
    </Section>
  );
}

export function Problems({ study }: { study: CaseStudy }) {
  const kiosk = study.slug === "greggs-kiosk";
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
        <ScrollFocus>
          <ol className="space-y-5">
            {study.problems.map((problem, index) => (
              <li key={problem.title} className="scroll-mt-12">
                <article data-scroll-focus-item className={`problem-reading-step grid gap-5 rounded-3xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6 ${kiosk ? "md:grid-cols-[minmax(260px,0.9fr)_1.1fr] lg:grid-cols-[minmax(300px,0.9fr)_1.1fr]" : "md:grid-cols-[minmax(260px,0.8fr)_1.2fr]"} md:items-center md:gap-8 lg:p-8`}>
                <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
                  {problem.image ? (
                    <figure className="bg-neutral-100 dark:bg-neutral-900">
                      <Image src={problem.image.image} alt={problem.image.caption} placeholder={problem.image.image.blurDataURL ? "blur" : "empty"} sizes="(min-width: 768px) 420px, 100vw" className={`${kiosk ? "h-48" : "h-44"} w-full object-contain`} />
                      <figcaption className="px-3 pb-2 text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">{problem.image.caption}</figcaption>
                    </figure>
                  ) : <ProblemSketch index={index} />}
                </div>
                <div className="py-1">
                    <p className={label}>{scopes[index]}</p>
                  <h3 className="mt-2 text-2xl font-medium leading-tight tracking-tight">{problem.title}</h3>
                  <p className={`mt-3 text-sm leading-relaxed ${body}`}><HighlightText kiosk={study.slug === "greggs-kiosk"} text={problem.detail} /></p>
                  <div className="mt-4">
                    <span className="inline-flex rounded-full bg-amber-400/20 px-2.5 py-1 text-[10px] font-semibold text-neutral-800 dark:bg-amber-300/15 dark:text-neutral-100">My response</span>
                    <p className={`mt-2 text-sm leading-relaxed ${body}`}><HighlightText kiosk={study.slug === "greggs-kiosk"} text={responses[index]} /></p>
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
  return (
    <Section number="03" title="Solution">
      <Reveal animate delay={50} className={contentColumns}>
        <p className={`text-base leading-relaxed ${body}`}>
          <HighlightText kiosk={study.slug === "greggs-kiosk"} text={study.solution.intro} />
        </p>
      </Reveal>
      <Reveal className={wideColumns}>
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className={label}>Architecture walkthrough</p>
              <h3 className="mt-1 text-xl font-medium tracking-tight">{study.slug === "greggs-kiosk" ? "From kiosk checkout to the kitchen" : "How an order moves through the system"}</h3>
            </div>
          </div>
          <SolutionWalkthrough study={study} />
          {study.slug === "greggs-kiosk" ? (
            <ProjectLink href="/work/kitchen-management-system" className="group flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-5 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
              <div>
                <p className={label}>What came next</p>
                <h4 className="mt-2 text-lg font-semibold tracking-tight">The Kitchen Management System</h4>
                <p className={`mt-2 max-w-2xl text-sm leading-relaxed ${muted}`}>The later KMS work replaced the five-second poll with WebSocket updates and extended order messaging across Azure and the shop edge.</p>
              </div>
              <span className="mt-4 shrink-0 text-sm font-semibold sm:mt-0">View KMS case study <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
            </ProjectLink>
          ) : (
          <div className="border-t border-neutral-200 pt-5 dark:border-neutral-800">
            <p className={`mb-4 text-sm ${muted}`}>I’ve made two simulations to show these flows in more detail.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/work/kitchen-management-system/delivery-journey" target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col rounded-3xl border border-neutral-200 bg-neutral-50 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-neutral-400 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600 dark:focus-visible:ring-offset-neutral-950 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className={label}>Order flow simulation</p>
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-neutral-300 text-lg transition group-hover:border-amber-500 group-hover:bg-amber-400 group-hover:text-neutral-950 dark:border-neutral-700">↗</span>
                </div>
                <div aria-hidden="true" className="mt-5 grid grid-cols-[1fr_20px_1fr_20px_1fr] items-center gap-1 rounded-2xl border border-neutral-200 bg-white px-3 py-4 dark:border-neutral-700 dark:bg-neutral-950">
                  {["Partner", "Cloud NATS", "Shop"].map((node, index) => <span key={node} className="contents"><span className="rounded-lg bg-neutral-100 px-2 py-2 text-center text-[10px] font-semibold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200">{node}</span>{index < 2 && <span className="h-px bg-amber-500/70" />}</span>)}
                </div>
                <h4 className="mt-5 text-xl font-semibold tracking-tight">Delivery journey</h4>
                <p className={`mt-2 text-sm leading-relaxed ${muted}`}>Follow an order from a delivery partner to the kitchen, then see the status return to the cloud.</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-foreground">Try the journey <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span></span>
              </Link>
              <Link href="/work/kitchen-management-system/delivery-engineering" target="_blank" rel="noreferrer" className="group flex min-h-64 flex-col rounded-3xl border border-neutral-800 bg-neutral-900 p-5 text-white transition duration-300 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-4 dark:border-neutral-700 dark:focus-visible:ring-offset-neutral-950 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/65">Architecture simulation</p>
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-white/25 text-lg transition group-hover:border-amber-400 group-hover:bg-amber-400 group-hover:text-neutral-950">↗</span>
                </div>
                <div aria-hidden="true" className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/5 p-3">
                  {["Partner services", "JetStream", "Shop edge"].map((node) => <span key={node} className="rounded-lg border border-white/10 px-2 py-3 text-center text-[10px] font-semibold text-white/85">{node}</span>)}
                </div>
                <h4 className="mt-5 text-xl font-semibold tracking-tight">Delivery engineering</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/75">Explore the services, data stores and failure paths that keep orders moving.</p>
                <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-white">Open the full diagram <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">↗</span></span>
              </Link>
            </div>
          </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}

export function Outcomes({ study }: { study: CaseStudy }) {
  const showMetric = study.slug === "kitchen-management-system";
  const kiosk = study.slug === "greggs-kiosk";
  const learnings = kiosk
    ? [
        "Visiting other retailers’ kiosks with the team gave us real customer journeys to compare. I learnt to use the prototype to make those discussions concrete and agree with stakeholders what the first release needed to do.",
        "I learnt to follow the order beyond checkout. Reusing POS logic and the in-store order model through OnePub kept behaviour consistent across apps, while NATS request/reply let the kiosk detect when an order submission got no response. I also learnt to plan configuration changes as releases in their own right. Even moving the allergen guide still needed a rollout by shop cohort.",
      ]
    : ["I learnt to plan for recovery, data growth and resource use from the start. Working through failure cases with the team helped us keep the kitchen available when cloud services or partners were down."];
  return (
    <Section number="04" title="Outcomes">
      <Reveal animate delay={50} className={contentColumns}>
        <p className={`max-w-3xl text-base leading-relaxed ${body}`}><HighlightText kiosk={study.slug === "greggs-kiosk"} text={study.outcome.summary} /></p>
      </Reveal>
      <ScrollFocus focusPosition={0.68} className={`${contentColumns} mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6`}>
        {study.outcome.results.map((result, index) => (
          <article
            key={result.title}
            data-scroll-focus-item
            className={`outcome-card group relative flex min-h-52 flex-col overflow-hidden rounded-2xl border p-5 transition-[box-shadow,border-color,background-color] duration-300 sm:p-6 ${index === 0 ? "border-neutral-800 bg-neutral-900 text-white dark:border-neutral-700 dark:bg-neutral-900 sm:col-span-2 lg:col-span-3 lg:row-span-2" : "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 sm:col-span-1 lg:col-span-3"} ${index >= 3 ? "lg:col-span-2" : ""}`}
          >
            <div className="relative z-10">
              {showMetric && index === 0 ? (
                <>
                  <p className="mt-2 text-[clamp(48px,7vw,82px)] font-medium leading-none tracking-[-0.06em]">Up to 98%</p>
                  <h3 className="mt-2 text-lg font-medium">fewer missing orders</h3>
                </>
              ) : (
                <h3 className={`${index === 0 ? "mt-2" : "mt-5"} text-lg font-semibold tracking-tight`}><HighlightText kiosk={study.slug === "greggs-kiosk"} text={result.title} /></h3>
              )}
            </div>
            <p className={`relative z-10 mt-auto pt-4 text-sm leading-relaxed ${index === 0 ? "text-white/80" : body}`}>
              {index === 0 ? result.detail : <HighlightText kiosk={study.slug === "greggs-kiosk"} text={result.detail} />}
            </p>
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
