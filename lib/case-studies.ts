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
import activateErp from "@/assets/images/projects/activate-erp.png";
import erpCharts from "@/assets/images/projects/activate-erp/dashboard-charts.jpg";
import erpDesktopLogin from "@/assets/images/projects/activate-erp/desktop_login.jpg";
import erpMobileLogin from "@/assets/images/projects/activate-erp/login.jpg";
import erpInventory from "@/assets/images/projects/activate-erp/inventory.jpg";
import erpLocalisation from "@/assets/images/projects/activate-erp/stock-localisation.jpg";
import erpReceiving from "@/assets/images/projects/activate-erp/goods_receive_results.jpg";
import erpDelivery from "@/assets/images/projects/activate-erp/delivery_details.jpg";
import erpPicking from "@/assets/images/projects/activate-erp/picking_details.jpg";
import erpTransfer from "@/assets/images/projects/activate-erp/transfer.jpg";
import katieJayne from "@/assets/images/projects/katie-jayne.png";
import katieCatalogue from "@/assets/images/projects/katie-jayne/catalogue.jpg";
import katieProduct from "@/assets/images/projects/katie-jayne/product.jpg";
import katieBasket from "@/assets/images/projects/katie-jayne/basket.jpg";
import iphoneClone from "@/assets/images/projects/iphone-clone.png";
import iphoneViewer from "@/assets/images/projects/iphone-clone/viewer.jpg";
import iphoneVariants from "@/assets/images/projects/iphone-clone/variants.jpg";

export type CaseFigure = {
  image: StaticImageData;
  caption: string;
};

export type CaseFlowNode = {
  title: string;
  detail: string;
  icon: "partner" | "service" | "model" | "database" | "bus" | "stream" | "key" | "shop" | "screen" | "clock";
};

type CaseOutcome = {
  title: string;
  detail: string;
};

export type CaseStudy = {
  /** Matches the project id and the /work/[slug] route. */
  slug: string;
  title: string;
  tagline: string;
  meta: { label: string; value: string }[];
  platforms: PlatformId[];
  assetCredit?: { label: string; href: string; license: string; licenseHref: string };
  hero: { image: StaticImageData; alt: string };
  highlights: { title: string; figures: CaseFigure[] }[];
  overview: {
    paragraphs: string[];
    cards?: { label: string; headline: string; detail: string }[];
    figures?: CaseFigure[];
  };
  problems: { title: string; detail: string; scope?: string; response?: string; image?: CaseFigure }[];
  solution: {
    intro: string;
    steps: {
      system: string;
      title: string;
      detail: string;
      rationale: string;
      image?: CaseFigure;
      video?: { src: string; poster: string; caption: string };
      flow?: CaseFlowNode[];
    }[];
  };
  outcome: { summary: string; results: CaseOutcome[]; learnings?: string[] };
};

const erpChartsFigure = {
  image: erpCharts,
  caption: "Illustrative chart widgets for goods received and orders picked.",
};

const erpLocalisationFigure = {
  image: erpLocalisation,
  caption: "The stock label in English (Stock), Chinese (库存) and Bahasa Indonesia (Stok).",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "activate-erp",
    title: "Activate ERP",
    tagline: "Warehouse workflows that started on the web and moved onto the devices staff carried on the floor.",
    meta: [
      { label: "My role", value: "Frontend Developer" },
      { label: "Delivered", value: "Web, iOS and Android" },
      { label: "Company", value: "Vi8e Interactive" },
    ],
    platforms: ["vueErp", "quasar", "cordova"],
    hero: { image: activateErp, alt: "Activate ERP warehouse application" },
    highlights: [
      { title: "Inventory", figures: [{ image: erpInventory, caption: "The inventory view gives staff room to review several items on a larger screen." }] },
      { title: "Picking", figures: [{ image: erpPicking, caption: "On a phone, the picking screen keeps the requested quantity and confirmation within reach." }] },
      { title: "Receiving", figures: [{ image: erpReceiving, caption: "Goods receiving gives warehouse staff a list of deliveries to work through." }] },
      { title: "Delivery", figures: [{ image: erpDelivery, caption: "Staff can attach a photo to a delivery record from the mobile app." }] },
      { title: "Transfers", figures: [{ image: erpTransfer, caption: "Transfer details show item information and quantities together." }] },
    ],
    overview: {
      cards: [
        { label: "The starting point", headline: "Stocktakes and deliveries", detail: "Staff needed to see totals and stock differences as they worked." },
        { label: "The approach", headline: "One Vue codebase", detail: "Shared workflow logic with layouts adapted for desktop, tablets and phones." },
        { label: "The result", headline: "From web to mobile", detail: "The frontend also shipped on iOS and Android." },
      ],
      paragraphs: [
        "Activate ERP helps warehouse teams count stock, receive goods and record deliveries. I built the frontend from scratch, starting with a web app in Vue 2 and Quasar 1. As the work moved onto the warehouse floor, I migrated the frontend to Vue 3 and Quasar 2, adapted the layouts for tablets and phones, and packaged the mobile app with Apache Cordova.",
        "I kept the workflows in one Vue codebase. Staff could review stock on a desktop, confirm a pick on a phone and attach a delivery photo where the work happened.",
      ],
      figures: [
        { image: erpDesktopLogin, caption: "Desktop browser sign-in" },
        { image: erpMobileLogin, caption: "Phone sign-in" },
      ],
    },
    problems: [
      {
        scope: "Stocktake and receiving",
        title: "Staff had to spot discrepancies before saving",
        detail: "Counts and prices can change as staff work through a stocktake or delivery. They need to see the impact while they can still correct the entry.",
        response: "I used Vue computed values to recalculate totals and show the difference between expected and counted stock as quantities changed.",
        image: { image: erpPicking, caption: "The picking screen puts the requested quantity and the entered quantity close together." },
      },
      {
        scope: "Desktop and mobile",
        title: "A full desktop view was too dense for a phone",
        detail: "At a desk, staff can compare several items at once. On the warehouse floor, they need to read the details and confirm a quantity on a smaller screen.",
        response: "I used Quasar breakpoints to adapt the layout and kept the workflow state in Vuex modules shared across devices.",
        image: { image: erpInventory, caption: "The larger inventory view has space to present several stock items at once." },
      },
      {
        scope: "Device features",
        title: "The work happened away from a desk",
        detail: "Staff needed to photograph a delivery, capture its location where available and sign in on a phone. Browsers and installed apps expose those capabilities differently.",
        response: "I used Cordova’s camera plugin to let staff preview photos before attaching them to a shipment. On supported phones, the native biometric prompt could trigger the existing ERP sign-in flow. A shared Vue mixin handled geolocation.",
        image: { image: erpDelivery, caption: "Delivery photos can be attached directly to the record." },
      },
      {
        scope: "Language and start-up",
        title: "The interface had to fit more than one language and screen",
        detail: "Warehouse staff worked in different languages. On mobile, the app also needed a predictable handover from the launch animation to the first screen.",
        response: "I used Vue I18n to let staff switch between English and Chinese, and tuned the Lottie splash screen for different aspect ratios and animation timing.",
        image: erpLocalisationFigure,
      },
    ],
    solution: {
      intro: "I started with stocktake and delivery, then built out the patterns that let the app grow: reactive calculations, workflow-specific state and responsive screens. The move to Vue 3 and Quasar 2 gave me a shared frontend for the browser and the installed mobile apps.",
      steps: [
        {
          system: "Stocktake and delivery",
          title: "Show the effect of every edit",
          detail: "I used Vue computed values for prices, totals and stock differences. When a member of staff changed a quantity, the relevant figures updated in the form. Vuex modules held the state for each workflow, and Axios handled requests to the ERP API.",
          rationale: "Staff could check a discrepancy before submitting. Keeping derived values tied to the input also meant the screen had one place to calculate them.",
          flow: [
            { title: "Staff enter a quantity", detail: "Stock count or delivery line", icon: "screen" },
            { title: "Vue recalculates", detail: "Totals and differences update", icon: "model" },
            { title: "Staff review and save", detail: "The app submits to the ERP API", icon: "service" },
          ],
        },
        {
          system: "Vue and Quasar migration",
          title: "Give each screen the layout the work needs",
          detail: "I moved the frontend from Vue 2 and Quasar 1 to Vue 3 and Quasar 2. I reused Quasar components and workflow state across layouts. Larger screens could show several items together, while phone screens prioritised the current item, quantity and action.",
          rationale: "Staff could switch devices and work with the same records and rules. I could adapt the layout without duplicating the business logic.",
          image: { image: erpTransfer, caption: "The desktop transfer view groups item and quantity details in one place." },
          flow: [
            { title: "Vuex workflow", detail: "Shared data and actions", icon: "model" },
            { title: "Quasar breakpoints", detail: "Adapt the layout to the available space", icon: "screen" },
            { title: "Desktop, tablet or phone", detail: "Same workflow and records", icon: "screen" },
          ],
        },
        {
          system: "Camera and biometrics",
          title: "Use the phone’s camera and biometric prompt",
          detail: "For delivery photos, I used Cordova’s camera plugin to capture an image or select one from the photo library. I converted the returned base64 data to a Blob for preview and uploaded the selected photos with the shipment ID in a multipart request. For biometric sign-in, I used Cordova Fingerprint AIO to check device support and show the native face or fingerprint prompt. After verification, the app submitted the standard ERP sign-in form.",
          rationale: "Staff could review photos before uploading them. Biometric verification plugged into the existing ERP sign-in flow.",
          image: { image: erpDelivery, caption: "The delivery workflow includes a photo upload dialog." },
          flow: [
            { title: "Vue screen", detail: "Capture a photo or request biometric sign-in", icon: "screen" },
            { title: "Cordova plugins", detail: "Return image data or confirm device verification", icon: "shop" },
            { title: "ERP API", detail: "Attach photos to a shipment or submit sign-in", icon: "service" },
          ],
        },
        {
          system: "Geolocation",
          title: "Capture a location when staff perform an action",
          detail: "I built a shared Vue mixin that called navigator.geolocation.getCurrentPosition through the browser on the web and Cordova’s geolocation plugin in the installed app. On Android, the mixin used Cordova Diagnostic to check whether GPS was enabled before asking for a position. If GPS was off or permission was denied, a prompt could let staff continue without a fresh location or open the app’s settings on mobile.",
          rationale: "Delivery, goods receiving, picking and stocktake actions could include latitude and longitude in their ERP requests. The shared mixin kept the platform and permission handling in one place.",
          flow: [
            { title: "Warehouse action", detail: "Request the current position", icon: "screen" },
            { title: "Shared Vue mixin", detail: "Use browser or Cordova geolocation and handle permissions", icon: "shop" },
            { title: "ERP API", detail: "Include available coordinates in the request", icon: "service" },
          ],
        },
        {
          system: "Operational dashboards",
          title: "Turn ERP data into charts staff can scan",
          detail: "I used ApexCharts through its Vue wrapper for dashboard widgets. Each widget received its data series and labels separately from the layout, so the chart could resize with the dashboard.",
          rationale: "The team could reuse the same chart component for different measures without rebuilding each dashboard view.",
          image: erpChartsFigure,
          flow: [
            { title: "ERP data", detail: "Data for each dashboard widget", icon: "database" },
            { title: "Vue chart component", detail: "Pass the series and axis labels", icon: "model" },
            { title: "ApexCharts", detail: "Render within the widget’s space", icon: "screen" },
          ],
        },
        {
          system: "Internationalisation",
          title: "Keep language separate from the workflow",
          detail: "A Quasar boot module registered Vue I18n with English as the default. Components looked up keys in locale-specific message dictionaries. For example, the sales order screen used the same key to display “Stock” in English and “库存” in Chinese. When staff confirmed a language change, the app updated the active locale and rebuilt the Axios client with the matching Accept-Language header.",
          rationale: "Staff could switch languages on the same screens. Labels came from the message dictionaries, while stocktake and delivery forms kept the same validation and workflow logic.",
          image: erpLocalisationFigure,
          flow: [
            { title: "Language picker", detail: "Confirm English or Chinese", icon: "partner" },
            { title: "Vue I18n locale", detail: "Look up labels using shared translation keys", icon: "model" },
            { title: "Vue screens and Axios", detail: "Update labels and send the locale in API requests", icon: "screen" },
          ],
        },
        {
          system: "Mobile launch",
          title: "Time the handover from splash to sign-in",
          detail: "I bundled a Lottie animation with the mobile app, configured it to keep its aspect ratio at full screen and set the splash to dismiss when the animation finished.",
          rationale: "The animation could fit different phone screens without stretching, and the handover followed the animation’s end.",
          video: {
            src: "/projects/activate-erp/lottie-splash.mp4",
            poster: "/projects/activate-erp/lottie-splash.jpg",
            caption: "The original Activate ERP Lottie splash, shown at its launch timing.",
          },
          flow: [
            { title: "App opens", detail: "Load the bundled animation", icon: "shop" },
            { title: "Lottie splash", detail: "Keep the artwork in proportion", icon: "clock" },
            { title: "Sign-in screen", detail: "Take over at the animation’s end", icon: "screen" },
          ],
        },
      ],
    },
    outcome: {
      summary: "The frontend grew from stocktake and delivery screens into a browser app and published iOS and Android apps. The same Vue frontend supported receiving, inventory, picking and transfers across those devices.",
      results: [
        {
          title: "One frontend across three platforms",
          detail: "Web, iOS and Android shared one Vue and Quasar frontend, with layouts tailored to each device.",
        },
        { title: "Earlier checks on stock and delivery entries", detail: "Staff could review quantities, totals and differences before submitting." },
        { title: "Delivery evidence captured on the floor", detail: "Staff could attach a photo from the mobile app and capture location where available." },
        {
          title: "Picking progress at a glance",
          detail: "Staff could see which orders were waiting, on hold, picked or packed, and open a pick to carry on where they left off.",
        },
        {
          title: "Reusable dashboard charts",
          detail: "The same ApexCharts widget could display different warehouse measures by changing the data and labels it received.",
        },
        {
          title: "Shared screens across languages",
          detail: "Vue I18n let staff use the same forms and actions in English and Chinese. The team added Bahasa Indonesia after I left the project.",
        },
      ],
      learnings: [
        "I learnt to start with how staff do the work. A stock list that is useful at a desk can be hard to use on a phone. Sharing the calculations and workflow state let me change the layout to suit each setting.",
        "I’m proud that the frontend I started with stocktake and delivery grew into an app staff could use on the warehouse floor. Building the mobile releases taught me how much the details matter, from what happens when a device denies permission to when the first screen appears.",
      ],
    },
  },
  {
    slug: "greggs-website",
    title: "Greggs Website",
    tagline: "Making it easier to order online and safer to change account details on a site the brand team could update independently.",
    meta: [
      { label: "Role", value: "Web Developer" },
      { label: "Rollout", value: "Live" },
      { label: "Company", value: "Greggs PLC" },
    ],
    platforms: ["vue", "nuxt", "dotnet", "storyblok", "cypress", "azureDevOps"],
    hero: { image: greggsWebsite, alt: "Greggs website homepage" },
    highlights: [
      {
        title: "Campaigns & orders",
        figures: [
          { image: websiteBanner, caption: "The brand team builds homepage campaigns from Storyblok content blocks." },
          { image: websiteClickCollect, caption: "Click & Collect lets customers order online for shop collection." },
        ],
      },
      {
        title: "Allergens & gifts",
        figures: [
          { image: websiteAllergens, caption: "Customers can browse allergen and nutrition information." },
          { image: websiteGiftCards, caption: "The digital gift card journey was refined for clarity." },
        ],
      },
      {
        title: "News & tips",
        figures: [
          { image: websiteNews, caption: "News pagination restores your place when you return from an article." },
          { image: websiteHelp, caption: "A tooltip draws attention to the Gold Gift Card when it becomes available." },
        ],
      },
    ],
    overview: {
      cards: [
        { label: "Publishing", headline: "Pages editors can update", detail: "The brand team assembles campaigns from reusable Storyblok blocks." },
        { label: "Customer journeys", headline: "An easier route to checkout", detail: "Clearer choices in the basket and a way to continue as a guest." },
        { label: "Accessibility", headline: "72% to 82%", detail: "The website’s accessibility score improved during the work." },
      ],
      paragraphs: [
        "Greggs needed a site the brand team could update as campaigns changed and customers could use to order with confidence. That meant making nutrition, allergens and basket details easy to find, giving guests a way to continue to checkout, and protecting sensitive account changes.",
        "My role grew as those problems moved beyond the screen. I started with Vue components and customer journeys, then took ownership of the .NET endpoint for guest checkout and the mobile number change across the frontend and backend.",
      ],
    },
    problems: [
      {
        scope: "Publishing",
        title: "Campaigns needed to move at the brand team’s pace",
        detail: "Menu updates, promotions and editorial pages changed more often than the application. Tying those changes to a code release would slow down the brand team.",
        response: "Give editors a set of Storyblok blocks they can arrange and style themselves, with Vue components handling how each block renders.",
        image: { image: websiteBanner, caption: "The homepage uses reusable content blocks for campaigns." },
      },
      {
        scope: "Click & Collect",
        title: "Dietary information needed to be easy to find and reuse",
        detail: "Customers need to check allergens and nutrition before adding food to their basket. The same information also needs to be available elsewhere on the website.",
        response: "Use the API response in a reusable Vue component that works in Click & Collect and can be added to other pages through Storyblok.",
        image: { image: websiteAllergens, caption: "Nutrition and allergen information displayed on the Greggs website." },
      },
      {
        scope: "Digital gift cards",
        title: "The Gold Gift Card was easy to miss",
        detail: "A different gift card value could unlock the Gold Gift Card. The hint had to point to the newly available design even when the grid changed across screen sizes.",
        response: "Show a tooltip by the Gold Gift Card and adjust its horizontal and vertical position to suit the screen.",
        image: { image: websiteHelp, caption: "A tooltip calls out the newly available Gold Gift Card design." },
      },
      {
        scope: "Navigation and accessibility",
        title: "Customers could lose their place or hit a browser issue",
        detail: "Returning from a News article could mean losing your place in the list. A video plugin also caused playback to fail in Firefox.",
        response: "Restore the reader’s position in News, fix the Firefox playback issue at the plugin and improve the accessibility of text and images.",
        image: { image: websiteNews, caption: "Readers can return to the same page and position after opening an article." },
      },
      {
        scope: "Guest checkout",
        title: "A guest basket needed a way into checkout",
        detail: "An account verification step would stop a guest from continuing with a basket they’d already built.",
        response: "Give the basket a dedicated .NET route into guest checkout that does not require account verification.",
        image: { image: websiteClickCollect, caption: "Click & Collect takes customers from browsing the menu to checkout." },
      },
      {
        scope: "Account security",
        title: "Changing a mobile number needed a safe account flow",
        detail: "A mobile number is part of account recovery. The service needed to enforce the change policy, and customers only needed enough of the email address to recognise it.",
        response: "Enforce the change policy in .NET and show a masked email address in the Vue journey.",
      },
    ],
    solution: {
      intro: "The design gave editors control over page content and kept account rules in the service. On the customer side, it put information where people make a choice and let guests carry their basket into checkout without an account step.",
      steps: [
        {
          system: "Publishing with Storyblok and Nuxt",
          title: "Give the brand team control of content",
          detail: "I built and extended Vue components for grids, images, video and text, with layout and styling options editors could pick in Storyblok. Nuxt renders the chosen components and server-renders pages that need to be searchable.",
          rationale: "Editors can publish on their own schedule. Reusing the same components keeps pages consistent even when editors choose different layouts or leave fields empty.",
          image: { image: websiteBanner, caption: "A campaign on the Greggs homepage." },
        },
        {
          system: "Click & Collect API and Storyblok",
          title: "Build one component for nutrition and allergens",
          detail: "I used nutrition and allergen data from the API to build a reusable Vue component for Click & Collect. The same component can be used across the website, including on pages editors assemble in Storyblok.",
          rationale: "Customers see the information in a consistent format, and editors can add it to a page without maintaining a separate copy of the API data.",
          image: { image: websiteAllergens, caption: "Customers can check nutrition and allergens before placing an order." },
        },
        {
          system: "Digital gift card purchase",
          title: "Keep the Gold Gift Card tooltip beside the design",
          detail: "I added a tooltip when the Gold Gift Card unlocked. I calculated its X and Y position relative to the card and adjusted it for different screen sizes so it stayed near the design it was explaining.",
          rationale: "Customers can see what their choice unlocked, even when the gift card grid has a different layout on their screen.",
          image: { image: websiteHelp, caption: "The tooltip sits alongside the Gold Gift Card in the gift card picker." },
        },
        {
          system: "Navigation, accessibility and browser fixes",
          title: "Fix the details that interrupt a journey",
          detail: "I made News restore the page and scroll position when readers returned from an article, fixed video playback caused by a plugin issue in Firefox, and worked on text and image accessibility. The project uses Vitest and Cypress to check logic and customer journeys.",
          rationale: "Pagination keeps the list manageable, while restoring the page and scroll position makes the browser’s Back action useful.",
        },
        {
          system: "Guest checkout in Nuxt and .NET",
          title: "Give the guest basket its own checkout route",
          detail: "I built a .NET endpoint that lets the basket held in Pinia progress into checkout without requiring the customer to sign in or verify an account.",
          rationale: "The guest path removes an account step while keeping the account change policy separate.",
          image: { image: websiteClickCollect, caption: "The Click & Collect journey starts on the website." },
        },
        {
          system: "Accounts in Vue and .NET",
          title: "Build a secure mobile number change",
          detail: "I built the Vue journey and the .NET API endpoints. The service validates requests against the account change policy. I added logic to show a masked email address so customers can still recognise it.",
          rationale: "The account service can enforce the same policy for every request. Masking the email gives customers enough information to recognise the address without displaying it in full.",
        },
        {
          system: "Forms in Zendesk and Power Automate",
          title: "Send forms into the teams’ existing workflows",
          detail: "I integrated Zendesk for customer enquiries and built a dynamic Greggs Foundation form that passes submissions into Power Automate.",
          rationale: "Support and Foundation colleagues can receive and follow up on submissions in the tools they already use.",
        },
      ],
    },
    outcome: {
      summary: "The brand team gained reusable blocks for publishing independently. Customers could continue their basket as a guest or change their mobile number through a secure account flow. The accessibility score rose from 72% to 82%.",
      results: [
        { title: "72% to 82% accessibility score", detail: "I contributed to the accessibility improvements across the website." },
        {
          title: "Checkout without signing in",
          detail: "The guest endpoint lets customers continue with their basket without verifying an account.",
        },
        { title: "A safer account update", detail: "The .NET service enforces the mobile number change policy, and the journey displays a masked email address." },
        {
          title: "Easier return to News",
          detail: "Readers can come back from an article and pick up where they left off.",
        },
      ],
      learnings: [
        "As I took on backend work, I learnt to separate the information a person needs on screen from the rules a service must enforce. In guest checkout the useful change was removing an account step. In the mobile number journey it was making the account policy reliable and the next step clear.",
        "The same attention to context helped on the frontend. A gift card hint is useful at the moment a design unlocks, and the Back button is useful when it takes readers to the exact place they left.",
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
      {
        title: "Welcome & access",
        figures: [
          { image: kioskSplash, caption: "The attract screen invites customers to start an order." },
          { image: kioskAccessibleMenu, caption: "Accessibility mode brings controls within reach." },
        ],
      },
      {
        title: "Menu & choices",
        figures: [
          { image: kioskCustomisation, caption: "Customers customise items and build meal deals." },
          { image: kioskNutrition, caption: "Customers can check allergen and nutrition details." },
        ],
      },
      {
        title: "Basket & pickup",
        figures: [
          { image: kioskBasket, caption: "The basket keeps items and the running total clear." },
          { image: kioskOrderNumber, caption: "The order number gives customers a clear collection handoff." },
        ],
      },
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
        },
        {
          title: "One in-store order model",
          detail: "Kiosk, POS and drive-through share the Flutter package published through OnePub.",
        },
        {
          title: "A complete self-service journey",
          detail: "Customers could browse, customise, check dietary details, pay and collect by order number.",
        },
        {
          title: "Live in 7 shops",
          detail: "The kiosk is running in seven Greggs shops.",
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
        title: "Preparing",
        figures: [{
          image: ordersPreparing,
          caption: "Orders from Click + Collect and delivery partners, grouped by what the kitchen needs to prepare next.",
        }],
      },
      { title: "Ready", figures: [{ image: readyToCollect, caption: "Ready orders stay visible for the customer or delivery driver." }] },
      { title: "Completed", figures: [{ image: completedOrders, caption: "Completed orders from the different channels in one place." }] },
      { title: "Availability", figures: [{ image: menuManagement, caption: "Staff can manage item availability from the same system." }] },
      { title: "Empty state", figures: [{ image: emptyState, caption: "A clear empty state makes it obvious when no orders are waiting." }] },
    ],
    overview: {
      paragraphs: [
        "Greggs needed one screen for orders from shop and delivery channels. The kitchen app and a separate Just Eat pad handled different orders, while POS till orders were only visible at the till. Colleagues had to switch screens and go back and forth between the till and the kitchen. Some orders were also lost when the shop’s internet dropped.",
        "I led the backend and infrastructure design with the team, drawing on shop feedback, incident learnings, documentation and courses. I designed partner services around one Greggs order model, with NATS JetStream replay, outbox retries for failed publishes and shop-local processing.",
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
        "I designed each partner service to publish orders directly to NATS JetStream, with an outbox to retry failed publishes. Shops receive orders and send status updates over one connection. Azure Service Bus handles finance reporting separately.",
      steps: [
        {
          system: "Partner integrations on Azure",
          title: "Give each partner its own service",
          detail:
            "Each delivery partner has its own service for orders, menus, availability, finance and shop setup.",
          rationale:
            "A failure in one partner service leaves the other integrations running.",
        },
        {
          system: "Order contract for cloud and shop edge",
          title: "Give every channel the same order shape",
          detail:
            "Kiosk, Drive Thru, POS till, Click + Collect and delivery use the same Greggs order model.",
          rationale:
            "Cloud and shop services use the shared .NET model, so the kitchen can handle orders from every channel in one workflow.",
        },
        {
          system: "NATS JetStream hub on Azure",
          title: "Publish directly to the shop’s subject",
          detail:
            "Each partner service publishes orders directly to cloud NATS JetStream on the destination shop’s subject.",
          rationale:
            "JetStream retains the order so the shop can pull it after reconnecting.",
        },
        {
          system: "Failed NATS publishes",
          title: "Use the outbox when publishing fails",
          detail:
            "If the service can’t publish to NATS, it records the event in its Cosmos DB outbox.",
          rationale:
            "A worker retries with jittered backoff, spacing out attempts until NATS is available again.",
        },
        {
          system: "NATS JetStream at the shop edge",
          title: "Orders in and status updates out",
          detail:
            "One TLS connection per shop carries independent streams in both directions. KMS Trading pulls the shop’s orders locally. Ready and completed events leave the shop buffer for cloud NATS, where the relevant partner service pulls its own subject.",
          rationale:
            "During an outage, orders wait in cloud JetStream and updates wait in the shop buffer. If the partner is unavailable, its service asks JetStream to redeliver the update.",
        },
        {
          system: "Order state and preparation in the shop",
          title: "Save the order locally and update the kitchen screen",
          detail:
            "KMS Trading saves order state in local NATS KV for three days and pushes updates to the kitchen screen over WebSocket.",
          rationale:
            "A reconnecting screen reads the latest state from KV. Scheduled orders stay visible, with timers helping colleagues prioritise preparation.",
          image: {
            image: ordersPreparing,
            caption:
              "The kitchen board groups Click + Collect and delivery orders by what needs preparing next.",
          },
        },
        {
          system: "Finance reporting on Azure",
          title: "Run finance reporting on Azure Service Bus",
          detail:
            "The Uber Eats, Just Eat and Deliveroo services each publish their own finance events to Azure Service Bus. Downstream reporting still uses the existing message contract.",
          rationale:
            "Failed finance jobs can retry. Jobs that exhaust their retry attempts go to the dead-letter queue for review and replay.",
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
            "Retries let menu imports resume after partner errors, so shops can catch up on missed updates.",
        },
        {
          title: "Faster order lookups with less database load",
          detail: "Indexes avoid full scans for common lookups, and sharding spreads the load across partitions.",
        },
      ],
      learnings: [
        "Working through outages with the team helped me design for recovery, data growth and resource use from the start. At the shop edge, an overnight sidecar refresh also reduced network traffic by letting the kitchen screen reuse local article data.",
      ],
    },
  },
  {
    slug: "katie-jayne",
    title: "Katie Jayne",
    tagline: "A glassware storefront and the project where I learned React.",
    meta: [
      { label: "My role", value: "Frontend Developer" },
      { label: "Delivered", value: "Responsive web storefront" },
      { label: "Published on", value: "Vercel" },
    ],
    platforms: ["react", "nextjs", "redux"],
    hero: { image: katieJayne, alt: "Katie Jayne glassware storefront homepage" },
    highlights: [
      { title: "Catalogue", figures: [{ image: katieCatalogue, caption: "The shop brings collection highlights and the product grid into one page." }] },
      { title: "Product detail", figures: [{ image: katieProduct, caption: "The product page includes an image gallery, favourites and quantity controls." }] },
      { title: "Shopping bag", figures: [{ image: katieBasket, caption: "The shopping bag shows editable quantities alongside the order summary." }] },
    ],
    overview: {
      cards: [
        { label: "Catalogue", headline: "One page per product", detail: "Product cards and detail pages read from the same typed catalogue." },
        { label: "Shopping bag", headline: "Shared shopping state", detail: "Basket and favourite selections stay available as shoppers move between pages." },
        { label: "Newsletter", headline: "One signup flow", detail: "The popup and footer forms reuse the same Mailchimp integration." },
      ],
      paragraphs: [
        "I chose a glassware storefront for my first React project because it gave me a reason to learn how components, routes and state work together. I built it with Next.js and TypeScript.",
        "I’m proud of taking it from my first React components to a live site. The decisions that taught me most came up in ordinary interactions, like keeping a selected product image local to the page while making the basket available in the header, shopping bag and order summary.",
      ],
    },
    problems: [
      {
        scope: "Catalogue and routing",
        title: "Each product needed its own page",
        detail: "The shop grid and product detail screens needed the same product codes, prices and imagery.",
        response: "I defined one typed catalogue and used each product code as a Next.js route parameter. The same product detail component looked up the right record and rendered its gallery and details.",
        image: { image: katieCatalogue, caption: "Catalogue cards lead to a detail page for each product code." },
      },
      {
        scope: "Basket and favourites",
        title: "Shopping choices had to survive navigation",
        detail: "Customers could add items from a product page, check the basket from the header and review the same items on the shopping bag page.",
        response: "I put the basket and favourites in Redux Toolkit slices and persisted them to localStorage. Components could read the same state and dispatch add, update or remove actions.",
        image: { image: katieBasket, caption: "The bag lists the saved items and calculates the current subtotal." },
      },
      {
        scope: "Responsive product detail",
        title: "The gallery needed to work with a mouse and on a phone",
        detail: "Larger screens gave shoppers room to look closely at the glassware. On smaller screens, the selected photo and purchase controls needed to fit without the desktop layout.",
        response: "I used Tailwind breakpoints to change the gallery layout and kept the selected thumbnail in React state. The desktop zoom followed the pointer within the image.",
        image: { image: katieProduct, caption: "Thumbnails, image detail and purchase controls share the product page." },
      },
      {
        scope: "Newsletter signup",
        title: "Signup feedback had to follow the request",
        detail: "Both the newsletter popup and the footer form needed to tell visitors whether their email was being submitted, accepted or rejected.",
        response: "I shared a React hook between the forms and sent their requests through a Next.js API endpoint that forwarded them to Mailchimp.",
      },
    ],
    solution: {
      intro: "I organised the storefront around typed product data and reusable React components. Local state handled individual interactions, such as choosing an image or quantity. Redux Toolkit held the shopping state that needed to travel across pages.",
      steps: [
        {
          system: "Catalogue and product routes",
          title: "Use one catalogue for browsing and product detail",
          detail: "I kept product codes, prices, thumbnails and details in a typed TypeScript catalogue. The shop rendered a responsive grid from that data and linked each product code to a dynamic Next.js App Router page. The detail component read the route parameter and used it to find the matching product. Filter and sort controls had their own Redux state, and the product grid displayed the local catalogue.",
          rationale: "Adding another product meant adding a catalogue record. The grid and detail screen reused the same components.",
          image: { image: katieCatalogue, caption: "The catalogue displays product cards from the local TypeScript data." },
          flow: [
            { title: "TypeScript catalogue", detail: "Product codes, prices and images", icon: "database" },
            { title: "Next.js product route", detail: "Read the code from the URL", icon: "service" },
            { title: "React product page", detail: "Render the matching catalogue record", icon: "screen" },
          ],
        },
        {
          system: "Product gallery and quantity",
          title: "Keep product interactions local to the page",
          detail: "I stored the selected image in component state and used a React reducer for increment, decrement and quantity restoration. The displayed price updated from unit price and quantity. For desktop zoom, I turned the pointer’s position inside the image into percentage coordinates and used them to pan the enlarged image. Tailwind breakpoints switched the layout on phones.",
          rationale: "Image selection, zoom and quantity could change independently while the purchase controls stayed close to the product.",
          image: { image: katieProduct, caption: "The same product record supplies the gallery, price and cart controls." },
          flow: [
            { title: "Product detail", detail: "Choose an image or change quantity", icon: "screen" },
            { title: "Component state and reducer", detail: "Track the active image and quantity", icon: "model" },
            { title: "Add to cart", detail: "Send the chosen quantity to the shared basket", icon: "service" },
          ],
        },
        {
          system: "Basket and favourites",
          title: "Share shopping choices across pages",
          detail: "I mounted a Redux provider in the root layout and used Redux Toolkit slices for the basket and favourites. Basket actions upserted items by product ID, and localStorage let the browser restore the selections after a reload. I derived the order subtotal with a selector that summed each line’s price multiplied by quantity. The header, basket and order summary all read from the store.",
          rationale: "A quantity change in the shopping bag updated the subtotal from the same state the rest of the storefront used.",
          image: { image: katieBasket, caption: "Both the shopping bag and the order summary reflect the current quantities." },
          flow: [
            { title: "Product controls", detail: "Dispatch basket or favourite actions", icon: "screen" },
            { title: "Redux Toolkit", detail: "Update shared state and persist it in the browser", icon: "database" },
            { title: "Shopping bag", detail: "Read quantities and calculate the subtotal", icon: "model" },
          ],
        },
        {
          system: "Mailchimp signup",
          title: "Reuse the same subscription flow in two places",
          detail: "I wrote a React hook that submitted the popup and footer forms to a Next.js API endpoint and exposed sending, success and error states. The endpoint converted the request to form-encoded data for Mailchimp and returned a response the hook could display.",
          rationale: "The popup and footer could share submission logic while keeping their own layout.",
          flow: [
            { title: "Popup or footer form", detail: "Collect the email address", icon: "screen" },
            { title: "React hook", detail: "Submit the request and track its state", icon: "model" },
            { title: "Next.js API endpoint", detail: "Forward the signup to Mailchimp", icon: "service" },
          ],
        },
        {
          system: "Component testing",
          title: "Test what happens when shoppers use a control",
          detail: "I wrote Jest and React Testing Library tests for the checkbox, favourite and add-to-cart components. The tests rendered the controls, simulated clicks and checked the results, including the accessible checked state, the Redux actions and the callback that opens the shopping bag.",
          rationale: "Testing the interaction gave me a way to check the behaviour when I refactored a component.",
          flow: [
            { title: "Render the control", detail: "Provide props or a test Redux store", icon: "screen" },
            { title: "Simulate a click", detail: "Exercise the shopper’s interaction", icon: "partner" },
            { title: "Check the result", detail: "Assert UI state, dispatched actions or callbacks", icon: "model" },
          ],
        },
      ],
    },
    outcome: {
      summary: "The published storefront takes shoppers from the catalogue to product detail and a shopping bag with an order summary. The newsletter signup runs through a separate API endpoint.",
      results: [
        { title: "One catalogue for the whole shop", detail: "The product grid and dynamic detail routes read from the same typed product data." },
        { title: "A basket that survives a reload", detail: "The store restores saved items in the browser and derives the subtotal from their current quantities." },
        { title: "Tests for key shopping controls", detail: "Jest and React Testing Library cover checkboxes, favourites and add-to-cart behaviour." },
      ],
      learnings: [
        "I learned to decide where state belonged by asking which parts of the site needed it. A thumbnail selection belonged on the product page. The basket and favourites needed to stay available as shoppers moved around the site.",
      ],
    },
  },
  {
    slug: "iphone-clone",
    title: "iPhone Clone",
    tagline: "A product-page study in interactive 3D and scroll-driven motion.",
    meta: [
      { label: "My role", value: "Frontend Developer" },
      { label: "Project", value: "Independent learning project" },
      { label: "Delivered", value: "Interactive web prototype" },
    ],
    platforms: ["reactMotion", "three"],
    assetCredit: {
      label: "iPhone 16 Pro Max GLB model by MajdyModels",
      href: "https://sketchfab.com/3d-models/iphone-16-pro-max-41a071ae12794b668502f58d1e0fd1a3",
      license: "CC BY 4.0",
      licenseHref: "https://creativecommons.org/licenses/by/4.0/",
    },
    hero: { image: iphoneClone, alt: "Preview of the iPhone product-page study" },
    highlights: [
      { title: "3D viewer", figures: [{ image: iphoneViewer, caption: "The 3D viewer places the model, finish options and size selector in one scene." }] },
      { title: "Size & finish", figures: [{ image: iphoneVariants, caption: "The same model appears in a darker finish and the larger size view." }] },
    ],
    overview: {
      cards: [
        { label: "The challenge", headline: "A phone you can inspect", detail: "I wanted visitors to rotate the handset and switch sizes and finishes in the page." },
        { label: "The approach", headline: "One model, two views", detail: "A shared WebGL canvas renders two scaled views of the same GLB asset." },
        { label: "The focus", headline: "Motion with a purpose", detail: "Scroll, user input and video playback each drive the moments they control." },
      ],
      paragraphs: [
        "I used Apple’s iPhone product page as a reference for a self-directed frontend project. I wanted to understand what made the experience feel polished, especially how it moves from an editorial introduction to a phone you can inspect yourself. This was where I learned to work with 3D models, lighting and materials in the browser.",
        "I was proud of how close I got to the pacing and feel of the reference. Getting there meant experimenting with camera placement, how metallic finishes catch the light, and when a sequence should follow the scroll position or the video’s own clock.",
      ],
    },
    problems: [
      {
        scope: "3D presentation",
        title: "The phone needed to read clearly from different angles",
        detail: "A static product image already has its lighting baked in. An interactive model has to show the shape and finish as the viewer turns it.",
        response: "I brought a credited GLB model into React Three Fiber and built a scene around it. I used environment lights to shape reflections and spotlights to bring out the body and camera area.",
        image: { image: iphoneViewer, caption: "Lighting and camera placement give the model a consistent starting view." },
      },
      {
        scope: "Size and finish controls",
        title: "Changing variants had to feel like part of the viewer",
        detail: "Visitors could rotate the phone, then switch to another size or finish. Each control needed to work with the live scene.",
        response: "I rendered two scales of the same model in a shared canvas. React state selected the finish, and a GSAP timeline coordinated the size transition with the 3D group’s rotation.",
        image: { image: iphoneVariants, caption: "The size and finish controls update the viewer around the same model geometry." },
      },
      {
        scope: "Scroll and media",
        title: "Scrolling and playback needed different timing",
        detail: "The camera feature follows the reader’s scroll, while the highlight carousel has to stay in sync with the clip that is playing.",
        response: "I used ScrollTrigger to drive the pinned camera sequence. For the carousel, I used video events to advance slides and read playback time to update the progress indicator.",
      },
    ],
    solution: {
      intro: "I kept the page sections and controls in React, rendered the phone in Three.js through React Three Fiber, and used GSAP to coordinate the DOM, the 3D scene and video playback.",
      steps: [
        {
          system: "3D model and lighting",
          title: "Turn a GLB asset into an interactive scene",
          detail: "I started with MajdyModels’ iPhone 16 Pro Max GLB. The gltfjsx-generated component exposed the model’s meshes and materials, and Drei’s useGLTF loader supplied them to the React Three Fiber scene. I set up a perspective camera, environment reflections using Drei Lightformers, and spotlights around the model. React Suspense displayed a loading indicator while the model was loading.",
          rationale: "I could work on the camera and lighting in the viewer while keeping the model’s geometry and materials available as separate parts.",
          image: { image: iphoneViewer, caption: "The viewer renders the imported model with scene lighting and rotation controls." },
          flow: [
            { title: "GLB asset", detail: "Load the model’s meshes and materials", icon: "database" },
            { title: "React Three Fiber scene", detail: "Set camera, environment and lighting", icon: "model" },
            { title: "WebGL viewer", detail: "Render the lit model and handle rotation", icon: "screen" },
          ],
        },
        {
          system: "Finish and size transitions",
          title: "Update the materials and move between model views",
          detail: "I configured two Drei views inside one canvas and gave each view its own camera controls and model scale. OrbitControls let visitors rotate the phone while keeping the framing fixed. Finish selection changed the colour of selected Three.js materials on the existing geometry. For size changes, GSAP moved the view containers in parallel and tweened the outgoing model group’s Y rotation using the angle recorded by OrbitControls.",
          rationale: "Both sizes and multiple finishes could reuse one asset while giving the visitor direct control of how they inspected it.",
          image: { image: iphoneVariants, caption: "The larger view with the black finish selected." },
          flow: [
            { title: "Finish or size input", detail: "Update the selected variant in React", icon: "partner" },
            { title: "Materials and timeline", detail: "Recolour meshes or animate the two views", icon: "model" },
            { title: "Shared canvas", detail: "Show the chosen size and finish", icon: "screen" },
          ],
        },
        {
          system: "Scroll-driven motion",
          title: "Pin the camera sequence and tie it to scroll",
          detail: "I built a GSAP timeline with ScrollTrigger to pin the camera section while scroll progress drove the animation. The overlay and headline fade together, the close-up pulls back to reveal the phone frame, and the supporting content moves into view. I scoped the timeline with a GSAP context and reverted it when the React component unmounted.",
          rationale: "One timeline kept the fade, scale and text reveal in sequence, and scrubbing let visitors control the pace of the transition.",
          flow: [
            { title: "Scroll position", detail: "Enter and pin the camera section", icon: "partner" },
            { title: "ScrollTrigger timeline", detail: "Fade the overlay and scale back the frame", icon: "clock" },
            { title: "Feature content", detail: "Reveal the supporting information", icon: "screen" },
          ],
        },
        {
          system: "Video carousel",
          title: "Let playback drive the carousel",
          detail: "React state tracked the active clip and its play, pause and replay states. I kept refs to the video elements and progress indicators. An ended event advanced to the next clip, and GSAP moved the slide and faded its caption. A GSAP ticker read the active video’s currentTime against the configured clip duration to update the progress bar.",
          rationale: "Using the video’s playback position let the indicator reflect where the clip actually was, including after a pause.",
          flow: [
            { title: "Video element", detail: "Provide playback time and ended events", icon: "stream" },
            { title: "React state and GSAP", detail: "Select the active clip and animate the transition", icon: "model" },
            { title: "Carousel controls", detail: "Show progress, pause or replay", icon: "screen" },
          ],
        },
      ],
    },
    outcome: {
      summary: "I built a browser prototype with a rotatable phone, two size views, selectable finishes and a sequence of scroll and video interactions. It gave me hands-on practice making a 3D scene feel like part of a React page.",
      results: [
        { title: "Live inspection of the handset", detail: "Visitors can rotate the phone and change its size or finish in the WebGL viewer." },
        { title: "Scroll-controlled storytelling", detail: "The camera sequence ties a pinned zoom and text reveal to the reader’s position." },
        { title: "Playback-aware progress", detail: "The carousel advances when a clip ends and shows progress from the video’s current time." },
      ],
      learnings: [
        "I taught myself how to stage motion by breaking each sequence into distinct moments and adjusting where it started, how long it held and what it revealed next.",
        "Working with a real model taught me how camera framing, reflections and material choices affect what a visitor can see as they rotate an object.",
      ],
    },
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);
