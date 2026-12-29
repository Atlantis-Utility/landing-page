"use client";

import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";

type Item = { key: string; title: string; fits: string; panel: ReactNode };

// Pick an everyday job to see it done. The list reads like a to-do list beside
// the panel on desktop, and scrolls sideways above it on smaller screens. Every
// panel stays in the HTML (inactive ones use `hidden`); the shown one remounts
// so its steps play in again.
export function ScenarioTabs({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const step = ["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + items.length) % items.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,9fr)] lg:gap-0">
      <div
        role="tablist"
        aria-label="Everyday jobs"
        onKeyDown={onKey}
        className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) py-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:p-0"
      >
        {items.map((s, i) => (
          <button
            key={s.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`job-tab-${s.key}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`job-panel-${s.key}`}
            tabIndex={i === active ? 0 : -1}
            onClick={(e) => {
              setActive(i);
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
            }}
            className={`min-h-11 shrink-0 cursor-pointer border px-4 py-2.5 text-left transition-colors duration-200 lg:flex-1 lg:border-0 lg:border-l-4 lg:px-6 lg:py-4 ${
              i === active
                ? "border-night bg-night text-on-dark lg:border-brand"
                : "border-line bg-card text-ink hover:border-ink lg:border-line lg:bg-transparent lg:hover:border-brand lg:hover:bg-sand"
            }`}
          >
            <span className="block font-display text-body-sm font-bold max-lg:whitespace-nowrap">{s.title}</span>
            <span className={`mt-0.5 hidden text-small lg:block ${i === active ? "text-on-dark/75" : "text-ink/65"}`}>{s.fits}</span>
          </button>
        ))}
      </div>

      <div className="grid">
        {items.map((s, i) => (
          <div
            key={i === active ? `${s.key}-on` : s.key}
            id={`job-panel-${s.key}`}
            role="tabpanel"
            aria-labelledby={`job-tab-${s.key}`}
            hidden={i !== active}
          >
            {s.panel}
          </div>
        ))}
      </div>
    </div>
  );
}
