import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowsLeftRight, CalendarBlank, CheckCircle, FileText, Lightning, Lock, Plus, Tag } from "@phosphor-icons/react/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "./AppPreview";
import { BrandLogo, type Brand } from "./BrandLogos";

// Six-card overview of the shared inbox, each with a small drawn preview of
// the feature and a link to the section (or page) that covers it.

function Frame({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="flex h-44 flex-col justify-center gap-2 overflow-hidden rounded-[1rem] bg-sand p-5 text-xs text-ink select-none">
      {children}
    </div>
  );
}

const Pill = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex items-center gap-1 rounded-full bg-card px-3 py-1.5 font-bold shadow-[0_1px_2px_rgb(0_0_0/0.06)] ${className}`}>
    {children}
  </span>
);

const logos: { brand: Brand; name: string; status: string }[] = [
  { brand: "hubspot", name: "HubSpot", status: "Available" },
  { brand: "google-sheets", name: "Google Sheets", status: "Available" },
  { brand: "google-contacts", name: "Google Contacts", status: "Available" },
  { brand: "microsoft-365", name: "Microsoft 365", status: "Available" },
  { brand: "microsoft-teams", name: "Microsoft Teams", status: "Available" },
  { brand: "webhook", name: "Webhooks", status: "Zapier, Make, n8n" },
  { brand: "whatsapp", name: "WhatsApp Business", status: "Early access" },
  { brand: "zoho", name: "Zoho CRM", status: "Early access" },
];

// A logo with a tooltip naming it. The top row opens below, the bottom row
// above, so the tooltip stays inside the card's frame.
function LogoTip({ brand, name, status, below }: { brand: Brand; name: string; status: string; below: boolean }) {
  return (
    <span className="group/tip relative flex">
      <span className="transition-transform duration-200 group-hover/tip:-translate-y-0.5">
        <BrandLogo brand={brand} />
      </span>
      <span
        className={`pointer-events-none absolute left-1/2 z-10 -translate-x-1/2 rounded-[0.625rem] bg-night px-2.5 py-1.5 text-center whitespace-nowrap text-on-dark opacity-0 shadow-[0_10px_24px_-8px_rgb(0_0_0/0.5)] transition duration-200 group-hover/tip:opacity-100 ${
          below ? "top-full mt-2 -translate-y-1 group-hover/tip:translate-y-0" : "bottom-full mb-2 translate-y-1 group-hover/tip:translate-y-0"
        }`}
      >
        <span className={`absolute left-1/2 size-2 -translate-x-1/2 rotate-45 bg-night ${below ? "-top-1" : "-bottom-1"}`} />
        <span className="relative block text-[0.6875rem] font-bold">{name}</span>
        <span className={`relative block text-[0.625rem] ${status === "Early access" ? "text-amber" : "text-on-dark/65"}`}>{status}</span>
      </span>
    </span>
  );
}

const cards: { title: string; body: string; link: { label: string; href: string }; art: ReactNode }[] = [
  {
    title: "Get a new number, or keep the one you have",
    body: "Pick a new local number or port your existing one. Registration and your first campaign review are included.",
    link: { label: "About number porting", href: "/number-porting" },
    art: (
      <Frame>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[0.875rem] bg-card p-3">
            <span className="flex size-7 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Plus size={14} weight="bold" />
            </span>
            <p className="mt-2 font-bold">New local number</p>
            <p className="tabular-nums text-ink/60">(805) 555-0142</p>
          </div>
          <div className="rounded-[0.875rem] bg-card p-3 ring-2 ring-brand">
            <span className="flex size-7 items-center justify-center rounded-full bg-brand text-on-dark">
              <ArrowsLeftRight size={14} weight="bold" />
            </span>
            <p className="mt-2 font-bold">Port your number</p>
            <p className="tabular-nums text-ink/60">(805) 555-0100</p>
          </div>
        </div>
        <Pill className="mx-auto">
          <CheckCircle size={12} weight="fill" className="text-status-free" /> Registered for business texting
        </Pill>
      </Frame>
    ),
  },
  {
    title: "Share one inbox and stay in step",
    body: "Everyone sees where the conversation left off, and who on the team sent each reply.",
    link: { label: "Shared inbox", href: "#inbox" },
    art: (
      <Frame>
        <p className="ml-auto max-w-[85%] rounded-[0.875rem] rounded-br-sm bg-brand px-3 py-2 text-on-dark">Your order is ready for pickup.</p>
        <p className="ml-auto inline-flex items-center gap-1 text-[0.6875rem] text-ink/60">
          <Lock size={10} /> Sent by Priya
        </p>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {(["sam", "jordan", "priya"] as const).map((who) => (
              <span key={who} className="rounded-full ring-2 ring-sand">
                <Photo who={who} size="sm" />
              </span>
            ))}
          </div>
          <span className="text-[0.6875rem] text-ink/60">3 teammates in this inbox</span>
        </div>
      </Frame>
    ),
  },
  {
    title: "Send the weekly texts automatically",
    body: "Reminders, payment notices and check-ins go out on schedule, and opt-outs are honored for you.",
    link: { label: "Workflows", href: "#workflows" },
    art: (
      <Frame>
        <div className="rounded-[0.875rem] bg-card p-3">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-[0.5rem] bg-brand/10 text-brand">
              <Lightning size={14} weight="fill" />
            </span>
            <span className="font-bold">Appointment reminders</span>
            <span className="ml-auto rounded-full bg-status-free/12 px-2 py-0.5 text-[0.625rem] font-bold text-status-free">Active</span>
          </div>
          <div className="mt-2.5 grid grid-cols-5 rounded-[0.5rem] bg-sand p-0.5 text-center text-[0.625rem] font-bold">
            {["Once", "Daily", "Weekdays", "Weekly", "Monthly"].map((o) => (
              <span key={o} className={`rounded-[0.375rem] py-1 ${o === "Weekly" ? "bg-night text-on-dark" : "text-ink/60"}`}>
                {o}
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[0.6875rem] text-ink/60">
            <span className="inline-flex items-center gap-1">
              <CalendarBlank size={11} /> Next: Mon 8:00 AM
            </span>
            <span className="inline-flex items-center gap-1">
              <CheckCircle size={11} weight="fill" className="text-status-free" /> Last: 24 of 24 sent
            </span>
          </div>
        </div>
      </Frame>
    ),
  },
  {
    title: "Start from a ready-made template",
    body: "Over 40 templates for appointments, billing, outages, closures and your own team.",
    link: { label: "Templates", href: "#templates" },
    art: (
      <Frame>
        <div className="grid grid-cols-3 rounded-[0.625rem] bg-card/70 p-0.5 text-center text-[0.625rem] font-bold">
          {["Appointments", "Billing", "Office and hours"].map((t) => (
            <span key={t} className={`truncate rounded-[0.5rem] px-1 py-1 ${t === "Office and hours" ? "bg-night text-on-dark" : "text-ink/60"}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="rounded-[0.875rem] bg-card p-3">
          <div className="flex items-center gap-2">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-[0.5rem] bg-brand/10 text-brand">
              <FileText size={13} weight="fill" />
            </span>
            <span className="font-bold">Holiday closure</span>
            <span className="ml-auto rounded-full bg-brand px-2.5 py-1 text-[0.625rem] font-bold whitespace-nowrap text-on-dark">Use template</span>
          </div>
          <p className="mt-2 line-clamp-2 text-ink/65">Our office is closed Monday for the holiday. We’re back Tuesday at 8:00 AM.</p>
        </div>
      </Frame>
    ),
  },
  {
    title: "Turn texts into tasks",
    body: "Assign a follow-up from any conversation and track it on a board from Backlog to Done.",
    link: { label: "Tasks", href: "#tasks" },
    art: (
      <Frame>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { col: "Backlog", title: "Send the quote", who: "priya" as const },
            { col: "In progress", title: "Bring a spare handset", who: "jordan" as const },
            { col: "Done", title: "Call back", who: "sam" as const },
          ].map((t) => (
            <div key={t.col} className="rounded-[0.75rem] bg-card/60 p-1.5">
              <p className="px-1 pb-1.5 text-[0.625rem] font-bold text-ink/55">{t.col}</p>
              <div className="rounded-[0.5rem] bg-card p-2 shadow-[0_1px_2px_rgb(0_0_0/0.06)]">
                <p className={`text-[0.6875rem] font-bold leading-tight ${t.col === "Done" ? "text-ink/50 line-through" : ""}`}>{t.title}</p>
                <div className="mt-1.5 flex items-center justify-between">
                  <Photo who={t.who} size="xs" />
                  {t.col === "Done" && <CheckCircle size={12} weight="fill" className="text-status-free" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Frame>
    ),
  },
  {
    title: "Connect the tools you already use",
    body: "HubSpot, Google, Microsoft 365, Teams and webhooks for Zapier, Make and n8n.",
    link: { label: "Integrations", href: "#integrations" },
    art: (
      <Frame>
        <div className="mx-auto grid grid-cols-4 gap-2">
          {logos.map((l, i) => (
            <LogoTip key={l.brand} {...l} below={i < 4} />
          ))}
        </div>
        <Pill className="mx-auto">
          <Tag size={11} /> Contacts synced
        </Pill>
      </Frame>
    ),
  },
];

export function Overview() {
  return (
    <section aria-labelledby="overview-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="overview-title" eyebrow="Everything in One Place" align="center">
          Keep every customer conversation <span className="font-bold">moving.</span>
        </SectionHeading>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.title} className="flex flex-col rounded-[1.5rem] border border-line-light bg-card p-4">
              {c.art}
              <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                <h3 className="font-display text-title-sm font-bold">{c.title}</h3>
                <p className="mt-1.5 text-body-snug text-ink/80">{c.body}</p>
                <Link
                  href={c.link.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-4 font-display text-label font-bold text-brand-strong underline-offset-4 hover:underline"
                >
                  {c.link.label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
