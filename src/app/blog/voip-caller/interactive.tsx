"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

// The interactive parts of /blog/voip-caller: the FAQ accordion, the table of
// contents that follows your scroll, the caller ID name checker, the "What's
// wrong with your caller ID?" helper and the Copy buttons on the text and
// voicemail scripts. Everything runs in the browser; nothing is stored or sent
// anywhere.

// True only in the browser after hydration, false on the server. The checker,
// the helper and the Copy buttons stay hidden without JavaScript, as in the
// original page (the full tables and scripts are always shown, so nothing is
// lost).
const noopSubscribe = () => () => {};
function useInBrowser(check: () => boolean = () => true) {
  return useSyncExternalStore(noopSubscribe, check, () => false);
}

export function Faq({ items }: { items: { q: string; a: ReactNode[] }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq">
      {items.map((item, i) => (
        <div key={item.q} className={`fi${open === i ? " open" : ""}`}>
          <h3>
            <button
              className="fq"
              type="button"
              id={`vc-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`vc-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`vc-a${i + 1}`} role="region" aria-labelledby={`vc-q${i + 1}`}>
            {item.a.map((p, j) => (
              <p key={j}>{p}</p>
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

const wrench =
  "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z";

function CopyIcon() {
  return (
    <svg {...svg}>
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

// Copies text, then shows "Copied" for a moment. Hidden where the browser has
// no clipboard access.
function useCopy() {
  const canCopy = useInBrowser(() => !!navigator.clipboard);
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(
      () => {
        setDone(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setDone(false), 2200);
      },
      () => {},
    );
  };
  return { canCopy, done, copy };
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const { canCopy, done, copy } = useCopy();
  return (
    <button type="button" className={`copy${done ? " done" : ""}`} hidden={!canCopy} onClick={() => copy(text)}>
      <CopyIcon />
      <span>{done ? "Copied" : label}</span>
    </button>
  );
}

/* ---------- "What's wrong with your caller ID?" helper ---------- */

export type FixerItem = { problem: string; icon: ReactNode; check: ReactNode; who: string };

export function Fixer({ items, more }: { items: FixerItem[]; more: ReactNode }) {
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
    <div className="finder" id="vc-fixer" hidden={!shown}>
      <div className="finder-top">
        <b>
          <svg {...svg}>
            <path d={wrench} />
          </svg>
          What&apos;s wrong with your caller ID?
        </b>
        <span>
          Tap your problem.
          <br />
          Nothing you click is saved or sent anywhere.
        </span>
      </div>
      <div className="opts" role="group" aria-label="Caller ID problem">
        {items.map((item, i) => (
          <button
            key={item.problem}
            type="button"
            className="opt"
            aria-pressed={picked === i}
            aria-controls={`vc-f${i}`}
            onClick={() => setPicked(i)}
          >
            {item.icon}
            <span>{item.problem}</span>
          </button>
        ))}
      </div>
      <div className={`finder-out${picked !== null ? " has" : ""}`} aria-live="polite">
        <p className="hint">Pick a problem above to see what to check first and who can fix it.</p>
        {items.map((item, i) => (
          <div key={item.problem} className="fans" id={`vc-f${i}`} hidden={picked !== i} ref={picked === i ? panel : undefined}>
            <div>
              <span className="k">
                <svg {...svg}>
                  <path d="m21 21-4.34-4.34" />
                  <circle cx="11" cy="11" r="8" />
                </svg>
                Check this first
              </span>
              <p>{item.check}</p>
            </div>
            <div>
              <span className="k">
                <svg {...svg}>
                  <path d={wrench} />
                </svg>
                Who can fix it
              </span>
              <p>{item.who}</p>
            </div>
          </div>
        ))}
        <p className="more">{more}</p>
      </div>
    </div>
  );
}

/* ---------- Caller ID name checker (formatting only) ---------- */

const SHORT: [RegExp, string][] = [
  [/\bPROPERTY MANAGEMENT\b/g, "PM"],
  [/\bMANAGEMENT\b/g, "MGMT"],
  [/\bSERVICES?\b/g, "SVCS"],
  [/\bCOMPANY\b/g, "CO"],
  [/\bASSOCIATES\b/g, "ASSOC"],
  [/\bPEDIATRICS\b/g, "PEDS"],
  [/\bCENTER\b/g, "CTR"],
  [/\bMEDICAL\b/g, "MED"],
  [/\bINTERNATIONAL\b/g, "INTL"],
  [/\bBROTHERS\b/g, "BROS"],
  [/\bAUTOMOTIVE\b/g, "AUTO"],
  [/\bSTREET\b/g, "ST"],
  [/\bAND\b/g, ""],
];
const TRADE =
  /^(DENTAL|DENTISTRY|LAW|LEGAL|AUTO|PLUMBING|HEATING|ROOFING|HVAC|ELECTRIC|CLINIC|REALTY|INSURANCE|MOVERS|PEDS|VET|SALON|SPA|CPA|PM|MGMT|MED|CTR|CHIRO|PHARMACY|BAKERY|CAFE|GRILL|PIZZA|DELI|HOTEL|SCHOOL|CHURCH|BANK|TAX|CLEANING|LANDSCAPING|CONSTRUCTION|SVCS|HOMES|ORTHO|EYECARE|OPTOMETRY|THERAPY|FITNESS)$/;

// A short caller ID name to start from, built from the full business name.
function suggest(name: string) {
  let s = name
    .toUpperCase()
    .replace(/[^A-Z0-9 ]+/g, " ")
    .replace(/\b(LLC|LLP|PLLC|INC|CORP|CORPORATION|LTD|PC|PA|THE)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (s.length > 15) s = s.replace(/\b(GROUP|AND)\b/g, "").replace(/\s+/g, " ").trim();
  if (s.length > 15) {
    SHORT.forEach(([re, to]) => {
      s = s.replace(re, to);
    });
    s = s.replace(/\s+/g, " ").trim();
  }
  const w = s.split(" ");
  const last = w[w.length - 1];
  if (s.length > 15 && w.length > 2 && TRADE.test(last)) {
    while (w.length > 2 && w.join(" ").length > 15) w.splice(w.length - 2, 1);
    s = w.join(" ");
  }
  while (s.length > 15 && s.indexOf(" ") > 0) s = s.slice(0, s.lastIndexOf(" "));
  if (s.length > 15) s = s.slice(0, 15).trim();
  while (s && !/^[A-Z]/.test(s)) s = s.slice(1).trim();
  return s;
}

type Msg = { kind: "ok" | "wn" | "bad" | "info"; text: string };

function check(v: string): Msg[] {
  const n = v.length;
  if (!v.trim()) return [{ kind: "info", text: "Type a name to check it." }];
  const out: Msg[] = [];
  if (n > 15)
    out.push({
      kind: "bad",
      text: `That's ${n} characters. Caller names are limited to 15, including spaces, so it would be cut short or rejected. The preview shows the first 15.`,
    });
  else out.push({ kind: "ok", text: "Fits the 15-character limit." });
  if (!/^[A-Z]/.test(v.trim())) out.push({ kind: "bad", text: "Start with a letter. Names that start with a number or symbol are often rejected." });
  const odd = v.replace(/[A-Z0-9 .,]/g, "");
  if (odd) {
    const u = odd.split("").filter((c, i, a) => a.indexOf(c) === i);
    out.push({
      kind: "bad",
      text: `${u.length > 1 ? "These characters are" : "This character is"} often rejected: ${u.join("  ")}. Use letters, numbers and spaces instead.`,
    });
  }
  if (/[.,]/.test(v)) out.push({ kind: "wn", text: "Some providers accept periods and commas, others don't. Leaving them out is safest." });
  if (/\s{2,}/.test(v) || v !== v.trim()) out.push({ kind: "wn", text: "Remove extra spaces. They count toward the 15 characters." });
  if (/^(CUSTOMER SERVICE|SALES|BILLING|SUPPORT|OFFICE|INFO)$/.test(v.trim()))
    out.push({ kind: "wn", text: "This is very generic. Customers trust a name they recognize, like your business name." });
  return out;
}

function MsgIcon({ kind }: { kind: Msg["kind"] }) {
  if (kind === "ok")
    return (
      <svg {...svg}>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  if (kind === "bad")
    return (
      <svg {...svg}>
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
      </svg>
    );
  if (kind === "info")
    return (
      <svg {...svg}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
    );
  return (
    <svg {...svg}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}

export function NameChecker() {
  const shown = useInBrowser();
  const [biz, setBiz] = useState("");
  const [cid, setCid] = useState("");
  const { canCopy, done, copy } = useCopy();

  const short = biz.trim() ? suggest(biz.trim()) : "";
  const v = cid.toUpperCase();
  const n = v.length;
  const msgs = check(v);

  return (
    <div className="ncheck" id="vc-checker" hidden={!shown}>
      <div className="finder-top">
        <b>
          <svg {...svg}>
            <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
            <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
          </svg>
          Caller ID name checker
        </b>
        <span>
          Checks formatting only.
          <br />
          Nothing you type is saved or sent anywhere.
        </span>
      </div>
      <div className="nc-body">
        <div className="nc-fields">
          <label htmlFor="vc-biz">
            <span>Your business name</span>
            <input
              id="vc-biz"
              type="text"
              autoComplete="organization"
              placeholder="e.g. Harbor View Property Management"
              maxLength={80}
              value={biz}
              onChange={(e) => setBiz(e.target.value)}
            />
          </label>
          <p className="nc-sug" hidden={!short}>
            A short version to start from: <b>{short}</b>
          </p>
          <label htmlFor="vc-cid">
            <span>The caller ID name you want</span>
            <input
              id="vc-cid"
              type="text"
              placeholder="e.g. HARBOR VIEW PM"
              maxLength={40}
              spellCheck={false}
              value={cid}
              onChange={(e) => setCid(e.target.value)}
            />
          </label>
          <div className={`nc-count${n > 15 ? " over" : ""}`}>
            <div className="nc-bar">
              <i style={{ width: `${Math.min(100, (n / 15) * 100)}%` }} />
            </div>
            <b>{n} / 15</b>
          </div>
          <ul className="nc-msgs" aria-live="polite">
            {msgs.map((m) => (
              <li key={m.text} className={m.kind}>
                <MsgIcon kind={m.kind} />
                <span>{m.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="nc-prev" aria-hidden="true">
          <div className="nc-phone">
            <span className="nc-inc">Incoming call</span>
            <span className="nc-av">
              <svg {...svg}>
                <path d="M10 12h4" />
                <path d="M10 8h4" />
                <path d="M14 21v-3a2 2 0 0 0-4 0v3" />
                <path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2" />
                <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
              </svg>
            </span>
            <span className="nc-name">{v.trim().slice(0, 15).trim() || "YOUR NAME HERE"}</span>
            <span className="nc-num">(805) 555-0142</span>
          </div>
          <p>Preview only. Real phones vary by carrier and settings.</p>
        </div>
      </div>
      <div className="nc-foot">
        <button type="button" className={`copy${done ? " done" : ""}`} hidden={!canCopy} onClick={() => copy(v.trim())}>
          <CopyIcon />
          <span>{done ? "Copied" : "Copy name"}</span>
        </button>
        <span>Send the name to your phone provider. They make the change.</span>
      </div>
    </div>
  );
}
