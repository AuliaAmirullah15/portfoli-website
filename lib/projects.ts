import type { StaticImageData } from "next/image";
import activateErpLogo from "@/assets/images/logos/activate-erp.png";
import appleLogo from "@/assets/images/logos/apple.svg";
import greggsLogo from "@/assets/images/logos/greggs.png";
import katieJayneLogo from "@/assets/images/logos/katie-jayne.svg";
import activateErp from "@/assets/images/projects/activate-erp.png";
import greggsKiosk from "@/assets/images/projects/greggs-kiosk.jpg";
import greggsWebsite from "@/assets/images/projects/greggs-website.png";
import iphoneClone from "@/assets/images/projects/iphone-clone.png";
import katieJayne from "@/assets/images/projects/katie-jayne.png";
import kitchenManagementSystem from "@/assets/images/projects/kitchen-management-system.png";

export type Project = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  logo?: StaticImageData;
  /** Single-colour black logo that must be inverted on dark backgrounds. */
  monochromeLogo?: boolean;
  kind: "App" | "Web";
  status: "Live";
  url?: string;
  /** Has a page at /work/[id]. */
  caseStudy?: boolean;
};

export const projects: Project[] = [
  {
    id: "kitchen-management-system",
    title: "Kitchen Management System",
    description:
      "A unified kitchen management system on Linux and Kubernetes across Greggs stores, replacing separate screens and architectures per channel so new channels onboard easily and it scales. I re-architected the backend across cloud and edge: persistent streaming, the outbox pattern, Service Bus and dead-letter queues cut missing orders by up to 98% and absorb poor shop internet and outages from partners like Uber Eats, Just Eat and Deliveroo. Services are secured with HMAC and server policies, and WebSocket push improves reliability while reducing in-store bandwidth.",
    image: kitchenManagementSystem,
    logo: greggsLogo,
    kind: "App",
    status: "Live",
    caseStudy: true,
  },
  {
    id: "greggs-kiosk",
    title: "Greggs Kiosk",
    description:
      "Customer-facing self-service kiosk on Linux, with shared order, loyalty and promotion packages adopted by POS and drive-through. I helped shape the early prototype and introduced NATS request/reply writes with JetStream-backed KV reads.",
    image: greggsKiosk,
    logo: greggsLogo,
    kind: "App",
    status: "Live",
    caseStudy: true,
  },
  {
    id: "greggs-website",
    title: "Greggs Website",
    description:
      "Full-stack development on greggs.co.uk ranging from Click & Collect, gift cards, account management, checkout and CMS-driven contents. I also led the implementation of secure mobile number change in .NET, Zendesk integration, and accessibility improvements raising the score from 72% to 82%.",
    image: greggsWebsite,
    logo: greggsLogo,
    kind: "Web",
    status: "Live",
    url: "https://www.greggs.co.uk/",
    caseStudy: true,
  },
  {
    id: "activate-erp",
    title: "Activate ERP",
    description:
      "Mobile-first Enterprise Resource Planning system for retail and distribution ranging from goods receiving, stocktaking, inventory, picking, and transfers. I architected and built the frontend layer from scratch with a single codebase targeting both App Store and Google Play which has features such as biometric auth, camera for photo upload, geolocation as a verification, and secure storage.",
    image: activateErp,
    logo: activateErpLogo,
    kind: "App",
    status: "Live",
    url: "https://apps.apple.com/sg/app/activate-erp/id1601575070",
  },
  {
    id: "katie-jayne",
    title: "Katie Jayne",
    description:
      "Production-quality e-commerce storefront for a premium glassware brand. I built it with React, Next.js, and TypeScript which has features such as product catalogues, cart, checkout, Redux state management, Mailchimp integration, and Playwright end-to-end tests.",
    image: katieJayne,
    logo: katieJayneLogo,
    kind: "Web",
    status: "Live",
    url: "https://katie-jayne.vercel.app/",
  },
  {
    id: "iphone-clone",
    title: "iPhone Clone",
    description:
      "Interactive clone of Apple's iPhone product page, built to master 3D rendering and scroll-driven animation. It has real-time device rotation with Three.js, fluid reveals with GSAP, and storytelling-led UI architecture.",
    image: iphoneClone,
    logo: appleLogo,
    monochromeLogo: true,
    kind: "Web",
    status: "Live",
    url: "https://apple16-clone.vercel.app/",
  },
];
