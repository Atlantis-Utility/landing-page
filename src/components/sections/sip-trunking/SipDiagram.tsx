import { CloudArrowUp, Globe, PhoneCall, ShareNetwork, X } from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";

function Node({ icon: NIcon, title, body, muted = false }: { icon: Icon; title: string; body: string; muted?: boolean }) {
  return (
    <div className={`rounded-[0.75rem] border p-4 ${muted ? "border-line bg-sand" : "border-line bg-card"}`}>
      <span
        className={`flex size-10 items-center justify-center rounded-full ${
          muted ? "bg-ink/5 text-ink/60" : "bg-brand/10 text-brand-strong"
        }`}
      >
        <NIcon size={20} aria-hidden="true" />
      </span>
      <span className="mt-3 block font-display text-body-sm font-bold">{title}</span>
      <span className="mt-0.5 block text-small text-ink/75">{body}</span>
    </div>
  );
}

// Where SIP fits: the PBX stays, and only the line out to the phone network
// changes. The old copper or PRI line is drawn crossed out underneath.
export function SipDiagram() {
  return (
    <figure className="rounded-[1.25rem] border border-line bg-soft-glow p-5 sm:p-7">
      <p className="text-small font-bold text-subhead">With SIP trunking</p>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-2">
        <Node icon={PhoneCall} title="Your existing PBX" body="Phones and extensions stay the same" />
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="relative flex size-11 items-center justify-center">
            <span aria-hidden="true" className="flow-pulse absolute inset-0 rounded-full bg-brand" />
            <span className="relative flex size-11 items-center justify-center rounded-full bg-brand-gradient text-on-dark">
              <CloudArrowUp size={22} aria-hidden="true" />
            </span>
          </span>
          <svg aria-hidden="true" viewBox="0 0 100 12" preserveAspectRatio="none" className="h-3 w-full text-brand">
            <line x1="2" y1="6" x2="98" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="flow-line" />
          </svg>
          <span className="text-xs font-bold text-brand-strong">SIP trunk over the internet</span>
        </div>
        <Node icon={Globe} title="Phone network" body="Calls reach any number" />
      </div>

      <p className="mt-8 text-small font-bold text-ink/70">What it replaces</p>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_minmax(0,1fr)] items-center gap-2 opacity-80">
        <Node icon={PhoneCall} title="Your existing PBX" body="The same system" muted />
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="relative flex h-8 w-full items-center justify-center">
            <span aria-hidden="true" className="h-0.5 w-full bg-ink/30" />
            <span className="absolute flex size-8 items-center justify-center rounded-full bg-brand-strong text-on-dark">
              <X size={16} weight="bold" aria-hidden="true" />
            </span>
          </span>
          <span className="text-xs font-bold text-ink/70 line-through">Copper or PRI line</span>
        </div>
        <Node icon={ShareNetwork} title="Phone network" body="The same network" muted />
      </div>
      <figcaption className="mt-5 text-small text-ink/75">
        SIP trunking replaces the copper or PRI line between your PBX and the phone network. Your PBX stays.
      </figcaption>
    </figure>
  );
}
