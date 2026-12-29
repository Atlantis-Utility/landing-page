import type { ReactNode } from "react";
import {
  ArrowDown,
  Bell,
  CalendarBlank,
  CaretRight,
  ChartBar,
  ChatCircleText,
  Check,
  CheckCircle,
  Funnel,
  Gear,
  House,
  Lightning,
  MagnifyingGlass,
  MapPin,
  Package,
  Phone,
  PhoneIncoming,
  PhoneX,
  Plus,
  Sparkle,
  SquaresFour,
  UserPlus,
  Users,
  Wrench,
} from "@phosphor-icons/react/ssr";
import { type Person, Photo } from "@/components/sections/shared-sms/AppPreview";

// Example screens for the Custom Software page, drawn in HTML like the Shared
// SMS preview so they stay sharp. They show the kind of tool we can build, not
// a past client's: the business is "Your Company", people are stock photos with
// made-up names, and numbers use 555-01xx, which is reserved for fiction.

const cardShadow = "shadow-[0_1px_3px_rgb(0_0_0/0.06)]";

function AiTag({ children = "AI" }: { children?: ReactNode }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber/20 px-2 py-0.5 text-[0.6875rem] font-bold text-subhead">
      <Sparkle size={11} weight="fill" /> {children}
    </span>
  );
}

function SideItem({ icon, label, active = false }: { icon: ReactNode; label: string; active?: boolean }) {
  return (
    <li
      className={`flex items-center gap-2.5 rounded-[0.625rem] px-2.5 py-2 ${
        active ? "bg-brand/10 font-bold text-brand-strong" : "text-ink/75"
      }`}
    >
      {icon} {label}
    </li>
  );
}

type Deal = { name: string; job: string; value: string; who: Person; ai?: string };

const board: { stage: string; dot: string; total: string; deals: Deal[] }[] = [
  {
    stage: "New lead",
    dot: "bg-amber",
    total: "2",
    deals: [
      { name: "Harbor Dental", job: "New office fit-out", value: "$8,400", who: "priya", ai: "Added from a call" },
      { name: "Maria Lopez", job: "Repair request", value: "$650", who: "sam" },
    ],
  },
  {
    stage: "Quote sent",
    dot: "bg-orange",
    total: "2",
    deals: [
      { name: "Mesa Property Group", job: "Annual maintenance", value: "$12,000", who: "jordan", ai: "Follow-up drafted" },
      { name: "Daniel Reyes", job: "System upgrade", value: "$3,150", who: "priya" },
    ],
  },
  {
    stage: "Scheduled",
    dot: "bg-status-free",
    total: "2",
    deals: [
      { name: "Oakview Clinic", job: "Installation, Thu 9:00 AM", value: "$5,200", who: "jordan" },
      { name: "Coastline Cafe", job: "Site visit, Fri 1:30 PM", value: "$1,900", who: "sam", ai: "Reminder sent" },
    ],
  },
];

const metrics = [
  { label: "Open leads", value: "24" },
  { label: "Quotes waiting", value: "9" },
  { label: "Jobs this week", value: "17" },
];

const activity: { Icon: typeof Phone; title: string; note: string }[] = [
  { Icon: PhoneIncoming, title: "Call summarized", note: "Harbor Dental wants a quote for a new office." },
  { Icon: UserPlus, title: "Lead created", note: "Contact details filled in and assigned to Priya." },
  { Icon: ChatCircleText, title: "Follow-up drafted", note: "Ready for Jordan to review and send." },
];

// Hero: a CRM on the desktop with the field team's app beside it. Phones get
// the mobile app on its own, at a size that can be read.
export function CrmPreview() {
  return (
    <div>
      <div aria-hidden="true" className="relative select-none xl:mr-10 xl:mb-12">
        <div className="hidden overflow-hidden rounded-[1.25rem] border border-on-dark/10 bg-paper text-[0.8125rem] leading-[1.35] text-ink shadow-[0_50px_100px_-50px_rgb(0_0_0/0.8)] md:block">
          <div className="grid lg:grid-cols-[12rem_minmax(0,1fr)]">
            <aside className="hidden flex-col border-r border-line-light bg-card lg:flex">
              <div className="flex h-16 flex-col justify-center border-b border-line-light px-4">
                <p className="font-display text-body-sm font-bold">Your Company</p>
                <p className="text-[0.6875rem] text-ink/60">Customer hub</p>
              </div>
              <ul className="grid flex-1 content-start gap-0.5 p-2.5">
                <SideItem icon={<SquaresFour size={16} />} label="Dashboard" />
                <SideItem icon={<Funnel size={16} />} label="Pipeline" active />
                <SideItem icon={<Users size={16} />} label="Customers" />
                <SideItem icon={<Wrench size={16} />} label="Jobs" />
                <SideItem icon={<CalendarBlank size={16} />} label="Calendar" />
                <SideItem icon={<Lightning size={16} />} label="Automations" />
                <SideItem icon={<ChartBar size={16} />} label="Reports" />
              </ul>
              <ul className="border-t border-line-light p-2.5">
                <SideItem icon={<Gear size={16} />} label="Settings" />
              </ul>
            </aside>

            <div className="min-w-0">
              <div className="flex h-16 items-center gap-4 border-b border-line-light bg-card px-5">
                <div className="flex w-64 items-center gap-2 rounded-[0.75rem] border border-line-light px-3 py-1.5 text-ink/55">
                  <MagnifyingGlass size={14} /> Search customers and jobs
                </div>
                <Bell size={18} className="ml-auto text-ink/70" />
                <Photo who="priya" size="sm" />
              </div>

              <div className="flex items-center justify-between gap-4 px-5 pt-5">
                <p className="font-display text-title font-bold">Pipeline</p>
                <span className="flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 font-bold text-on-dark">
                  <Plus size={13} weight="bold" /> New lead
                </span>
              </div>

              <dl className="mx-5 mt-4 grid grid-cols-3 divide-x divide-line-light rounded-[1rem] border border-line-light bg-card">
                {metrics.map((m) => (
                  <div key={m.label} className="px-4 py-3">
                    <dt className="text-xs text-ink/60">{m.label}</dt>
                    <dd className="mt-0.5 font-display text-title font-bold tabular-nums">{m.value}</dd>
                  </div>
                ))}
              </dl>

              {/* What the automation did, in plain words. */}
              <div className="mx-5 mt-4 rounded-[1rem] border border-line-light bg-card p-4">
                <p className="flex items-center gap-2.5 font-bold">
                  AI activity <AiTag>On</AiTag>
                </p>
                <ul className="mt-3 grid grid-cols-3 gap-5">
                  {activity.map(({ Icon, title, note }) => (
                    <li key={title} className="flex gap-2.5">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
                        <Icon size={14} />
                      </span>
                      <div>
                        <p className="font-bold">{title}</p>
                        <p className="mt-0.5 text-xs text-ink/65">{note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Wide screens leave room on the right for the phone. */}
              <div className="p-5 xl:pr-[12rem]">
                <div className="grid grid-cols-3 gap-3">
                  {board.map((col) => (
                    <div key={col.stage} className="rounded-[1rem] bg-sand p-2.5">
                      <p className="flex items-center gap-2 px-1 pt-0.5 pb-2.5 font-bold">
                        <span className={`size-2 rounded-full ${col.dot}`} /> {col.stage}
                        <span className="ml-auto font-medium text-ink/60">{col.total}</span>
                      </p>
                      <ul className="grid gap-2.5">
                        {col.deals.map((d) => (
                          <li key={d.name} className={`flex min-h-[8.5rem] flex-col rounded-[0.75rem] bg-card p-3 ${cardShadow}`}>
                            <p className="font-bold">{d.name}</p>
                            <p className="mt-0.5 text-xs text-ink/65">{d.job}</p>
                            {d.ai && (
                              <p className="mt-2">
                                <AiTag>{d.ai}</AiTag>
                              </p>
                            )}
                            <p className="mt-auto flex items-center justify-between pt-2 font-medium tabular-nums">
                              {d.value} <Photo who={d.who} size="xs" />
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>

        <FieldApp />
      </div>
      <p className="mt-6 text-small text-on-dark/75 max-md:text-center">
        Example screens. We design yours around how your business works.
      </p>
    </div>
  );
}

const visits = [
  { time: "9:00 AM", name: "Oakview Clinic", job: "Installation", done: true },
  { time: "11:30 AM", name: "Maria Lopez", job: "Repair", done: false },
  { time: "2:00 PM", name: "Harbor Dental", job: "Site visit", done: false },
];

function FieldApp() {
  return (
    <div
      data-parallax="6"
      className="mx-auto flex aspect-[9/18] w-[17rem] flex-col overflow-hidden rounded-[2.5rem] border-[7px] border-night bg-paper text-xs text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.75)] ring-1 ring-on-dark/20 md:hidden xl:absolute xl:-right-12 xl:-bottom-20 xl:flex xl:w-[13.75rem] xl:text-[0.6875rem] xl:leading-[1.35]"
    >
      <div className="relative flex items-center justify-between px-5 pt-2.5 pb-1 text-[0.625rem] font-bold">
        <span>9:41</span>
        <span className="absolute top-2 left-1/2 h-[1.125rem] w-[4.5rem] -translate-x-1/2 rounded-full bg-night" />
        <span className="h-[7px] w-[13px] rounded-[2px] border border-ink/70 p-px">
          <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
        </span>
      </div>

      <div className="flex items-center justify-between px-3.5 pt-3 pb-2.5">
        <div>
          <p className="font-display text-body-sm font-bold">Today’s jobs</p>
          <p className="text-ink/60">3 visits</p>
        </div>
        <Photo who="jordan" size="sm" />
      </div>

      <ul className="grid gap-2 px-2.5">
        {visits.map((v) => (
          <li key={v.name} className={`flex items-center gap-2 rounded-[0.75rem] bg-card px-2.5 py-2 ${cardShadow}`}>
            <div className="min-w-0 flex-1">
              <p className="text-ink/60">{v.time}</p>
              <p className="truncate font-bold">{v.name}</p>
              <p className="text-ink/65">{v.job}</p>
            </div>
            {v.done ? (
              <CheckCircle size={18} weight="fill" className="text-status-free" />
            ) : (
              <CaretRight size={12} className="text-ink/50" />
            )}
          </li>
        ))}
      </ul>

      <div className="mx-2.5 mt-2.5 rounded-[0.75rem] bg-amber/15 p-2.5">
        <p className="flex items-center gap-1 font-bold text-subhead">
          <Sparkle size={11} weight="fill" /> Job notes
        </p>
        <p className="mt-1">Customer asked for a call 15 minutes before arrival.</p>
      </div>

      <div className="mt-auto flex justify-around border-t border-line-light bg-card pt-2.5 text-ink/55">
        <House size={16} weight="fill" className="text-brand" />
        <CalendarBlank size={16} />
        <MapPin size={16} />
        <Users size={16} />
      </div>
      <div className="bg-card pt-2 pb-1.5">
        <span className="mx-auto block h-1 w-16 rounded-full bg-night/85" />
      </div>
    </div>
  );
}

// One small screen per kind of build, showing the example written under it.
function Stage({ children }: { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-[23rem] items-center justify-center rounded-[1.25rem] bg-soft-glow p-4 text-[0.8125rem] leading-[1.4] select-none sm:p-8"
    >
      <div className="w-full max-w-[25rem]">{children}</div>
    </div>
  );
}

const Panel = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[1rem] border border-line-light bg-card p-4 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.4)] ${className}`}>
    {children}
  </div>
);

const Connector = () => (
  <span className="mx-auto my-2 flex size-6 items-center justify-center rounded-full bg-card text-brand">
    <ArrowDown size={13} weight="bold" />
  </span>
);

function AgentVisual() {
  return (
    <Stage>
      <Panel>
        <p className="text-xs text-ink/60">Service request</p>
        <p className="mt-1">“The AC at our front office stopped cooling. Can someone come tomorrow morning?”</p>
      </Panel>
      <Connector />
      <Panel>
        <p className="flex items-center justify-between font-bold">
          Request logged <AiTag>AI agent</AiTag>
        </p>
        <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
          {[
            ["Issue", "AC not cooling"],
            ["Location", "Front office"],
            ["Preferred time", "Tomorrow morning"],
            ["Assigned to", "Service team"],
          ].map(([k, v]) => (
            <div key={k} className="col-span-2 grid grid-cols-subgrid">
              <dt className="text-ink/60">{k}</dt>
              <dd className="text-right font-medium">{v}</dd>
            </div>
          ))}
        </dl>
      </Panel>
    </Stage>
  );
}

function CrmRecordVisual() {
  return (
    <Stage>
      <Panel>
        <div className="flex items-center gap-3 border-b border-line-light pb-4">
          <Photo who="maria" size="lg" />
          <div>
            <p className="font-display text-body-sm font-bold">Maria Lopez</p>
            <p className="text-ink/60">(805) 555-0187</p>
          </div>
          <span className="ml-auto rounded-full bg-status-free/12 px-2.5 py-0.5 text-xs font-bold text-status-free">Customer</span>
        </div>
        <p className="mt-4 font-bold">Activity</p>
        <ul className="mt-3 grid gap-4">
          {[
            { Icon: PhoneIncoming, t: "Incoming call, 4 min", n: "Answered by Sam. Asked about adding two phones.", w: "10:12 AM" },
            { Icon: ChatCircleText, t: "Text sent", n: "Quote link sent after the call.", w: "10:20 AM" },
            { Icon: Check, t: "Task completed", n: "Installation confirmed.", w: "Dec 14" },
          ].map(({ Icon, t, n, w }) => (
            <li key={t} className="flex gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
                <Icon size={15} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex justify-between gap-3">
                  <span className="font-bold">{t}</span>
                  <span className="shrink-0 text-xs text-ink/60">{w}</span>
                </p>
                <p className="text-ink/70">{n}</p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </Stage>
  );
}

function MissedCallVisual() {
  return (
    <Stage>
      <Panel className="flex items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-status-busy/12 text-status-busy">
          <PhoneX size={17} weight="fill" />
        </span>
        <div>
          <p className="font-bold">Missed call</p>
          <p className="text-ink/60">(805) 555-0142 · New number</p>
        </div>
        <span className="ml-auto text-xs text-ink/60">2:14 PM</span>
      </Panel>
      <Connector />
      <Panel>
        <p className="flex items-center justify-between text-xs text-ink/60">
          Sales tool
          <span className="rounded-full bg-amber/20 px-2.5 py-0.5 font-bold text-subhead">New lead</span>
        </p>
        <p className="mt-2 font-display text-body-sm font-bold">(805) 555-0142</p>
        <p className="text-ink/70">Source: missed call, main line</p>
        <div className="mt-4 flex items-center gap-2.5 border-t border-line-light pt-3">
          <Photo who="priya" size="sm" />
          <p>
            <span className="font-bold">Priya</span> to call back
          </p>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-brand px-3 py-1.5 font-bold text-on-dark">
            <Phone size={13} weight="fill" /> Call
          </span>
        </div>
      </Panel>
    </Stage>
  );
}

const stock = [
  { item: "Desk phones", count: "42", status: "In stock", tone: "bg-status-free/12 text-status-free" },
  { item: "Headsets", count: "6", status: "Low", tone: "bg-amber/20 text-subhead" },
  { item: "Network switches", count: "11", status: "In stock", tone: "bg-status-free/12 text-status-free" },
  { item: "Wall mounts", count: "0", status: "Reorder", tone: "bg-status-busy/12 text-status-busy" },
];

function StockVisual() {
  return (
    <Stage>
      <Panel className="p-0!">
        <p className="flex items-center gap-2 border-b border-line-light px-4 py-3.5 font-display text-body-sm font-bold">
          <Package size={18} className="text-brand" /> Stock
          <span className="ml-auto flex items-center gap-1 rounded-full bg-brand px-3 py-1 font-body text-xs font-bold text-on-dark">
            <Plus size={11} weight="bold" /> Add item
          </span>
        </p>
        <ul className="divide-y divide-line-light px-4">
          {stock.map((s) => (
            <li key={s.item} className="grid grid-cols-[minmax(0,1fr)_2rem_5rem] items-center gap-3 py-3.5">
              <span className="font-medium">{s.item}</span>
              <span className="text-right tabular-nums">{s.count}</span>
              <span className={`justify-self-end rounded-full px-2.5 py-0.5 text-xs font-bold ${s.tone}`}>{s.status}</span>
            </li>
          ))}
        </ul>
      </Panel>
    </Stage>
  );
}

export const buildVisuals = { agent: AgentVisual, crm: CrmRecordVisual, missedCall: MissedCallVisual, stock: StockVisual };
export type BuildVisual = keyof typeof buildVisuals;
