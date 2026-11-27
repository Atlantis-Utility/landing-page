import type { ReactNode } from "react";

// The PBX cabinet drawn once and placed twice: in an office closet, then the
// same cabinet inside the cloud. Decorative; the captions carry the meaning.
function Cabinet({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="64" height="96" rx="4" className="fill-night" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(8 ${10 + i * 16})`}>
          <rect width="48" height="10" rx="2" className="fill-on-dark/15" />
          <circle cx="6" cy="5" r="2" className={i % 2 ? "fill-amber" : "fill-brand"} />
          <rect x="14" y="4" width="26" height="2" rx="1" className="fill-on-dark/40" />
        </g>
      ))}
    </g>
  );
}

function Panel({ title, caption, children }: { title: string; caption: string; children: ReactNode }) {
  return (
    <figure className="flex flex-col rounded-[1rem] border border-line bg-card p-5 lg:p-6">
      <div className="flex aspect-[16/9] items-center justify-center rounded-[0.75rem] bg-sand">{children}</div>
      <figcaption className="mt-4">
        <span className="block font-display text-title-sm font-bold">{title}</span>
        <span className="mt-1 block text-small text-ink/80">{caption}</span>
      </figcaption>
    </figure>
  );
}

export function PbxClosetVsCloud() {
  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-12">
      <Panel title="On-site PBX" caption="A PBX cabinet in a closet, with wiring out to every desk.">
        <svg viewBox="0 0 240 135" aria-hidden="true" className="h-[80%] w-auto">
          {/* Closet: door frame and an open door */}
          <rect x="70" y="14" width="100" height="112" rx="3" className="fill-card stroke-line-strong" strokeWidth="2" />
          <path d="M170 14 L196 24 L196 120 L170 126 Z" className="fill-paper stroke-line-strong" strokeWidth="2" />
          <circle cx="190" cy="74" r="2.5" className="fill-line-strong" />
          <Cabinet x={88} y={24} />
          {/* Wiring down to the floor and out to the desks */}
          <path d="M120 120 V128 H20 M120 128 H232" className="fill-none stroke-brand" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="6" y="104" width="26" height="16" rx="3" className="fill-night" />
          <rect x="210" y="104" width="26" height="16" rx="3" className="fill-night" />
        </svg>
      </Panel>
      <Panel title="Hosted VoIP PBX" caption="The same phone system in the cloud, reached over your internet.">
        <svg viewBox="0 0 240 135" aria-hidden="true" className="h-[80%] w-auto">
          {/* Cloud holding the same cabinet */}
          <path
            d="M62 84 C40 84 34 58 54 52 C52 30 80 20 94 34 C104 12 146 12 154 36 C176 28 196 46 186 62 C204 66 202 90 180 90 L62 90 Z"
            className="fill-card stroke-brand"
            strokeWidth="2"
          />
          <g transform="translate(97 30) scale(0.62)">
            <Cabinet x={0} y={0} />
          </g>
          {/* Internet link down to the office phones */}
          <path d="M120 92 V112 M120 112 H40 M120 112 H200" className="fill-none stroke-brand" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="26" y="112" width="28" height="16" rx="3" className="fill-night" />
          <rect x="106" y="112" width="28" height="16" rx="3" className="fill-night" />
          <rect x="186" y="112" width="28" height="16" rx="3" className="fill-night" />
        </svg>
      </Panel>
    </div>
  );
}
