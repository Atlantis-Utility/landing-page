"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

// The interactive parts of /blog/sip-phone: the FAQ accordion, the table of
// contents that follows your scroll and the "Will My Phones Work?" checker.
// Everything runs in the browser; nothing is stored or sent anywhere.

// True only in the browser after hydration, false on the server. The checker
// stays hidden without JavaScript, as in the original page (the "Where your
// phones probably stand" table is always shown, so nothing is lost).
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
              id={`sp-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`sp-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`sp-a${i + 1}`} role="region" aria-labelledby={`sp-q${i + 1}`}>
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

// ---------- Will My Phones Work? ----------

type QKey = "pw1" | "pw2" | "pw3" | "pw4";
type Answers = Partial<Record<QKey, string>>;

// `ip`: the question only shows for an IP phone or "Not sure" (question 1).
const questions: { key: QKey; label: string; ip: boolean; options: { v: string; label: string }[] }[] = [
  {
    key: "pw1",
    label: "What kind of phone is it?",
    ip: false,
    options: [
      { v: "ip", label: "An IP desk phone (network ports on the back)" },
      { v: "analog", label: "An analog phone or fax" },
      { v: "digital", label: "A phone from an older office system" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "pw2",
    label: "Do you own it?",
    ip: true,
    options: [
      { v: "bought", label: "Yes, we bought it outright" },
      { v: "rented", label: "It's rented or came from our provider" },
      { v: "used", label: "We bought it used" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "pw3",
    label: "Has your old provider released it?",
    ip: true,
    options: [
      { v: "yes", label: "Yes, in writing" },
      { v: "no", label: "No" },
      { v: "unsure", label: "Not sure" },
    ],
  },
  {
    key: "pw4",
    label: "Does it still get software updates?",
    ip: true,
    options: [
      { v: "yes", label: "Yes" },
      { v: "no", label: "No" },
      { v: "unsure", label: "Not sure" },
    ],
  },
];

type Result = { k: string; title: string; why: string[]; next: ReactNode[] };

// The same rules as the original page's script, in the same order. Returns
// null until enough questions are answered.
function check(a: Answers): Result | null {
  const type = a.pw1;
  if (!type) return null;
  const ip = type === "ip" || type === "unsure";
  if (ip && !(a.pw2 && a.pw3 && a.pw4)) return null;

  const why: string[] = [];
  const next: ReactNode[] = [];

  if (type === "analog") {
    why.push(
      "Analog phones and fax machines join a SIP system through an analog telephone adapter. The adapter does the SIP part, and the phone stays the same.",
    );
    next.push("Plan one adapter port per phone or fax. We set adapters up before they ship and manage them remotely.");
    next.push("For a fax machine, send a real test fax to your most important contacts before you rely on it.");
    return { k: "Good news", title: "It works through an adapter", why, next };
  }

  if (type === "digital") {
    why.push(
      "Phones made for an older office system speak that system's own language, not SIP, so they usually can't sign in to a new SIP provider.",
    );
    next.push(
      <>
        <strong>Keep the system.</strong> If it still works well, SIP trunking can replace the lines feeding it while your phones stay.
      </>,
    );
    next.push(
      <>
        <strong>Or replace the phones.</strong> We&apos;ll recommend a phone for each person on one itemized quote.
      </>,
    );
    return { k: "Usually not", title: "This phone only talks to its own system", why, next };
  }

  const ok = type === "ip" && a.pw2 === "bought" && a.pw3 === "yes" && a.pw4 === "yes";
  if (type === "unsure")
    next.push(
      <>
        <strong>Find out what it is first.</strong> Turn the phone over and check the label and ports. <a href="#identify">Here&apos;s how.</a>
      </>,
    );
  if (a.pw2 === "rented")
    next.push(
      <>
        <strong>Ownership.</strong> Ask your provider to unlock and release it, or plan to replace it.
      </>,
    );
  if (a.pw2 === "used")
    next.push(
      <>
        <strong>Ownership.</strong> A used phone can still be registered to its previous owner. Get the release confirmed by the seller.
      </>,
    );
  if (a.pw2 === "unsure")
    next.push(
      <>
        <strong>Ownership.</strong> Check your agreement before you move, reset or sell the phone.
      </>,
    );
  if (a.pw3 !== "yes")
    next.push(
      <>
        <strong>Release.</strong> A factory reset won&apos;t free it. Ask whoever set it up, usually your old provider, to release it by MAC address,
        in writing.
      </>,
    );
  if (a.pw4 === "no")
    next.push(
      <>
        <strong>Updates.</strong> Without security updates it&apos;s a risk on your network. Plan to replace it, ideally as part of the switch.
      </>,
    );
  if (a.pw4 === "unsure")
    next.push(
      <>
        <strong>Updates.</strong> Check the manufacturer&apos;s support policy for the exact model.
      </>,
    );

  if (ok) {
    why.push("It's an IP phone you own, your old provider has released it, and it still gets updates.");
    next.push("Send us the full model and we'll confirm it works with our system, then test one before moving everyone.");
    return { k: "Looks good", title: "Likely to work, pending our check", why, next };
  }
  if (a.pw4 === "no") return { k: "Plan ahead", title: "Plan to replace this phone", why, next };
  return { k: "Not ready yet", title: "Sort these out before switch day", why, next };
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

export function PhoneCheck() {
  const shown = useInBrowser();
  const [answers, setAnswers] = useState<Answers>({});
  const [model, setModel] = useState("");
  const first = useRef<HTMLDivElement>(null);
  const type = answers.pw1;
  // Before question 1 is answered every question shows, as in the original.
  const showIp = !type || type === "ip" || type === "unsure";
  const result = check(answers);
  const m = model.trim();

  const reset = () => {
    setAnswers({});
    setModel("");
    first.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="finder ff" id="phone-check" hidden={!shown}>
      <div className="finder-top">
        <b>
          <svg {...svg}>
            <rect x="5" y="2" width="14" height="20" rx="2" />
            <path d="M12 18h.01" />
            <path d="m9 9 2 2 4-4" />
          </svg>
          Will My Phones Work?
        </b>
        <span>
          Four quick questions per phone.
          <br />
          Nothing you click or type is saved or sent anywhere.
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
            data-ip={q.ip ? "" : undefined}
            hidden={q.ip && !showIp}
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
        <div className="ff-q ff-model">
          <label className="ff-l" htmlFor="pw-model">
            <span>5</span>Make and model <em>(optional)</em>
          </label>
          <div className="ff-os">
            <input
              id="pw-model"
              type="text"
              maxLength={60}
              autoComplete="off"
              placeholder="For example, Yealink SIP-T54W"
              value={model}
              onChange={(e) => setModel(e.target.value)}
            />
          </div>
        </div>
      </div>
      <div className="finder-out ff-out" aria-live="polite">
        <p className="hint" hidden={!!result}>
          Answer the questions to see where this phone stands and what to do next.
        </p>
        {result && (
          <div className="ff-res">
            <span className="ff-k">{result.k}</span>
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
                <p>What to do next:</p>
                <ul>
                  {result.next.map((n, i) => (
                    <li key={i}>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {m && (
              <p className="ff-sum">
                Phone checked: <strong>{m}</strong>
              </p>
            )}
            <p className="ff-fine">Self-check only, based on your answers. Your provider confirms whether a model works with its system.</p>
            <div className="ff-act">
              <Link className="btn btn-grad" href="/contact-us">
                Send us your make and model
              </Link>
              <button type="button" className="ff-reset" onClick={reset}>
                Check another phone
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
