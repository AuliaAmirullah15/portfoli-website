"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";

const TransitionContext = createContext<((href: string) => void) | null>(null);

export function ProjectPageTransition({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);

  useEffect(() => () => animation.current?.cancel(), []);

  const playFade = (href: string) => {
    const element = panel.current;
    if (
      !element?.animate ||
      animation.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      new URL(href, window.location.href).pathname === window.location.pathname
    ) return;

    element.hidden = false;
    const fade = element.animate(
      [
        { opacity: 0, easing: "ease-out" },
        { opacity: 0.22, offset: 0.3, easing: "ease-in-out" },
        { opacity: 0 },
      ],
      { duration: 220, fill: "both" },
    );
    animation.current = fade;

    const finish = () => {
      element.hidden = true;
      animation.current = null;
      fade.cancel();
    };

    void fade.finished.then(finish, finish);
  };

  return (
    <TransitionContext.Provider value={playFade}>
      {children}
      <div ref={panel} className="page-transition-surface" aria-hidden="true" hidden />
    </TransitionContext.Provider>
  );
}

export function ProjectLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const playFade = useContext(TransitionContext);
  return (
    <Link href={href} className={className} onNavigate={() => playFade?.(href)}>
      {children}
    </Link>
  );
}
