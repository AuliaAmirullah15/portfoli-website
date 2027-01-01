"use client";

import { HighlightText } from "@/components/case-study/highlight-text";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from "@/components/icons";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CaseFlowNode, CaseStudy } from "@/lib/case-studies";
import deliverooLogo from "@/assets/images/logos/deliveroo.png";
import justEatLogo from "@/assets/images/logos/just-eat.png";
import uberEatsLogo from "@/assets/images/logos/uber-eats.png";

const kmsStageGroups = [
  {
    label: "Azure cloud",
    icon: "cloud",
    steps: [
      { index: 0, label: "Partner services", icon: "service" },
      { index: 1, label: "Greggs order model", icon: "model" },
      { index: 2, label: "Publish directly to JetStream", icon: "stream" },
      { index: 3, label: "Retry a failed NATS publish", icon: "database" },
    ],
  },
  {
    label: "Greggs shop",
    icon: "shop",
    steps: [
      { index: 4, label: "Receive orders and send status", icon: "stream" },
      { index: 5, label: "Save to KV and update the screen", icon: "screen" },
    ],
  },
  {
    label: "Azure finance reporting",
    icon: "bus",
    steps: [{ index: 6, label: "Run finance reports", icon: "bus" }],
  },
] as const;
const kioskStageLabels = [
  "Customer journey",
  "Reusable packages",
  "In-store order model",
  "Order flow to KMS",
  "UI snap and backend snap",
  "Allergen guide",
  "Shop deployment",
];
const kioskOrderFlow = 3;
const kioskTopics = [kioskOrderFlow, 0, 1, 2, 4, 5, 6];
const websiteStageLabels = ["Storyblok components", "Click & Collect", "Gold Gift Card", "Accessibility and browser fixes", "Guest checkout", "Mobile number changes", "Forms and support"];
const websiteBackendStart = 4;

function FlowNode({
  index,
  activeIndex,
  select,
  labels,
  preview,
}: {
  index: number;
  activeIndex: number;
  select: (index: number) => void;
  labels: string[];
  preview?: { detail: string; href: string };
}) {
  const active = activeIndex === index;
  return (
    <div>
      <button
        type="button"
        aria-pressed={active}
        onClick={() => select(index)}
        className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
          active
            ? "border-neutral-500 bg-neutral-100 text-neutral-900 dark:border-neutral-500 dark:bg-neutral-800 dark:text-neutral-100"
            : "border-neutral-200 bg-background hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-500"
        }`}
      >
        <span className="text-sm font-semibold">{labels[index]}</span>
      </button>
      {active && preview && (
        <div data-stage-preview className="mb-2 mt-2 rounded-lg border-l-2 border-neutral-400 bg-background px-3 py-3 motion-safe:animate-fade-in dark:border-neutral-600 lg:hidden">
          <p role="status" className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">{preview.detail}</p>
          <a href={preview.href} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">
            See diagram and details <ArrowDownIcon />
          </a>
        </div>
      )}
    </div>
  );
}

type MiniNodeData = CaseFlowNode & {
  logos?: boolean;
};

function MiniIcon({ kind }: { kind: MiniNodeData["icon"] | "cloud" }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0 text-neutral-700 dark:text-neutral-300">
      {kind === "database" && <path {...common} d="M4 5.5C4 3.6 7.6 2 12 2s8 1.6 8 3.5S16.4 9 12 9 4 7.4 4 5.5Zm0 0v13C4 20.4 7.6 22 12 22s8-1.6 8-3.5v-13M4 12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5" />} 
      {kind === "service" && <g {...common}><rect x="3" y="3" width="18" height="5" rx="1" /><rect x="3" y="10" width="18" height="5" rx="1" /><rect x="3" y="17" width="18" height="4" rx="1" /><path d="M6 5.5h.01M6 12.5h.01M6 19h.01" /></g>}
      {kind === "model" && <g {...common}><circle cx="6" cy="12" r="3" /><circle cx="18" cy="6" r="3" /><circle cx="18" cy="18" r="3" /><path d="m9 11 6-4M9 13l6 4" /></g>}
      {kind === "bus" && <g {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 8h10M7 12h10M7 16h4" /></g>}
      {kind === "stream" && <g {...common}><circle cx="5" cy="12" r="2.5" /><circle cx="19" cy="6" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="M7.5 11 16.5 7M7.5 13l9 4" /></g>}
      {kind === "key" && <g {...common}><circle cx="8" cy="8" r="4" /><path d="m11 11 9 9m-4-4 3-3m-6 0 3-3" /></g>}
      {kind === "shop" && <path {...common} d="m3 10 2-6h14l2 6M4 10v10h16V10M9 20v-6h6v6M3 10h18" />}
      {kind === "cloud" && <path {...common} d="M7 18a4.5 4.5 0 1 1 1-8.9 5.5 5.5 0 0 1 10.6 1.6A3.7 3.7 0 0 1 18 18H7Z" />}
      {kind === "screen" && <path {...common} d="M3 4h18v13H3zM8 21h8m-4-4v4" />}
      {kind === "clock" && <path {...common} d="M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 7v5l3 2" />}
      {kind === "partner" && <g {...common}><circle cx="8" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2.5 20a5.5 5.5 0 0 1 11 0m1.5-4a4.5 4.5 0 0 1 6.5 4" /></g>}
    </svg>
  );
}

function MiniNode({ node }: { node: MiniNodeData }) {
  return (
    <div className="min-w-0 flex-1 rounded-lg border border-neutral-200 bg-background p-3 dark:border-neutral-700">
      <div className="flex items-center gap-2">
        <MiniIcon kind={node.icon} />
        <p className="text-xs font-semibold leading-tight">{node.title}</p>
      </div>
      <p className="mt-2 text-[10px] leading-relaxed text-neutral-500 dark:text-neutral-400">{node.detail}</p>
      {node.logos && (
        <div className="mt-2 flex h-7 items-center gap-2" aria-label="Uber Eats, Just Eat and Deliveroo">
          <Image src={uberEatsLogo} alt="Uber Eats" className="h-5 w-auto max-w-12 object-contain" />
          <Image src={justEatLogo} alt="Just Eat" className="size-6 object-contain" />
          <Image src={deliverooLogo} alt="Deliveroo" className="size-6 object-contain" />
        </div>
      )}
    </div>
  );
}

function MiniFlow({ nodes, vertical = false, reverse = false }: {
  nodes: MiniNodeData[];
  vertical?: boolean;
  reverse?: boolean;
}) {
  const rowDirection = reverse ? "sm:flex-row-reverse" : "sm:flex-row";

  return (
    <div className={`flex flex-col items-stretch gap-1 ${vertical ? "" : `${rowDirection} sm:items-center`}`}>
      {nodes.map((node, index) => (
        <div key={`${node.title}-${index}`} className="contents">
          <MiniNode node={node} />
          {index < nodes.length - 1 && (
            vertical
              ? <ArrowDownIcon className="self-center text-neutral-400" />
              : <ArrowRightIcon className={`self-center rotate-90 text-neutral-400 ${reverse ? "sm:rotate-180" : "sm:rotate-0"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

const kmsDiagrams: MiniNodeData[][] = [
  [
    { title: "Order channels", detail: "Click + Collect and delivery partners", icon: "partner", logos: true },
    { title: "Partner service", detail: "Orders, menus, availability, provisioning", icon: "service" },
    { title: "Cosmos DB for MongoDB", detail: "Partner order records", icon: "database" },
  ],
  [
    { title: "Partner event", detail: "Channel-specific payload", icon: "partner" },
    { title: "Greggs model", detail: "One internal order shape", icon: "model" },
    { title: "Consumers", detail: "Cloud and shop edge", icon: "service" },
  ],
  [
    { title: "Partner service", detail: "Publishes the Greggs order", icon: "service" },
    { title: "Cloud NATS JetStream", detail: "Stores it on the shop’s subject", icon: "stream" },
  ],
  [
    { title: "Cosmos DB outbox", detail: "Holds the failed publish", icon: "database" },
    { title: "Retry worker", detail: "Retries with jittered backoff", icon: "clock" },
    { title: "Cloud NATS JetStream", detail: "Receives the event when available", icon: "stream" },
  ],
  [
    { title: "Cloud JetStream", detail: "Orders on the shop’s subject", icon: "stream" },
    { title: "Shop NATS leaf", detail: "Local JetStream copy over TLS", icon: "shop" },
    { title: "KMS Trading", detail: "Pulls the shop’s order subject", icon: "service" },
  ],
  [
    { title: "KMS Trading", detail: "Checks and applies the order event", icon: "service" },
    { title: "Local order KV", detail: "Latest state kept for three days", icon: "database" },
    { title: "KMS screen", detail: "Trading pushes the update over WebSocket", icon: "screen" },
  ],
  [
    { title: "Delivery partner services", detail: "Uber Eats, Just Eat and Deliveroo publish independently", icon: "service" },
    { title: "Azure Service Bus", detail: "Queues and retries finance work", icon: "bus" },
    { title: "Finance reporting", detail: "Uses the existing message contract", icon: "database" },
  ],
];

const kmsStatusFlow: MiniNodeData[] = [
  { title: "Shop buffer", detail: "Ready and completed events", icon: "shop" },
  { title: "Cloud NATS JetStream", detail: "Shop-to-cloud stream", icon: "stream" },
  { title: "Relevant partner service", detail: "Pulls its own status subject", icon: "service" },
];

function MiniArchitecture({ index, kiosk, website, flow }: {
  index: number;
  kiosk: boolean;
  website: boolean;
  flow?: CaseFlowNode[];
}) {
  const kioskDiagrams: MiniNodeData[][] = [
    [
      { title: "Customer", detail: "Browse, customise, pay, collect", icon: "partner" },
      { title: "Flutter kiosk", detail: "Meal deals and upsell flow", icon: "screen" },
      { title: "Order number", detail: "Clear collection handoff", icon: "model" },
    ],
    [
      { title: "Order sharing", detail: "Loyalty, promotions, analytics", icon: "model" },
      { title: "OnePub", detail: "Versioned Dart packages", icon: "database" },
      { title: "Kiosk + POS + drive-through", detail: "Use shared packages", icon: "shop" },
    ],
    [
      { title: "Flutter package", detail: "Shared Dart types for in-store orders", icon: "model" },
      { title: "OnePub", detail: "Hosts the versioned model package", icon: "database" },
      { title: "Kiosk, POS and drive-through", detail: "Use the same order model", icon: "screen" },
    ],
    [
      { title: "Kiosk UI", detail: "Customer submits an order", icon: "screen" },
      { title: "POS Trading service", detail: "Passes the order to Kiosk NATS", icon: "service" },
      { title: "Kiosk NATS", detail: "Connects to KMS NATS over the wired shop network", icon: "stream" },
      { title: "KMS NATS", detail: "Shop order hub", icon: "stream" },
      { title: "KMS Trading service", detail: "Handles the incoming order", icon: "service" },
      { title: "KMS UI", detail: "Polled KMS Trading every five seconds", icon: "screen" },
    ],
    [
      { title: "UI snap", detail: "Flutter screens and shared OnePub packages", icon: "screen" },
      { title: "Backend snap", detail: ".NET services in Kubernetes containers on Ubuntu Core", icon: "service" },
      { title: "Kiosk NATS", detail: "Shares orders with KMS NATS", icon: "stream" },
    ],
    [
      { title: "Kiosk app", detail: "Requests the guide and opens the PDF in a dialog", icon: "screen" },
      { title: "HAProxy", detail: "Rewrites the local request using the kiosk’s system config", icon: "service" },
      { title: "Storyblok CDN", detail: "Serves the allergen guide PDF", icon: "database" },
    ],
    [
      { title: "Azure DevOps", detail: "Merge to master builds and publishes the snap", icon: "bus" },
      { title: "Snap Store", detail: "A release channel for each shop cohort", icon: "database" },
      { title: "Ubuntu Core kiosk", detail: "snapd refreshes the UI and backend snaps overnight", icon: "shop" },
    ],
  ];
  const websiteDiagrams: MiniNodeData[][] = [
    [
      { title: "Brand team", detail: "Composes pages", icon: "partner" },
      { title: "Storyblok", detail: "Stores content blocks", icon: "database" },
      { title: "Nuxt website", detail: "Renders the published pages", icon: "screen" },
    ],
    [
      { title: "Product API", detail: "Provides nutrition and allergens", icon: "service" },
      { title: "Reusable Vue component", detail: "Renders the same dietary data", icon: "model" },
      { title: "Click & Collect and Storyblok pages", detail: "Show the same component", icon: "screen" },
    ],
    [
      { title: "Customer picks a value", detail: "Gold Gift Card becomes available", icon: "model" },
      { title: "Tooltip position", detail: "Adjusts X and Y to the screen", icon: "service" },
      { title: "Gold Gift Card", detail: "Hint stays near the design", icon: "screen" },
    ],
    [
      { title: "News list", detail: "Save the page and scroll position", icon: "screen" },
      { title: "Article", detail: "Open the story", icon: "model" },
      { title: "Back to News", detail: "Return to the same spot", icon: "screen" },
    ],
    [
      { title: "Basket", detail: "Pinia tracks what the customer is buying", icon: "model" },
      { title: ".NET guest endpoint", detail: "Lets the basket progress without sign-in", icon: "service" },
      { title: "Guest checkout", detail: "Customer continues with the order", icon: "screen" },
    ],
    [
      { title: "Vue account form", detail: "Shows a masked email address", icon: "screen" },
      { title: ".NET account service", detail: "Enforces the change policy", icon: "service" },
      { title: "Account update", detail: "Applies the approved change", icon: "key" },
    ],
    [
      { title: "Website forms", detail: "Support and Foundation submissions", icon: "screen" },
      { title: "Zendesk or Power Automate", detail: "Routes each form", icon: "service" },
      { title: "Existing team workflow", detail: "Queue or internal process", icon: "partner" },
    ],
  ];
  const diagrams = website ? websiteDiagrams : kioskDiagrams;

  return (
    <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-950/50">
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
        Component flow
      </p>
      <MiniFlow nodes={flow ?? diagrams[index]} vertical={kiosk && index === kioskOrderFlow} />
      {kiosk && index === kioskOrderFlow && (
        <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
          <HighlightText kiosk text="NATS used username and password authentication. Writes used request/reply, reads used JetStream-backed KV, and KMS services pulled by subject." />
        </p>
      )}
    </div>
  );
}

function KmsStepDetails({ step, index }: {
  step: CaseStudy["solution"]["steps"][number];
  index: number;
}) {
  return (
    <div className="space-y-3 text-left motion-safe:animate-kms-step-in">
      <h4 className="hidden text-xl font-bold tracking-tight lg:block">{step.title}</h4>
      <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"><HighlightText text={step.detail} /></p>
      {index === 4 ? (
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-base font-semibold sm:text-lg">Cloud to shop</p>
            <MiniFlow nodes={kmsDiagrams[index]} />
          </div>
          <div>
            <p className="mb-2 text-base font-semibold sm:text-lg">Shop to cloud</p>
            <MiniFlow nodes={kmsStatusFlow} reverse />
          </div>
        </div>
      ) : <MiniFlow nodes={kmsDiagrams[index]} />}
      <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300"><HighlightText text={step.rationale} /></p>
      {step.image && (
        <figure>
          <Image
            src={step.image.image}
            alt={step.image.caption}
            placeholder="blur"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="mx-auto h-auto max-h-52 w-auto max-w-full rounded-lg object-contain"
          />
          <figcaption className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{step.image.caption}</figcaption>
        </figure>
      )}
    </div>
  );
}

function KmsSolutionWalkthrough({ study }: { study: CaseStudy }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ribbon, setRibbon] = useState<{ index: number; height: number; top: number; bottom: number; destination: number } | null>(null);
  const flowRef = useRef<HTMLElement>(null);
  const activeStepRef = useRef<HTMLButtonElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const detailId = "kms-order-flow-details";

  useEffect(() => {
    const flow = flowRef.current;
    const button = activeStepRef.current;
    const detail = detailRef.current;
    if (!flow || !button || !detail) return;

    const observer = new ResizeObserver(() => {
      const flowBounds = flow.getBoundingClientRect();
      const buttonBounds = button.getBoundingClientRect();
      const detailBounds = detail.getBoundingClientRect();
      if (!detailBounds.height) return;

      setRibbon({
        index: activeIndex,
        height: flowBounds.height,
        top: buttonBounds.top - flowBounds.top,
        bottom: buttonBounds.bottom - flowBounds.top,
        destination: detailBounds.top - flowBounds.top,
      });
    });
    observer.observe(flow);
    observer.observe(button);
    observer.observe(detail);
    return () => observer.disconnect();
  }, [activeIndex]);

  return (
    <section ref={flowRef} aria-label="KMS order flow" className="grid lg:grid-cols-[minmax(0,0.75fr)_4rem_minmax(0,1.25fr)]">
      <div className="space-y-5">
        {kmsStageGroups.map((group) => (
          <div key={group.label} className="border-t border-neutral-200 pt-4 first:border-0 first:pt-0 dark:border-neutral-800">
            <h4 className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide text-neutral-700 dark:text-neutral-300">
              <MiniIcon kind={group.icon} />
              {group.label}
            </h4>
            <ol aria-label={group.label} className="space-y-2">
              {group.steps.map(({ index, label, icon }) => {
                const step = study.solution.steps[index];
                const active = activeIndex === index;
                return (
                  <li key={step.title} className="relative pl-7 after:absolute after:top-6 after:-bottom-8 after:left-[5px] after:w-px after:bg-neutral-300 last:after:hidden dark:after:bg-neutral-700">
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 left-0 z-10 size-[11px] -translate-y-1/2 rounded-full border-2 motion-safe:transition-colors ${active ? "border-foreground bg-foreground ring-4 ring-neutral-200 dark:ring-neutral-800" : "border-neutral-400 bg-background dark:border-neutral-500"}`}
                    />
                    <div className="relative">
                      <button
                        ref={active ? activeStepRef : undefined}
                        type="button"
                        aria-expanded={active}
                        aria-controls={active ? `${detailId} ${detailId}-mobile` : undefined}
                        onClick={(event) => {
                          setActiveIndex(index);
                          const button = event.currentTarget;
                          if (!window.matchMedia("(min-width: 1024px)").matches) {
                            window.requestAnimationFrame(() => button.scrollIntoView({ block: "nearest" }));
                          }
                        }}
                        className={`group/step relative flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm focus-visible:z-20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-safe:transition-colors ${active ? "z-10 -top-0.5 bg-neutral-100 font-bold shadow-sm dark:bg-neutral-800 max-lg:top-0 max-lg:rounded-b-none max-lg:shadow-none lg:rounded-r-none" : "bg-neutral-50 font-semibold inset-ring inset-ring-neutral-200 hover:bg-neutral-100 hover:inset-ring-neutral-400 dark:bg-neutral-900 dark:inset-ring-neutral-700 dark:hover:bg-neutral-800 dark:hover:inset-ring-neutral-500"}`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <MiniIcon kind={icon} />
                          <span>{label}</span>
                        </span>
                        <ArrowRightIcon className={`text-neutral-500 dark:text-neutral-400 ${active ? "rotate-90 lg:hidden" : "motion-safe:transition-transform motion-safe:group-hover/step:translate-x-0.5"}`} />
                      </button>
                    </div>
                    {active && (
                      <div id={`${detailId}-mobile`} className="rounded-b-xl bg-neutral-100 px-4 pt-1 pb-4 shadow-sm dark:bg-neutral-800 lg:hidden">
                        <KmsStepDetails step={step} index={index} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none relative hidden lg:block">
        {ribbon?.index === activeIndex && (
          <svg
            key={activeIndex}
            viewBox={`0 0 64 ${ribbon.height}`}
            preserveAspectRatio="none"
            className="absolute inset-y-0 -left-px z-10 h-full w-[calc(100%_+_2px)] fill-neutral-100 drop-shadow-sm motion-safe:animate-kms-connector-in dark:fill-neutral-800"
          >
            <path d={`M0 ${ribbon.top} C32 ${ribbon.top} 32 ${ribbon.destination + 18} 64 ${ribbon.destination + 18} V${ribbon.destination + 46} C32 ${ribbon.destination + 46} 32 ${ribbon.bottom} 0 ${ribbon.bottom}Z`} />
          </svg>
        )}
      </div>
      <article ref={detailRef} id={detailId} aria-live="polite" className="relative -top-0.5 hidden rounded-l-lg rounded-r-2xl bg-neutral-100 p-5 text-left shadow-sm dark:bg-neutral-800 lg:block">
        <KmsStepDetails key={activeIndex} step={study.solution.steps[activeIndex]} index={activeIndex} />
      </article>
    </section>
  );
}

export function SolutionWalkthrough({ study }: { study: CaseStudy }) {
  return study.slug === "kitchen-management-system"
    ? <KmsSolutionWalkthrough study={study} />
    : <StandardSolutionWalkthrough study={study} />;
}

function StandardSolutionWalkthrough({ study }: { study: CaseStudy }) {
  const kiosk = study.slug === "greggs-kiosk";
  const website = study.slug === "greggs-website";
  const labels = website ? websiteStageLabels : kiosk ? kioskStageLabels : study.solution.steps.map((step) => step.system);
  const [activeIndex, setActiveIndex] = useState(kiosk ? kioskOrderFlow : 0);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const mapRef = useRef<HTMLElement>(null);
  const step = study.solution.steps[activeIndex];
  const steps = study.solution.steps;
  const position = kiosk ? kioskTopics.indexOf(activeIndex) : activeIndex;
  const mapId = `${study.slug}-architecture-map`;
  const detailsId = `${study.slug}-architecture-details`;
  const preview = previewIndex === activeIndex
    ? { detail: step.detail, href: `#${detailsId}` }
    : undefined;

  useEffect(() => {
    const element = mapRef.current?.querySelector("[data-stage-preview]");
    if (!element?.getClientRects().length) return;
    const { top } = element.getBoundingClientRect();
    if (top < 12 || top > window.innerHeight - 72) {
      element.scrollIntoView({
        block: "nearest",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }, [previewIndex]);

  const select = (index: number) => {
    setActiveIndex(index);
    setPreviewIndex(index);
  };
  const go = (direction: number) => {
    const next = (position + direction + steps.length) % steps.length;
    setActiveIndex(kiosk ? kioskTopics[next] : next);
  };

  return (
    <section aria-label={`${study.title} architecture walkthrough`}>
      <div className="grid gap-5 lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <figure ref={mapRef} id={mapId} className="scroll-mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
          <figcaption className="mb-4">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              Explore the solution
            </p>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              {website ? "Explore the design choices behind publishing, ordering and account changes." : kiosk ? "Start with the order flow, then explore the work behind it." : "Select a step to see what happens."}
            </p>
          </figcaption>

          <div className="space-y-2">
            {(kiosk ? kioskTopics : labels.map((_, index) => index)).map((index) => (
              <div key={index}>
                {website && (index === 0 || index === websiteBackendStart) && (
                  <p className="mb-2 mt-3 text-xs font-semibold text-neutral-600 dark:text-neutral-300">
                    {index === 0 ? "Frontend" : "Backend and integrations"}
                  </p>
                )}
                <FlowNode index={index} activeIndex={activeIndex} labels={labels} select={select} preview={preview} />
              </div>
            ))}
          </div>
        </figure>

        <article
          key={activeIndex}
          id={detailsId}
          aria-live="polite"
          className="animate-fade-in scroll-mt-6 rounded-2xl border border-neutral-200 bg-background p-5 motion-reduce:animate-none sm:p-7"
        >
          <a href={`#${mapId}`} className="mb-3 inline-flex items-center gap-1 text-xs font-semibold underline underline-offset-4 lg:hidden">
            <ArrowUpIcon /> Back to steps
          </a>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            {step.system}
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-tight">{website ? <HighlightText text={step.title} /> : step.title}</h3>
          <div className="mt-4 space-y-4">
            <MiniArchitecture index={activeIndex} kiosk={kiosk} website={website} flow={step.flow} />
            <p aria-live="polite" className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              <HighlightText kiosk={kiosk} text={step.detail} />
            </p>
            <div className="rounded-xl border-l-2 border-neutral-400 bg-neutral-100 px-4 py-3 dark:border-neutral-600 dark:bg-neutral-900">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-700 dark:text-neutral-300">
                Why it helps
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                <HighlightText kiosk={kiosk} text={step.rationale} />
              </p>
            </div>
            {step.image && (
              <figure>
                <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950">
                  <Image
                    src={step.image.image}
                    alt={step.image.caption}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className={step.image.image.height > step.image.image.width ? "mx-auto max-h-96 w-auto object-contain" : "h-auto w-full"}
                  />
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {step.image.caption}
                </figcaption>
              </figure>
            )}
            {step.video && (
              <figure>
                <div className="grid place-items-center rounded-xl border border-neutral-200 bg-neutral-100 p-3 dark:border-neutral-700 dark:bg-neutral-950">
                  <video
                    aria-label={step.video.caption}
                    className="aspect-[6/13] w-44 max-w-full rounded-lg bg-white object-contain"
                    src={step.video.src}
                    poster={step.video.poster}
                    controls
                    muted
                    playsInline
                    preload="none"
                  />
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {step.video.caption}
                </figcaption>
              </figure>
            )}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <p className="font-mono text-xs text-neutral-500">
              Topic {position + 1} of {steps.length}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                className="rounded-full border border-neutral-300 px-3 py-1.5 text-sm font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="rounded-full border border-foreground bg-foreground px-3 py-1.5 text-sm font-medium text-background transition-opacity hover:opacity-80"
              >
                Next
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
