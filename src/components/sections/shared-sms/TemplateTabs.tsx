"use client";

import { useState } from "react";
import { templateGroups } from "@/content/shared-sms";

// Template library: pick a group to see what's in it and a sample message.
export function TemplateTabs() {
  const [active, setActive] = useState(0);
  const group = templateGroups[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
      <div role="tablist" aria-label="Template groups" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
        {templateGroups.map((g, i) => (
          <button
            key={g.title}
            type="button"
            role="tab"
            id={`tpl-tab-${i}`}
            aria-selected={i === active}
            aria-controls="tpl-panel"
            onClick={() => setActive(i)}
            className={`shrink-0 rounded-full px-5 py-3 text-left font-display text-label font-bold whitespace-nowrap transition-colors lg:rounded-[1rem] lg:py-4 ${
              i === active ? "bg-night text-on-dark" : "bg-card text-ink hover:bg-sand"
            }`}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div
        id="tpl-panel"
        role="tabpanel"
        aria-labelledby={`tpl-tab-${active}`}
        className="grid gap-6 rounded-[1.5rem] border border-line-light bg-card p-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-8"
      >
        <div>
          <h3 className="font-display text-route-title font-bold">{group.title}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item} className="rounded-full border border-line-light bg-paper px-3.5 py-1.5 text-small">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col justify-center rounded-[1.25rem] bg-sand p-5">
          <p className="text-xs font-bold text-ink/60">Example</p>
          <p className="mt-2 max-w-[22rem] rounded-[1.25rem] rounded-br-sm bg-brand px-4 py-3 text-small text-on-dark">
            {group.sample}
          </p>
        </div>
      </div>
    </div>
  );
}
