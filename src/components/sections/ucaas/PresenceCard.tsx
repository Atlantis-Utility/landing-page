// An example of the presence view in the app: each coworker with a coloured
// dot and a written status, so the meaning never rests on colour alone.
const team = [
  { name: "Maria Lopez", role: "Front desk", status: "Available", dot: "bg-status-free" },
  { name: "James Kim", role: "Sales", status: "On a call", dot: "bg-status-call" },
  { name: "Priya Shah", role: "Support", status: "Busy", dot: "bg-status-busy" },
  { name: "Daniel Reyes", role: "Accounts", status: "Available", dot: "bg-status-free" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");

export function PresenceCard() {
  return (
    <figure>
      <div className="overflow-hidden rounded-[1.25rem] border border-line bg-card">
        <div className="flex items-center justify-between gap-4 border-b border-line bg-sand px-5 py-4">
          <span className="font-display text-body-sm font-bold">Your team</span>
          <span className="text-small text-ink/75">2 available</span>
        </div>
        <ul className="divide-y divide-line">
          {team.map((p) => (
            <li key={p.name} className="flex items-center gap-4 px-5 py-4">
              <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/10 font-display text-small font-bold text-brand-strong">
                {initials(p.name)}
                <span aria-hidden="true" className={`absolute right-0 bottom-0 size-3 rounded-full ring-2 ring-card ${p.dot}`} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-body-sm font-bold">{p.name}</span>
                <span className="block text-small text-ink/75">{p.role}</span>
              </span>
              <span className="flex shrink-0 items-center gap-2 text-small font-bold">
                <span aria-hidden="true" className={`size-2 rounded-full ${p.dot}`} />
                {p.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-small text-ink/75">
        Presence shows who’s available, busy or on a call before you transfer.
      </figcaption>
    </figure>
  );
}
