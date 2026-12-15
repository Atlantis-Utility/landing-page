import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Lock, Sparkle, Tag } from "@phosphor-icons/react/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";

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

const cards: { title: string; body: string; link: { label: string; href: string }; art: ReactNode }[] = [
  {
    title: "Text from the number customers already know",
    body: "Registration and your first campaign review are included, so your business number is ready to text.",
    link: { label: "About business texting", href: "/business-sms" },
    art: (
      <Frame>
        <div className="mx-auto w-full max-w-[15rem] rounded-[0.875rem] bg-card p-3">
          <div className="flex items-center justify-between">
            <span className="font-display font-bold tabular-nums">(805) 555-0142</span>
            <CheckCircle size={18} weight="fill" className="text-status-free" />
          </div>
          <p className="mt-1 text-ink/60">Registered for business texting</p>
        </div>
        <Pill className="mx-auto">
          <CheckCircle size={12} weight="fill" className="text-status-free" /> Campaign approved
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
        <div className="flex -space-x-2">
          {["SR", "JP", "PS"].map((i, n) => (
            <span key={i} className={`flex size-8 items-center justify-center rounded-full border-2 border-sand font-display text-[0.625rem] font-bold ${n === 2 ? "bg-brand text-on-dark" : "bg-card"}`}>
              {i}
            </span>
          ))}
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
        <div className="flex flex-wrap justify-center gap-1.5">
          {["Once", "Daily", "Weekdays", "Weekly", "Monthly"].map((o, i) => (
            <Pill key={o} className={i === 3 ? "bg-night! text-on-dark" : ""}>
              {o}
            </Pill>
          ))}
        </div>
        <div className="mx-auto flex w-full max-w-[15rem] items-center justify-between rounded-[0.75rem] bg-card px-3 py-2">
          <span className="font-bold">Appointment reminders</span>
          <span className="rounded-full bg-status-free/12 px-2 py-0.5 font-bold text-status-free">Sent</span>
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
        <div className="flex flex-wrap gap-1.5">
          <Pill>Reminders</Pill>
          <Pill>Payment received</Pill>
          <Pill>Holiday closure</Pill>
        </div>
        <p className="max-w-[90%] rounded-[0.875rem] rounded-bl-sm bg-card px-3 py-2">
          Our office is closed Monday for the holiday. We’re back Tuesday at 8:00 AM.
        </p>
      </Frame>
    ),
  },
  {
    title: "Let AI write up every call",
    body: "Transcripts, call summaries and follow-up tasks created from your calls, on request.",
    link: { label: "AI in the portal", href: "#ai" },
    art: (
      <Frame>
        <div className="flex h-7 items-end gap-[3px]">
          {[4, 7, 10, 6, 9, 12, 8, 5, 10, 11, 7, 4, 8, 10, 6, 9, 5, 7, 10, 6].map((h, i) => (
            <span key={i} className="w-full rounded-full bg-brand/70" style={{ height: `${h * 8}%` }} />
          ))}
        </div>
        <div className="rounded-[0.75rem] bg-card px-3 py-2">
          <p className="flex items-center gap-1 font-bold text-subhead">
            <Sparkle size={12} weight="fill" /> AI summary
          </p>
          <p className="mt-0.5">Customer asked to add two users. Quote due Friday.</p>
        </div>
      </Frame>
    ),
  },
  {
    title: "Connect the tools you already use",
    body: "HubSpot, Google, Microsoft 365 and webhooks for Zapier, Make and n8n.",
    link: { label: "Integrations", href: "#integrations" },
    art: (
      <Frame>
        <div className="flex flex-wrap justify-center gap-1.5">
          {["HubSpot", "Google Sheets", "Google Contacts", "Microsoft 365", "Webhooks"].map((n) => (
            <Pill key={n}>{n}</Pill>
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
