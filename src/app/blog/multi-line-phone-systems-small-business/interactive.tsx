"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

// The interactive parts of /blog/multi-line-phone-systems-small-business: the
// FAQ accordion, the table of contents that follows your scroll and the
// "Build your setup" planner. Everything runs in the browser; nothing is
// stored or sent anywhere.

// True only in the browser after hydration, false on the server. The planner
// stays hidden without JavaScript, as in the original page (every table is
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
              id={`sb-q${i + 1}`}
              aria-expanded={open === i}
              aria-controls={`sb-a${i + 1}`}
              onClick={() => setOpen(open === i ? null : i)}
            >
              {item.q}
              <i aria-hidden="true" />
            </button>
          </h3>
          <div className="fa" id={`sb-a${i + 1}`} role="region" aria-labelledby={`sb-q${i + 1}`}>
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

// ---------- Build your setup ----------
//
// Plan rules follow the compare table in src/content/plans.ts (and the
// published pricing and features pages, checked December 20, 2026):
//   Basic: main number, extensions, menu, hours routing, voicemail to email,
//     mobile app, hold, transfer.
//   Pro: ring and hunt groups, simultaneous ring, busy lamp field, call park,
//     intercom, paging, call recording, 250 texts.
//   Premium: call queues, CRM integrations, screen pops, attendant console,
//     1,000 texts.
//   Enterprise: multi-site management, device inventory, hoteling.
//   Add-ons on any plan: AI receptionist, overhead paging, fax to email.
// If any of these change, update this tool and the post.

const roles = [
  { id: "fd", label: "Front desk", note: "Answers for everyone, holds and transfers calls", start: 1, aria: "front desk" },
  { id: "sp", label: "Specialists", note: "Owner, advisors, estimators: customers ask for them", start: 2, aria: "specialists" },
  { id: "mv", label: "On the move", note: "Shop floor, kitchen, warehouse", start: 0, aria: "on the move" },
  { id: "fl", label: "In the field", note: "Technicians, agents, remote staff", start: 2, aria: "in the field" },
  { id: "sh", label: "Shared spaces", note: "Lobby, break room, conference room", start: 0, aria: "shared spaces" },
] as const;

type RoleId = (typeof roles)[number]["id"];

const needs = [
  { n: "share", label: "Several people answer the same calls" },
  { n: "wait", label: "Callers often wait for someone" },
  { n: "rec", label: "We want to record calls" },
  { n: "text", label: "Customers want to text us" },
  { n: "crm", label: "We work from a CRM all day" },
  { n: "ai", label: "Calls go unanswered when we are busy or closed" },
  { n: "multi", label: "We want to manage several sites from one place" },
  { n: "copper", label: "We have fax, alarm, elevator or gate lines" },
] as const;

type NeedId = (typeof needs)[number]["n"];

const planNames = ["Basic", "Pro", "Premium", "Enterprise"] as const;

// What's typed can be anything; the maths uses 0 to 99.
const clamp = (raw: string) => {
  const x = parseInt(raw, 10);
  return isNaN(x) || x < 0 ? 0 : Math.min(x, 99);
};

const pl = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

function List({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((s) => (
        <li key={s}>
          <span>{s}</span>
        </li>
      ))}
    </ul>
  );
}

export function SetupBuilder() {
  const shown = useInBrowser();
  const [vals, setVals] = useState<Record<RoleId, string>>(
    () => Object.fromEntries(roles.map((r) => [r.id, String(r.start)])) as Record<RoleId, string>,
  );
  const [on, setOn] = useState<Partial<Record<NeedId, boolean>>>({});

  const step = (id: RoleId, d: number) =>
    setVals((v) => ({ ...v, [id]: String(Math.max(0, Math.min(99, (parseInt(v[id], 10) || 0) + d))) }));

  const fd = clamp(vals.fd);
  const sp = clamp(vals.sp);
  const mv = clamp(vals.mv);
  const fl = clamp(vals.fl);
  const sh = clamp(vals.sh);
  const ppl = fd + sp + mv + fl;
  const desk = fd + sp + sh;
  const any = ppl + sh;

  let lvl = 0;
  const why: string[] = [];
  if (fd > 0) {
    lvl = Math.max(lvl, 1);
    why.push("Busy lamp field, call park and intercom for the front desk");
  }
  if (on.share || mv > 0) {
    lvl = Math.max(lvl, 1);
    why.push("Ring groups, so the first free person answers");
  }
  if (mv > 0) {
    lvl = Math.max(lvl, 1);
    why.push("Paging, so people on the move can be called to a phone");
  }
  if (on.rec) {
    lvl = Math.max(lvl, 1);
    why.push("Call recording");
  }
  if (on.text) {
    lvl = Math.max(lvl, 1);
    why.push("Business texting");
  }
  if (on.wait) {
    lvl = Math.max(lvl, 2);
    why.push("Call queues with a message for callers who wait");
  }
  if (on.crm) {
    lvl = Math.max(lvl, 2);
    why.push("CRM integrations and screen pops");
  }
  if (on.multi) {
    lvl = 3;
    why.push("Multi-site management, device inventory and hoteling");
  }
  const plan = planNames[lvl];

  const phones: string[] = [];
  if (fd) phones.push(`${pl(fd, "front desk phone", "front desk phones")} with busy lamp field keys, such as the Grandstream GXP2160`);
  if (sp) phones.push(`${pl(sp, "mid-range desk phone", "mid-range desk phones")} for specialists, such as the Yealink SIP-T54W, plus the mobile app`);
  if (mv) phones.push(`${pl(mv, "cordless handset", "cordless handsets")}, such as the Yealink W73P (up to 10 on one W70B base)`);
  if (fl) phones.push(`${pl(fl, "person", "people")} on the mobile app, with no desk phone needed`);
  if (sh) phones.push(`${pl(sh, "simple shared phone", "simple shared phones")}, such as the Yealink SIP-T53, so anyone can reach help and dial 911`);

  const later: string[] = [];
  if (!on.wait && lvl < 2 && (fd || on.share)) later.push("Call queues (Premium), if callers start to wait");
  if (!on.rec && lvl < 1) later.push("Call recording (Pro), if you need it for training");
  later.push(
    on.ai
      ? "The AI receptionist add-on, to answer when your team is busy or closed"
      : "The AI receptionist add-on, if calls start going unanswered",
  );
  if (mv) later.push("Overhead paging (add-on), if people cannot hear phones where they work");

  return (
    <div className="tool est plan" id="sb-plan" hidden={!shown}>
      <div className="tool-top">
        <div>
          <b>Build your setup</b>
          <span>How many people in each role, and what you need. Nothing you enter is saved or sent.</span>
        </div>
        <span className="chip">Runs in your browser</span>
      </div>
      <div className="tool-in">
        {roles.map((r) => (
          <div className="row" key={r.id}>
            <div>
              <b>{r.label}</b>
              <small>{r.note}</small>
            </div>
            <div className="step-ctl">
              <button type="button" aria-label={`Fewer ${r.aria}`} onClick={() => step(r.id, -1)}>
                &minus;
              </button>
              <input
                type="number"
                id={`p-${r.id}`}
                min={0}
                max={99}
                value={vals[r.id]}
                inputMode="numeric"
                aria-label={r.label}
                onChange={(e) => setVals((v) => ({ ...v, [r.id]: e.target.value }))}
              />
              <button type="button" aria-label={`More ${r.aria}`} onClick={() => step(r.id, 1)}>
                +
              </button>
            </div>
          </div>
        ))}
        <div className="row needs">
          <div>
            <b>What do you need?</b>
            <small>Tick all that apply</small>
          </div>
          <div className="ff-os" role="group" aria-label="What do you need?">
            {needs.map((o) => (
              <button
                key={o.n}
                type="button"
                className="ff-o"
                aria-pressed={!!on[o.n]}
                onClick={() => setOn((s) => ({ ...s, [o.n]: !s[o.n] }))}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="out" aria-live="polite">
        <p className="out-h">Your starting setup</p>
        <div className="tiles">
          <div className="tile">
            <b id="o-ppl">{ppl}</b>
            <span>People who take calls</span>
          </div>
          <div className="tile">
            <b id="o-desk">{desk}</b>
            <span>Desk phones</span>
          </div>
          <div className="tile lit">
            <b id="o-plan">{any === 0 ? "-" : plan}</b>
            <span>Plan that includes what you ticked</span>
          </div>
        </div>
        <div className="plan-res" id="o-res">
          {any === 0 ? (
            <p>Add the people in each role to see a starting setup.</p>
          ) : (
            <>
              <h4>Phones</h4>
              <List items={phones} />
              <h4>Why {plan}</h4>
              <List
                items={
                  why.length
                    ? why
                    : ["Basic covers a main number, a phone menu, an extension for each person, voicemail to email and the mobile app"]
                }
              />
              <h4>Add when needed</h4>
              <List items={later} />
              {on.copper && (
                <p className="ff-warn">
                  <b>Lines on copper:</b> fax machines and call boxes usually connect through an adapter. Fire alarms, security alarms and elevator
                  phones are confirmed with your monitoring company or against local requirements, and tested, before the old line is canceled.
                </p>
              )}
            </>
          )}
        </div>
        <div className="tool-foot">
          <small>
            A starting point based on the features in our published plans, not a quote. Your quote confirms phones, features and call capacity.
          </small>
          <Link className="btn btn-grad" href="/contact-us">
            Talk this setup through with us
          </Link>
        </div>
      </div>
    </div>
  );
}
