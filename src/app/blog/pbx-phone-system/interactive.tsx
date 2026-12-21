"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

// The interactive parts of /blog/pbx-phone-system: the FAQ accordion, the
// table of contents that follows your scroll and the PBX Fit Finder.
// Everything runs in the browser; nothing is stored or sent anywhere.

// True only in the browser after hydration, false on the server. The Fit
// Finder stays hidden without JavaScript, as in the original page (the full
// comparison tables are always shown, so nothing is lost).
const noopSubscribe = () => () => {};
function useInBrowser() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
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
              id={`pbx-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`pbx-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`pbx-a${i + 1}`} role="region" aria-labelledby={`pbx-q${i + 1}`}>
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

// ---------- PBX Fit Finder ----------

type QKey = "ff1" | "ff2" | "ff3" | "ff4" | "ff5" | "ff6" | "ff7";
type Answers = Partial<Record<QKey, string>>;

const questions: { key: QKey; label: string; options: { v: string; label: string }[] }[] = [
  {
    key: "ff1",
    label: "What phone system do you use now?",
    options: [
      { v: "trad", label: "A traditional system at the office" },
      { v: "ip", label: "An IP PBX at the office" },
      { v: "hosted", label: "A hosted or cloud system" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "ff2",
    label: "Is it supported and working reliably?",
    options: [
      { v: "yes", label: "Yes" },
      { v: "some", label: "Mostly, with some problems" },
      { v: "no", label: "No, or support is ending" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "ff3",
    label: "Have you checked which lines your alarms, elevator or other equipment use?",
    options: [
      { v: "yes", label: "Yes" },
      { v: "no", label: "No" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "ff4",
    label: "Can your PBX connect to SIP trunks, directly or through a gateway?",
    options: [
      { v: "yes", label: "Yes" },
      { v: "no", label: "No" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "ff5",
    label: "Does your team need to answer calls away from the office?",
    options: [
      { v: "often", label: "Yes, often" },
      { v: "some", label: "Sometimes" },
      { v: "no", label: "No" },
    ],
  },
  {
    key: "ff6",
    label: "How reliable is your internet?",
    options: [
      { v: "good", label: "Reliable" },
      { v: "drops", label: "It drops now and then" },
      { v: "poor", label: "Poor" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "ff7",
    label: "Have your 911 requirements been reviewed?",
    options: [
      { v: "yes", label: "Yes" },
      { v: "no", label: "No" },
      { v: "unsure", label: "Not sure" },
    ],
  },
];

// The same rules as the original page's script, in the same order.
function suggest(a: Answers): { title: string; why: string[]; next: ReactNode[] } {
  const { ff1: sys, ff2: ok, ff3: lines, ff4: sip, ff5: away, ff6: net, ff7: e911 } = a;
  let title: string;
  const why: string[] = [];
  const next: ReactNode[] = [];

  if (sys === "unsure") {
    title = "Start with an inventory";
    why.push("You're not sure what system you have yet, so any recommendation now would be a guess.");
  } else if (sys === "hosted") {
    title = "Review the hosted setup you already have";
    why.push("You already use a hosted system, so the question is whether its setup, routing and features still fit your team.");
  } else if (ok === "yes" && sip === "yes" && away !== "often") {
    title = "Keeping your PBX and moving its lines to SIP trunks may fit";
    why.push("You said your system is supported and reliable.");
    why.push("You said it can connect to SIP trunks, directly or through a gateway.");
    why.push("Your team mostly answers calls from the office.");
  } else if (ok === "no" || sip === "no" || away === "often") {
    title = "A hosted PBX may fit better";
    if (ok === "no") why.push("You said the system has problems or its support is ending.");
    if (sip === "no") why.push("You said it can't connect to SIP trunks, so changing only the lines may not be an option.");
    if (away === "often") why.push("Your team often answers calls away from the office, which a hosted system handles with an app.");
  } else {
    title = "Worth a closer look before you decide";
    if (ok !== "yes") why.push("It's not yet clear whether the system is fully supported and reliable.");
    if (sip === "unsure") why.push("It's not yet clear whether it can connect to SIP trunks.");
    if (away === "some") why.push("Your team sometimes works away from the office, so check how each option handles that.");
  }

  if (net === "poor") {
    next.push(
      <>
        <strong>Fix the internet first.</strong> Hosted PBX and SIP trunks both depend on a solid connection.
      </>,
    );
  } else if (net !== "good") {
    next.push(
      <>
        <strong>Check your internet.</strong> Hosted PBX and SIP trunks both depend on a stable connection, and a backup connection helps.
      </>,
    );
  }
  if (lines !== "yes") {
    next.push(
      <>
        <strong>Find every line first.</strong> Alarms, elevators, gates and fax lines often use separate lines. The free worksheet on this page
        helps.
      </>,
    );
  }
  if (e911 !== "yes") {
    next.push(
      <>
        <strong>Review 911.</strong> Make sure staff can dial 911 directly, the right person is notified, and the correct address with floor or
        suite is sent.
      </>,
    );
  }
  return { title, why, next };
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

export function FitFinder() {
  const shown = useInBrowser();
  const [answers, setAnswers] = useState<Answers>({});
  const first = useRef<HTMLDivElement>(null);
  const complete = questions.every((q) => answers[q.key]);
  const result = complete ? suggest(answers) : null;

  const reset = () => {
    setAnswers({});
    first.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="finder ff" id="pbx-fit" hidden={!shown}>
      <div className="finder-top">
        <b>
          <svg {...svg}>
            <path d="M12 3v18" />
            <path d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
            <path d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
            <path d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
            <path d="M7 21h10" />
          </svg>
          PBX Fit Finder
        </b>
        <span>
          Seven quick questions.
          <br />
          Nothing you click is saved or sent anywhere.
        </span>
      </div>
      <div className="ff-qs">
        {questions.map((q, i) => (
          <div
            key={q.key}
            ref={i === 0 ? first : undefined}
            className={`ff-q${answers[q.key] ? " done" : ""}`}
            role="group"
            aria-labelledby={`${q.key}-l`}
          >
            <p className="ff-l" id={`${q.key}-l`}>
              <span>{i + 1}</span>
              {q.label}
            </p>
            <div className="ff-os">
              {q.options.map((o) => (
                <button
                  key={o.v}
                  type="button"
                  className="ff-o"
                  aria-pressed={answers[q.key] === o.v}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.key]: o.v }))}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="finder-out ff-out" aria-live="polite">
        <p className="hint" hidden={!!result}>
          Answer the questions to see which option may fit, and why.
        </p>
        {result && (
          <div className="ff-res">
            <span className="ff-k">What may fit</span>
            <h4>{result.title}</h4>
            {result.why.length > 0 && (
              <>
                <p>Why:</p>
                <ul>
                  {result.why.map((w) => (
                    <li key={w}>
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {result.next.length > 0 && (
              <>
                <p>Before you decide:</p>
                <ul>
                  {result.next.map((n, i) => (
                    <li key={i}>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="ff-fine">
              This is a starting point based on your answers, not a compatibility check or a quote. A provider should confirm what will work for your
              system and building.
            </p>
            <div className="ff-act">
              <Link className="btn btn-grad" href="/contact-us">
                Talk it through with our team
              </Link>
              <button type="button" className="ff-reset" onClick={reset}>
                Start over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
