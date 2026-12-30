import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import OrderJourney from "@/components/case-study/react-demo/components/OrderJourney";
import { contentColumns, PageGrid, wideColumns } from "@/components/page-grid";

export const metadata: Metadata = {
  title: "Delivery order journey | Kitchen Management System",
  description: "Interactive walkthrough of an order travelling from a delivery partner to the Greggs kitchen and back.",
};

export default function DeliveryJourneyPage() {
  return (
    <main id="main-content" className="pb-24">
      <PageGrid className="pt-8">
        <div className={wideColumns}>
          <Link href="/work/kitchen-management-system" className="group inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-foreground dark:text-neutral-400">
            <ArrowLeftIcon className="size-4 transition-transform group-hover:-translate-x-1" />
            Kitchen Management System case study
          </Link>
        </div>
      </PageGrid>
      <PageGrid className="pt-16">
        <header className={contentColumns}>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">Interactive simulation</p>
          <h1 className="text-arrival page-title-arrival mt-3 text-[clamp(34px,5vw,56px)] font-medium leading-tight tracking-[-0.035em]">Delivery journey</h1>
          <p className="text-arrival page-intro-arrival mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">Follow an order from its channel through partner services and cloud NATS to the kitchen, then trace the ready and completed updates back to the cloud.</p>
        </header>
      </PageGrid>
      <PageGrid className="mt-12">
        <div className={`${wideColumns} min-w-0`}>
          <OrderJourney />
        </div>
      </PageGrid>
    </main>
  );
}
