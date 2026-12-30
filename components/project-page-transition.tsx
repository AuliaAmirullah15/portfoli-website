"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, Suspense, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";

type Direction = "open" | "return";
type StartWipe = (href: string, direction: Direction) => boolean;
const WipeContext = createContext<StartWipe | null>(null);

function WipeArrival({ reveal }: { reveal: () => void }) {
  const pathname = usePathname();
  useEffect(() => {
    reveal();
  }, [pathname, reveal]);
  return null;
}

export function ProjectPageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const panel = useRef<HTMLDivElement>(null);
  const running = useRef(false);
  const onArrival = useRef<(() => void) | null>(null);
  const reveal = useCallback(() => onArrival.current?.(), []);

  const startWipe: StartWipe = (href, direction) => {
    const element = panel.current;
    if (!element?.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (running.current) return true;
    if (new URL(href, window.location.href).pathname === window.location.pathname) return false;

    running.current = true;
    element.hidden = false;
    const start = direction === "open" ? "102%" : "-102%";
    const end = direction === "open" ? "-102%" : "102%";
    const cover = element.animate(
      [{ transform: `translateX(${start})` }, { transform: "translateX(0)" }],
      { duration: 230, easing: "cubic-bezier(0.55, 0, 0.3, 1)", fill: "forwards" },
    );

    void cover.finished.then(() => {
      const uncover = () => {
        onArrival.current = null;
        window.clearTimeout(timeout);
        const exit = element.animate(
          [{ transform: "translateX(0)" }, { transform: `translateX(${end})` }],
          { duration: 280, easing: "cubic-bezier(0.65, 0, 0.3, 1)", fill: "forwards" },
        );
        cover.cancel();
        void exit.finished.finally(() => {
          element.hidden = true;
          running.current = false;
          exit.cancel();
        });
      };

      // Release the overlay even if navigation is delayed or interrupted.
      const timeout = window.setTimeout(uncover, 1200);
      onArrival.current = uncover;
      router.push(href);
    });
    return true;
  };

  return (
    <WipeContext.Provider value={startWipe}>
      {children}
      <div ref={panel} className="project-wipe" aria-hidden="true" hidden />
      <Suspense fallback={null}>
        <WipeArrival reveal={reveal} />
      </Suspense>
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
