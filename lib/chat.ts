import { profile } from "@/lib/profile";

export type ChatAction = {
  label: string;
  href: string;
  primary?: boolean;
  newTab?: boolean;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  actions?: readonly ChatAction[];
};

export const faqs: readonly Faq[] = [
  {
    id: "what",
    question: "What do you do?",
    answer:
      "I'm a Senior Software Developer with 7+ years delivering event-driven, production systems at scale: .NET microservices on Azure, real-time data pipelines and the front ends on top of them.",
  },
  {
    id: "architecture",
    question: "What architecture do you work with?",
    answer:
      "Event-driven and cloud-to-edge. At Greggs I swapped fire-and-forget messaging for persistent data streaming and polling for WebSocket push, with sidecars on Kubernetes in-shop. Missing orders dropped by up to 98%.",
  },
  {
    id: "stack",
    question: "What's your tech stack?",
    answer:
      "C# and .NET on Azure, Kafka and NATS, Docker and Kubernetes on the back end. Vue.js, React and Next.js, Flutter and TypeScript on the front.",
  },
  {
    id: "built",
    question: "What have you built?",
    answer:
      "The Greggs Kiosk and Kitchen Management System, features on greggs.co.uk, the Activate ERP app on the App Store and Google Play, and a few personal projects. They're all under Selected Work above.",
  },
  {
    id: "where",
    question: "Where have you worked?",
    answer:
      "Greggs PLC since 2024, Vi8e Interactive in Singapore from 2021 to 2022, and Universitas Sumatera Utara from 2016 to 2020.",
  },
  {
    id: "cv",
    question: "Can I see your CV?",
    answer:
      "Of course. It's a one-pager covering my roles, projects and stack.",
    actions: [
      {
        label: "View CV ↗",
        href: "/cv/CV_Aulia_Zulkarneidi.pdf",
        primary: true,
        newTab: true,
      },
    ],
  },
  {
    id: "contact",
    question: "How can I reach you?",
    answer: "The best way is to message me. Pick whichever suits you.",
    actions: [
      { label: "Work with me", href: profile.contactHref, primary: true },
      { label: "LinkedIn ↗", href: profile.linkedInUrl },
    ],
  },
];
