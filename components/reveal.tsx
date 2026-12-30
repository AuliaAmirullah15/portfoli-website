"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  animate?: boolean;
};

export function Reveal({ children, delay = 0, className = "", animate = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!animate || !element || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      element.dataset.textRevealed = "true";
      observer.disconnect();
    }, { rootMargin: "0px 0px -24px 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, [animate]);

  return (
    <div ref={ref} style={animate ? { "--text-reveal-delay": `${delay}ms` } as CSSProperties : undefined} className={className}>
      {children}
    </div>
  );
}
