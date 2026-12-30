import type { StaticImageData } from "next/image";
import kitchenManagementSystem from "@/assets/images/projects/kitchen-management-system.png";
import completedOrders from "@/assets/images/projects/kms/completed-orders.png";
import emptyState from "@/assets/images/projects/kms/empty-state.png";
import menuManagement from "@/assets/images/projects/kms/menu-management.png";
import ordersPreparing from "@/assets/images/projects/kms/orders-preparing.png";
import readyToCollect from "@/assets/images/projects/kms/ready-to-collect.png";

export type CaseFigure = {
  image: StaticImageData;
  caption: string;
};

export type CaseStudy = {
  /** Matches the project id and the /work/[slug] route. */
  slug: string;
  title: string;
  tagline: string;
  meta: { label: string; value: string }[];
  hero: { image: StaticImageData; alt: string };
  highlights: CaseFigure[];
  overview: { paragraphs: string[] };
  problems: { title: string; detail: string }[];
  solution: {
    intro: string;
    steps: {
      system: string;
      title: string;
      detail: string;
      rationale: string;
      image?: CaseFigure;
    }[];
  };
  outcome: { summary: string; results: { title: string; detail: string }[] };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "kitchen-management-system",
    title: "Kitchen Management System",
    tagline:
      "One kitchen screen for every ordering channel, built to keep working when the shop's internet or a delivery partner doesn't.",
    meta: [
      { label: "Role", value: "Senior Software Developer, backend & infrastructure" },
      { label: "Collaboration", value: "Architecture decisions made with the engineering team" },
      { label: "Company", value: "Greggs PLC" },
      { label: "Platform", value: "Flutter, Linux, Kubernetes, NATS and Azure" },
      { label: "Status", value: "Live across 2,178 shops (25 December 2026)" },
    ],
    hero: {
      image: kitchenManagementSystem,
      alt: "Kitchen Management System board showing orders being prepared",
    },
    highlights: [
      {
        image: ordersPreparing,
        caption:
          "Orders from Click + Collect and delivery partners, grouped by what the kitchen needs to prepare next.",
      },
      {
        image: readyToCollect,
        caption: "Ready orders stay visible for the customer or delivery driver.",
      },
      {
        image: completedOrders,
        caption: "Completed orders from the different channels in one place.",
      },
      {
        image: menuManagement,
        caption: "Staff can manage item availability from the same system.",
      },
      {
        image: emptyState,
        caption: "A clear empty state makes it obvious when no orders are waiting.",
      },
    ],
    overview: {
      paragraphs: [
        "Greggs needed one screen for orders from shop and delivery channels. Orders were split between the kitchen app and a separate Just Eat pad, so colleagues switched screens and some orders were lost when the internet dropped.",
        "I led the backend and infrastructure design with the team, drawing on shop feedback, incident learnings, documentation and courses. We agreed on one Greggs order model; I designed the partner-service boundaries and recovery paths using NATS JetStream, replay, NAK, the outbox, Azure Service Bus retries and shop-local processing.",
      ],
    },
    problems: [
      {
        title: "Two shop screens split the orders",
        detail:
          "Click + Collect and Uber Eats were handled in the kitchen app; Just Eat stayed on its own pad. Colleagues had to switch between the two.",
      },
      {
        title: "The kitchen needed to keep working offline",
        detail:
          "The Click + Collect app depended on a live connection; poor internet in the shop could mean missing orders.",
      },
      {
        title: "Partner order operations were uneven",
        detail:
          "Just Eat’s order webhook fed finance reporting; colleagues managed orders on its pad. The kitchen app handled Uber Eats cancellations, substitutions and driver notifications. Shared cloud services also carried menus and availability, so high memory use or an out-of-memory failure could affect unrelated work.",
      },
      {
        title: "New partners meant more model work",
        detail:
          "Each partner sent a different JSON shape, and the shop edge had to understand the cloud model. Adding Deliveroo or another channel meant changing both.",
      },
      {
        title: "Menu imports could stop part-way through",
        detail:
          "A failed Uber menu import updated about 500 shops but left 1,500+ behind, with no recovery path.",
      },
      {
        title: "Database load needed attention",
        detail:
          "Queries lacked indexing and sharding plans, adding CPU and RAM pressure and making scale-up costly.",
      },
    ],
    solution: {
      intro:
        "I worked through failure cases with the team and planned for recovery, data growth and resource use from the start. I designed partner-service boundaries around one Greggs order model, with durable NATS messages, an outbox and scheduled retries.",
      steps: [
        {
          system: "Azure cloud · partner integrations",
          title: "Give each partner its own service",
          detail:
            "Each partner service handles its own orders, menus, availability, finance and new shop provisioning.",
          rationale:
            "A busy or failing integration stays within its own boundary, and new channels have a clear place to go.",
        },
        {
          system: "Cloud and shop edge · order contract",
          title: "Give every channel the same order shape",
          detail:
            "Kiosk, Drive Thru, POS till, Click + Collect and delivery all feed the same Greggs order model.",
          rationale:
            "The kitchen can handle every channel in one workflow.",
        },
        {
          system: "Cloud · failure handling",
          title: "Save the change before sending it",
          detail:
            "The outbox saves a change with its event. Service Bus schedules retries, and jittered backoff avoids every shop retrying at once.",
          rationale:
            "If a partner or integration is down, the work can be picked up again without leaving shops behind.",
        },
        {
          system: "Azure · NATS JetStream hub",
          title: "Keep cloud and shop messages durable",
          detail:
            "Shop authentication uses HMAC to obtain a JWT and NKey. One TLS connection per shop carries independent JetStream pull subjects, which resume and replay after a reconnect.",
          rationale:
            "An issue with one subject does not stop the others, and the shop can catch up after it reconnects.",
        },
        {
          system: "Shop · Kubernetes edge",
          title: "Keep the kitchen running at the shop",
          detail:
            "Linux and Kubernetes run the frontend, backend and NATS at the shop. An edge sidecar keeps article master data cached and refreshes it overnight, avoiding repeated downloads on screen visits and leaving the link for new orders and partner updates.",
          rationale:
            "Colleagues can keep working during an internet outage, and the shop does not fetch the same article data on every screen visit.",
        },
        {
          system: "Shop · order state and preparation",
          title: "Keep order state at the shop",
          detail:
            "NATS KV keeps each order's latest state for three days. Timer windows and per-window order limits pace scheduled preparation.",
          rationale:
            "Colleagues can see orders waiting in the system and get scheduled orders ready in manageable batches.",
          image: {
            image: ordersPreparing,
            caption:
              "The kitchen board groups Click + Collect and delivery orders by what needs preparing next.",
          },
        },
        {
          system: "Shop to cloud · status and reporting",
          title: "Send order updates back to the cloud",
          detail:
            "Ready and complete events leave the delivery order shop buffer over its TLS connection to cloud NATS. JetStream stores them by subject, and each cloud service pulls only its own subject. If shop internet drops, the local buffer holds events until the connection returns.",
          rationale:
            "Subject-based consumers keep partner flows separate, while the local buffer lets the shop catch up after a connection loss.",
        },
      ],
    },
    outcome: {
      summary:
        "The system is live in 2,178 shops. Colleagues work from one order screen, and the cloud and shop edge can recover after a connection or partner failure.",
      results: [
        {
          title: "Up to 98% fewer missing orders",
          detail:
            "Durable messaging and replay cut missing-order incidents across the shops.",
        },
        {
          title: "Less screen switching in the shop",
          detail:
            "Orders from supported channels appear together on the kitchen board.",
        },
        {
          title: "A more scalable integration model",
          detail:
            "A new partner can be added without building another kitchen workflow.",
        },
        {
          title: "Lower dependence on live connectivity",
          detail:
            "Local services keep the kitchen available; messages catch up after reconnection.",
        },
        {
          title: "Menu imports have a recovery path",
          detail:
            "Outbox delivery and scheduled retries let imports resume after partner errors.",
        },
        {
          title: "Indexed and sharded order data",
          detail:
            "Indexes speed common lookups. Sharding distributes the orders collection across partitions, spreading query and storage load to help control CPU and RAM as data grows.",
        },
      ],
    },
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);
