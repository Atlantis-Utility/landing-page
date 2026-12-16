"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react/ssr";
import { useCases } from "@/content/shared-sms";

// Who it's for: pick an industry or team to see how it uses the inbox, with a
// sample text. Every industry stays in the page as text for search engines.
export function IndustryPicker() {
  const [active, setActive] = useState(0);
  const use = useCases[active];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
      <div role="tablist" aria-label="Industries and teams" className="flex flex-wrap gap-2.5">
        {useCases.map((u, i) => (
          <button
            key={u.title}
            type="button"
            role="tab"
            id={`use-tab-${i}`}
            aria-selected={i === active}
            aria-controls="use-panel"
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className={`rounded-[0.875rem] px-5 py-3 font-display text-body-sm whitespace-nowrap transition-colors duration-200 ${
              i === active ? "bg-night text-on-dark" : "bg-sand text-ink hover:bg-line-light"
            }`}
          >
            {u.title}
          </button>
        ))}
      </div>

      <div
        id="use-panel"
        role="tabpanel"
        aria-labelledby={`use-tab-${active}`}
        className="rounded-[1.5rem] border border-line-light bg-card p-6 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.45)] lg:p-8"
      >
        <div key={active} className="motion-safe:animate-[sms-in_0.45s_cubic-bezier(0.22,1,0.36,1)_both]">
          <p className="font-display text-eyebrow text-subhead">{use.title}</p>
          <p className="mt-2 flex gap-2.5 font-display text-title-sm font-bold">
            <CheckCircle size={22} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
            {use.body}
          </p>
          <div aria-hidden="true" className="mt-6 rounded-[1.25rem] bg-sand p-4">
            <p className="ml-auto max-w-[88%] rounded-[1rem] rounded-br-sm bg-brand px-4 py-2.5 text-small text-on-dark">{use.sample}</p>
            <p className="mt-1.5 text-right text-xs text-ink/55">Sent from your business number</p>
          </div>
        </div>
      </div>
    </div>
  );
}
