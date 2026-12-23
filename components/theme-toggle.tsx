"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "@/components/icons";

type Theme = "light" | "dark";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getSnapshot = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const getServerSnapshot = (): Theme => "light";

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
}

const options = [
  {
    theme: "light",
    label: "Light mode",
    Icon: SunIcon,
    color: "text-black dark:text-neutral-600 dark:hover:text-black",
  },
  {
    theme: "dark",
    label: "Dark mode",
    Icon: MoonIcon,
    color:
      "text-neutral-600 hover:text-black dark:text-white dark:hover:text-white",
  },
] as const;

export function ThemeToggle() {
  const current = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className="relative flex items-center gap-1 rounded-full bg-[#F0F0F0] p-1"
    >
      {/* Thumb position follows the .dark class so there is no animation on first paint */}
      <span
        aria-hidden="true"
        className="absolute left-1 top-1 size-8 rounded-full bg-white shadow-sm transition-[translate,background-color] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none dark:translate-x-9 dark:bg-black"
      />
      {options.map(({ theme, label, Icon, color }) => (
        <button
          key={theme}
          type="button"
          aria-label={label}
          aria-pressed={current === theme}
          onClick={() => applyTheme(theme)}
          className={`relative z-10 flex size-8 items-center justify-center rounded-full transition-colors duration-500 motion-reduce:transition-none ${color}`}
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
}
