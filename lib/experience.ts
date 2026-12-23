import type { StaticImageData } from "next/image";
import greggsLogo from "@/assets/images/logos/greggs.png";
import usuLogo from "@/assets/images/logos/usu.png";
import vi8eLogo from "@/assets/images/logos/vi8e-wordmark.png";

export type Role = {
  title: string;
  period: string;
  description: string;
};

export type Company = {
  name: string;
  logo: StaticImageData;
  roles: Role[];
};

// Most recent first; roles within a company are listed newest to oldest.
export const experience: Company[] = [
  {
    name: "Greggs PLC",
    logo: greggsLogo,
    roles: [
      {
        title: "Senior Software Developer",
        period: "Dec 2025 – Present",
        description:
          "Lead architecture and delivery across Greggs' digital ordering estate: cloud-to-edge data streaming for the Kiosk, Kitchen Management System and delivery partners (Uber Eats, Just Eat, Deliveroo, Click & Collect), .NET microservices on Azure, an ONNX recommendation service for kiosk add-ons, and the Azure infrastructure behind production.",
      },
      {
        title: "Web Developer",
        period: "Jan 2024 – Nov 2025",
        description:
          "Full-stack development across the Kiosk, Kitchen Management System and Greggs websites, from .NET microservices on Azure to Vue.js and Flutter frontends. Introduced feature flagging and A/B testing, built secure guest checkout and mobile update flows that cut support queries by 85%, and raised website accessibility from 72% to 82%.",
      },
    ],
  },
  {
    name: "Vi8e Interactive Pte Ltd",
    logo: vi8eLogo,
    roles: [
      {
        title: "Web Developer",
        period: "Nov 2021 – Nov 2022",
        description:
          "Built and shipped a cross-platform ERP app to the App Store and Google Play in Singapore, with biometric authentication, geolocation verification, camera and i18n, integrating third-party APIs across the full product lifecycle.",
      },
      {
        title: "Frontend Developer",
        period: "Apr 2021 – Oct 2021",
        description:
          "Frontend development for ERP tooling and e-commerce: a Vue.js and Quasar ERP with dashboards and Cordova mobile deployment, plus a custom theme for the Cold Storage website.",
      },
    ],
  },
  {
    name: "Universitas Sumatera Utara",
    logo: usuLogo,
    roles: [
      {
        title: "Full Stack Developer",
        period: "Jan 2017 – Apr 2020",
        description:
          "Built the university's thesis management, research publication and finance allocation portals in PHP and MySQL, working with cross-functional teams from requirements through to system design.",
      },
      {
        title: "Data Science Instructor Assistant",
        period: "Sep 2019 – Dec 2019",
        description:
          "Assisted teaching Python, NumPy, Spark and natural language processing in the Digital Talent Scholarship Program run by Indonesia's Ministry of Communication and Information.",
      },
      {
        title: "Laboratory Assistant",
        period: "Mar 2016 – Feb 2017",
        description:
          "Taught second-year students web application development with PHP, CodeIgniter and MySQL, and relational database management.",
      },
    ],
  },
];
