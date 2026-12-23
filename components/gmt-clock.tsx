"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "UTC",
});

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 10_000);
  return () => clearInterval(id);
}

const getSnapshot = () => formatter.format(new Date());
const getServerSnapshot = () => null;

export function GmtClock({
  className = "text-sm text-neutral-500 tabular-nums dark:text-neutral-400",
}: {
  className?: string;
}) {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return <span className={className}>{time ? `GMT • ${time}` : "GMT"}</span>;
}
