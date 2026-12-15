import type { ReactNode } from "react";
import {
  CalendarBlank,
  ChatCircleText,
  CheckCircle,
  DotsSixVertical,
  MagnifyingGlass,
  Plus,
  WarningCircle,
} from "@phosphor-icons/react/ssr";
import { Photo, type Person } from "./AppPreview";

// A picture of the portal's Tasks board: follow-ups made from conversations,
// moved from Backlog to Done. Names and numbers are examples (555-01xx is
// reserved for fiction).

type TagName = "Urgent" | "Follow up" | "Support" | "Billing" | "Sales";
const tagDot: Record<TagName, string> = {
  Urgent: "#d23a1e",
  "Follow up": "#d58a00",
  Support: "#2f6fdb",
  Billing: "#7a4fd6",
  Sales: "#1f8a4c",
};

type Priority = "High" | "Medium" | "Low";
const priorityStyle: Record<Priority, string> = {
  High: "bg-status-busy/10 text-status-busy",
  Medium: "bg-status-call/15 text-orange",
  Low: "bg-line-light text-ink/65",
};

type Task = {
  title: string;
  from: string;
  tag: TagName;
  priority?: Priority;
  due?: { label: string; overdue?: boolean };
  who: Person;
  name: string;
  done?: boolean;
};

const columns: { title: string; tone: string; tasks: Task[] }[] = [
  {
    title: "Backlog",
    tone: "bg-line-light text-ink/75",
    tasks: [
      { title: "Send Daniel Reyes the updated quote", from: "Daniel Reyes", tag: "Sales", priority: "High", due: { label: "Fri, Dec 18" }, who: "priya", name: "Priya" },
      { title: "Confirm Saturday hours", from: "(805) 555-0119", tag: "Support", priority: "Low", who: "jordan", name: "Jordan" },
    ],
  },
  {
    title: "In progress",
    tone: "bg-brand/10 text-brand-strong",
    tasks: [
      { title: "Resend the November invoice", from: "Front desk team", tag: "Billing", priority: "High", due: { label: "Overdue · Dec 14", overdue: true }, who: "sam", name: "Sam" },
      { title: "Bring a spare handset to the install", from: "Maria Lopez", tag: "Follow up", priority: "Medium", due: { label: "Thu, Dec 17" }, who: "jordan", name: "Jordan" },
    ],
  },
  {
    title: "Review",
    tone: "bg-status-call/15 text-orange",
    tasks: [
      { title: "Check the number transfer form", from: "(805) 555-0163", tag: "Urgent", priority: "Medium", due: { label: "Today" }, who: "priya", name: "Priya" },
    ],
  },
  {
    title: "Done",
    tone: "bg-status-free/12 text-status-free",
    tasks: [
      { title: "Call back about the missed call", from: "(805) 555-0142", tag: "Follow up", who: "sam", name: "Sam", done: true },
      { title: "Send the payment receipt", from: "James Carter", tag: "Billing", who: "sam", name: "Sam", done: true },
    ],
  },
];

const tagCounts: [TagName, number][] = [
  ["Urgent", 1],
  ["Follow up", 2],
  ["Support", 1],
  ["Billing", 2],
  ["Sales", 1],
];

const Chip = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.6875rem] font-bold whitespace-nowrap ${className}`}>{children}</span>
);

function TaskCard({ t }: { t: Task }) {
  return (
    <li className={`rounded-[0.875rem] border border-line-light bg-card p-3 shadow-[0_1px_2px_rgb(0_0_0/0.05)] ${t.done ? "opacity-75" : ""}`}>
      <div className="flex items-start gap-1.5">
        {t.done ? (
          <CheckCircle size={16} weight="fill" className="mt-px shrink-0 text-status-free" />
        ) : (
          <DotsSixVertical size={16} className="mt-px shrink-0 text-ink/30" />
        )}
        <p className={`font-bold ${t.done ? "text-ink/60 line-through decoration-ink/30" : ""}`}>{t.title}</p>
      </div>
      <p className="mt-1 pl-[1.375rem] text-[0.6875rem] text-ink/55">From Messages · {t.from}</p>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 pl-[1.375rem]">
        <Chip className="border border-line-light bg-card text-ink/75">
          <span className="size-1.5 rounded-full" style={{ background: tagDot[t.tag] }} />
          {t.tag}
        </Chip>
        {t.priority && <Chip className={priorityStyle[t.priority]}>{t.priority}</Chip>}
      </div>
      <div className="mt-2.5 flex items-center gap-2 border-t border-line-light pt-2.5 pl-[1.375rem] text-[0.6875rem]">
        {t.due ? (
          <span className={`inline-flex items-center gap-1 font-bold ${t.due.overdue ? "text-status-busy" : "text-ink/60"}`}>
            {t.due.overdue ? <WarningCircle size={12} weight="fill" /> : <CalendarBlank size={12} />}
            {t.due.label}
          </span>
        ) : (
          <span className="text-ink/45">{t.done ? "Completed" : "No date"}</span>
        )}
        <ChatCircleText size={13} className="text-ink/45" />
        <span className="ml-auto inline-flex items-center gap-1.5 text-ink/70">
          <Photo who={t.who} size="xs" />
          {t.name}
        </span>
      </div>
    </li>
  );
}

export function TaskBoard() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-[1.25rem] border border-on-dark/10 bg-paper text-[0.8125rem] leading-[1.35] text-ink shadow-[0_50px_100px_-50px_rgb(0_0_0/0.8)] select-none">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line-light bg-card px-5 py-4 lg:px-6">
        <div>
          <p className="font-display text-title font-bold">Tasks</p>
          <p className="text-ink/60">What’s on, who has it, and what’s overdue.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 font-bold text-on-dark">
          <Plus size={14} weight="bold" /> New task
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 px-5 pt-4 lg:px-6">
        <span className="mr-1 text-ink/55">Tags</span>
        {tagCounts.map(([tag, n]) => (
          <Chip key={tag} className="border border-line-light bg-card py-1 text-ink/75">
            <span className="size-1.5 rounded-full" style={{ background: tagDot[tag] }} />
            {tag} <span className="font-normal text-ink/45">{n}</span>
          </Chip>
        ))}
        <span className="ml-auto hidden items-center gap-1.5 rounded-full border border-line-light bg-card px-3 py-1 text-ink/45 md:inline-flex">
          <MagnifyingGlass size={13} /> Search tasks
        </span>
        <span className="hidden rounded-full bg-night px-3 py-1 text-[0.6875rem] font-bold text-on-dark md:inline">Only mine</span>
      </div>

      <div className="overflow-x-auto p-5 lg:p-6">
        <div className="grid min-w-[52rem] grid-cols-4 gap-3">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col rounded-[1rem] bg-sand/70 p-2.5">
              <div className="flex items-center gap-2 px-1 pt-0.5 pb-2.5">
                <Chip className={col.tone}>{col.title}</Chip>
                <span className="text-ink/50">{col.tasks.length}</span>
                <Plus size={13} className="ml-auto text-ink/45" />
              </div>
              <ul className="grid gap-2">
                {col.tasks.map((t) => (
                  <TaskCard key={t.title} t={t} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
