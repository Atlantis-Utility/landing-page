"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

// The interactive parts of /blog/report-voip-calls: the FAQ accordion, the
// table of contents that follows your scroll, the "Where should I report
// this?" helper and the Copy button on the provider report template.
// Everything runs in the browser; nothing is stored or sent anywhere.

// True only in the browser after hydration, false on the server. The helper
// and the Copy button stay hidden without JavaScript, as in the original page
// (the full table and the template are always shown, so nothing is lost).
const noopSubscribe = () => () => {};
function useInBrowser(check: () => boolean = () => true) {
  return useSyncExternalStore(noopSubscribe, check, () => false);
}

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
              id={`arc-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`arc-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`arc-a${i + 1}`} role="region" aria-labelledby={`arc-q${i + 1}`}>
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

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export type FinderItem = { what: string; icon: ReactNode; where: ReactNode; first: string };

export function Finder({ items }: { items: FinderItem[] }) {
  const shown = useInBrowser();
  const [picked, setPicked] = useState<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Bring the answer into view if it landed off screen (small phones).
  useEffect(() => {
    const p = panel.current;
    if (picked === null || !p) return;
    const r = p.getBoundingClientRect();
    if (r.bottom > window.innerHeight || r.top < 0) p.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [picked]);

  return (
    <div className="finder" id="arc-finder" hidden={!shown}>
      <div className="finder-top">
        <b>
          <svg {...svg}>
            <path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" />
            <circle cx="18" cy="19" r="3" />
            <circle cx="6" cy="5" r="3" />
          </svg>
          Where should I report this?
        </b>
        <span>
          Tap what happened.
          <br />
          Nothing you click is saved or sent anywhere.
        </span>
      </div>
      <div className="opts" role="group" aria-label="What happened">
        {items.map((item, i) => (
          <button
            key={item.what}
            type="button"
            className="opt"
            aria-pressed={picked === i}
            aria-controls={`arc-f${i}`}
            onClick={() => setPicked(i)}
          >
            {item.icon}
            <span>{item.what}</span>
          </button>
        ))}
      </div>
      <div className={`finder-out${picked !== null ? " has" : ""}`} aria-live="polite">
        <p className="hint">Pick what happened above to see where it goes and what to do first.</p>
        {items.map((item, i) => (
          <div key={item.what} className="fans" id={`arc-f${i}`} hidden={picked !== i} ref={picked === i ? panel : undefined}>
            <div>
              <span className="k">
                <svg {...svg}>
                  <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
                  <path d="M20.7 3.3 9.34 14.66" />
                </svg>
                Where to report it
              </span>
              <p>{item.where}</p>
            </div>
            <div>
              <span className="k">
                <svg {...svg}>
                  <path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z" />
                </svg>
                Do this first
              </span>
              <p>{item.first}</p>
            </div>
          </div>
        ))}
        <a className="more" href="#how-to-report-voip-calls">
          See every step in order &darr;
        </a>
      </div>
    </div>
  );
}

export function CopyButton({ text }: { text: string }) {
  const canCopy = useInBrowser(() => !!navigator.clipboard);
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = () => {
    navigator.clipboard.writeText(text).then(
      () => {
        setDone(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setDone(false), 2200);
      },
      () => {},
    );
  };

  return (
    <button type="button" className={`copy${done ? " done" : ""}`} hidden={!canCopy} onClick={copy}>
      <svg {...svg}>
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </svg>
      <span>{done ? "Copied" : "Copy"}</span>
    </button>
  );
}
