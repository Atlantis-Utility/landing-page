import { runHistory } from "@/content/shared-sms";

// Illustrations for the Shared SMS page, drawn in HTML so they stay sharp
// and readable. Names and numbers are examples (555-01xx is reserved for
// fiction).

const statusStyle: Record<(typeof runHistory)[number]["status"], string> = {
  Sent: "bg-status-free/12 text-status-free",
  "Partly sent": "bg-status-call/15 text-orange",
  "Not sent": "bg-status-busy/12 text-status-busy",
  Stopped: "bg-line-light text-ink/70",
};

// Workflows: the history every scheduled text keeps.
export function RunHistory() {
  return (
    <div aria-label="Example sending history for scheduled texts" className="rounded-[1.5rem] border border-line-light bg-card p-3 shadow-[0_30px_60px_-40px_rgb(0_0_0/0.45)]">
      <div className="flex items-center justify-between px-3 pt-2 pb-3">
        <p className="font-display text-body-sm font-bold">Sending history</p>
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
