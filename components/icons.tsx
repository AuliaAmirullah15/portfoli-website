import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function ProjectIcon({ slug, ...props }: IconProps & { slug: string }) {
  const artwork = slug === "kitchen-management-system" ? (
    <>
      <rect width="40" height="40" rx="11" className="fill-blue-100 dark:fill-blue-950" />
      <path d="M20 27v5m-6 0h12" className="stroke-blue-800 dark:stroke-blue-200" strokeWidth="2" />
      <rect x="7" y="9" width="26" height="19" rx="3" className="fill-blue-800 dark:fill-blue-700" />
      <rect x="9" y="11" width="22" height="14" rx="1.5" className="fill-blue-50" />
      <rect x="11" y="14" width="4" height="8" rx="1" className="fill-blue-500" />
      <rect x="18" y="14" width="4" height="6" rx="1" className="fill-amber-400" />
      <rect x="25" y="14" width="4" height="8" rx="1" className="fill-blue-200" />
    </>
  ) : slug === "greggs-kiosk" ? (
    <>
      <rect width="40" height="40" rx="11" className="fill-amber-100 dark:fill-amber-950" />
      <rect x="12" y="5" width="16" height="28" rx="3" className="fill-amber-600 dark:fill-amber-500" />
      <rect x="14" y="8" width="12" height="15" rx="2" className="fill-amber-50" />
      <rect x="16" y="10" width="8" height="4" rx="1" className="fill-orange-300" />
      <path d="M17 17h6m-6 3h4" className="stroke-amber-600" strokeWidth="1.3" />
      <rect x="18" y="26" width="4" height="2" rx="1" className="fill-amber-100 dark:fill-amber-50" />
      <path d="M10 34h20" className="stroke-amber-800 dark:stroke-amber-200" strokeWidth="2" />
    </>
  ) : (
    <>
      <rect width="40" height="40" rx="11" className="fill-violet-100 dark:fill-violet-950" />
      <rect x="7" y="9" width="26" height="22" rx="3.5" className="fill-violet-700" />
      <path d="M9 16h22v11a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2z" className="fill-violet-50" />
      <circle cx="12" cy="12.5" r="1" className="fill-rose-300" />
      <circle cx="16" cy="12.5" r="1" className="fill-amber-200" />
      <rect x="12" y="19" width="6" height="7" rx="1" className="fill-violet-300" />
      <path d="M21 20h6m-6 4h5" className="stroke-violet-600" strokeWidth="1.4" />
    </>
  );

  return (
    <svg viewBox="0 0 40 40" fill="none" strokeLinecap="round" aria-hidden="true" {...props}>
      {artwork}
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="4" fill="currentColor" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  );
}

function ArrowIcon({ d, ...props }: IconProps & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d={d} />
    </svg>
  );
}

export const ArrowLeftIcon = (props: IconProps) => (
  <ArrowIcon d="M19 12H5M11 18l-6-6 6-6" {...props} />
);

export const ArrowRightIcon = (props: IconProps) => (
  <ArrowIcon d="M5 12h14M13 6l6 6-6 6" {...props} />
);

export const ArrowUpIcon = (props: IconProps) => (
  <ArrowIcon d="M12 19V5M6 11l6-6 6 6" {...props} />
);
