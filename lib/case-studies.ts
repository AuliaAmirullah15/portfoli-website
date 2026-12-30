import type { StaticImageData } from "next/image";
import type { PlatformId } from "@/components/case-study/platforms";
import greggsKiosk from "@/assets/images/projects/greggs-kiosk.jpg";
import kioskAccessibleMenu from "@/assets/images/projects/greggs-kiosk/menu_accessible.jpg";
import kioskBasket from "@/assets/images/projects/greggs-kiosk/basket_receipt.jpg";
import kioskCustomisation from "@/assets/images/projects/greggs-kiosk/customisation.jpg";
import kioskNutrition from "@/assets/images/projects/greggs-kiosk/nutrition.jpg";
import kioskOrderNumber from "@/assets/images/projects/greggs-kiosk/order_number.jpg";
import kioskSplash from "@/assets/images/projects/greggs-kiosk/splash.jpg";
import kioskOnePub from "@/assets/images/projects/greggs-kiosk/onepub-flow.svg";
import kioskSharedOrderModel from "@/assets/images/projects/greggs-kiosk/order-contract.svg";
import kioskLinuxDeployment from "@/assets/images/projects/greggs-kiosk/kiosk-release.svg";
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
  platforms: PlatformId[];
  hero: { image: StaticImageData; alt: string };
  highlights: CaseFigure[];
  overview: { paragraphs: string[] };
  problems: { title: string; detail: string; image?: CaseFigure }[];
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
    slug: "greggs-kiosk",
    title: "Greggs Kiosk",
    tagline:
      "A customer-facing Linux kiosk, with shared ordering features built to work across kiosk, POS and drive-through.",
    meta: [
      { label: "Role", value: "Software Developer" },
      { label: "Rollout", value: "Live in 7 shops" },
      { label: "Company", value: "Greggs PLC" },
    ],
    platforms: ["flutter", "dotnet", "nats", "ubuntu", "kubernetes", "terraform", "azureDevOps"],
    hero: {
      image: greggsKiosk,
      alt: "Greggs self-service kiosk in a shop",
    },
    highlights: [
      { image: kioskSplash, caption: "The attract screen invites customers to start an order." },
      { image: kioskAccessibleMenu, caption: "Accessibility mode brings controls within reach." },
      { image: kioskCustomisation, caption: "Customers customise items and build meal deals." },
      { image: kioskNutrition, caption: "Customers can check allergen and nutrition details." },
      { image: kioskBasket, caption: "The basket keeps items and the running total clear." },
      { image: kioskOrderNumber, caption: "The order number gives customers a clear collection handoff." },
    ],
    overview: {
      paragraphs: [
        "The Kiosk was on Greggs’ 2025 roadmap as part of a wider shop redesign: a new channel for exploring and customising the menu, with the aim of easing queues. The wider plan also aimed to tackle shop theft. KMS became the shop order hub, with kiosks connecting over the wired network. NATS request/reply meant order writes waited for a response instead of being fire-and-forget; a health check ran before checkout, and each kiosk kept order history for investigating payment or delivery problems.",
        "I joined as one of the first developers and shaped the browse-to-collect prototype, including the meal-deal builder and upselling flow. It helped inform the UI/UX designer’s later design. I then led reusable order-sharing, loyalty, promotions and analytics packages, integrated their publishing with OnePub, and deployed releases there for Kiosk, POS and drive-through to use. Stakeholder discussions and competitor kiosk safaris helped align expectations for the new channel.",
      ],
    },
    problems: [
      {
        title: "Customers needed another way to order",
        detail: "The kiosk aimed to give customers more freedom to explore and customise the menu, while easing queue pressure as part of a wider shop redesign.",
        image: { image: kioskSplash, caption: "The attract screen begins the customer journey." },
      },
      {
        title: "Reuse POS behaviour across channels",
        detail: "POS already held the order-sharing, loyalty, promotions and analytics logic. Kiosk and drive-through needed the same behaviour; separate implementations could drift and make future channels repeat the work.",
        image: { image: kioskOnePub, caption: "POS behaviour was extracted into versioned packages for Kiosk, POS and drive-through." },
      },
      {
        title: "In-store apps needed the same order model",
        detail: "If Kiosk, POS and drive-through defined orders separately, the apps could end up representing the same order differently.",
        image: { image: kioskSharedOrderModel, caption: "Kiosk, POS and drive-through use the same Flutter order model from OnePub." },
      },
      {
        title: "The touchscreen needed an accessible layout",
        detail: "The accessibility mode moved interactive content into the lower half of the screen so controls were easier to reach.",
        image: { image: kioskAccessibleMenu, caption: "The accessible menu layout keeps controls in reach." },
      },
      {
        title: "The allergen guide URL could change",
        detail: "Putting the CMS URL in the app would mean rebuilding and releasing the app whenever the guide moved.",
        image: { image: kioskNutrition, caption: "Customers can access allergen information from the kiosk." },
      },
      {
        title: "Kiosk updates needed a staged rollout",
        detail: "We needed a repeatable way to move a new build from a merged PR to shop hardware, with control over which shops received it and when.",
        image: { image: kioskLinuxDeployment, caption: "Azure DevOps publishes a snap revision. Ubuntu Core kiosks refresh from their cohort’s Snap Store channel overnight." },
      },
    ],
    solution: {
      intro:
        "I started with a prototype to see how customers would browse, customise and collect an order. To get that order into the kitchen, I worked with the platform team to make KMS the shop order hub. I also extracted existing POS logic into shared packages and published a Flutter in-store order model through OnePub for Kiosk, POS and drive-through to use.",
      steps: [
        {
          system: "Customer experience · kiosk prototype",
          title: "Shape the full customer journey",
          detail: "I shaped the browse-to-collect prototype, including the meal-deal builder and upselling flow. The prototype later informed the UI/UX designer’s design across browsing, customisation, nutrition, payment and collection.",
          rationale: "The prototype gave the design work a concrete customer journey to build on, from first touch to order number.",
          image: { image: kioskCustomisation, caption: "Customisation was one of the first flows built on the prototype." },
        },
        {
          system: "Shared Dart packages · order sharing and loyalty",
          title: "Build shared behaviour once",
          detail: "I extracted the existing POS logic into separately versioned packages for order sharing, loyalty, promotions and analytics, integrated publishing with OnePub, and deployed releases there for Kiosk, POS and drive-through to consume.",
          rationale: "A fix could be released once through OnePub and adopted by each surface instead of being reimplemented in several codebases.",
        },
        {
          system: "Shared Flutter package · OnePub",
          title: "Share the in-store order model",
          detail: "I led the shared Flutter package for the in-store order model. We published it to OnePub so Kiosk, POS and drive-through could use the same Dart types.",
          rationale: "The apps share one definition of an in-store order, so changes can be made in one place and adopted through a versioned package.",
        },
        {
          system: "NATS · authenticated order messaging",
          title: "Make KMS the shop order hub",
          detail: "I worked with the platform team to reverse the connection: each kiosk connected to one KMS over the wired shop network. The Kiosk UI submitted through POS Trading, and the order travelled through Kiosk NATS and KMS NATS to KMS Trading. At the time, the KMS UI polled KMS Trading every five seconds for updates.",
          rationale: "Each kiosk checked NATS before checkout. Writes used request/reply so an unreachable connection or a missing reply could surface as a failure. Local order history helped investigate cases where payment went through but the kitchen did not see the order.",
        },
        {
          system: "Ubuntu Core · UI snap and backend snap",
          title: "Give the UI and order services clear roles",
          detail: "We packaged the Flutter app as a UI snap and the local .NET services as a backend snap. The backend services ran as containers managed by Kubernetes on the Linux kiosk. The UI used shared Flutter packages from OnePub for features such as loyalty and promotions, while .NET services such as POS Trading handled order processing.",
          rationale: "This let the frontend focus on the customer journey. NATS carried orders between kiosk and kitchen, with request/reply for writes and JetStream-backed KV for durable order state on reads.",
        },
        {
          system: "Kiosk · HAProxy and Storyblok",
          title: "Route the allergen guide through HAProxy",
          detail: "The kiosk app requests the guide from HAProxy running on the same device. HAProxy rewrites the request and fetches the PDF from Storyblok’s CDN. The app opens the returned PDF bytes in a dialog.",
          rationale: "HAProxy gives the app a stable local URL. If the guide moves, we release the new route through the kiosk’s system configuration, which still rolls out by cohort. The app binary stays the same.",
        },
        {
          system: "Delivery · Azure DevOps, Snapcraft and Ubuntu Core",
          title: "Roll out kiosk snaps by shop cohort",
          detail: "Merging a PR into master triggers Azure DevOps to build and publish snap revisions to the Snap Store using Snapcraft. Each shop cohort tracks specific store channels. On each Ubuntu Core kiosk, snapd checks those channels during its scheduled overnight refresh and installs available UI and backend snap revisions.",
          rationale: "We can promote the same revision through channels as it’s ready for each cohort. The overnight refresh keeps updates out of shop trading hours.",
        },
      ],
    },
    outcome: {
      summary:
        "The kiosk is live in 7 shops. The order-sharing, loyalty, promotions and analytics packages I led are shared across Kiosk, POS and drive-through.",
      results: [
        { title: "Shared packages across shop channels", detail: "Kiosk, POS and drive-through use the versioned order-sharing, loyalty, promotions and analytics packages." },
        { title: "One in-store order model", detail: "Kiosk, POS and drive-through share the Flutter package published through OnePub." },
        { title: "A complete self-service journey", detail: "Customers could browse, customise, check dietary details, pay and collect by order number." },
        { title: "Live in 7 shops", detail: "The kiosk is running in seven Greggs shops." },
      ],
    },
  },
  {
    slug: "kitchen-management-system",
    title: "Kitchen Management System",
    tagline:
      "One kitchen screen for every ordering channel, built to keep working when the shop's internet or a delivery partner doesn't.",
    meta: [
      { label: "Role", value: "Senior Software Developer" },
      { label: "Rollout", value: "Live across 2,178 shops (25 December 2026)" },
      { label: "Company", value: "Greggs PLC" },
    ],
    platforms: ["azure", "dotnet", "cosmos", "nats", "terraform", "kubernetes", "flutter", "linux"],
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
            "Azure Cosmos DB for MongoDB stores orders and outbox events. Azure Service Bus schedules retries, and jittered backoff avoids every shop retrying at once.",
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
