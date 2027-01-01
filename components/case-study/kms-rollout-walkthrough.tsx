import { HighlightText } from "@/components/case-study/highlight-text";
import { ArrowDownIcon, ArrowRightIcon } from "@/components/icons";

const heading = "text-sm font-semibold";
const copy = "text-sm leading-relaxed text-neutral-600 dark:text-neutral-300";

const phases = [
  {
    label: "Before KMS",
    routeTone: "border-red-200 bg-red-50 dark:border-red-400/30 dark:bg-red-950/40",
    route: ["Delivery partner", "Shared delivery partner service", "WebSocket relay", "Kitchen Click & Collect"],
    description: "The shared service sent kitchen-bound orders as fire-and-forget updates. A relay disconnect could leave the kitchen showing stale order state, with no replay on reconnect.",
  },
  {
    label: "Rollout",
    routeTone: "border-yellow-200 bg-yellow-50 dark:border-yellow-400/30 dark:bg-yellow-950/40",
    route: ["Outbox in the shared service", "Uber Eats, Just Eat or Deliveroo service", "Cloud NATS JetStream", "KMS"],
    description: "The route to Kitchen Click & Collect stayed live. A temporary outbox in the legacy service forwarded orders to the relevant new service without interrupting the old flow.",
  },
  {
    label: "After",
    routeTone: "border-green-200 bg-green-50 dark:border-green-400/30 dark:bg-green-950/40",
    route: ["Delivery partner", "Dedicated partner service", "Cloud NATS JetStream", "KMS"],
    description: "Once every shop is on KMS, partners send orders directly to the new services. Turning off the forwarding outbox removes the extra writes.",
  },
] as const;

export function KmsMigrationWalkthrough() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
      <ol aria-label="Migration stages" className="mx-auto grid max-w-md gap-8 lg:max-w-none lg:grid-cols-3">
        {phases.map(({ label, routeTone, route, description }, index) => (
          <li key={label} className="relative min-w-0 rounded-xl border border-neutral-200 bg-background p-4 dark:border-neutral-800">
            <h3 className="text-center text-lg font-semibold">{label}</h3>
            <ol aria-label={`${label} order route`} className={`mx-auto mt-3 max-w-xs rounded-lg border px-3 py-2 text-center text-sm leading-snug ${routeTone}`}>
              {route.map((node, nodeIndex) => (
                <li key={node} className="flex flex-col items-center">
                  {nodeIndex > 0 && <ArrowDownIcon className="text-neutral-500 dark:text-neutral-400" />}
                  <span className={`grid min-h-10 place-items-center ${nodeIndex === route.length - 1 ? "font-semibold" : "font-medium"}`}>{node}</span>
                </li>
              ))}
            </ol>
            <p className={`mt-3 ${copy}`}><HighlightText text={description} /></p>
            {index < phases.length - 1 && (
              <ArrowRightIcon className="absolute -bottom-7 left-1/2 -translate-x-1/2 rotate-90 text-neutral-500 dark:text-neutral-400 lg:bottom-auto lg:left-full lg:top-1/2 lg:ml-1.5 lg:-translate-y-1/2 lg:translate-x-0 lg:rotate-0" />
            )}
          </li>
        ))}
      </ol>
      <div className="border-t border-neutral-200 px-1 pt-5 dark:border-neutral-800">
        <h3 className={`text-center ${heading}`}>Finance, availability and reporting</h3>
        <p className={`mx-auto mt-2 max-w-2xl ${copy}`}>
          LaunchDarkly let us switch finance and stock availability one at a time. For each delivery partner, only one service published each type of update during the handover. This prevented duplicate updates. The Azure Service Bus message contract stayed the same, so reporting teams could keep using the existing feed.
        </p>
      </div>
    </div>
  );
}
