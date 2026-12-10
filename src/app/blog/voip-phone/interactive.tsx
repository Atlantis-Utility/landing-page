"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// The interactive parts of /blog/voip-phone: the FAQ accordion, the table of
// contents that follows your scroll, and the "match the phone to the person"
// planner. Everything runs in the browser; nothing is sent anywhere.

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="faq">
      {items.map((item, i) => (
        <div key={item.q} className={`fi${open === i ? " open" : ""}`}>
          <h3>
            <button
              className="fq"
              type="button"
              id={`avp-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`avp-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`avp-a${i + 1}`} role="region" aria-labelledby={`avp-q${i + 1}`}>
            <p>{item.a}</p>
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

const rows = [
  { key: "a", title: "On the phone all day", hint: "Reception, front desk, dispatch, service desk", label: "people on the phone all day", start: 2, max: 500 },
  { key: "b", title: "At a desk, but sometimes away", hint: "Managers, office staff, hybrid workers", label: "people at a desk but sometimes away", start: 4, max: 500 },
  { key: "c", title: "Out in the field or fully remote", hint: "Sales reps, techs, drivers, home workers", label: "people in the field or remote", start: 3, max: 500 },
  { key: "d", title: "Fax machines, door phones, break room phones", hint: "Count each device, not each person", label: "analog devices", start: 1, max: 200 },
] as const;

type Key = (typeof rows)[number]["key"];

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function PhonePlanner() {
  const [counts, setCounts] = useState<Record<Key, number>>({ a: 2, b: 4, c: 3, d: 1 });
  const set = (k: Key, v: number, max: number) =>
    setCounts((c) => ({ ...c, [k]: Math.min(max, Math.max(0, Number.isFinite(v) ? Math.floor(v) : 0)) }));

  const { a, b, c, d } = counts;
  const desk = a + b;
  const app = b + c;
  const people = a + b + c;

  const todo: string[] = [];
  if (people > 0) todo.push(`${plural(people, "business extension", "business extensions")} in total, one for each person.`);
  if (desk > 0) todo.push(`${plural(desk, "network port", "network ports")} with PoE at the desks, so each desk phone runs on one cable.`);
  if (desk > 0) todo.push("A battery backup (UPS) on the router and network switch, so desk phones ride out short outages.");
  if (app > 0) todo.push("A question for your provider: how is each app user's 911 location set, and how is it kept current when they work from home?");
  if (c > 0) todo.push("Business caller ID on every app, so customers see the company number, not a personal cell.");
  if (d > 0) todo.push("A list of each fax, door or break room device and what it does, before ordering adapters.");
  if (a > 0) todo.push("A ring group for the busy seats, so the first person who is free picks up.");
  if (!todo.length) todo.push("Add your team above to build your list.");

  return (
    <div className="tool" id="avp-planner">
      <div className="tool-top">
        <div>
          <b>Match the phone to the person</b>
          <span>Count your people by how they work. We&apos;ll do the math.</span>
        </div>
        <span className="chip">Runs in your browser, nothing is sent</span>
      </div>
      <div className="tool-in">
        <div className="rows">
          {rows.map((r) => (
            <div key={r.key} className="row">
              <div>
                <b>{r.title}</b>
                <small>{r.hint}</small>
              </div>
              <div className="step-ctl">
                <button type="button" aria-label={`Fewer ${r.label}`} onClick={() => set(r.key, counts[r.key] - 1, r.max)}>
                  &minus;
                </button>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={r.max}
                  value={counts[r.key]}
                  aria-label={r.label[0].toUpperCase() + r.label.slice(1)}
                  onChange={(e) => set(r.key, Number.parseInt(e.target.value, 10), r.max)}
                />
                <button type="button" aria-label={`More ${r.label}`} onClick={() => set(r.key, counts[r.key] + 1, r.max)}>
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="out" aria-live="polite">
          <div className="out-h">Your starting phone list</div>
          <div className="tiles">
            <div className="tile lit">
              <b>{desk}</b>
              <span>Desk IP phones</span>
            </div>
            <div className="tile lit">
              <b>{app}</b>
              <span>Softphone app logins</span>
            </div>
            <div className="tile">
              <b>{d}</b>
              <span>Adapter (ATA) ports</span>
            </div>
          </div>
          <ul className="todo">
            {todo.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="tool-foot">
            <small>A starting point for the conversation, not a quote. A good provider should still look at what you already have.</small>
            <Link className="btn btn-ink" href="/contact-us">
              Talk through this list with us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
