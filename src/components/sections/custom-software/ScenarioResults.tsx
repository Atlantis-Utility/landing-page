import { ArrowRight, Check, FileText, Microphone, WarningCircle } from "@phosphor-icons/react/ssr";
import type { ComponentType } from "react";
import type { ScenarioKey } from "./scenarios";

// The finished work for each everyday job, drawn as the document or schedule
// the business would end up with. Made-up names and amounts.

const Total = ({ label, value }: { label: string; value: string }) => (
  <p className="flex justify-between border-t border-line pt-2.5 font-bold">
    <span>{label}</span>
    <span className="tabular-nums">{value}</span>
  </p>
);

function Quote() {
  return (
    <>
      <p className="font-display text-title font-bold">Quote for Alder Law Office</p>
      <p className="mt-1 text-ink/65">Weekly office cleaning, 2,400 sq ft</p>
      <ul className="mt-5 grid gap-2.5 pb-3">
        {[
          ["Office cleaning, 4 visits", "$480"],
          ["Inside windows, monthly", "$95"],
          ["Kitchen supplies", "$40"],
        ].map(([a, b]) => (
          <li key={a} className="flex justify-between gap-4">
            <span>{a}</span>
            <span className="tabular-nums">{b}</span>
          </li>
        ))}
      </ul>
      <Total label="Per month" value="$615" />
      <p className="mt-5 rounded-[0.75rem] bg-amber/15 px-3.5 py-3 text-ink/80">
        They asked for Friday evenings, but your price list has no evening rate. Please add one before sending.
      </p>
    </>
  );
}

function Schedule() {
  const rows = [
    { t: "1:00", n: "R. Patel", d: "Cleaning" },
    { t: "2:00", n: "L. Morgan", d: "Cleaning, from the waitlist", was: "T. Nguyen" },
    { t: "3:00", n: "S. Ortiz", d: "Check-up" },
    { t: "4:00", n: "J. Kim", d: "Filling" },
  ];
  return (
    <>
      <p className="font-display text-title font-bold">Tomorrow afternoon</p>
      <ul className="mt-3">
        {rows.map((r) => (
          <li key={r.t} className={`grid grid-cols-[3rem_minmax(0,1fr)] px-3 py-3 -mx-3 ${r.was ? "rounded-[0.75rem] bg-amber/20" : ""}`}>
            <span className="tabular-nums text-ink/65">{r.t}</span>
            <span>
              {r.was && <s className="mr-2 text-ink/60">{r.was}</s>}
              <span className="font-bold">{r.n}</span>
              <span className="block text-ink/70">{r.d}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Paperwork() {
  const files = [
    { n: "Photo ID", d: "Day 1" },
    { n: "Last year’s tax return", d: "Day 2" },
    { n: "Bank statements, Oct to Dec", d: "Day 2" },
    { n: "Signed engagement letter", d: "Day 5, after a reminder" },
  ];
  return (
    <>
      <p className="font-display text-title font-bold">Brightwater Bakery</p>
      <p className="mt-1 text-ink/65">4 of 4 documents received</p>
      <div className="mt-4 grid grid-cols-4 gap-1">
        {files.map((f) => (
          <span key={f.n} className="h-1.5 rounded-full bg-status-free" />
        ))}
      </div>
      <ul className="mt-5 grid gap-4">
        {files.map((f) => (
          <li key={f.n} className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
              <FileText size={17} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{f.n}</span>
              <span className="text-ink/65">{f.d}</span>
            </span>
            <Check size={18} weight="bold" className="mt-2 shrink-0 text-status-free" />
          </li>
        ))}
      </ul>
    </>
  );
}

function Payments() {
  const rows = [
    { n: "Harlow Studio", a: "$1,240", s: "Paid after the first reminder", done: true },
    { n: "Pine Street Cafe", a: "$385", s: "Paid after the second reminder", done: true },
    { n: "Westgate Rentals", a: "$2,100", s: "Reminder sent, 3 days late" },
    { n: "Corner Print Shop", a: "$760", s: "Over to you, 21 days late", you: true },
  ];
  return (
    <>
      <p className="font-display text-title font-bold">Follow-ups this month</p>
      <ul className="mt-3">
        {rows.map((r) => (
          <li key={r.n} className="border-b border-line-light py-3 last:border-b-0 last:pb-0">
            <p className="flex justify-between gap-4 font-bold">
              <span>{r.n}</span>
              <span className={`tabular-nums ${r.done ? "text-ink/60 line-through" : ""}`}>{r.a}</span>
            </p>
            <p className={r.done ? "text-status-free" : r.you ? "font-bold text-brand-strong" : "text-ink/70"}>{r.s}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

function JobNotes() {
  return (
    <>
      <div className="flex gap-3 rounded-[1rem] rounded-bl-sm bg-sand p-3.5 text-ink/80">
        <Microphone size={18} className="mt-0.5 shrink-0 text-brand" />
        <p>“Swapped the capacitor, about an hour and a half. The filter’s in bad shape, so I should come back next week with a new one.”</p>
      </div>
      <p className="mt-6 font-display text-title font-bold">Work order 3057</p>
      <dl className="mt-2">
        {[
          ["Work done", "Capacitor replaced"],
          ["Parts", "1 capacitor"],
          ["Labor", "1.5 hours"],
          ["Next visit", "Next week, new filter"],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-line-light py-2.5 last:border-b-0 last:pb-0">
            <dt className="text-ink/65">{k}</dt>
            <dd className="text-right font-bold">{v}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function Report() {
  const days = [
    { d: "Mon", n: 6 },
    { d: "Tue", n: 8 },
    { d: "Wed", n: 3 },
    { d: "Thu", n: 9 },
    { d: "Fri", n: 7 },
  ];
  return (
    <>
      <p className="font-display text-title font-bold">Last week</p>
      <p className="mt-1 text-ink/65">33 jobs completed</p>
      <div className="mt-5 grid grid-cols-5 items-end gap-2.5">
        {days.map((x) => (
          <div key={x.d} className="text-center">
            <span className="text-xs font-bold tabular-nums">{x.n}</span>
            <span className={`mt-1 block rounded-[0.5rem] ${x.n === 3 ? "bg-brand" : "bg-brand/20"}`} style={{ height: `${x.n * 0.7}rem` }} />
          </div>
        ))}
      </div>
      <div className="mt-1.5 grid grid-cols-5 gap-2.5 text-center text-xs text-ink/65">
        {days.map((x) => (
          <span key={x.d}>{x.d}</span>
        ))}
      </div>
      <p className="mt-5 flex gap-2.5">
        <WarningCircle size={20} weight="fill" className="mt-px shrink-0 text-brand" />
        Wednesday was slow because two jobs were moved to Thursday.
      </p>
      <p className="mt-3 flex gap-2.5">
        <ArrowRight size={20} className="mt-px shrink-0 text-ink/55" />
        Four quotes are still waiting for an answer.
      </p>
    </>
  );
}

export const results: Record<ScenarioKey, ComponentType> = {
  quotes: Quote,
  cancellations: Schedule,
  paperwork: Paperwork,
  payments: Payments,
  jobnotes: JobNotes,
  report: Report,
};
