import { ChatCircleDots, ChatText, Phone, VideoCamera } from "@phosphor-icons/react/ssr";

const channels = [
  { icon: Phone, label: "Calls" },
  { icon: VideoCamera, label: "Video" },
  { icon: ChatCircleDots, label: "Chat" },
  { icon: ChatText, label: "Texting" },
];

// The four ways a team talks, each line running into the one app that holds
// them all. Real HTML, so every label is readable and indexable.
export function UcaasDiagram() {
  return (
    <figure className="rounded-[1.25rem] border border-line bg-soft-glow p-5 sm:p-8">
      <ul className="grid grid-cols-4 gap-2 sm:gap-3">
        {channels.map(({ icon: CIcon, label }) => (
          <li
            key={label}
            className="flex flex-col items-center gap-2 rounded-[0.75rem] border border-line bg-card px-1 py-4"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-brand/10 text-brand-strong sm:size-11">
              <CIcon size={22} aria-hidden="true" />
            </span>
            <span className="text-small font-bold">{label}</span>
          </li>
        ))}
      </ul>

      <svg aria-hidden="true" viewBox="0 0 400 72" preserveAspectRatio="none" className="block h-14 w-full text-brand sm:h-16">
        {[50, 150, 250, 350].map((x) => (
          <path
            key={x}
            d={`M ${x} 0 C ${x} 40, 200 32, 200 72`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="flow-line"
          />
        ))}
      </svg>

      <div className="rounded-[1rem] bg-night p-5 text-on-dark sm:p-6">
        <div className="flex items-center gap-4">
          <span className="relative flex size-12 shrink-0 items-center justify-center">
            <span aria-hidden="true" className="flow-pulse absolute inset-0 rounded-full bg-brand" />
            <span className="relative flex size-12 items-center justify-center rounded-full bg-brand-gradient">
              <Phone size={24} weight="fill" aria-hidden="true" />
            </span>
          </span>
          <span>
            <span className="block font-display text-title font-bold">One app</span>
            <span className="block text-small text-on-dark/80">With your business number and one login</span>
          </span>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {channels.map(({ icon: CIcon, label }) => (
            <li key={label} className="flex items-center gap-2 rounded-full bg-on-dark/10 px-3 py-2 text-small">
              <CIcon size={16} aria-hidden="true" className="text-amber" />
              {label}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-4 text-small text-ink/75">
        Calls, video, chat and texting come together in one app.
      </figcaption>
    </figure>
  );
}
