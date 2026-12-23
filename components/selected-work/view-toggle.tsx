"use client";

const views = [
  { value: "card", label: "Card" },
  { value: "list", label: "List" },
] as const;

export type WorkView = (typeof views)[number]["value"];

type ViewToggleProps = {
  value: WorkView;
  onChange: (value: WorkView) => void;
};

export function ViewToggle({ value, onChange }: ViewToggleProps) {
  return (
    <div
      role="group"
      aria-label="Layout"
      className="relative flex items-center rounded-full bg-[#F0F0F0] p-1"
    >
      <span
        aria-hidden="true"
        className={`absolute left-1 top-1 h-8 w-16 rounded-full bg-white shadow-sm transition-[translate,background-color] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none dark:bg-black ${
          value === "list" ? "translate-x-16" : ""
        }`}
      />
      {views.map((view) => (
        <button
          key={view.value}
          type="button"
          aria-pressed={value === view.value}
          onClick={() => onChange(view.value)}
          className={`relative z-10 h-8 w-16 rounded-full text-sm font-medium transition-colors duration-500 motion-reduce:transition-none ${
            value === view.value
              ? "text-black dark:text-white"
              : "text-neutral-600 hover:text-black"
          }`}
        >
          {view.label}
        </button>
      ))}
    </div>
  );
}
