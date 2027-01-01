import Image from "next/image";
import azure from "@/assets/images/logos/platforms/azure.svg";
import azureDevOps from "@/assets/images/logos/platforms/azuredevops.svg";
import cordova from "@/assets/images/logos/platforms/cordova.svg";
import cypress from "@/assets/images/logos/platforms/cypressio.svg";
import dotnet from "@/assets/images/logos/platforms/dotnetcore.svg";
import flutter from "@/assets/images/logos/platforms/flutter.svg";
import kubernetes from "@/assets/images/logos/platforms/kubernetes.svg";
import linux from "@/assets/images/logos/platforms/linux.svg";
import mongo from "@/assets/images/logos/platforms/mongodb.svg";
import nats from "@/assets/images/logos/platforms/nats.svg";
import nextjs from "@/assets/images/logos/platforms/nextjs.svg";
import nuxt from "@/assets/images/logos/platforms/nuxtjs.svg";
import quasar from "@/assets/images/logos/platforms/quasar.svg";
import react from "@/assets/images/logos/platforms/react.svg";
import redux from "@/assets/images/logos/platforms/redux.svg";
import storyblok from "@/assets/images/logos/platforms/storyblok.svg";
import terraform from "@/assets/images/logos/platforms/terraform.svg";
import three from "@/assets/images/logos/platforms/threejs.svg";
import ubuntu from "@/assets/images/logos/platforms/ubuntu.svg";
import vue from "@/assets/images/logos/platforms/vuejs.svg";

const platforms = {
  flutter: { name: "Flutter and Dart", role: "Power the app screens", icon: flutter },
  dotnet: { name: ".NET and C#", role: "Power the backend services", icon: dotnet },
  ubuntu: { name: "Ubuntu Core", role: "Runs the kiosk hardware", icon: ubuntu },
  linux: { name: "Linux", role: "Runs the shop hardware", icon: linux },
  kubernetes: { name: "Kubernetes", role: "Manages running services", icon: kubernetes },
  nats: { name: "NATS and JetStream", role: "Moves orders between systems", icon: nats },
  azure: { name: "Microsoft Azure", role: "Hosts cloud services and Service Bus", icon: azure },
  cosmos: { name: "Azure Cosmos DB for MongoDB", role: "Stores orders and updates awaiting delivery", icon: mongo },
  azureDevOps: { name: "Azure DevOps", role: "Builds and publishes kiosk updates", icon: azureDevOps },
  terraform: { name: "Terraform", role: "Sets up and updates infrastructure", icon: terraform },
  vue: { name: "Vue and TypeScript", role: "Power the website’s interactive screens", icon: vue },
  vueErp: { name: "Vue 2 and Vue 3", role: "Keep forms and calculations in sync", icon: vue },
  quasar: { name: "Quasar", role: "Adapts shared screens to different devices", icon: quasar },
  cordova: { name: "Apache Cordova", role: "Connects the mobile app to device features", icon: cordova },
  nuxt: { name: "Nuxt", role: "Renders pages for the web", icon: nuxt },
  storyblok: { name: "Storyblok", role: "Lets editors publish content", icon: storyblok },
  cypress: { name: "Cypress", role: "Tests customer journeys in a browser", icon: cypress },
  react: { name: "React and TypeScript", role: "Build typed, reusable storefront components", icon: react },
  nextjs: { name: "Next.js", role: "Routes catalogue pages and handles newsletter requests", icon: nextjs },
  redux: { name: "Redux Toolkit", role: "Keeps the basket and favourites in sync across screens", icon: redux },
  reactMotion: { name: "React and GSAP", role: "Connect component state to scroll and animation timelines", icon: react },
  three: { name: "Three.js and React Three Fiber", role: "Render and control the 3D viewer in WebGL", icon: three },
};

export type PlatformId = keyof typeof platforms;

export function CaseStudyPlatforms({ ids }: { ids: PlatformId[] }) {
  return (
    <div role="group" aria-label="Technology used">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
        Technology used
      </p>
      <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {ids.map((id) => {
          const { name, role, icon } = platforms[id];
          return (
            <li key={id} className="flex min-w-0 items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-100">
                <Image src={icon} alt="" width={23} height={23} className="size-[23px] object-contain" />
              </span>
              <div>
                <p className="text-sm font-semibold">{name}</p>
                <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{role}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
