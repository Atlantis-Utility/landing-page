import {
  ArrowRight,
  Cloud,
  Desktop,
  DeviceMobile,
  Phone,
  PhoneIncoming,
  SlidersHorizontal,
  Toolbox,
  UserSound,
} from "@phosphor-icons/react/ssr";

// Call handling the hosted PBX applies. Plan availability matches the
// comparison table in src/content/plans.ts.
const rules = [
  "Greetings and auto attendant",
  "Ring groups",
  "Business hours routing",
  "Voicemail to email",
  "Call queues (Premium and up)",
];

const answerOn = [
  { icon: Phone, label: "Desk phones" },
  { icon: DeviceMobile, label: "Mobile app" },
  { icon: Desktop, label: "Desktop app (Pro and up)" },
];

const meanings = [
  {
    icon: Toolbox,
    title: "No equipment closet",
    body: "The PBX runs in the cloud, so there’s no phone system box on site to power or repair.",
  },
  {
    icon: UserSound,
    title: "Answer from more places",
    body: "Take calls at the office, on the mobile app, or on the desktop app on Pro and up.",
  },
  {
    icon: SlidersHorizontal,
    title: "Manage your phones online",
    body: "Update greetings, users and call routing in the online admin portal.",
  },
];

function Hop({ label }: { label: string }) {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-2 py-2 text-brand-strong lg:flex-col lg:gap-1 lg:px-2 lg:py-0">
      <span className="text-xs font-bold">{label}</span>
      <ArrowRight size={20} weight="bold" className="max-lg:rotate-90" />
    </div>
  );
}

// How a call reaches your team through a hosted PBX: the caller, the PBX in
// the cloud with the rules it applies, then the devices your team answers on.
// Built in HTML so every label stays readable and indexable.
export function PbxDiagram() {
  return (
    <figure aria-labelledby="pbx-diagram-caption" className="rounded-[1rem] border border-line bg-sand p-5 sm:p-7 lg:p-10">
      <p id="pbx-diagram-caption" className="font-display text-title font-bold">
        How a hosted PBX works
      </p>
      <p className="mt-1 text-small text-ink/80">Your business phone system runs in the cloud and routes calls to your team.</p>

      <div className="mt-8 grid items-center lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.6fr)_auto_minmax(0,1fr)]">
        <div className="rounded-[0.75rem] border border-line bg-card p-5">
          <span className="flex size-11 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
            <PhoneIncoming size={22} aria-hidden="true" />
          </span>
          <p className="mt-3 font-display text-title-sm font-bold">Incoming calls</p>
          <p className="mt-1 text-small text-ink/80">Customers dial your business number.</p>
        </div>

        <Hop label="Phone network" />

        <div className="rounded-[0.75rem] border border-brand bg-card p-5 lg:p-6">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-on-dark">
              <Cloud size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-title-sm font-bold">Hosted PBX</p>
              <p className="text-small text-ink/80">Applies your greetings, menus and call routing rules.</p>
            </div>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {rules.map((r) => (
              <li key={r} className="rounded-full border border-line bg-sand px-3 py-1 text-xs font-bold">
                {r}
              </li>
            ))}
          </ul>
        </div>

        <Hop label="Internet" />

        <div className="rounded-[0.75rem] border border-line bg-card p-5">
          <span className="flex size-11 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
            <UserSound size={22} aria-hidden="true" />
          </span>
          <p className="mt-3 font-display text-title-sm font-bold">Your team</p>
          <ul className="mt-2 space-y-1.5">
            {answerOn.map(({ icon: AIcon, label }) => (
              <li key={label} className="flex items-center gap-2 text-small text-ink/80">
                <AIcon size={16} aria-hidden="true" className="shrink-0 text-brand" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 font-display text-title-sm font-bold">What it means for your business</p>
      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {meanings.map(({ icon: MIcon, title, body }) => (
          <li key={title} className="flex gap-3 rounded-[0.75rem] border border-line bg-card p-5">
            <MIcon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
            <span>
              <span className="block font-display text-body-sm font-bold">{title}</span>
              <span className="mt-1 block text-small text-ink/80">{body}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink/75">Illustrative setup. Features depend on your plan.</p>
    </figure>
  );
}
