import type { ReactNode } from "react";
import {
  AddressBook,
  Bell,
  BookOpenText,
  CalendarBlank,
  CaretDown,
  CaretUpDown,
  ChatCircleText,
  CheckSquare,
  EnvelopeSimple,
  Gear,
  Lightning,
  ListPlus,
  Lock,
  MagnifyingGlass,
  Microphone,
  NotePencil,
  PaperPlaneTilt,
  Paperclip,
  PencilSimple,
  Phone,
  Printer,
  SquaresFour,
  Tray,
  Users,
  UsersThree,
} from "@phosphor-icons/react/ssr";

// A picture of the Atlantis portal's Messages screen, drawn in HTML and styled
// with the website's colors. It follows the real layout: sidebar, top bar,
// conversation list, conversation and details. Names and numbers are
// examples (555-01xx is reserved for fiction).

function Avatar({ label, tone = "soft", size = "md" }: { label: string; tone?: "soft" | "brand" | "night"; size?: "sm" | "md" | "lg" }) {
  const tones = { soft: "bg-brand/10 text-brand-strong", brand: "bg-brand text-on-dark", night: "bg-night text-on-dark" };
  const sizes = { sm: "size-7 text-[0.625rem]", md: "size-9 text-[0.6875rem]", lg: "size-12 text-small" };
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full font-display font-bold ${tones[tone]} ${sizes[size]}`}>
      {label}
    </span>
  );
}

function SideItem({ icon, label, active = false, badge }: { icon: ReactNode; label: string; active?: boolean; badge?: string }) {
  return (
    <li
      className={`flex items-center gap-2.5 rounded-[0.625rem] px-2.5 py-[0.4375rem] ${
        active ? "bg-brand/10 font-bold text-brand-strong" : "text-ink/75"
      }`}
    >
      {icon}
      <span className="truncate">{label}</span>
      {badge && <span className="ml-auto rounded-full bg-brand px-1.5 py-px text-[0.625rem] font-bold text-on-dark">{badge}</span>}
    </li>
  );
}

const Group = ({ label }: { label: string }) => <p className="mt-4 mb-1 px-2.5 text-[0.6875rem] font-bold text-ink/45">{label}</p>;

const conversations = [
  { avatar: "42", name: "(805) 555-0142", preview: "Missed your call", time: "1:33 PM", unread: true },
  { avatar: "ML", name: "Maria Lopez", preview: "Perfect, see you Thursday", time: "10:27 AM", unread: false },
  { avatar: "FD", name: "Front desk team", preview: "You: I’ll be your technician…", time: "Dec 14", unread: false, active: true },
  { avatar: "19", name: "(805) 555-0119", preview: "Hi, is the office open Saturday?", time: "Dec 11", unread: true },
  { avatar: "DR", name: "Daniel Reyes", preview: "Thanks for the quick reply!", time: "Dec 9", unread: false },
  { avatar: "63", name: "(805) 555-0163", preview: "Can I move my appointment?", time: "Dec 8", unread: true },
];

const tags = ["Urgent", "Follow up", "Support", "Billing", "Sales", "Resolved"];

function Outgoing({ by, initials, time, children }: { by: string; initials: string; time: string; children: ReactNode }) {
  return (
    <div className="flex items-end justify-end gap-2.5">
      <div className="max-w-[78%] text-right">
        <p className="rounded-[1rem] rounded-br-sm bg-brand px-4 py-2.5 text-left text-on-dark">{children}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-[0.6875rem] text-ink/55">
          <Lock size={10} /> {by} · {time} · visible to your team only
        </p>
      </div>
      <Avatar label={initials} size="sm" />
    </div>
  );
}

export function AppPreview() {
  return (
    <div aria-hidden="true" className="select-none">
      <div className="overflow-hidden rounded-[1.25rem] border border-on-dark/10 bg-paper text-[0.8125rem] leading-[1.35] text-ink shadow-[0_50px_100px_-50px_rgb(0_0_0/0.8)]">
        <div className="grid lg:grid-cols-[12rem_minmax(0,1fr)]">
          {/* Sidebar */}
          <aside className="hidden flex-col border-r border-line-light bg-card lg:flex">
            <div className="border-b border-line-light px-4 py-3.5">
              <p className="font-display text-body-sm font-bold">Atlantis Utility</p>
              <p className="text-[0.6875rem] text-ink/55">Portal</p>
            </div>
            <div className="flex-1 p-2.5">
              <ul>
                <SideItem icon={<SquaresFour size={16} />} label="Dashboard" />
              </ul>
              <Group label="Communications" />
              <ul className="grid gap-0.5">
                <SideItem icon={<ChatCircleText size={16} />} label="Messages" active badge="12" />
                <SideItem icon={<Tray size={16} />} label="Inbox" />
                <SideItem icon={<Lightning size={16} />} label="Workflows" />
                <SideItem icon={<Printer size={16} />} label="Fax" />
              </ul>
              <Group label="People" />
              <ul className="grid gap-0.5">
                <SideItem icon={<AddressBook size={16} />} label="Contacts" />
                <SideItem icon={<Users size={16} />} label="Users" />
              </ul>
              <Group label="Workspace" />
              <ul className="grid gap-0.5">
                <SideItem icon={<CalendarBlank size={16} />} label="Calendar" />
                <SideItem icon={<CheckSquare size={16} />} label="Tasks" />
                <SideItem icon={<BookOpenText size={16} />} label="Notes" />
              </ul>
            </div>
            <ul className="border-t border-line-light p-2.5">
              <SideItem icon={<Gear size={16} />} label="Settings" />
            </ul>
          </aside>

          <div className="min-w-0">
            {/* Top bar */}
            <div className="flex items-center gap-4 border-b border-line-light bg-card px-5 py-3">
              <p className="hidden text-ink/55 sm:block">
                Atlantis Utility <span className="px-1">/</span> <span className="font-bold text-ink">Messages</span>
              </p>
              <div className="ml-auto hidden items-center gap-2 rounded-[0.75rem] border border-line-light px-3 py-1.5 text-ink/50 md:flex">
                <MagnifyingGlass size={14} /> Search pages and tasks…
                <span className="ml-6 rounded-[0.375rem] border border-line-light px-1.5 text-[0.625rem]">Ctrl K</span>
              </div>
              <span className="ml-auto flex items-center gap-1.5 rounded-[0.75rem] bg-sand px-3 py-1.5 font-bold md:ml-0">
                Your company <CaretUpDown size={12} />
              </span>
              <span className="relative text-ink/70">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 size-2 rounded-full bg-brand" />
              </span>
              <Avatar label="SR" size="sm" tone="brand" />
            </div>

            {/* Page header */}
            <div className="flex items-end justify-between gap-4 px-5 pt-5 pb-4">
              <div>
                <p className="font-display text-title font-bold">Messages</p>
                <p className="text-ink/60">Texts with customers on your business number.</p>
              </div>
              <span className="hidden items-center gap-1.5 rounded-full bg-card px-3.5 py-2 font-bold shadow-[0_1px_2px_rgb(0_0_0/0.08)] sm:flex">
                <CalendarBlank size={15} /> Scheduled
              </span>
            </div>

            {/* Three panes */}
            <div className="mx-5 mb-5 grid overflow-hidden rounded-[1rem] border border-line-light bg-card md:grid-cols-[15.5rem_minmax(0,1fr)] xl:grid-cols-[15.5rem_minmax(0,1fr)_15rem]">
              {/* Conversation list */}
              <div className="hidden border-r border-line-light md:block">
                <div className="flex items-center gap-2 border-b border-line-light p-3">
                  <span className="flex flex-1 items-center gap-1.5 rounded-[0.625rem] bg-sand px-2.5 py-1.5 text-ink/50">
                    <MagnifyingGlass size={13} /> Search
                  </span>
                  <span className="flex items-center gap-1 rounded-[0.625rem] bg-sand px-2.5 py-1.5">
                    All · 24 <CaretDown size={10} />
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-brand text-on-dark">
                    <NotePencil size={14} />
                  </span>
                </div>
                <ul>
                  {conversations.map((c) => (
                    <li
                      key={c.name}
                      className={`flex gap-2.5 border-b border-line-light px-3 py-2.5 ${c.active ? "bg-brand/[0.06] shadow-[inset_3px_0_0_var(--color-brand)]" : ""}`}
                    >
                      <Avatar label={c.avatar} tone={c.avatar === "FD" ? "night" : "soft"} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className={`truncate ${c.unread ? "font-bold" : ""}`}>{c.name}</p>
                          <span className="shrink-0 text-[0.6875rem] text-ink/50">{c.time}</span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-2">
                          <p className="truncate text-xs text-ink/60">{c.preview}</p>
                          {c.unread && <span className="ml-auto size-2 shrink-0 rounded-full bg-brand" />}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conversation */}
              <div className="flex min-h-[27rem] flex-col">
                <div className="flex items-center gap-3 border-b border-line-light px-4 py-3">
                  <Avatar label="FD" tone="night" />
                  <div className="min-w-0">
                    <p className="font-bold">Front desk team</p>
                    <p className="text-xs text-ink/55">Group · 3 people</p>
                  </div>
                  <span className="ml-auto flex size-8 items-center justify-center rounded-full bg-sand">
                    <PencilSimple size={14} />
                  </span>
                  <span className="hidden items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 font-bold sm:flex">
                    <EnvelopeSimple size={14} /> Mark unread
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-4 bg-paper/60 px-4 py-5">
                  <p className="mx-auto rounded-full bg-sand px-3 py-1 text-[0.6875rem] text-ink/60">Today</p>
                  <div className="flex items-end gap-2.5">
                    <Avatar label="ML" size="sm" />
                    <div className="max-w-[78%]">
                      <p className="rounded-[1rem] rounded-bl-sm bg-sand px-4 py-2.5">Hi! Can someone confirm the install is still Thursday?</p>
                      <p className="mt-1 text-[0.6875rem] text-ink/55">Maria Lopez · 9:58 AM</p>
                    </div>
                  </div>
                  <Outgoing by="Sent by Sam" initials="SR" time="10:05 AM">
                    Yes, your installation is confirmed for Thursday at 9:00 AM.
                  </Outgoing>
                  <Outgoing by="Sent by Jordan" initials="JP" time="10:10 AM">
                    I’ll be your technician. Questions before then? Just reply to this text.
                  </Outgoing>
                </div>

                <div className="border-t border-line-light px-4 pt-3 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sand">
                      <Paperclip size={14} />
                    </span>
                    <span className="flex-1 truncate rounded-[0.75rem] border border-line-light px-3 py-2 text-ink/45">Reply to Front desk team…</span>
                    <span className="hidden size-8 shrink-0 items-center justify-center rounded-full bg-sand sm:flex">
                      <Microphone size={14} />
                    </span>
                    <span className="hidden size-8 shrink-0 items-center justify-center rounded-full bg-sand sm:flex">
                      <CalendarBlank size={14} />
                    </span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-on-dark">
                      <PaperPlaneTilt size={14} weight="fill" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.6875rem] text-ink/50">From extension 100 · (805) 555-0100</p>
                </div>
              </div>

              {/* Details */}
              <aside className="hidden border-l border-line-light xl:block">
                <div className="border-b border-line-light p-4">
                  <div className="flex items-center gap-3">
                    <Avatar label="FD" tone="night" size="lg" />
                    <div>
                      <p className="font-display text-body-sm font-bold">Front desk team</p>
                      <p className="text-xs text-ink/55">Group · 3 people</p>
                    </div>
                  </div>
                  <span className="mt-3 flex items-center justify-center gap-1.5 rounded-full bg-brand py-2 font-bold text-on-dark">
                    <Phone size={14} weight="fill" /> Call
                  </span>
                </div>
                <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 border-b border-line-light p-4 text-xs">
                  <dt className="text-ink/55">Our number</dt>
                  <dd className="text-right font-bold">(805) 555-0100</dd>
                  <dt className="text-ink/55">Your extension</dt>
                  <dd className="text-right font-bold">102</dd>
                  <dt className="text-ink/55">Status</dt>
                  <dd className="text-right">
                    <span className="rounded-full bg-status-free/12 px-2 py-0.5 font-bold text-status-free">Read</span>
                  </dd>
                </dl>
                <div className="border-b border-line-light p-4">
                  <p className="text-xs font-bold text-ink/55">Who can see this</p>
                  <div className="mt-2 flex items-start gap-2 rounded-[0.75rem] border border-brand bg-brand/[0.04] p-2.5">
                    <span className="mt-0.5 size-3 shrink-0 rounded-full border-[3.5px] border-brand" />
                    <span>
                      <span className="flex items-center gap-1 font-bold">
                        <UsersThree size={13} /> Everyone with Messages
                      </span>
                      <span className="text-[0.6875rem] text-ink/55">The shared inbox default</span>
                    </span>
                  </div>
                  <div className="mt-2 flex items-start gap-2 rounded-[0.75rem] border border-line-light p-2.5">
                    <span className="mt-0.5 size-3 shrink-0 rounded-full border border-line-strong/50" />
                    <span className="flex items-center gap-1 font-bold">
                      <Lock size={13} /> Only these people
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs font-bold text-ink/55">Tags</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className={`rounded-full border px-2 py-0.5 text-[0.6875rem] ${t === "Billing" ? "border-brand bg-brand/10 font-bold text-brand-strong" : "border-line-light text-ink/70"}`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-3 flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-xs font-bold">
                    <ListPlus size={14} /> Create task from this conversation
                  </span>
                  <p className="mt-4 text-xs font-bold text-ink/55">Notes</p>
                  <p className="mt-2 rounded-[0.75rem] bg-sand p-2.5 text-xs text-ink/75">Install confirmed. Jordan is bringing a spare handset.</p>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
