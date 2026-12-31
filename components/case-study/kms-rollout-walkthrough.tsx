"use client";

import Image from "next/image";
import { useState } from "react";
import kitchenBoard from "@/assets/images/projects/kitchen-management-system.png";
import { ArrowRightIcon } from "@/components/icons";

const heading = "text-sm font-semibold";
const copy = "text-sm leading-relaxed text-neutral-600 dark:text-neutral-300";
const panel = "rounded-xl border border-neutral-200 bg-background p-4 dark:border-neutral-800";
const action = "rounded-full border border-foreground px-3.5 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

const phases = [
  {
    label: "Before rollout",
    routes: [["Delivery partner", "Legacy partner service", "Existing kitchen flow"]],
    publisher: "Legacy service",
    description: "The legacy service handled delivery orders and published finance and stock availability updates.",
  },
  {
    label: "Parallel rollout",
    routes: [
      ["Delivery partner", "Legacy partner service", "Existing kitchen flow"],
      ["Legacy partner service", "Temporary outbox bridge", "New services and KMS"],
    ],
    publisher: "New services after each capability moves",
    description: "The old kitchen flow stayed live while the outbox forwarded orders to the new system. LaunchDarkly flags let us move capabilities one at a time. We switched off the legacy publisher as each new one took over.",
  },
  {
    label: "Final cutover",
    routes: [["Delivery partner", "New partner services", "KMS"]],
    publisher: "New services",
    description: "With all shops on KMS, the final step is to route orders straight to the new services and disable the temporary forwarding outbox. That removes its extra writes and processing from the legacy path.",
  },
] as const;

function Route({ nodes }: { nodes: readonly string[] }) {
  return (
    <ol className="grid items-stretch gap-1 text-center sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
      {nodes.map((node, index) => (
        <li key={node} className="contents">
          {index > 0 && <ArrowRightIcon className="mx-auto self-center rotate-90 text-neutral-400 sm:rotate-0" />}
          <span className="grid min-h-9 place-items-center rounded-md bg-neutral-100 px-2 py-1.5 text-xs font-medium dark:bg-neutral-800">{node}</span>
        </li>
      ))}
    </ol>
  );
}

function Choice({ children, selected, onClick }: { children: string; selected: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onClick} className={`${action} ${selected ? "bg-foreground text-background" : "border-neutral-300 hover:border-foreground dark:border-neutral-700"}`}>
      {children}
    </button>
  );
}

export function KmsMigrationWalkthrough() {
  const [phaseIndex, setPhaseIndex] = useState(1);
  const phase = phases[phaseIndex];

  return (
    <div className="space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
      <div role="group" aria-label="Rollout stage" className="flex flex-wrap gap-2">
        {phases.map(({ label }, index) => <Choice key={label} selected={phaseIndex === index} onClick={() => setPhaseIndex(index)}>{label}</Choice>)}
      </div>
      <div key={phaseIndex} className="motion-safe:animate-fade-in space-y-4" aria-live="polite">
        <div className={panel}>
          <p className={heading}>Order routes</p>
          <div className="mt-3 space-y-2">
            {phase.routes.map((nodes) => <Route key={nodes[0]} nodes={nodes} />)}
          </div>
        </div>
        <p className={copy}>{phase.description}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={panel}>
            <p className={heading}>Finance and stock availability</p>
            <p className={`mt-1 ${copy}`}>{phase.publisher}. Each capability had one active publisher to avoid duplicate reports or conflicting availability updates.</p>
          </div>
          <div className={panel}>
            <p className={heading}>Downstream reporting</p>
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs font-medium">
              <span>Active publisher</span><ArrowRightIcon className="text-neutral-400" />
              <span>Azure Service Bus</span><ArrowRightIcon className="text-neutral-400" />
              <span>Reports</span>
            </div>
            <p className={`mt-2 ${copy}`}>The feed kept its existing message contract, so reporting teams could keep reading it without changing their integrations.</p>
          </div>
        </div>
      </div>
      <p className={`border-t border-neutral-200 pt-3 dark:border-neutral-800 ${copy}`}>
        Running both routes added writes, processing and message traffic during rollout. We accepted that temporary cost to keep orders flowing while shops moved across. The cutover removes the extra work from the legacy database.
      </p>
    </div>
  );
}

const examples = {
  duplicate: {
    buttons: ["Receive order", "Redeliver the same order"],
    eventLog: ["Order received", "Same order event redelivered"],
    states: ["No order yet", "Preparing", "Preparing"],
    results: ["Waiting for an order.", "Order saved once.", "Duplicate ignored. The kitchen still has one order."],
  },
  late: {
    buttons: ["Receive cancellation", "Receive driver notification"],
    eventLog: ["Cancellation received", "Driver notification received after cancellation"],
    states: ["Preparing", "Cancelled", "Cancelled"],
    results: ["Order is being prepared.", "Cancellation saved to KV.", "Driver event stays in JetStream. KV and the kitchen screen still show Cancelled."],
  },
} as const;

function OrderEvents() {
  const [scenario, setScenario] = useState<keyof typeof examples>("duplicate");
  const [step, setStep] = useState(0);
  const example = examples[scenario];

  const choose = (next: keyof typeof examples) => {
    setScenario(next);
    setStep(0);
  };

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className="space-y-4">
        <div role="group" aria-label="Order event example" className="flex flex-wrap gap-2">
          <Choice selected={scenario === "duplicate"} onClick={() => choose("duplicate")}>Duplicate order</Choice>
          <Choice selected={scenario === "late"} onClick={() => choose("late")}>Late driver update</Choice>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className={panel}>
            <p className={heading}>{scenario === "duplicate" ? "Deliveries to the shop" : "Local JetStream"}</p>
            {step === 0 ? <p className={`mt-2 ${copy}`}>No new events yet.</p> : (
              <ol className={`mt-2 list-decimal space-y-1 pl-4 ${copy}`}>
                {example.eventLog.slice(0, step).map((event) => <li key={event}>{event}</li>)}
              </ol>
            )}
          </div>
          <div className={panel} role="status">
            <p className={heading}>Latest state in NATS KV</p>
            <p className={`mt-2 font-medium ${example.states[step] === "Cancelled" ? "text-red-700 dark:text-red-300" : ""}`}>{example.states[step]}</p>
            <p className={`mt-1 ${copy}`}>{example.results[step]}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {step < example.buttons.length && <button type="button" onClick={() => setStep(step + 1)} className={`${action} bg-foreground text-background`}>{example.buttons[step]}</button>}
          <button type="button" onClick={() => setStep(0)} disabled={step === 0} className={`${action} disabled:opacity-40`}>Reset example</button>
        </div>
        <p className={copy}>
          {scenario === "duplicate"
            ? "Partners can resend a webhook, and JetStream can redeliver an event. We used processing flags and atomic conditional updates in Cosmos DB for MongoDB so concurrent copies could not both claim the same processing step. That covered partner events and updates from shops. Shop consumers also checked for repeats before changing local state."
            : "JetStream keeps the received events. The shop checks whether each event can change the current order state before writing to KV. A driver notification received after a cancellation is kept in the stream, but it cannot replace the cancelled state the kitchen sees."}
        </p>
        {scenario === "duplicate" && <p className={copy}>Indexes helped avoid full scans during these checks. Sharding spread the order data and workload to ease pressure on CPU and RAM.</p>}
      </div>
      <figure className="overflow-hidden rounded-xl border border-neutral-200 bg-background dark:border-neutral-800">
        <Image src={kitchenBoard} alt="KMS kitchen board showing a cancelled delivery order" placeholder="blur" sizes="(min-width: 1024px) 440px, 100vw" className="h-auto w-full" />
        <figcaption className={`px-4 py-3 ${copy}`}>The kitchen board shows the cancelled order alongside the other orders in progress.</figcaption>
      </figure>
    </div>
  );
}

export function KmsOrderEvents() {
  return (
    <section aria-labelledby="kms-order-events-title" className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
      <h3 id="kms-order-events-title" className="text-xl font-semibold tracking-tight sm:text-2xl">Duplicate and late order events</h3>
      <p className={`mb-4 mt-2 max-w-2xl ${copy}`}>Try two examples of how the shop protects the latest order state.</p>
      <OrderEvents />
    </section>
  );
}
