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
import greggsWebsite from "@/assets/images/projects/greggs-website.png";
import websiteBanner from "@/assets/images/projects/greggs-website/banner.jpg";
import websiteClickCollect from "@/assets/images/projects/greggs-website/click_and_collect.jpg";
import websiteAllergens from "@/assets/images/projects/greggs-website/allergen_and_nutrition.jpg";
import websiteGiftCards from "@/assets/images/projects/greggs-website/giftcard.jpg";
import websiteNews from "@/assets/images/projects/greggs-website/news.jpg";
import websiteHelp from "@/assets/images/projects/greggs-website/tooltip.jpg";
import kitchenManagementSystem from "@/assets/images/projects/kitchen-management-system.png";
import completedOrders from "@/assets/images/projects/kms/completed-orders.png";
import emptyState from "@/assets/images/projects/kms/empty-state.png";
import menuManagement from "@/assets/images/projects/kms/menu-management.png";
import ordersPreparing from "@/assets/images/projects/kms/orders-preparing.png";
import readyToCollect from "@/assets/images/projects/kms/ready-to-collect.png";
import readyToCollectOffline from "@/assets/images/projects/kms/ready-to-collect-shop-offline.png";

export type CaseFigure = {
  image: StaticImageData;
  caption: string;
};

type CaseOutcome = {
  title: string;
  detail: string;
  figure?: CaseFigure;
  flow?: readonly [string, string, string];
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
  overview: { paragraphs: string[]; cards?: { label: string; headline: string; detail: string }[] };
  problems: { title: string; detail: string; scope?: string; response?: string; image?: CaseFigure }[];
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
  outcome: { summary: string; results: CaseOutcome[]; learnings?: string[] };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "greggs-website",
    title: "Greggs Website",
    tagline: "Improving how customers order, manage their accounts and find information online.",
    meta: [
      { label: "Role", value: "Web Developer" },
      { label: "Rollout", value: "Live" },
      { label: "Company", value: "Greggs PLC" },
    ],
    platforms: ["vue", "nuxt", "dotnet", "storyblok", "cypress", "azureDevOps"],
    hero: { image: greggsWebsite, alt: "Greggs website homepage" },
    highlights: [
      { image: websiteBanner, caption: "The brand team builds homepage campaigns from Storyblok content blocks." },
      { image: websiteClickCollect, caption: "Click & Collect lets customers order online for shop collection." },
      { image: websiteAllergens, caption: "Customers can browse allergen and nutrition information." },
      { image: websiteGiftCards, caption: "The digital gift card journey was refined for clarity." },
      { image: websiteNews, caption: "News pagination restores your place when you return from an article." },
      { image: websiteHelp, caption: "Contextual help explains fields where customers need guidance." },
    ],
    overview: {
      cards: [
        { label: "Customer journeys", headline: "Ordering and accounts", detail: "Click & Collect, gift cards and account updates." },
        { label: "Content", headline: "Pages editors can change", detail: "The brand team publishes campaigns and editorial content through Storyblok." },
        { label: "Accessibility", headline: "72% to 82%", detail: "The accessibility score improved over the course of the work." },
      ],
      paragraphs: [
        "Greggs’ website serves customers who want to order ahead, buy a gift card or check what’s in their food. The brand team also uses it to publish campaigns, menu updates and news, so the site needed to support both editorial and transactional work.",
        "I worked across the Nuxt frontend and .NET services. I led the secure mobile number change, integrated Zendesk and worked on guest checkout, gift cards and News. I also helped improve the site’s accessibility.",
      ],
    },
    problems: [
      {
        scope: "Account security",
        title: "A customer needed a safe way to change their number",
        detail: "A mobile number is part of account recovery, so changing it needed rules the account service could enforce consistently.",
        response: "I led the .NET implementation and put the change policy in the service. The browser gave customers immediate feedback.",
        image: { image: websiteHelp, caption: "Field-level help is one way the website guides customers through a form." },
      },
      {
        scope: "Publishing",
        title: "Campaigns needed to move at the brand team’s pace",
        detail: "Menu updates, promotions and editorial pages changed more often than the application itself.",
        response: "We integrated Storyblok and built reusable blocks for grids, images, video and text, with styling options. The brand team can pick and arrange those blocks in the CMS to build and publish a page without a code release.",
        image: { image: websiteBanner, caption: "The homepage uses reusable content blocks for campaigns." },
      },
      {
        scope: "Checkout",
        title: "Ordering and gifting needed clearer journeys",
        detail: "Click & Collect and digital gift cards are different purchases, but both had to make the next step clear.",
        response: "I worked on guest checkout and refined the digital gift card journey, including contextual help where customers needed it.",
        image: { image: websiteGiftCards, caption: "Customers can choose and buy a digital gift card online." },
      },
      {
        scope: "Customer support",
        title: "Website requests needed to reach the existing support queue",
        detail: "The support team already handled and tracked customer enquiries in Zendesk.",
        response: "I integrated Zendesk so website enquiries reached the same queue the team already used.",
      },
      {
        scope: "Navigation and accessibility",
        title: "Customers needed to find their way back",
        detail: "Returning from a News article could mean losing your place in the list. Browser-specific issues also interrupted some journeys.",
        response: "I added pagination that restores your place, fixed Firefox video playback and contributed to the wider accessibility work.",
        image: { image: websiteNews, caption: "Pagination keeps News browseable and gives readers a way back to their place." },
      },
    ],
    solution: {
      intro: "The architecture gave editors control over page content and kept account and purchase rules in .NET services. I worked within that split to make the customer journeys clearer and give support requests a route into the tools colleagues already used.",
      steps: [
        {
          system: "Publishing with Storyblok and Nuxt",
          title: "Give the brand team control of content",
          detail: "Editors choose the blocks and styling in Storyblok. Nuxt renders each block with its matching Vue component and server-renders pages that need to be searchable.",
          rationale: "Changing the content does not require an application release. The frontend components have to handle different block orders and optional fields.",
          image: { image: websiteBanner, caption: "A campaign on the Greggs homepage." },
        },
        {
          system: "Accounts in Vue and .NET",
          title: "Enforce mobile number changes in the service",
          detail: "I led the secure mobile number change. The Vue form gives immediate feedback, while the .NET account service applies the change policy on the server.",
          rationale: "The service applies the same rules to every request. The browser can explain those rules as the customer fills in the form.",
        },
        {
          system: "Ordering with Nuxt, Pinia and .NET",
          title: "Make checkout and gifting clearer",
          detail: "I worked on guest checkout and digital gift cards. The Nuxt app uses Pinia for client state such as the basket, and .NET services handle Click & Collect and gift card transactions.",
          rationale: "The app can guide customers through the purchase while the backend applies the rules that affect an order or payment.",
          image: { image: websiteClickCollect, caption: "The Click & Collect journey starts on the website." },
        },
        {
          system: "Forms in Zendesk and Power Automate",
          title: "Connect forms to the teams that use them",
          detail: "I integrated Zendesk so customer enquiries reached the existing support queue. I also built a dynamic Greggs Foundation form that uses Power Automate to pass submissions into the internal workflow.",
          rationale: "Each submission reaches the team’s existing process, where colleagues can pick it up and track it.",
        },
        {
          system: "Navigation, accessibility and testing",
          title: "Make the smaller journeys work reliably",
          detail: "I added News pagination that restores the reader’s place, fixed Firefox video playback and helped improve accessibility. The project uses Vitest for unit tests and Cypress for journeys such as Click & Collect, gift cards and account changes.",
          rationale: "The site stays easier to use when customers navigate back, use different browsers or revisit a journey after an update.",
          image: { image: websiteAllergens, caption: "Allergen and nutrition information is one of the site’s core customer journeys." },
        },
      ],
    },
    outcome: {
      summary: "The accessibility score improved from 72% to 82%. The secure account change and Zendesk integration reduced manual handling, and the News, gift card and Firefox fixes made everyday journeys more reliable.",
      results: [
        { title: "72% to 82% accessibility score", detail: "I contributed to the accessibility improvements across the website." },
        { title: "A safer account update", detail: "The .NET account service enforces the mobile number change policy." },
        {
          title: "One queue for customer enquiries",
          detail: "Website requests now go to the support team’s existing Zendesk queue.",
          flow: ["Website enquiry", "Zendesk", "Support team"],
        },
        {
          title: "Easier return to News",
          detail: "Readers can come back from an article and pick up where they left off.",
          figure: { image: websiteNews, caption: "The paginated News list on mobile." },
        },
      ],
      learnings: [
        "I learnt how much small interruptions affect the customer journey. Losing your place in News or hitting a browser-specific playback failure can make a working feature feel broken.",
        "I also learnt to put decisions where they belong. Editors can move quickly in Storyblok, account rules hold in the .NET service and enquiries go straight to the team’s existing Zendesk queue.",
      ],
    },
  },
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
          system: "Kiosk customer experience prototype",
          title: "Shape the full customer journey",
          detail: "I shaped the browse-to-collect prototype, including the meal-deal builder and upselling flow. The prototype later informed the UI/UX designer’s design across browsing, customisation, nutrition, payment and collection.",
          rationale: "The prototype gave the design work a concrete customer journey to build on, from first touch to order number.",
          image: { image: kioskCustomisation, caption: "Customisation was one of the first flows built on the prototype." },
        },
        {
          system: "Shared Dart packages for order sharing and loyalty",
          title: "Build shared behaviour once",
          detail: "I extracted the existing POS logic into separately versioned packages for order sharing, loyalty, promotions and analytics, integrated publishing with OnePub, and deployed releases there for Kiosk, POS and drive-through to consume.",
          rationale: "A fix could be released once through OnePub and adopted by each surface instead of being reimplemented in several codebases.",
        },
        {
          system: "Shared Flutter package on OnePub",
          title: "Share the in-store order model",
          detail: "I led the shared Flutter package for the in-store order model. We published it to OnePub so Kiosk, POS and drive-through could use the same Dart types.",
          rationale: "The apps share one definition of an in-store order, so changes can be made in one place and adopted through a versioned package.",
        },
        {
          system: "Authenticated order messaging with NATS",
          title: "Make KMS the shop order hub",
          detail: "I worked with the platform team to reverse the connection so each kiosk connected to one KMS over the wired shop network. The Kiosk UI submitted through POS Trading, and the order travelled through Kiosk NATS and KMS NATS to KMS Trading. The kitchen screen originally polled every five seconds. Later, KMS switched to live updates over WebSocket.",
          rationale: "Each kiosk checked NATS before checkout. Writes used request/reply so an unreachable connection or a missing reply could surface as a failure. Local order history helped investigate cases where payment went through but the kitchen did not see the order.",
        },
        {
          system: "UI and backend snaps on Ubuntu Core",
          title: "Give the UI and order services clear roles",
          detail: "We packaged the Flutter app as a UI snap and the local .NET services as a backend snap. The backend services ran as containers managed by Kubernetes on the Linux kiosk. The UI used shared Flutter packages from OnePub for features such as loyalty and promotions, while .NET services such as POS Trading handled order processing.",
          rationale: "This let the frontend focus on the customer journey. NATS carried orders between kiosk and kitchen, with request/reply for writes and JetStream-backed KV for durable order state on reads.",
        },
        {
          system: "HAProxy and Storyblok on the kiosk",
          title: "Route the allergen guide through HAProxy",
          detail: "The kiosk app requests the guide from HAProxy running on the same device. HAProxy rewrites the request and fetches the PDF from Storyblok’s CDN. The app opens the returned PDF bytes in a dialog.",
          rationale: "HAProxy gives the app a stable local URL. If the guide moves, we release the new route through the kiosk’s system configuration, which still rolls out by cohort. The app binary stays the same.",
        },
        {
          system: "Delivery with Azure DevOps, Snapcraft and Ubuntu Core",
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
        {
          title: "Shared packages across shop channels",
          detail: "Kiosk, POS and drive-through use the versioned order-sharing, loyalty, promotions and analytics packages.",
          figure: { image: kioskOnePub, caption: "OnePub publishes the shared packages for all three shop channels." },
        },
        { title: "One in-store order model", detail: "Kiosk, POS and drive-through share the Flutter package published through OnePub." },
        {
          title: "A complete self-service journey",
          detail: "Customers could browse, customise, check dietary details, pay and collect by order number.",
          figure: { image: kioskOrderNumber, caption: "The kiosk shows the collection number after checkout." },
        },
        {
          title: "Live in 7 shops",
          detail: "The kiosk is running in seven Greggs shops.",
          figure: { image: greggsKiosk, caption: "A Greggs self-service kiosk on the shop floor." },
        },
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
        "Greggs needed one screen for orders from shop and delivery channels. The kitchen app and a separate Just Eat pad handled different orders, while POS till orders were only visible at the till. Colleagues had to switch screens and go back and forth between the till and the kitchen. Some orders were also lost when the shop’s internet dropped.",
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
          system: "Partner integrations on Azure",
          title: "Give each partner its own service",
          detail:
            "Each partner service handles its own orders, menus, availability, finance and new shop provisioning.",
          rationale:
            "A busy or failing integration stays within its own boundary, and new channels have a clear place to go.",
        },
        {
          system: "Order contract for cloud and shop edge",
          title: "Give every channel the same order shape",
          detail:
            "Kiosk, Drive Thru, POS till, Click + Collect and delivery all feed the same Greggs order model.",
          rationale:
            "The kitchen can handle every channel in one workflow.",
        },
        {
          system: "Cloud failure handling",
          title: "Save the change before sending it",
          detail:
            "Azure Cosmos DB for MongoDB stores orders and outbox events. Azure Service Bus schedules retries, and jittered backoff avoids every shop retrying at once.",
          rationale:
            "If a partner or integration is down, the work can be picked up again without leaving shops behind.",
        },
        {
          system: "NATS JetStream hub on Azure",
          title: "Publish the order to its shop subject",
          detail:
            "The partner service publishes the order to a subject for the destination shop. Cloud JetStream keeps the event until the shop can catch up. The shop uses HMAC to obtain a JWT and NKey and opens one TLS connection for independent message flows.",
          rationale:
            "An issue with one subject does not stop the others, and the shop can catch up after it reconnects.",
        },
        {
          system: "NATS JetStream at the shop edge",
          title: "Pull orders for this shop",
          detail:
            "The local NATS leaf connects to cloud NATS over TLS and brings the shop’s delivery events into its local JetStream. KMS Trading uses a pull consumer filtered to that shop’s order subject, so it processes only orders for this shop.",
          rationale:
            "The consumer can resume pulling and catch up after a reconnect, while each independent subject handles its own flow.",
        },
        {
          system: "Order state and preparation in the shop",
          title: "Save the order locally and update the kitchen screen",
          detail:
            "KMS Trading checks the event and writes the order’s latest state into the local NATS KV bucket. It then broadcasts the update over WebSocket to the KMS UI. The bucket retains order state for three days, and timer windows and order limits pace scheduled preparation.",
          rationale:
            "New orders appear on the kitchen screen without polling. If the screen disconnects, KMS can still read the latest state from KV when it reconnects.",
          image: {
            image: ordersPreparing,
            caption:
              "The kitchen board groups Click + Collect and delivery orders by what needs preparing next.",
          },
        },
        {
          system: "Status and reporting from shop to cloud",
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
          figure: { image: ordersPreparing, caption: "Click & Collect, Uber Eats and Just Eat orders on the same preparation board." },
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
          figure: { image: readyToCollectOffline, caption: "Orders already received remain visible for collection while the shop is offline." },
        },
        {
          title: "Menu imports have a recovery path",
          detail:
            "Outbox delivery and scheduled retries let imports resume after partner errors.",
          flow: ["Partner error", "Queue a retry", "Resume menu import"],
        },
        {
          title: "Indexed and sharded order data",
          detail:
            "Indexes speed common lookups. Sharding distributes the orders collection across partitions, spreading query and storage load to help control CPU and RAM as data grows.",
          flow: ["Order lookup", "Matching partition", "Indexed query"],
        },
      ],
    },
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);
