import {
  CheckCircle,
  Lock,
  MagnifyingGlass,
  Microphone,
  NotePencil,
  Sparkle,
  Tag,
} from "@phosphor-icons/react/ssr";
import { runHistory } from "@/content/shared-sms";

// Illustrations for the Shared SMS page, drawn in HTML so they stay sharp
// and readable. Names and numbers are examples (555-01xx is reserved for
// fiction).

const threads = [
  { name: "Maria Lopez", preview: "Can someone confirm Thursday?", tag: "Install", unread: true, line: "Main line" },
  { name: "Harbor Dental billing (group)", preview: "Dr. Kim: Photo attached", tag: "Billing", unread: false, line: "Billing" },
  { name: "(805) 555-0168", preview: "STOP", tag: "Opted out", unread: false, line: "Main line" },
];

// Hero: the shared inbox with a conversation open, an internal note and a task.
export function InboxMock() {
  return (
    <div data-intro aria-hidden="true" className="relative mx-auto w-full max-w-[34rem] select-none text-ink">
      <div className="overflow-hidden rounded-[1.5rem] border border-on-dark/10 bg-card shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
        <div className="flex items-center justify-between border-b border-line-light bg-sand px-5 py-3">
          <p className="font-display text-small font-bold">Shared inbox</p>
          <div className="flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-xs text-ink/70">
            <MagnifyingGlass size={14} /> Search all numbers
          </div>
        </div>
        <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <ul className="border-r border-line-light">
            {threads.map((t, i) => (
              <li key={t.name} className={`border-b border-line-light px-4 py-3 ${i === 0 ? "bg-paper" : ""}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-xs font-bold">{t.name}</p>
                  {t.unread && <span className="size-2 shrink-0 rounded-full bg-brand" />}
                </div>
                <p className="mt-0.5 truncate text-xs text-ink/65">{t.preview}</p>
                <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-sand px-2 py-0.5 text-[0.6875rem] font-bold text-ink/75">
                  <Tag size={10} /> {t.tag}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2.5 p-4">
            <p className="text-[0.6875rem] text-ink/60">Maria Lopez · to Main line</p>
            <p className="max-w-[90%] rounded-[1rem] rounded-bl-sm bg-sand px-3 py-2 text-xs">
              Hi! Can someone confirm the install is still Thursday?
            </p>
            {[
              { by: "Sam", text: "Yes, your installation is confirmed for Thursday at 9:00 AM." },
              { by: "Jordan", text: "I’ll be your technician and will bring a spare handset." },
            ].map((m) => (
              <div key={m.by} className="ml-auto max-w-[90%] text-right">
                <p className="rounded-[1rem] rounded-br-sm bg-brand px-3 py-2 text-left text-xs text-on-dark">{m.text}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-[0.6875rem] text-ink/60">
                  <Lock size={10} /> Sent by {m.by} · visible to your team only
                </p>
              </div>
            ))}
            <div className="mt-1 rounded-[0.75rem] border border-dashed border-amber bg-amber/10 px-3 py-2 text-[0.6875rem]">
              <p className="flex items-center gap-1 font-bold">
                <Lock size={11} /> Internal note
              </p>
              <p className="mt-0.5 text-ink/75">Customer requested a spare handset at installation.</p>
            </div>
            <div className="mt-auto flex items-center gap-2 rounded-full border border-line-light px-3 py-2 text-[0.6875rem] text-ink/55">
              <NotePencil size={12} /> Reply from Main line…
              <Microphone size={12} className="ml-auto" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-xs font-bold shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] sm:-left-6">
        <CheckCircle size={16} weight="fill" className="text-status-free" />
        Task for Jordan: bring spare handset
      </div>
    </div>
  );
}

const statusStyle: Record<(typeof runHistory)[number]["status"], string> = {
  Sent: "bg-status-free/12 text-status-free",
  "Partly sent": "bg-status-call/15 text-orange",
  Failed: "bg-status-busy/12 text-status-busy",
  Skipped: "bg-line-light text-ink/70",
  Missed: "bg-status-busy/12 text-status-busy",
};

// Workflows: the history every scheduled text keeps.
export function RunHistory() {
  return (
    <div aria-label="Example workflow run history" className="rounded-[1.5rem] border border-line-light bg-card p-3 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.45)]">
      <div className="flex items-center justify-between px-3 pt-2 pb-3">
        <p className="font-display text-body-sm font-bold">Run history</p>
        <p className="text-xs text-ink/60">Pacific time</p>
      </div>
      <ul className="grid gap-2">
        {runHistory.map((r) => (
          <li key={r.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 rounded-[1rem] bg-paper px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-small font-bold">{r.name}</p>
              <p className="truncate text-xs text-ink/65">
                {r.when} · {r.note}
              </p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyle[r.status]}`}>{r.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// AI: a call summary with its transcript excerpt and the task it created.
export function CallSummaryCard() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[30rem] select-none">
      <div className="rounded-[1.5rem] border border-on-dark/10 bg-card p-5 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
        <div className="flex items-center justify-between">
          <p className="font-display text-body-sm font-bold">Call with Harbor Dental</p>
          <p className="text-xs text-ink/60">4 min 12 s</p>
        </div>
        <div className="mt-4 flex h-10 items-end gap-[3px]" >
          {[3, 6, 9, 5, 8, 12, 7, 4, 9, 11, 6, 3, 7, 10, 5, 8, 4, 6, 9, 5, 7, 3, 8, 6, 4, 9, 7, 5].map((h, i) => (
            <span key={i} className="w-full rounded-full bg-brand/70" style={{ height: `${h * 8}%` }} />
          ))}
        </div>
        <div className="mt-5 rounded-[1rem] bg-sand p-4">
          <p className="flex items-center gap-1.5 text-xs font-bold text-subhead">
            <Sparkle size={14} weight="fill" /> AI summary
          </p>
          <p className="mt-1.5 text-small">
            The office manager asked to add two users and move the fax line. We agreed to send a quote by Friday.
          </p>
        </div>
        <p className="mt-4 text-xs text-ink/60">Transcript</p>
        <p className="mt-1 text-small text-ink/80">“…and could you send the quote over by Friday? That would really help.”</p>
      </div>
      <div className="absolute -right-3 -bottom-5 flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-xs font-bold text-ink shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] sm:-right-6">
        <CheckCircle size={16} weight="fill" className="text-status-free" />
        Task created: send quote by Friday
      </div>
    </div>
  );
}
