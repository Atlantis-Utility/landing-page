import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowsLeftRight, CalendarBlank, CheckCircle, FileText, Lightning, Lock, Plus } from "@phosphor-icons/react/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "./AppPreview";
import { BrandLogo, type Brand } from "./BrandLogos";

// Six-card overview of the shared inbox, each with a small drawn preview of
// the feature and a link to the section (or page) that covers it.

function Frame({ children }: { children: ReactNode }) {
  return (
    <div aria-hidden="true" className="flex h-44 flex-col justify-center gap-2 overflow-hidden rounded-[1rem] bg-sand p-5 text-xs text-ink select-none">
      <div className="flex flex-col gap-2 transition-transform duration-500 ease-out group-hover/card:scale-[1.03]">{children}</div>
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

// The overview's small task board: one card mid-drag, one done.
const miniBoard: {
  title: string;
  dot: string;
  count: number;
  cards: { title: string; tag: [string, string]; who: "sam" | "jordan" | "priya"; done?: boolean; lifted?: boolean }[];
}[] = [
  {
    title: "Backlog",
    dot: "bg-ink/35",
    count: 2,
    cards: [
      { title: "Send the quote", tag: ["Sales", "#1f8a4c"], who: "priya" },
      { title: "Confirm hours", tag: ["Support", "#2f6fdb"], who: "jordan" },
    ],
  },
  {
    title: "In progress",
    dot: "bg-brand",
    count: 2,
    cards: [
      { title: "Resend invoice", tag: ["Billing", "#7a4fd6"], who: "sam", lifted: true },
      { title: "Spare handset", tag: ["Follow up", "#d58a00"], who: "jordan" },
    ],
  },
  {
    title: "Done",
    dot: "bg-status-free",
    count: 2,
    cards: [
      { title: "Call back", tag: ["Follow up", "#d58a00"], who: "sam", done: true },
      { title: "Send receipt", tag: ["Billing", "#7a4fd6"], who: "sam", done: true },
    ],
  },
];

const cards: { title: string; body: string; link: { label: string; href: string }; art: ReactNode }[] = [
  {
    title: "A new number or your existing one",
    body: "Choose a new local number or, if it’s eligible, port your current one. Registration and first campaign review included.",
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
    title: "One inbox for the whole team",
    body: "Full conversation history, with every reply attributed to the teammate who sent it.",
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
    title: "Automated, scheduled texts",
    body: "Reminders, payment notices and check-ins sent on schedule, with opt-outs handled automatically.",
    link: { label: "Workflows", href: "#workflows" },
    art: (
      <Frame>
        <div className="rounded-[0.875rem] bg-card p-3">
          <div className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-[0.5rem] bg-brand/10 text-brand">
              <Lightning size={14} weight="fill" />
            </span>
            <span className="font-bold">Appointment reminders</span>
            <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-status-free/12 px-2 py-0.5 text-[0.625rem] font-bold text-status-free">
              <span className="relative flex size-1.5">
                <span className="absolute inset-0 rounded-full bg-status-free motion-safe:animate-ping" />
                <span className="relative size-1.5 rounded-full bg-status-free" />
              </span>
              Active
            </span>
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
    title: "40+ ready-made templates",
    body: "Templates for appointments, billing, service updates, closures and internal messages.",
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
    title: "Tasks from conversations",
    body: "Assign follow-ups from any conversation and track them from Backlog to Done.",
    link: { label: "Tasks", href: "#tasks" },
    art: (
      <Frame>
        <div className="grid grid-cols-3 gap-2">
          {miniBoard.map((col) => (
            <div key={col.title} className="flex flex-col gap-1.5 rounded-[0.75rem] bg-card/55 p-1.5">
              <p className="flex items-center gap-1.5 px-1 text-[0.625rem] font-bold text-ink/70">
                <span className={`size-1.5 rounded-full ${col.dot}`} />
                {col.title}
                <span className="ml-auto font-normal text-ink/45">{col.count}</span>
              </p>
              {col.cards.map((c) => (
                <div
                  key={c.title}
                  className={`rounded-[0.5rem] bg-card p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.06)] ${
                    c.lifted ? "card-float -rotate-2 ring-1 ring-brand/40 shadow-[0_8px_16px_-6px_rgb(0_0_0/0.25)]" : ""
                  }`}
                >
                  <p className={`truncate text-[0.625rem] font-bold ${c.done ? "text-ink/45 line-through" : ""}`}>{c.title}</p>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="inline-flex min-w-0 items-center gap-0.5 truncate rounded-full border border-line-light px-1 text-[0.5rem] font-bold whitespace-nowrap text-ink/60">
                      <span className="size-1 shrink-0 rounded-full" style={{ background: c.tag[1] }} />
                      {c.tag[0]}
                    </span>
                    <span className="ml-auto">
                      {c.done ? <CheckCircle size={12} weight="fill" className="text-status-free" /> : <Photo who={c.who} size="xs" />}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Frame>
    ),
  },
  {
    title: "Integrations",
    body: "HubSpot, Google, Microsoft 365, Teams and webhooks for Zapier, Make and n8n.",
    link: { label: "Integrations", href: "#integrations" },
    art: (
      <Frame>
        <div className="mx-auto grid grid-cols-4 gap-2">
          {logos.map((l, i) => (
            <LogoTip key={l.brand} {...l} below={i < 4} />
          ))}
        </div>
      </Frame>
    ),
  },
];

export function Overview() {
  return (
    <section aria-labelledby="overview-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="overview-title" eyebrow="Everything in One Place" align="center">
          Business texting, <span className="font-bold">organized.</span>
        </SectionHeading>
        <ul data-reveal="stagger" className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.title} className="group/card flex flex-col rounded-[1.5rem] border border-line-light bg-card p-4 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_30px_50px_-34px_rgb(0_0_0/0.4)]">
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
