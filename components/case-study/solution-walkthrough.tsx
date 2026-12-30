"use client";

import { HighlightText } from "@/components/case-study/highlight-text";

import Image from "next/image";
import { useState } from "react";
import type { CaseStudy } from "@/lib/case-studies";
import deliverooLogo from "@/assets/images/logos/deliveroo.png";
import justEatLogo from "@/assets/images/logos/just-eat.png";
import uberEatsLogo from "@/assets/images/logos/uber-eats.png";

const kmsStageLabels = [
  "Partner services",
  "Greggs order model",
  "Outbox + Service Bus",
  "NATS JetStream",
  "Kubernetes edge",
  "Order state + prep",
  "Status back to cloud",
];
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

const failureModes = [
  { id: "offline", label: "Shop offline", step: 4, detail: "Cloud-to-shop messages stay durable while the shop is offline. The leaf resumes its subject pull when TLS returns, and buffered shop updates then flow to cloud NATS." },
  { id: "nats", label: "Cloud NATS down", step: 2, detail: "The order and outbox event wait for the NATS hub. A worker retries with jittered backoff, then publishes when NATS is available again." },
  { id: "partner", label: "Partner unavailable", step: 0, detail: "Shop status still reaches cloud NATS. The cloud partner service NAKs the event when the external partner is unavailable, so JetStream keeps it and redelivers until the update succeeds." },
  { id: "reporting", label: "Reporting unavailable", step: 6, detail: "Service Bus can retry scheduled reporting work and move exhausted messages to a dead-letter queue for investigation and replay." },
  { id: "screen", label: "Screen disconnected", step: 5, detail: "Order state remains in the shop KV bucket. When the kitchen screen reconnects, it can retrieve current state and continue." },
] as const;
function FlowNode({
  index,
  activeIndex,
  select,
  labels,
  showNumber = true,
}: {
  index: number;
  activeIndex: number;
  select: (index: number) => void;
  labels: string[];
  showNumber?: boolean;
}) {
  const active = activeIndex === index;
  return (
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
      {showNumber && <span className="mr-2 font-mono text-[10px] text-neutral-500">
        {String(index + 1).padStart(2, "0")}
      </span>}
      <span className="text-sm font-semibold">{labels[index]}</span>
    </button>
  );
}

type MiniNodeData = {
  title: string;
  detail: string;
  icon: "partner" | "service" | "model" | "database" | "bus" | "stream" | "key" | "shop" | "screen" | "clock";
  logos?: boolean;
};

function MiniIcon({ kind }: { kind: MiniNodeData["icon"] }) {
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

function MiniFlow({ nodes, vertical = false }: { nodes: MiniNodeData[]; vertical?: boolean }) {
  return (
    <div className={`flex flex-col items-stretch gap-1 ${vertical ? "" : "sm:flex-row sm:items-center"}`}>
      {nodes.map((node, index) => (
        <div key={`${node.title}-${index}`} className="contents">
          <MiniNode node={node} />
          {index < nodes.length - 1 && (
            <span aria-hidden="true" className={`self-center text-xs text-neutral-400 ${vertical ? "" : "rotate-90 sm:rotate-0"}`}>{vertical ? "↓" : "→"}</span>
          )}
        </div>
      ))}
    </div>
  );
}

function MiniArchitecture({ index, kiosk }: { index: number; kiosk: boolean }) {
  const kmsDiagrams: MiniNodeData[][] = [
    [
      { title: "Order channels", detail: "Click + Collect and delivery partners", icon: "partner", logos: true },
      { title: "Partner service", detail: "Orders, menus, availability, provisioning", icon: "service" },
      { title: "Cosmos DB for MongoDB", detail: "Orders collection + outbox", icon: "database" },
    ],
    [
      { title: "Partner event", detail: "Channel-specific payload", icon: "partner" },
      { title: "Greggs model", detail: "One internal order shape", icon: "model" },
      { title: "Consumers", detail: "Cloud and shop edge", icon: "service" },
    ],
    [
      { title: "Webhook / import", detail: "Partner event arrives", icon: "partner" },
      { title: "Orders + outbox", detail: "Change and event saved", icon: "database" },
      { title: "Azure Service Bus", detail: "Schedule, retry, dead-letter", icon: "bus" },
    ],
    [
      { title: "Orders account", detail: "Delivery order subjects", icon: "key" },
      { title: "Cloud NATS", detail: "JetStream durable streams", icon: "stream" },
      { title: "Shop subject", detail: "One pull flow per shop", icon: "shop" },
    ],
    [
      { title: "Cloud NATS", detail: "TLS connection per shop", icon: "stream" },
      { title: "NATS leaf", detail: "Local shop connection", icon: "shop" },
      { title: "Kubernetes", detail: "Frontend, backend, NATS snaps", icon: "service" },
    ],
    [
      { title: "Delivery orders KV", detail: "Latest state kept 3 days", icon: "database" },
      { title: "Timer + order limit", detail: "Release scheduled prep in steps", icon: "clock" },
      { title: "KMS screen", detail: "Live updates over WebSocket", icon: "screen" },
    ],
    [
      { title: "Delivery order shop", detail: "Ready + complete; local buffer", icon: "shop" },
      { title: "Shop NATS", detail: "One TLS connection to cloud", icon: "stream" },
      { title: "Cloud NATS hub", detail: "JetStream subject streams", icon: "stream" },
      { title: "Relevant cloud service", detail: "Consumes its subject only", icon: "service" },
    ],
  ];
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
  const diagrams = kiosk ? kioskDiagrams : kmsDiagrams;

  return (
    <div className="space-y-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-950/50">
      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
        Component flow
      </p>
      <MiniFlow nodes={diagrams[index]} vertical={kiosk && index === kioskOrderFlow} />
      {kiosk && index === kioskOrderFlow && (
        <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
          <HighlightText kiosk text="NATS used username and password authentication. Writes used request/reply, reads used JetStream-backed KV, and KMS services pulled by subject." />
        </p>
      )}
      {!kiosk && index === 3 && (
        <div className="flex flex-wrap items-center justify-center gap-1 rounded-lg bg-violet-50 px-2 py-2 text-[10px] text-violet-900 dark:bg-violet-950/40 dark:text-violet-200">
          <span className="font-semibold">HMAC</span><span>→</span><span>Credential service</span><span>→</span><span className="font-semibold">JWT + NKey</span>
        </div>
      )}
      {!kiosk && index === 4 && (
        <p className="rounded-lg bg-lime-50 px-3 py-2 text-[10px] leading-relaxed text-lime-900 dark:bg-lime-950/30 dark:text-lime-200">
          Overnight cache refresh avoids repeated article-data downloads, leaving the link for new orders and partner updates.
        </p>
      )}
      {!kiosk && index === 5 && (
        <p className="rounded-lg bg-sky-50 px-3 py-2 text-[10px] leading-relaxed text-sky-900 dark:bg-sky-950/30 dark:text-sky-200">
          In-store Kiosk, Drive Thru and POS till orders use their local leaf and in-store order KV.
        </p>
      )}
      {!kiosk && index === 6 && (
        <div className="space-y-2">
          <p className="rounded-lg bg-sky-50 px-3 py-2 text-[10px] leading-relaxed text-sky-900 dark:bg-sky-950/30 dark:text-sky-200">
            Online, status flows from the shop buffer through NATS to the cloud hub. A subject-based consumer sends it only to the relevant service. If the shop loses internet, updates wait locally until TLS reconnects.
          </p>
          <p className="rounded-lg bg-amber-50 px-3 py-2 text-[10px] leading-relaxed text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
            If a partner is down, its cloud service NAKs the event. JetStream keeps it pending and redelivers it to that service.
          </p>
        </div>
      )}
    </div>
  );
}

export function SolutionWalkthrough({ study }: { study: CaseStudy }) {
  const kiosk = study.slug === "greggs-kiosk";
  const labels = kiosk ? kioskStageLabels : kmsStageLabels;
  const [activeIndex, setActiveIndex] = useState(kiosk ? kioskOrderFlow : 0);
  const [activeFailure, setActiveFailure] = useState<string | null>(null);
  const step = study.solution.steps[activeIndex];
  const steps = study.solution.steps;
  const failure = failureModes.find((mode) => mode.id === activeFailure);
  const position = kiosk ? kioskTopics.indexOf(activeIndex) : activeIndex;
  const go = (direction: number) => {
    setActiveFailure(null);
    const next = (position + direction + steps.length) % steps.length;
    setActiveIndex(kiosk ? kioskTopics[next] : next);
  };

  return (
    <section aria-label={kiosk ? "Kiosk architecture walkthrough" : "Order architecture walkthrough"}>
      <div className="grid gap-5 lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.1fr)] lg:items-start">
        <figure className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-5">
          <figcaption className="mb-4">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
              {kiosk ? "Explore the solution" : "Order flow architecture"}
            </p>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-300">
              {kiosk ? "Start with the order flow, then explore the work behind it." : "Select a part to follow it"}
            </p>
          </figcaption>

          {kiosk ? (
            <div className="space-y-2">
              {kioskTopics.map((index) => (
                <FlowNode key={index} index={index} activeIndex={activeIndex} labels={labels} select={setActiveIndex} showNumber={false} />
              ))}
            </div>
          ) : (
          <>
          <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-3 dark:border-sky-900 dark:bg-sky-950/30">
            <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-sky-800 dark:text-sky-300">
              Azure cloud
            </p>
            {[0, 1, 2, 3].map((index) => (
              <div key={index}>
                <FlowNode index={index} activeIndex={activeIndex} labels={labels} select={(next) => { setActiveFailure(null); setActiveIndex(next); }} />
                {index < 3 && (
                  <div aria-hidden="true" className="py-1 text-center text-sm text-neutral-400">↓</div>
                )}
              </div>
            ))}
          </div>

          <div
            aria-hidden="true"
            className="my-2 rounded-lg border border-dashed border-navy-500/40 bg-navy-500/5 px-3 py-2 text-center"
          >
            <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200">
              ↕ One TLS connection per shop · independent subject pulls
            </span>
          </div>

          <div className="rounded-xl border border-lime-200 bg-lime-50/70 p-3 dark:border-lime-900 dark:bg-lime-950/20">
            <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-lime-800 dark:text-lime-300">
              Greggs shop · edge
            </p>
            {[4, 5].map((index) => (
              <div key={index}>
                <FlowNode index={index} activeIndex={activeIndex} labels={labels} select={(next) => { setActiveFailure(null); setActiveIndex(next); }} />
                {index === 4 && (
                  <div aria-hidden="true" className="py-1 text-center text-sm text-neutral-400">↓</div>
                )}
              </div>
            ))}
          </div>

          <div aria-hidden="true" className="py-1 text-center text-xs text-amber-700 dark:text-amber-400">
            ↑ Ready and completed events return to the cloud
          </div>
          <FlowNode index={6} activeIndex={activeIndex} labels={labels} select={(next) => { setActiveFailure(null); setActiveIndex(next); }} />
          </>
          )}
        </figure>

        <article
          key={activeIndex}
          aria-live="polite"
          className="animate-fade-in rounded-2xl border border-neutral-200 bg-background p-5 motion-reduce:animate-none sm:p-7"
        >
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
            {step.system}
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-tight">{step.title}</h3>
          <div className="mt-4 space-y-4">
            <MiniArchitecture index={activeIndex} kiosk={kiosk} />
            {!kiosk && <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-neutral-500 dark:text-neutral-400">
                Simulate a failure
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {failureModes.map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    aria-pressed={activeFailure === mode.id}
                    onClick={() => {
                      const next = activeFailure === mode.id ? null : mode.id;
                      setActiveFailure(next);
                      if (next) setActiveIndex(mode.step);
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${activeFailure === mode.id ? "border-amber-700 bg-amber-100 font-semibold text-amber-950 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-200" : "border-neutral-300 text-neutral-600 hover:border-neutral-500 dark:border-neutral-700 dark:text-neutral-300"}`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>}
            <p aria-live="polite" className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {kiosk ? <HighlightText kiosk text={step.detail} /> : failure?.detail ?? step.detail}
            </p>
            <div className="rounded-xl border-l-2 border-neutral-400 bg-neutral-100 px-4 py-3 dark:border-neutral-600 dark:bg-neutral-900">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-700 dark:text-neutral-300">
                Why it helps
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {kiosk ? <HighlightText kiosk text={step.rationale} /> : step.rationale}
              </p>
            </div>
            {step.image && (
              <figure>
                <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-950 dark:border-neutral-700">
                  <Image
                    src={step.image.image}
                    alt={step.image.caption}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {step.image.caption}
                </figcaption>
              </figure>
            )}
          </div>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-neutral-200 pt-4 dark:border-neutral-800">
            <p className="font-mono text-xs text-neutral-500">
              {kiosk ? "Topic" : "Step"} {position + 1} of {steps.length}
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
