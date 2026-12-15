"use client";

import { Fragment, useEffect, useState, useSyncExternalStore } from "react";

// The interactive parts of /blog/voip-number: the FAQ accordion, the table of
// contents that follows your scroll, and the planning checklist whose ticks
// are kept in this browser (localStorage). Nothing is sent anywhere.

export function Faq({ items }: { items: { q: string; a: string[] }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq">
      {items.map((item, i) => (
        <div key={item.q} className={`fi${open === i ? " open" : ""}`}>
          <h3>
            <button
              className="fq"
              type="button"
              id={`avn-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`avn-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`avn-a${i + 1}`} role="region" aria-labelledby={`avn-q${i + 1}`}>
            {item.a.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(({ id }) => {
      const h = document.getElementById(id);
      if (h) io.observe(h);
    });
    return () => io.disconnect();
  }, [items]);
  return (
    <nav className="toc" aria-label="In this guide">
      <b>In this guide</b>
      <ol>
        {items.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className={active === id ? "on" : undefined} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Each item is a list of lines, shown with a line break between them.
const checks: string[][] = [
  ["List every phone number your business pays for today.", "Your phone bill is the best place to find them."],
  ["Mark the numbers customers actually call."],
  ["Find any numbers used by fax machines, alarms, elevators, gates or door entry systems."],
  ["Decide which numbers to keep and which to drop."],
  ["Decide who needs a direct number and who just needs an extension."],
  ["Decide whose phones should ring when someone calls the main number, and in what order."],
  ["Plan who answers at lunch, after hours and on weekends."],
  ["Check whether customers text your main number, and whether you want to text them back."],
  ["List the accounts, like your bank, email or software, that send security codes to your business number."],
  ["Choose where calls should go if your internet or power goes out."],
  ["Write down the address of every place a phone will be used, including home offices, for 911."],
  ["Ask your new provider to confirm every number can move before you cancel anything."],
];

// Ticks live in localStorage under one key, as a string like "100100000000".
// useSyncExternalStore renders the server snapshot (nothing ticked) during
// hydration, then reads the saved ticks, so server and client HTML match.
const storageKey = "avn-checklist";
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const onStorage = (e: StorageEvent) => e.key === storageKey && onChange();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

function readTicks(): string {
  try {
    return window.localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

function writeTicks(value: string) {
  try {
    window.localStorage.setItem(storageKey, value);
  } catch {
    // Storage blocked (private mode, settings): ticks just won't persist.
  }
  listeners.forEach((l) => l());
}

export function Checklist({ pdf }: { pdf: string }) {
  const saved = useSyncExternalStore(subscribe, readTicks, () => "");
  const ticked = checks.map((_, i) => saved[i] === "1");

  const toggle = (i: number, on: boolean) => writeTicks(ticked.map((t, j) => ((j === i ? on : t) ? "1" : "0")).join(""));

  return (
    <div className="plan" id="avn-checklist">
      <div className="plan-top">
        <b>Tick them off as you go</b>
        <span>Your ticks stay on this page only.</span>
      </div>
      <ul className="checks">
        {checks.map((lines, i) => (
          <li key={lines[0]}>
            <label>
              <input type="checkbox" checked={ticked[i]} onChange={(e) => toggle(i, e.target.checked)} />
              <span>
                {lines.map((line, j) => (
                  <Fragment key={line}>
                    {j > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="plan-foot">
        <a className="btn btn-ink" href={pdf} download>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 15V3" />
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="m7 10 5 5 5-5" />
          </svg>
          Download the printable checklist (PDF)
        </a>
      </div>
    </div>
  );
}
