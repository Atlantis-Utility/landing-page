"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

// The interactive parts of /blog/multi-line-phone-system: the FAQ accordion,
// the table of contents that follows your scroll, "What does your next caller
// hear?" and the calls-at-once estimator. Everything runs in the browser;
// nothing is stored or sent anywhere.

// True only in the browser after hydration, false on the server. The two tools
// stay hidden without JavaScript, as in the original page (every table is
// always shown, so nothing is lost).
const noopSubscribe = () => () => {};
function useInBrowser() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export type FaqItem = { q: string; a: string[]; more?: ReactNode };

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq">
      {items.map((item, i) => (
        <div key={item.q} className={`fi${open === i ? " open" : ""}`}>
          <h3>
            <button
              className="fq"
              type="button"
              id={`ml-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`ml-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`ml-a${i + 1}`} role="region" aria-labelledby={`ml-q${i + 1}`}>
            {item.a.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {item.more && <p>{item.more}</p>}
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

// ---------- What does your next caller hear? ----------

const busyOptions = [
  { v: "busy", label: "A busy signal" },
  { v: "ring", label: "Ringing with no answer" },
  { v: "vm", label: "Straight to voicemail" },
  { v: "group", label: "Another phone rings" },
  { v: "queue", label: "A queue with a message" },
  { v: "unsure", label: "Not sure" },
] as const;

const afterOptions = [
  { v: "greet", label: "A greeting with the next step" },
  { v: "vm", label: "Voicemail" },
  { v: "ring", label: "Ringing with no answer" },
  { v: "unsure", label: "Not sure" },
] as const;

type BusyV = (typeof busyOptions)[number]["v"];
type AfterV = (typeof afterOptions)[number]["v"];

const BUSY: Record<BusyV, { title: string; body: string; checks: string[] }> = {
  busy: {
    title: "This may be a capacity or overflow problem",
    body: "Your service may be out of call paths, or set to reject extra calls.",
    checks: [
      "How many calls at once your service allows",
      "What happens to the next caller when that limit is reached",
      "Whether forwarded calls or queued callers are using up call paths",
    ],
  },
  ring: {
    title: "Calls may have no time limit or next step",
    body: "The call rings, but nothing tells it where to go when nobody answers.",
    checks: ["How long phones ring before the call moves on", "Where unanswered calls go next: another group, a queue or voicemail"],
  },
  vm: {
    title: "Calls may be skipping your team",
    body: "Callers go to voicemail before anyone has a chance to answer.",
    checks: [
      "Whether phones are set to do not disturb or are offline",
      "Whether your business hours are set correctly",
      "Who checks the voicemail box, and how quickly",
    ],
  },
  group: {
    title: "A good start",
    body: "Another phone rings, so a free person can answer.",
    checks: ["What happens when that group is busy too", "Whether the callers who wait hear a message"],
  },
  queue: {
    title: "A good start",
    body: "Callers know they are waiting.",
    checks: ["How long callers wait before another option", "Whether enough people are answering at busy times"],
  },
  unsure: {
    title: "Start with a quick test",
    body: "You can find out in about ten to fifteen minutes.",
    checks: ["Run the Rush Hour Call Test below with a few coworkers"],
  },
};

const AFTER: Record<AfterV, string> = {
  greet: "After hours looks good. Check that the greeting still has the right hours and next step.",
  vm: "After hours, check the greeting tells callers your hours and when they will hear back, and that someone owns the voicemail box.",
  ring: "After hours, set a closing greeting with your hours and a next step, so callers are not left ringing.",
  unsure: "After hours, make an agreed test call after closing to hear what callers get.",
};

const svg = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const handset =
  "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384";

function Question<V extends string>({
  id,
  n,
  label,
  options,
  value,
  onPick,
}: {
  id: string;
  n: number;
  label: string;
  options: readonly { v: V; label: string }[];
  value: V | null;
  onPick: (v: V) => void;
}) {
  return (
    <div className={`ff-q${value ? " done" : ""}`} role="group" aria-labelledby={`${id}-l`}>
      <p className="ff-l" id={`${id}-l`}>
        <span>{n}</span>
        {label}
      </p>
      <div className="ff-os">
        {options.map((o) => (
          <button key={o.v} type="button" className="ff-o" aria-pressed={value === o.v} onClick={() => onPick(o.v)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function NextCaller() {
  const shown = useInBrowser();
  const [busy, setBusy] = useState<BusyV | null>(null);
  const [after, setAfter] = useState<AfterV | null>(null);
  const r = busy && after ? BUSY[busy] : null;

  return (
    <div className="finder ff" id="ml-next" hidden={!shown}>
      <div className="finder-top">
        <b>
          <svg {...svg}>
            <path d={handset} />
          </svg>
          What does your next caller hear?
        </b>
        <span>
          Two quick questions.
          <br />
          Nothing you click is saved or sent anywhere.
        </span>
      </div>
      <div className="ff-qs">
        <Question id="nq1" n={1} label="When your team is busy, what does the next caller get?" options={busyOptions} value={busy} onPick={setBusy} />
        <Question id="nq2" n={2} label="After hours, what do callers get?" options={afterOptions} value={after} onPick={setAfter} />
      </div>
      <div className="finder-out ff-out" aria-live="polite">
        <p className="hint" hidden={!!r}>
          Answer both questions to see the likely cause and what to check first.
        </p>
        {r && after && (
          <div className="ff-res">
            <span className="ff-k">What may be happening</span>
            <h4>{r.title}</h4>
            <p>{r.body}</p>
            <p>Check first:</p>
            <ul>
              {[...r.checks, AFTER[after]].map((t) => (
                <li key={t}>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <p className="ff-fine">An illustration based on your answers, not a remote diagnosis of your system.</p>
            <div className="ff-act">
              <Link className="btn btn-grad" href="/contact-us">
                Ask Atlantis to review my setup
              </Link>
              <a className="ff-reset" href="#rush-hour-call-test">
                Run the Rush Hour Call Test
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Calls-at-once estimator ----------

const counters = [
  { id: "e-in", label: "Incoming calls being answered", note: "At the same moment, during your busiest hour", start: 2 },
  { id: "e-out", label: "Outgoing calls", note: "Callbacks, confirmations and other calls your team makes", start: 1 },
  { id: "e-q", label: "Callers waiting in a queue", note: "On many systems, they still use a call path", start: 2 },
  { id: "e-fw", label: "Calls forwarded to cell phones", note: "Each one can use two call paths, one in and one out", start: 0 },
] as const;

type CounterId = (typeof counters)[number]["id"];

const rooms = [
  { r: 0, label: "None" },
  { r: 1, label: "Add 1" },
  { r: 25, label: "Add 25%" },
] as const;

// What's typed can be anything; the maths uses 0 to 200.
const clamp = (raw: string) => {
  const x = parseInt(raw, 10);
  return isNaN(x) || x < 0 ? 0 : Math.min(x, 200);
};

export function Estimator() {
  const shown = useInBrowser();
  const [vals, setVals] = useState<Record<CounterId, string>>(
    () => Object.fromEntries(counters.map((c) => [c.id, String(c.start)])) as Record<CounterId, string>,
  );
  const [room, setRoom] = useState<number>(1);

  const n = (id: CounterId) => clamp(vals[id]);
  const now = n("e-in") + n("e-out") + n("e-q") + n("e-fw") * 2;
  let plan = room === 0 ? now : room === 1 ? now + 1 : Math.ceil(now * 1.25);
  if (now === 0) plan = 0;
  const bw = (Math.round(plan * 0.1 * 10) / 10).toFixed(1);

  const step = (id: CounterId, d: number) =>
    setVals((v) => ({ ...v, [id]: String(Math.max(0, Math.min(200, (parseInt(v[id], 10) || 0) + d))) }));

  return (
    <div className="tool est" id="ml-est" hidden={!shown}>
      <div className="tool-top">
        <div>
          <b>Calls-at-once estimator</b>
          <span>Count calls from the same moment in your busiest hour.</span>
        </div>
        <span className="chip">Runs in your browser</span>
      </div>
      <div className="tool-in">
        {counters.map((c) => (
          <div className="row" key={c.id}>
            <div>
              <b>{c.label}</b>
              <small>{c.note}</small>
            </div>
            <div className="step-ctl">
              <button type="button" aria-label="Fewer" onClick={() => step(c.id, -1)}>
                &minus;
              </button>
              <input
                type="number"
                id={c.id}
                min={0}
                max={200}
                value={vals[c.id]}
                inputMode="numeric"
                aria-label={c.label}
                onChange={(e) => setVals((v) => ({ ...v, [c.id]: e.target.value }))}
              />
              <button type="button" aria-label="More" onClick={() => step(c.id, 1)}>
                +
              </button>
            </div>
          </div>
        ))}
        <div className="row">
          <div>
            <b>Room to grow</b>
            <small>For busier days and new staff</small>
          </div>
          <div className="ff-os est-room" role="group" aria-label="Room to grow">
            {rooms.map((o) => (
              <button key={o.r} type="button" className="ff-o" aria-pressed={room === o.r} onClick={() => setRoom(o.r)}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="out">
        <p className="out-h">Your estimate</p>
        <div className="tiles">
          <div className="tile">
            <b id="e-now">{now}</b>
            <span>Calls at the same moment</span>
          </div>
          <div className="tile lit">
            <b id="e-plan">{plan}</b>
            <span>Planning estimate</span>
          </div>
          <div className="tile">
            <b id="e-bw">{bw}</b>
            <span>Mbps each way for these calls</span>
          </div>
        </div>
        <div className="tool-foot">
          <small>
            An educational estimate only. Conferences, held calls and different services can use capacity differently. Confirm the number with your
            provider. Bandwidth assumes about 100 Kbps each way per call.
          </small>
          <Link className="btn btn-grad" href="/contact-us">
            Check it with our team
          </Link>
        </div>
      </div>
    </div>
  );
}
