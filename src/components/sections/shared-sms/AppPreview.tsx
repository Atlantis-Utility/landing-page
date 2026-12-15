import type { ReactNode } from "react";
import {
  AddressBook,
  CalendarBlank,
  CaretDown,
  ChatsCircle,
  CheckCircle,
  CheckSquare,
  Clock,
  Envelope,
  FunnelSimple,
  Lightning,
  Lock,
  MagnifyingGlass,
  Microphone,
  Phone,
  PhoneIncoming,
  PhoneX,
  Sparkle,
  Tag,
  Voicemail,
} from "@phosphor-icons/react/ssr";

// A picture of the shared inbox, drawn in HTML: the desktop portal with the
// same conversation on a phone beside it. Every element is a real portal
// feature; names and numbers are examples (555-01xx is reserved for fiction).

function Avatar({ initials, tone = "sand", size = "md" }: { initials: string; tone?: "sand" | "brand" | "night" | "amber"; size?: "sm" | "md" | "lg" }) {
  const tones = {
    sand: "bg-sand text-ink",
    brand: "bg-brand text-on-dark",
    night: "bg-night text-on-dark",
    amber: "bg-amber text-ink",
  };
  const sizes = { sm: "size-6 text-[0.625rem]", md: "size-9 text-xs", lg: "size-16 text-body-sm" };
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full font-display font-bold ${tones[tone]} ${sizes[size]}`}>
      {initials}
    </span>
  );
}

function NavItem({ icon, label, active = false, count }: { icon: ReactNode; label: string; active?: boolean; count?: number }) {
  return (
    <li className={`flex items-center gap-2.5 rounded-[0.625rem] px-2.5 py-1.5 ${active ? "bg-card font-bold shadow-[0_1px_2px_rgb(0_0_0/0.06)]" : "text-ink/75"}`}>
      {icon}
      <span className="truncate">{label}</span>
      {count !== undefined && <span className="ml-auto rounded-full bg-brand px-1.5 text-[0.625rem] font-bold text-on-dark">{count}</span>}
    </li>
  );
}

const conversations = [
  { name: "Maria Lopez", initials: "ML", tone: "brand" as const, line: "Can someone confirm Thursday?", icon: null, time: "9:12 AM", tag: "Install", unread: true, active: true },
  { name: "Harbor Dental billing", initials: "HD", tone: "night" as const, line: "Dr. Kim: Photo attached", icon: null, time: "8:47 AM", tag: "Billing", unread: false, active: false },
  { name: "(805) 555-0168", initials: "#", tone: "sand" as const, line: "Voicemail, 0:42", icon: "voicemail", time: "Yesterday", tag: null, unread: false, active: false },
  { name: "Daniel Reyes", initials: "DR", tone: "amber" as const, line: "Missed call", icon: "missed", time: "Mon", tag: "Quote", unread: false, active: false },
];

function Bubble({ from, children, by }: { from: "customer" | "team"; children: ReactNode; by?: string }) {
  if (from === "customer") {
    return (
      <div className="flex items-end gap-2.5">
        <Avatar initials="ML" tone="brand" size="sm" />
        <p className="max-w-[80%] rounded-[1.125rem] rounded-bl-sm bg-sand px-4 py-2.5">{children}</p>
      </div>
    );
  }
  return (
    <div className="ml-auto max-w-[80%] text-right">
      <p className="rounded-[1.125rem] rounded-br-sm bg-brand px-4 py-2.5 text-left text-on-dark">{children}</p>
      {by && (
        <p className="mt-1 inline-flex items-center gap-1 text-[0.6875rem] text-ink/55">
          <Lock size={10} /> Sent by {by} · visible to your team only
        </p>
      )}
    </div>
  );
}

export function AppPreview() {
  return (
    <div aria-hidden="true" className="relative select-none">
      {/* Desktop portal window */}
      <div className="overflow-hidden rounded-[1.25rem] border border-line-light bg-card text-[0.8125rem] leading-[1.35] text-ink shadow-[0_50px_100px_-50px_rgb(0_0_0/0.55)]">
        <div className="grid min-h-[34rem] xl:min-h-[42rem] md:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:grid-cols-[11.5rem_16.5rem_minmax(0,1fr)_15rem]">
          {/* Sidebar */}
          <aside className="hidden border-r border-line-light bg-paper p-3 lg:block">
            <div className="flex gap-1.5 px-1 pt-1 pb-4">
              <span className="size-2.5 rounded-full bg-status-busy" />
              <span className="size-2.5 rounded-full bg-amber" />
              <span className="size-2.5 rounded-full bg-status-free" />
            </div>
            <ul className="grid gap-0.5">
              <NavItem icon={<MagnifyingGlass size={15} />} label="Search" />
              <NavItem icon={<CheckSquare size={15} />} label="Tasks" count={2} />
            </ul>
            <p className="mt-5 mb-1 px-2.5 text-[0.6875rem] font-bold text-ink/50">Inboxes</p>
            <ul className="grid gap-0.5">
              <NavItem icon={<ChatsCircle size={15} className="text-brand" />} label="Main line" active count={3} />
              <NavItem icon={<WhatsAppDot />} label="WhatsApp" />
            </ul>
            <p className="mt-5 mb-1 px-2.5 text-[0.6875rem] font-bold text-ink/50">Workspace</p>
            <ul className="grid gap-0.5">
              <NavItem icon={<Lightning size={15} />} label="Workflows" />
              <NavItem icon={<CalendarBlank size={15} />} label="Scheduled" />
              <NavItem icon={<AddressBook size={15} />} label="Contacts" />
            </ul>
            <p className="mt-5 mb-1 px-2.5 text-[0.6875rem] font-bold text-ink/50">Team</p>
            <ul className="grid gap-1.5 px-2.5 text-ink/75">
              {[
                ["SR", "Sam Rivera"],
                ["JP", "Jordan Park"],
                ["PS", "Priya Shah"],
              ].map(([i, n]) => (
                <li key={n} className="flex items-center gap-2">
                  <Avatar initials={i} size="sm" />
                  {n}
                </li>
              ))}
            </ul>
          </aside>

          {/* Conversation list */}
          <div className="hidden border-r border-line-light md:block">
            <div className="flex items-center gap-4 px-4 pt-4 font-display">
              <span className="font-bold">Texts</span>
              <span className="text-ink/50">Calls</span>
              <span className="text-ink/50">Voicemail</span>
            </div>
            <div className="flex gap-1.5 px-4 pt-3 pb-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 font-bold text-brand-strong">
                Open <CaretDown size={10} />
              </span>
              <span className="rounded-full bg-sand px-2.5 py-1">Unread</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-sand px-2.5 py-1">
                <FunnelSimple size={11} /> Tags
              </span>
            </div>
            <ul className="px-2">
              {conversations.map((c) => (
                <li key={c.name} className={`flex gap-2.5 rounded-[0.75rem] px-2.5 py-2.5 ${c.active ? "bg-sand" : ""}`}>
                  <Avatar initials={c.initials} tone={c.tone} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className={`truncate ${c.unread ? "font-bold" : "font-semibold"}`}>{c.name}</p>
                      <span className="shrink-0 text-[0.6875rem] text-ink/50">{c.time}</span>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-ink/65">
                      {c.icon === "voicemail" && <Voicemail size={12} />}
                      {c.icon === "missed" && <PhoneX size={12} className="text-status-busy" />}
                      {c.line}
                    </p>
                    {c.tag && (
                      <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-card px-2 py-0.5 text-[0.625rem] font-bold text-ink/70">
                        <Tag size={9} /> {c.tag}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Thread */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 border-b border-line-light px-5 py-3.5">
              <Avatar initials="ML" tone="brand" />
              <div className="min-w-0">
                <p className="font-bold">Maria Lopez</p>
                <p className="text-xs text-ink/55">(805) 555-0191 · to Main line</p>
              </div>
              <div className="ml-auto flex items-center gap-3 text-ink/60">
                <Phone size={16} />
                <Tag size={16} />
                <CheckCircle size={16} />
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3.5 px-5 py-5">
              <div className="mx-auto w-full max-w-[24rem] rounded-[1rem] border border-line-light bg-paper p-3">
                <p className="flex items-center gap-1.5 font-bold">
                  <PhoneIncoming size={14} className="text-status-free" /> Call with Maria · 4 min · Tue
                  <span className="ml-auto text-[0.6875rem] font-normal text-ink/55">Answered by Sam</span>
                </p>
                <p className="mt-1.5 flex gap-1.5 text-xs text-ink/75">
                  <Sparkle size={13} weight="fill" className="mt-0.5 shrink-0 text-amber" />
                  AI summary: booked a Thursday installation for 3 desk phones.
                </p>
              </div>
              <Bubble from="customer">Hi! Can someone confirm the install is still Thursday?</Bubble>

              <div className="ml-8 max-w-[88%] rounded-[1rem] border border-dashed border-amber bg-amber/8 p-3">
                <p className="flex items-center gap-1.5 text-[0.6875rem] font-bold text-subhead">
                  <Lock size={11} /> Internal notes · customers never see these
                </p>
                <div className="mt-2 flex gap-2">
                  <Avatar initials="SR" size="sm" />
                  <p className="rounded-[0.75rem] bg-card px-3 py-1.5">Customer asked for a spare handset at installation.</p>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-[0.75rem] bg-card px-3 py-1.5">
                  <CheckSquare size={14} className="text-status-free" />
                  <span>
                    Task for <b>Jordan</b>: bring spare handset
                  </span>
                </div>
              </div>

              <Bubble from="team" by="Sam">
                Yes, your installation is confirmed for Thursday at 9:00 AM.
              </Bubble>
              <Bubble from="team" by="Jordan">
                I’ll be your technician and will bring a spare handset.
              </Bubble>

              <div className="mx-auto flex items-center gap-2 rounded-full bg-sand px-3.5 py-1.5 text-xs text-ink/70">
                <Clock size={13} /> Reminder scheduled for Wed, 5:00 PM
              </div>
            </div>
            <div className="m-4 mt-0 flex items-center gap-3 rounded-full border border-line-light px-4 py-2.5 text-ink/50">
              Reply from Main line…
              <span className="ml-auto flex items-center gap-3">
                <CalendarBlank size={15} />
                <Microphone size={15} />
              </span>
            </div>
          </div>

          {/* Contact panel */}
          <aside className="hidden border-l border-line-light p-5 lg:block">
            <div className="flex flex-col items-center text-center">
              <Avatar initials="ML" tone="brand" size="lg" />
              <p className="mt-3 font-display text-body-sm font-bold">Maria Lopez</p>
              <div className="mt-3 flex gap-2 text-ink/70">
                {[Phone, ChatsCircle, Envelope].map((I, i) => (
                  <span key={i} className="flex size-9 items-center justify-center rounded-[0.625rem] bg-sand">
                    <I size={16} />
                  </span>
                ))}
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2.5 text-xs">
              <dt className="text-ink/55">Phone</dt>
              <dd className="truncate text-right">(805) 555-0191</dd>
              <dt className="text-ink/55">Email</dt>
              <dd className="truncate text-right">maria@example.com</dd>
              <dt className="text-ink/55">Tags</dt>
              <dd className="text-right">
                <span className="rounded-full bg-sand px-2 py-0.5 font-bold">Install</span>
              </dd>
              <dt className="text-ink/55">Source</dt>
              <dd className="text-right">HubSpot</dd>
            </dl>
          </aside>
        </div>
      </div>

      {/* The same conversation on a phone */}
      <div className="absolute -right-6 -bottom-8 hidden w-[15.5rem] rounded-[2.25rem] border-[6px] border-night bg-card p-3 text-[0.6875rem] leading-[1.35] text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] xl:-right-10 xl:block">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-night/80" />
        <div className="flex items-center gap-2 border-b border-line-light pb-2.5">
          <Avatar initials="ML" tone="brand" size="sm" />
          <div>
            <p className="font-bold">Maria Lopez</p>
            <p className="text-[0.625rem] text-ink/55">to Main line</p>
          </div>
        </div>
        <div className="flex flex-col gap-2 pt-3">
          <p className="max-w-[85%] rounded-[0.875rem] rounded-bl-sm bg-sand px-2.5 py-1.5">Hi! Can someone confirm the install is still Thursday?</p>
          <p className="ml-auto max-w-[85%] rounded-[0.875rem] rounded-br-sm bg-brand px-2.5 py-1.5 text-on-dark">
            Yes, your installation is confirmed for Thursday at 9:00 AM.
          </p>
          <p className="-mt-1 text-right text-[0.5625rem] text-ink/50">Sent by Sam</p>
          <p className="ml-auto max-w-[85%] rounded-[0.875rem] rounded-br-sm bg-brand px-2.5 py-1.5 text-on-dark">
            I’ll be your technician and will bring a spare handset.
          </p>
          <p className="-mt-1 text-right text-[0.5625rem] text-ink/50">Sent by Jordan</p>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-full border border-line-light px-3 py-1.5 text-ink/45">
          Reply… <Microphone size={11} className="ml-auto" />
        </div>
      </div>
    </div>
  );
}

function WhatsAppDot() {
  return <span className="flex size-[15px] items-center justify-center rounded-full bg-status-free text-[0.5rem] font-bold text-on-dark">W</span>;
}
