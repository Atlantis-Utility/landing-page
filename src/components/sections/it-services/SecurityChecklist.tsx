"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = { items: string[]; allDone: string; someLeft: string; labelledBy: string };

// Visitors tick what's already in place on their own network. Nothing is
// stored or sent; the count only answers what they ticked.
export function SecurityChecklist({ items, allDone, someLeft, labelledBy }: Props) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const count = checked.filter(Boolean).length;
  const done = count === items.length;

  return (
    <fieldset aria-labelledby={labelledBy} className="min-w-0">
      <ul className="border-b border-line">
        {items.map((item, i) => (
          <li key={item} className="border-t border-line">
            <label className="flex cursor-pointer items-start gap-4 py-4 text-body-snug">
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand"
              />
              {item}
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-body-snug">
          <span className="font-display font-bold">
            {count} of {items.length} in place.
          </span>{" "}
          {done ? allDone : someLeft}
        </p>
        <ButtonLink href="/contact-us" variant="outline-brand" className="w-full shrink-0 sm:w-auto sm:px-9">
          Talk to Us About Security
        </ButtonLink>
      </div>
    </fieldset>
  );
}
