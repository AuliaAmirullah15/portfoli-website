import type { Metadata } from "next";
import { Figtree, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/footer";
import { ProjectPageTransition } from "@/components/project-page-transition";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aulia Zulkarneidi | Software Engineer",
  description:
    "Senior Software Developer specialising in event-driven systems, .NET microservices on Azure and full-stack engineering.",
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${figtree.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <div className="page-transition-surface page-entry-fade" aria-hidden="true" />
        <SmoothScroll />
        <ProjectPageTransition>
          {children}
          <Footer />
        </ProjectPageTransition>
      </body>
    </html>
  );
}
