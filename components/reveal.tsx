import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

// Keep page content visible in the server-rendered HTML, including before hydration.
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <div style={{ transitionDelay: `${delay}ms` }} className={className}>
      {children}
    </div>
  );
}
