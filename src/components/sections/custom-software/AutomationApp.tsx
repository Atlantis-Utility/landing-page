import {
  Bell,
  CalendarCheck,
  ChartBar,
  Check,
  CheckCircle,
  EnvelopeSimple,
  Files,
  FileText,
  MagnifyingGlass,
  Plus,
  Receipt,
  Scales,
  Sparkle,
  UserCircle,
  Wrench,
} from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { Photo } from "@/components/sections/shared-sms/AppPreview";

// Hero picture: an automations app in the same style as the Atlantis portal.
// The list of automations is on the left, the steps of one of them are laid out
// as a workflow in the middle, and what's waiting for a person is on the right.
// Names and amounts are made up. Phones see the workflow and the approval.

function Toggle({ on }: { on: boolean }) {
  return (
    <span className={`flex h-4 w-7 shrink-0 items-center rounded-full p-0.5 ${on ? "justify-end bg-brand" : "bg-line"}`}>
      <span className="size-3 rounded-full bg-card" />
    </span>
  );
}

const automations = [
  { Icon: Receipt, name: "Supplier invoices", on: true, active: true },
  { Icon: FileText, name: "Quote requests", on: true },
  { Icon: CalendarCheck, name: "Waitlist", on: true },
  { Icon: Files, name: "Client paperwork", on: true },
  { Icon: Wrench, name: "Job notes", on: true },
  { Icon: ChartBar, name: "Weekly report", on: false },
];

const recent = [
  { name: "Northside Electric", note: "Entered", amount: "$312.40" },
  { name: "Harbor Paper Co.", note: "Entered", amount: "$96.15" },
  { name: "Delta Tools", note: "Price checked by Sam", amount: "$540.00" },
];

const enter = (delay: number) => ({
  className: "motion-safe:animate-[sms-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both]",
  style: { animationDelay: `${delay}s` },
});

function Node({ icon, kind, title, delay, children, ai = false }: { icon: ReactNode; kind: string; title: string; delay: number; children?: ReactNode; ai?: boolean }) {
  const e = enter(delay);
  return (
    <div
      className={`w-full rounded-[1rem] border bg-card p-3.5 shadow-[0_12px_28px_-20px_rgb(0_0_0/0.4)] ${ai ? "border-brand/40" : "border-line-light"} ${e.className}`}
      style={e.style}
    >
      <div className="flex items-center gap-3">
        <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${ai ? "bg-brand-gradient text-on-dark" : "bg-brand/10 text-brand-strong"}`}>
          {icon}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[0.6875rem] text-ink/60">{kind}</p>
          <p className="font-bold">{title}</p>
        </div>
        <CheckCircle size={18} weight="fill" className="shrink-0 text-status-free" />
      </div>
      {children}
    </div>
  );
}

const Line = () => (
  <svg viewBox="0 0 12 24" className="mx-auto block h-6 w-3 text-brand">
    <line x1="6" y1="0" x2="6" y2="24" stroke="currentColor" strokeWidth="2" className="flow-line" />
  </svg>
);

export function AutomationApp() {
  return (
    <figure>
      <div
        aria-hidden="true"
        className="overflow-hidden rounded-[1.25rem] border border-on-dark/10 bg-paper text-[0.8125rem] leading-[1.35] text-ink shadow-[0_50px_100px_-50px_rgb(0_0_0/0.8)] select-none"
      >
        <div className="flex h-14 items-center gap-4 border-b border-line-light bg-card px-4 sm:h-16 sm:px-5">
          <p className="font-display text-body-sm font-bold">Automations</p>
          <div className="ml-auto hidden w-60 items-center gap-2 rounded-[0.75rem] border border-line-light px-3 py-1.5 text-ink/55 md:flex">
            <MagnifyingGlass size={14} /> Search automations
          </div>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 font-bold text-on-dark md:ml-0">
            <Plus size={13} weight="bold" /> New
          </span>
          <Bell size={18} className="hidden text-ink/70 sm:block" />
          <Photo who="sam" size="sm" />
        </div>

        <div className="grid lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[14rem_minmax(0,1fr)_18rem]">
          <ul className="hidden content-start gap-1 border-r border-line-light bg-card p-3 lg:grid">
            {automations.map(({ Icon, name, on, active }) => (
              <li
                key={name}
                className={`flex items-center gap-2.5 rounded-[0.75rem] px-3 py-3 ${active ? "bg-brand/10 font-bold text-brand-strong" : "text-ink/80"}`}
              >
                <Icon size={17} className="shrink-0" />
                <span className="flex-1">{name}</span>
                <Toggle on={on} />
              </li>
            ))}
          </ul>

          {/* The workflow, on a dotted canvas. */}
          <div className="bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] bg-[length:18px_18px] px-4 py-6 sm:px-8 lg:py-8">
            <div className="mx-auto max-w-[31rem]">
              <Node icon={<EnvelopeSimple size={17} />} kind="When" title="An invoice arrives by email" delay={0.5} />
              <Line />
              <Node icon={<Sparkle size={17} weight="fill" />} kind="AI step" title="Read the invoice" delay={0.9} ai>
                <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                  {["Ridgeline Supply", "$758.26", "Due Jan 15"].map((t) => (
                    <span key={t} className="rounded-full bg-amber/20 px-2.5 py-1 font-bold text-subhead">
                      {t}
                    </span>
                  ))}
                </div>
              </Node>
              <Line />
              <Node icon={<Scales size={17} />} kind="Check" title="Compare with the purchase order" delay={1.3} />
              <svg viewBox="0 0 400 36" preserveAspectRatio="none" className="block h-9 w-full">
                <path d="M200 0 C200 22 100 14 100 36" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" className="flow-line text-brand" />
                <path d="M200 0 C200 22 300 14 300 36" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" className="text-line" />
              </svg>
              <div className="grid grid-cols-2 gap-3">
                <div {...enter(1.7)} className="rounded-[1rem] border border-status-free/40 bg-card p-3.5 motion-safe:animate-[sms-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both]">
                  <span className="inline-block rounded-full bg-status-free/12 px-2.5 py-0.5 text-xs font-bold text-status-free">It matches</span>
                  <p className="mt-2 font-bold">Enter it in accounting</p>
                </div>
                <div {...enter(1.7)} className="rounded-[1rem] border border-line-light bg-card p-3.5 motion-safe:animate-[sms-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both]">
                  <span className="inline-block rounded-full bg-sand px-2.5 py-0.5 text-xs font-bold text-ink/70">It doesn’t</span>
                  <p className="mt-2 font-bold">Ask someone to look</p>
                </div>
              </div>
            </div>
          </div>

          {/* Where a person comes in. */}
          <div className="border-t border-line-light bg-card p-4 sm:p-5 lg:col-span-2 xl:col-span-1 xl:border-t-0 xl:border-l">
            <p className="flex items-center gap-2 font-bold">
              <UserCircle size={18} className="text-brand" /> Waiting for you
            </p>
            <div className="mt-3 rounded-[1rem] bg-sand p-4">
              <p className="text-ink/65">Ridgeline Supply, invoice 20418</p>
              <p className="mt-1 font-display text-title font-bold tabular-nums">$758.26</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-ink/70">
                <Check size={13} weight="bold" className="text-status-free" /> Matches purchase order 1182
              </p>
              <div className="mt-4 flex gap-2 text-center font-bold">
                <span className="flex-1 rounded-full bg-brand px-3 py-2 text-on-dark">Approve</span>
                <span className="flex-1 rounded-full border border-line bg-card px-3 py-2">Open</span>
              </div>
            </div>
            <div className="hidden xl:block">
              <p className="mt-6 font-bold">Done today</p>
              <ul className="mt-2 divide-y divide-line-light">
                {recent.map((r) => (
                  <li key={r.name} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="min-w-0">
                      <span className="block font-medium">{r.name}</span>
                      <span className="text-xs text-ink/60">{r.note}</span>
                    </span>
                    <span className="tabular-nums">{r.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-6 text-small text-on-dark/75">
        Example: supplier invoices are read, checked and entered for you. Your team only approves the payment.
      </figcaption>
    </figure>
  );
}
