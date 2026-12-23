import type { StaticImageData } from "next/image";
import kitchenManagementSystem from "@/assets/images/projects/kitchen-management-system.png";
import aboutThisApplication from "@/assets/images/projects/kms/about-this-application.png";
import completedOrders from "@/assets/images/projects/kms/completed-orders.png";
import completedOrdersShopOffline from "@/assets/images/projects/kms/completed-orders-shop-offline.png";
import emptyState from "@/assets/images/projects/kms/empty-state.png";
import itemsSelectedOffline from "@/assets/images/projects/kms/items-selected-offline.png";
import menuManagement from "@/assets/images/projects/kms/menu-management.png";
import ordersPreparing from "@/assets/images/projects/kms/orders-preparing.png";
import pauseDigitalOrders from "@/assets/images/projects/kms/pause-digital-orders.png";
import readyToCollect from "@/assets/images/projects/kms/ready-to-collect.png";
import readyToCollectShopOffline from "@/assets/images/projects/kms/ready-to-collect-shop-offline.png";
import refreshFailed from "@/assets/images/projects/kms/refresh-failed.png";
import refreshing from "@/assets/images/projects/kms/refreshing.png";
import settings from "@/assets/images/projects/kms/settings.png";
import supportContacts from "@/assets/images/projects/kms/support-contacts.png";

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
  overview: { paragraphs: string[]; stats: { value: string; label: string }[] };
  architecture: {
    summary: string;
    layers: { name: string; role: string; detail: string; tech: string[] }[];
  };
  decisions: {
    title: string;
    chose: string;
    over: string[];
    why: string;
    tradeoff: string;
  }[];
  screens: { title: string; intro: string; figures: CaseFigure[] }[];
  outcome: string;
  stack: { label: string; items: string[] }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "kitchen-management-system",
    title: "Kitchen Management System",
    tagline:
      "One kitchen screen for every ordering channel, built to keep working when the shop's internet or a delivery partner doesn't.",
    meta: [
      {
        label: "Role",
        value: "Senior Software Developer, backend & infrastructure",
      },
      { label: "Company", value: "Greggs PLC" },
      {
        label: "Platform",
        value: "Kitchen screens on Linux, Kubernetes at the edge, Azure cloud",
      },
      { label: "Status", value: "Live in Greggs shops" },
    ],
    hero: {
      image: kitchenManagementSystem,
      alt: "The Kitchen Management System board showing orders being prepared",
    },
    overview: {
      paragraphs: [
        "A single kitchen-facing system that takes orders from every channel (kiosk, till, drive-through and the digital delivery platforms) and puts them in front of the people actually making the food. It runs on Linux and Kubernetes inside the shops, not only in the cloud, because a shop that loses its internet connection still has to serve customers.",
        "I re-architected the backend and the infrastructure across both the cloud and the edge. The core of the work was re-assessing how orders move: replacing fire-and-forget cloud messaging with persistent data streaming, replacing continuous internet polling with WebSocket push and an edge sidecar, and making menu data available in-shop regardless of connection quality.",
        "Before it, each channel had its own screen and its own architecture. One shared system turns a new channel into an integration rather than a new product, which is what makes it scale.",
      ],
      stats: [
        {
          value: "Up to 98%",
          label: "fewer missing orders across the Greggs estate",
        },
        {
          value: "6",
          label:
            "channels on one screen: Touch screen, Click + Collect, Drive thru, Uber Eats, Just Eat and Deliveroo",
        },
      ],
    },
    architecture: {
      summary:
        "Two halves that have to keep working when the link between them does not. The cloud owns the record of what was ordered; the edge owns what the kitchen can see right now. Everything in between is designed around the assumption that shop connectivity and third-party platforms are unreliable, rather than treating an outage as an exception.",
      layers: [
        {
          name: "Ordering channels",
          role: "Where orders originate.",
          detail:
            "In-store kiosk, till and drive-through alongside the digital delivery platforms. Each channel has its own shape and its own failure behaviour, so they are normalised on the way in rather than handled separately downstream.",
          tech: [".NET", "Flutter"],
        },
        {
          name: "Cloud services",
          role: "The system of record.",
          detail:
            "The .NET services that accept, validate and persist orders, plus the trading backend that says whether a given shop is open and able to accept them. This layer is the authority; the edge is a cache of it.",
          tech: [".NET", "Azure DevOps"],
        },
        {
          name: "Streaming backbone",
          role: "Durable movement of order events.",
          detail:
            "Order events are published to a persistent stream rather than pushed once and forgotten. A consumer that was down when an order was placed can pick up where it left off instead of missing it, which is what took missing-order incidents down.",
          tech: ["Event streaming", "Persistence"],
        },
        {
          name: "Failure handling",
          role: "Orders survive faults.",
          detail:
            "The outbox pattern records an order and its event together, Service Bus carries it, and dead-letter queues hold anything that can't be processed. A failing service, or a delivery partner such as Uber Eats, Just Eat or Deliveroo, never means a lost order.",
          tech: ["Outbox pattern", "Service Bus", "Dead-letter queues"],
        },
        {
          name: "Edge runtime",
          role: "The shop keeps working on its own.",
          detail:
            "Kubernetes on Linux inside each shop, with a sidecar holding the menu data the kitchen screens need. When the connection degrades, the screens keep rendering from local state instead of blanking.",
          tech: ["Linux", "Kubernetes", "Docker"],
        },
        {
          name: "Transport to the kitchen",
          role: "Push, not poll.",
          detail:
            "WebSocket connections deliver order updates to the kitchen screens as they happen, replacing screens that repeatedly asked the cloud whether anything had changed. Data arrives more reliably and the shop uses less bandwidth.",
          tech: ["WebSocket"],
        },
        {
          name: "Security",
          role: "Trust between services.",
          detail:
            "Service-to-service communication is signed with HMAC and governed by server policies, so services can trust who is calling them.",
          tech: ["HMAC", "Server policies"],
        },
        {
          name: "Observability & test doubles",
          role: "Knowing it works, before and after release.",
          detail:
            "Prometheus metrics from the edge and the cloud, and Wiremock standing in for upstream dependencies so behaviour can be exercised without a full environment.",
          tech: ["Prometheus", "Wiremock"],
        },
      ],
    },
    decisions: [
      {
        title: "Persistent streaming, not fire-and-forget messaging",
        chose: "An append-only event stream with retained offsets",
        over: [
          "The existing fire-and-forget cloud messaging",
          "Direct HTTP calls between cloud and shop",
        ],
        why: "With fire-and-forget delivery, an order placed while a consumer was restarting or offline was simply gone, and in a kitchen a lost order is a customer standing at a counter. A retained stream lets a consumer resume from its last offset, so a restart or a network blip costs latency instead of data. This is what reduced missing orders by up to 98% across the estate.",
        tradeoff:
          "Consumers now have to be idempotent and track their own position, and there is a broker to operate and monitor. Replay is a feature you have to design for, not one you get for free.",
      },
      {
        title: "WebSocket push over continuous polling",
        chose: "A persistent WebSocket connection per kitchen screen",
        over: ["Continuous HTTP polling over the internet", "Long-polling"],
        why: "Every screen in every shop asking 'anything new?' on a timer produced constant internet traffic whose volume scaled with the estate and whose worst-case latency was the poll interval. Pushing on change removes the traffic that carries no news and gets the order to the kitchen as soon as it exists.",
        tradeoff:
          "A long-lived connection is a thing that breaks. Reconnection, backoff and resynchronising missed state on reconnect are all now the client's problem, where a poll loop was trivially self-healing.",
      },
      {
        title: "An edge sidecar holding menu data locally",
        chose:
          "A sidecar in the shop's cluster serving menu data from local state",
        over: [
          "Reading menu data from the cloud on demand",
          "Baking the menu into the application image",
        ],
        why: "Menu availability was tied to connection quality, so a shop with poor internet had a degraded ordering experience for reasons that had nothing to do with that shop. Serving from local state decouples the two, and keeping it in a sidecar rather than in the image means the menu can be updated without redeploying the application.",
        tradeoff:
          "A second copy of the menu is a second place it can be stale, so invalidation has to be explicit and observable rather than implicit.",
      },
      {
        title: "Kubernetes on Linux at the edge",
        chose: "The same container orchestration in the shop as in the cloud",
        over: [
          "Bespoke per-device deployment scripts",
          "Cloud-only deployment with thin in-shop clients",
        ],
        why: "One deployment model across hundreds of sites means a rollout and, more importantly, a rollback behave the same way everywhere, and health, restarts and resource limits are handled by the platform rather than by hand per shop.",
        tradeoff:
          "Running a cluster in every shop is real operational surface: it has to be upgradable and diagnosable remotely by people who are not in the building.",
      },
    ],
    screens: [
      {
        title: "The board",
        intro:
          "Orders from every channel land on one screen, grouped by what the kitchen has to do next.",
        figures: [
          {
            image: ordersPreparing,
            caption:
              "Preparing: Click + Collect, Uber Eats and Just Eat orders side by side, each with an estimated pick-up time and a warning when the customer is due.",
          },
          {
            image: readyToCollect,
            caption:
              "Ready to collect: finished orders waiting for the driver or customer.",
          },
          {
            image: completedOrders,
            caption:
              "Completed orders from every channel, from the touch screen to Drive thru and delivery partners, with cancelled orders marked and a Print button on each.",
          },
          {
            image: emptyState,
            caption:
              "Empty state: when nothing is waiting, the screen says so instead of leaving a blank board.",
          },
        ],
      },
      {
        title: "Menu and settings",
        intro:
          "Everything staff need to run the screen sits behind one menu, kept out of the way of the orders.",
        figures: [
          {
            image: menuManagement,
            caption:
              "Menu management: what's online and offline by category, so staff can manage article availability.",
          },
          {
            image: itemsSelectedOffline,
            caption: "Select several items and take them offline together.",
          },
          {
            image: settings,
            caption:
              "Settings: Drive Thru mode, a test print for the label printer, a reboot for a frozen screen and partner contact numbers by channel.",
          },
          {
            image: supportContacts,
            caption:
              "Support contacts: the number for each delivery partner and Click + Collect, one tap from the menu.",
          },
          {
            image: aboutThisApplication,
            caption:
              "About: environment, revision, host name and device ID, ready to read out on a support call.",
          },
        ],
      },
      {
        title: "When things go wrong",
        intro:
          "Shops are places where something is usually failing: the connection, a partner's platform, or the order feed itself. Each failure has a plain state that says what happened and what to do next.",
        figures: [
          {
            image: pauseDigitalOrders,
            caption:
              "Pausing digital orders: staff choose a reason (short staffed, shop closed or other) before the shop stops receiving new delivery orders.",
          },
          {
            image: readyToCollectShopOffline,
            caption:
              "Ready to collect with the shop offline: the board keeps working for the orders already received.",
          },
          {
            image: completedOrdersShopOffline,
            caption: "Completed orders while the shop is offline.",
          },
          {
            image: refreshFailed,
            caption:
              "Unable to retrieve orders: a plain message, a Refresh connection button, and the shop support route if it keeps failing.",
          },
          {
            image: refreshing,
            caption: "Refreshing: a please-wait state while the orders reload.",
          },
        ],
      },
    ],
    outcome:
      "Missing-order incidents fell by up to 98% across the Greggs estate, and menu data became available in-shop regardless of connection quality. The move from polling to push removed a constant stream of internet traffic that grew with every shop added, and new channels now plug into one system instead of arriving with their own screen and architecture.",
    stack: [
      { label: "Services", items: [".NET", "C#"] },
      { label: "Kitchen client", items: ["Flutter", "Dart"] },
      {
        label: "Messaging",
        items: ["Event streaming", "Service Bus", "WebSocket"],
      },
      {
        label: "Edge & infrastructure",
        items: ["Linux", "Kubernetes", "Docker"],
      },
      { label: "Delivery", items: ["Azure DevOps"] },
      { label: "Operations", items: ["Prometheus", "Wiremock"] },
    ],
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);
