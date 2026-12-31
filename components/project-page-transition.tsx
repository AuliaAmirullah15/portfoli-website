"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createContext, useContext, useRef, type ReactNode } from "react";

type Direction = "open" | "return";
type StartWipe = (href: string, direction: Direction) => boolean;
const WipeContext = createContext<StartWipe | null>(null);
const WIPE_DURATION = 410;

export function ProjectPageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const panel = useRef<HTMLDivElement>(null);
  const running = useRef(false);

  const startWipe: StartWipe = (href, direction) => {
    const element = panel.current;
    if (!element?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (running.current) return true;
    if (new URL(href, window.location.href).pathname === window.location.pathname) return false;

    running.current = true;
    element.hidden = false;
    const start = direction === "open" ? "88%" : "-88%";
    const end = direction === "open" ? "-88%" : "88%";
    const wipe = element.animate(
      [{ transform: `translateX(${start})` }, { transform: `translateX(${end})` }],
      { duration: WIPE_DURATION, easing: "cubic-bezier(0.35, 0.12, 0.65, 0.88)", fill: "both" },
    );

    let navigated = false;
    const navigate = () => {
      if (navigated) return;
      navigated = true;
      router.push(href);
    };
    // The panel covers the viewport at the midpoint. Route loading can continue as it exits.
    const midpoint = window.setTimeout(navigate, WIPE_DURATION / 2);
    const finish = () => {
      window.clearTimeout(midpoint);
      navigate();
      element.hidden = true;
      running.current = false;
      wipe.cancel();
    };
    void wipe.finished.then(finish, finish);
    return true;
  };

  return (
    <WipeContext.Provider value={startWipe}>
      {children}
      <div ref={panel} className="project-wipe" aria-hidden="true" hidden />
    </WipeContext.Provider>
  );
}

export function ProjectLink({
  href,
  direction = "open",
  className,
  children,
}: {
  href: string;
  direction?: Direction;
  className?: string;
  children: ReactNode;
}) {
  const startWipe = useContext(WipeContext);
  return (
    <Link href={href} className={className} onNavigate={(event) => {
      if (startWipe?.(href, direction)) event.preventDefault();
    }}>
      {children}
    </Link>
  );
}
