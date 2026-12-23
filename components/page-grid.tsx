import type { ReactNode } from "react";

// 12 columns, 20px gutter, 1440px max content width.
export function PageGrid({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`mx-auto grid w-full max-w-[calc(1440px+3rem)] grid-cols-12 gap-x-5 px-6 ${className}`}
    >
      {children}
    </div>
  );
}

// Content uses the middle 6 of 12 columns on desktop, 8 on tablets and all 12 on phones.
export const contentColumns =
  "col-span-12 md:col-span-8 md:col-start-3 lg:col-span-6 lg:col-start-4";

// Wider band for figures: the middle 10 of 12 columns on desktop.
export const wideColumns = "col-span-12 lg:col-span-10 lg:col-start-2";
