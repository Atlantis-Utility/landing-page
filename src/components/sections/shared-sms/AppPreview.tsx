import type { ReactNode } from "react";
import Image from "next/image";
import {
  AddressBook,
  ArrowDownLeft,
  At,
  Bell,
  BookOpenText,
  CalendarBlank,
  CaretDown,
  ChatCircleText,
  Check,
  CheckSquare,
  DotsThree,
  EnvelopeSimple,
  Gear,
  Lightning,
  Lock,
  MagnifyingGlass,
  Microphone,
  NotePencil,
  PaperPlaneTilt,
  Paperclip,
  Phone,
  PhoneCall,
  PhoneX,
  Printer,
  SquaresFour,
  Tag,
  Tray,
  Users,
} from "@phosphor-icons/react/ssr";

// A picture of the Atlantis portal's Messages screen, drawn in HTML and styled
// with the website's colors: sidebar, top bar, conversation list, conversation
// and contact details, with the same conversation in the mobile app. People
// are stock photos with made-up names; numbers use 555-01xx, which is reserved
// for fiction.

export const photos = {
  maria: "/images/shared-sms/avatar-maria.webp",
  sam: "/images/shared-sms/avatar-sam.webp",
  jordan: "/images/shared-sms/avatar-jordan.webp",
  daniel: "/images/shared-sms/avatar-daniel.webp",
  priya: "/images/shared-sms/avatar-priya.webp",
};
export type Person = keyof typeof photos;

const sizes = { xs: 20, sm: 28, md: 36, lg: 40, xl: 72 } as const;
type Size = keyof typeof sizes;

export function Photo({ who, size = "md", ring = false }: { who: Person; size?: Size; ring?: boolean }) {
  const px = sizes[size];
  return (
    <Image
      src={photos[who]}
      alt=""
      width={px}
      height={px}
      unoptimized
      className={`shrink-0 rounded-full object-cover ${ring ? "ring-2 ring-card" : ""}`}
      style={{ width: px, height: px }}
    />
  );
}

function Initials({ label, size = "md" }: { label: string; size?: Size }) {
  const px = sizes[size];
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full bg-brand/10 font-display text-[0.6875rem] font-bold text-brand-strong"
      style={{ width: px, height: px }}
    >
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

type Row = { name: string; preview: ReactNode; time: string; unread?: boolean; active?: boolean; avatar: ReactNode };

const rows: Row[] = [
  { avatar: <Photo who="maria" size="lg" />, name: "Maria Lopez", preview: "Perfect, see you Thursday!", time: "10:27 AM", active: true },
  {
    avatar: <Initials label="42" size="lg" />,
    name: "(805) 555-0142",
    preview: (
      <>
        <ArrowDownLeft size={11} className="text-brand" /> Missed your call
      </>
    ),
    time: "9:41 AM",
    unread: true,
  },
  {
    avatar: (
      <span className="relative block size-10 shrink-0">
        <span className="absolute top-0 left-0">
          <Photo who="sam" size="sm" ring />
        </span>
        <span className="absolute right-0 bottom-0">
          <Photo who="jordan" size="sm" ring />
        </span>
      </span>
    ),
    name: "Front desk team",
    preview: "Jordan: Route list is updated",
    time: "Dec 14",
  },
  { avatar: <Photo who="daniel" size="lg" />, name: "Daniel Reyes", preview: "Thanks for the quick reply!", time: "Dec 11" },
  { avatar: <Initials label="19" size="lg" />, name: "(805) 555-0119", preview: "Is the office open Saturday?", time: "Dec 9", unread: true },
];

function Outgoing({ who, by, time, children }: { who: Person; by: string; time: string; children: ReactNode }) {
  return (
    <div className="flex items-end justify-end gap-2.5">
      <div className="max-w-[76%] text-right">
        <p className="rounded-[1.125rem] rounded-br-sm bg-brand px-4 py-2.5 text-left text-on-dark">{children}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-[0.6875rem] text-ink/55">
          <Lock size={10} /> Sent by {by} · {time} · visible to your team only
        </p>
      </div>
      <Photo who={who} size="md" />
    </div>
  );
}

function Incoming({ children, time }: { children: ReactNode; time: string }) {
  return (
    <div className="flex items-end gap-2.5">
      <Photo who="maria" size="md" />
      <div className="max-w-[76%]">
        <p className="rounded-[1.125rem] rounded-bl-sm bg-sand px-4 py-2.5">{children}</p>
        <p className="mt-1 text-[0.6875rem] text-ink/55">Maria Lopez · {time}</p>
      </div>
    </div>
  );
}

const IconButton = ({ children }: { children: ReactNode }) => (
  <span className="flex size-8 items-center justify-center rounded-full text-ink/70">{children}</span>
);

export function AppPreview() {
  return (
    <div aria-hidden="true" className="relative select-none xl:mr-10 xl:mb-12">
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
              <Group label="Team" />
              <ul className="grid gap-1.5 px-2.5 pt-1 text-ink/75">
                {(
                  [
                    ["sam", "Sam Rivera", "You"],
                    ["jordan", "Jordan Park", ""],
                    ["priya", "Priya Shah", ""],
                  ] as const
                ).map(([who, name, note]) => (
                  <li key={who} className="flex items-center gap-2.5">
                    <span className="relative">
                      <Photo who={who} size="xs" />
                      <span className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full bg-status-free ring-2 ring-card" />
                    </span>
                    <span className="truncate">{name}</span>
                    {note && <span className="text-ink/45">{note}</span>}
                  </li>
                ))}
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
              <span className="relative ml-auto text-ink/70 md:ml-0">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 size-2 rounded-full bg-brand" />
              </span>
              <Photo who="sam" size="sm" />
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
            <div className="mx-5 mb-5 grid overflow-hidden rounded-[1rem] border border-line-light bg-card md:grid-cols-[18.5rem_minmax(0,1fr)] xl:grid-cols-[18.5rem_minmax(0,1fr)_15rem]">
              {/* Conversation list */}
              <div className="hidden border-r border-line-light md:block">
                <div className="flex items-center gap-2 border-b border-line-light p-3">
                  <span className="flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 font-bold text-brand-strong">
                    Open <CaretDown size={10} />
                  </span>
                  <span className="rounded-full bg-sand px-2.5 py-1 whitespace-nowrap">Unread</span>
                  <span className="rounded-full bg-sand px-3 py-1 whitespace-nowrap">All · 24</span>
                  <span className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-on-dark">
                    <NotePencil size={14} />
                  </span>
                </div>
                <ul className="p-1.5">
                  {rows.map((c) => (
                    <li key={c.name} className={`flex gap-3 rounded-[0.75rem] px-2.5 py-2.5 ${c.active ? "bg-sand" : ""}`}>
                      {c.avatar}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <p className={`truncate ${c.unread ? "font-bold" : "font-medium"}`}>{c.name}</p>
                          <span className="shrink-0 text-[0.6875rem] text-ink/50">{c.time}</span>
                        </div>
                        <div className="mt-0.5 flex items-center gap-2">
                          <p className="flex min-w-0 items-center gap-1 truncate text-xs text-ink/60">{c.preview}</p>
                          {c.unread && <span className="ml-auto size-2 shrink-0 rounded-full bg-brand" />}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conversation */}
              <div className="flex min-h-[30rem] flex-col xl:min-h-[34rem]">
                <div className="flex items-center gap-3 border-b border-line-light px-4 py-3">
                  <Photo who="maria" size="md" />
                  <div className="min-w-0">
                    <p className="font-bold">Maria Lopez</p>
                    <p className="text-xs text-ink/55">(805) 555-0187</p>
                  </div>
                  <div className="ml-auto flex items-center">
                    <IconButton>
                      <Phone size={16} />
                    </IconButton>
                    <IconButton>
                      <Check size={16} />
                    </IconButton>
                    <IconButton>
                      <EnvelopeSimple size={16} />
                    </IconButton>
                    <IconButton>
                      <DotsThree size={18} weight="bold" />
                    </IconButton>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-4 px-4 py-5">
                  <Incoming time="9:58 AM">Hi! Is my phone install still on for Thursday?</Incoming>

                  {/* Internal note thread: only the team sees it */}
                  <div className="ml-[2.875rem] max-w-[86%] rounded-[1rem] border border-line-light bg-card p-3 shadow-[0_1px_3px_rgb(0_0_0/0.06)]">
                    <p className="flex items-center gap-1.5 text-[0.6875rem] font-bold text-ink/55">
                      <Lock size={11} /> Internal note · only your team sees this
                    </p>
                    <div className="mt-2.5 flex items-start gap-2">
                      <Photo who="sam" size="sm" />
                      <p className="rounded-[0.75rem] bg-amber/20 px-2.5 py-1.5">
                        <span className="font-bold text-brand-strong">@Jordan</span> can you bring a spare handset on Thursday?
                      </p>
                    </div>
                    <div className="mt-2 flex items-start gap-2">
                      <Photo who="jordan" size="sm" />
                      <p className="rounded-[0.75rem] bg-amber/20 px-2.5 py-1.5">Yes, I’ll have it with me.</p>
                    </div>
                  </div>

                  <Outgoing who="sam" by="Sam" time="10:05 AM">
                    Yes, your installation is confirmed for Thursday at 9:00 AM.
                  </Outgoing>
                  <Outgoing who="jordan" by="Jordan" time="10:12 AM">
                    I’m your technician, and I’ll bring a spare handset.
                  </Outgoing>
                  <Incoming time="10:27 AM">Perfect, see you Thursday!</Incoming>
                </div>

                <div className="border-t border-line-light px-4 pt-3 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sand">
                      <Paperclip size={14} />
                    </span>
                    <span className="flex-1 truncate rounded-[0.75rem] border border-line-light px-3 py-2 text-ink/45">Reply to Maria…</span>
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
                  <p className="mt-1.5 text-[0.6875rem] text-ink/50">From your main line · (805) 555-0100</p>
                </div>
              </div>

              {/* Contact details */}
              <aside className="hidden border-l border-line-light px-5 pt-7 xl:block">
                <div className="flex flex-col items-center text-center">
                  <Photo who="maria" size="xl" />
                  <p className="mt-3 font-display text-card-title font-bold">Maria Lopez</p>
                  <div className="mt-4 flex gap-2">
                    {[<Phone key="p" size={16} />, <ChatCircleText key="t" size={16} />, <EnvelopeSimple key="e" size={16} />, <DotsThree key="m" size={18} weight="bold" />].map((icon, i) => (
                      <span key={i} className="flex size-9 items-center justify-center rounded-[0.625rem] bg-sand text-ink/75">
                        {icon}
                      </span>
                    ))}
                  </div>
                </div>
                <dl className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 text-xs">
                  <dt className="flex items-center gap-1.5 text-ink/55">
                    <Phone size={13} /> Phone
                  </dt>
                  <dd className="text-right font-medium">(805) 555-0187</dd>
                  <dt className="flex items-center gap-1.5 text-ink/55">
                    <At size={13} /> Email
                  </dt>
                  <dd className="truncate text-right font-medium">maria@example.com</dd>
                  <dt className="flex items-center gap-1.5 text-ink/55">
                    <Tag size={13} /> Tag
                  </dt>
                  <dd className="text-right">
                    <span className="rounded-full bg-brand/10 px-2 py-0.5 font-bold text-brand-strong">New install</span>
                  </dd>
                </dl>
              </aside>
            </div>
          </div>
        </div>
      </div>

      {/* The same conversation in the mobile app, at real phone proportions (about 9:19.5). */}
      <div className="absolute -right-8 -bottom-16 hidden aspect-[9/19.5] w-[12.5rem] flex-col overflow-hidden rounded-[2.5rem] border-[7px] border-night bg-card text-[0.625rem] leading-[1.35] text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.75)] ring-1 ring-on-dark/10 xl:flex">
        {/* Status bar and camera */}
        <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1 text-[0.5625rem] font-bold">
          <span>9:41</span>
          <span className="absolute top-2 left-1/2 h-[1.125rem] w-[4.5rem] -translate-x-1/2 rounded-full bg-night" />
          <span className="flex items-center gap-1">
            <span className="flex items-end gap-px">
              {[3, 5, 7, 9].map((h) => (
                <span key={h} className="w-[2px] rounded-full bg-ink" style={{ height: h }} />
              ))}
            </span>
            <span className="h-[7px] w-[13px] rounded-[2px] border border-ink/70 p-px">
              <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
            </span>
          </span>
        </div>

        {/* Incoming call banner */}
        <div className="mx-2 mt-1.5 flex items-center gap-1.5 rounded-[1.125rem] bg-night px-2 py-1.5 text-on-dark">
          <Photo who="maria" size="xs" />
          <div className="min-w-0">
            <p className="truncate font-bold">Maria Lopez</p>
            <p className="text-[0.5625rem] text-on-dark/60">Main line</p>
          </div>
          <span className="ml-auto flex size-5 shrink-0 items-center justify-center rounded-full bg-brand">
            <PhoneX size={10} weight="fill" />
          </span>
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-status-free">
            <PhoneCall size={10} weight="fill" />
          </span>
        </div>

        {/* Conversation */}
        <div className="flex items-center gap-1.5 border-b border-line-light px-3 pt-2.5 pb-2">
          <Photo who="maria" size="xs" />
          <p className="font-bold">Maria Lopez</p>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-1.5 px-2.5 py-2.5">
          <p className="max-w-[85%] rounded-[0.75rem] rounded-bl-sm bg-sand px-2 py-1.5">Hi! Is my phone install still on for Thursday?</p>
          <p className="ml-auto max-w-[85%] rounded-[0.75rem] rounded-br-sm bg-brand px-2 py-1.5 text-on-dark">
            Yes, your installation is confirmed for Thursday at 9:00 AM.
          </p>
          <p className="-mt-0.5 flex items-center justify-end gap-1 text-[0.5rem] text-ink/50">
            <Lock size={7} /> Sent by Sam
          </p>
          <p className="ml-auto max-w-[85%] rounded-[0.75rem] rounded-br-sm bg-brand px-2 py-1.5 text-on-dark">
            I’m your technician, and I’ll bring a spare handset.
          </p>
          <p className="-mt-0.5 flex items-center justify-end gap-1 text-[0.5rem] text-ink/50">
            <Lock size={7} /> Sent by Jordan
          </p>
          <p className="max-w-[85%] rounded-[0.75rem] rounded-bl-sm bg-sand px-2 py-1.5">Perfect, see you Thursday!</p>
        </div>
        <div className="mx-2.5 flex items-center gap-2 rounded-full border border-line-light px-2.5 py-1.5 text-ink/45">
          Reply… <Microphone size={10} className="ml-auto" />
        </div>
        {/* Home indicator */}
        <span className="mx-auto mt-2 mb-1.5 h-1 w-16 rounded-full bg-night/85" />
      </div>
    </div>
  );
}
