import {
  Cloud,
  Globe,
  Network,
  Phone,
  ShareNetwork,
  SlidersHorizontal,
  TreeStructure,
  UserSound,
  Waveform,
} from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { FlowLine } from "@/components/ui/FlowLine";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Node = { icon: Icon; title: string; body: string };

// The two ways a business call connects, drawn as the same left-to-right
// chain so the extra stops on the VoIP line read at a glance.
const voipChain: Node[] = [
  { icon: UserSound, title: "Your team answers", body: "On an IP desk phone, the mobile app or a computer" },
  { icon: Network, title: "Router and switch", body: "A network cable connects the desk phone to your office network" },
  { icon: Globe, title: "Your internet", body: "Carries the call as data" },
  { icon: Cloud, title: "Cloud phone system", body: "The PBX in the cloud runs your menus, extensions and call routing" },
  { icon: ShareNetwork, title: "Phone network", body: "Connects you to every other caller" },
];

const analogChain: Node[] = [
  { icon: Phone, title: "Analog desk phone", body: "Plugs into a phone jack on the wall" },
  { icon: Waveform, title: "Copper phone line", body: "Carries the analog signal" },
  { icon: ShareNetwork, title: "Phone network", body: "Connects you to other callers" },
];

const adds: { icon: Icon; title: string; body: string }[] = [
  {
    icon: UserSound,
    title: "Answer from more places",
    body: "Take business calls on a desk phone or the mobile app, or the desktop app on Pro and up.",
  },
  {
    icon: TreeStructure,
    title: "Route calls automatically",
    body: "Phone menus, ring groups and after-hours rules send each call to the right person.",
  },
  {
    icon: SlidersHorizontal,
    title: "Manage changes online",
    body: "Update greetings and add users or extensions in the online admin portal.",
  },
];

function Chain({ nodes, dark = false }: { nodes: Node[]; dark?: boolean }) {
  return (
    <ol className="flex flex-col lg:flex-row lg:items-stretch">
      {nodes.map((n, i) => {
        const NIcon = n.icon;
        const hub = dark && n.icon === Cloud;
        return (
          <li key={n.title} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
            <div
              className={`flex flex-1 items-start gap-3 rounded-[0.75rem] border p-4 lg:h-full lg:flex-col lg:gap-3 ${
                hub
                  ? "border-brand bg-on-dark/10"
                  : dark
                    ? "border-on-dark/15 bg-on-dark/5"
                    : "border-line bg-card"
              }`}
            >
              <span className="relative flex size-11 shrink-0 items-center justify-center">
                {hub && <span aria-hidden="true" className="flow-pulse absolute inset-0 rounded-full bg-brand" />}
                <span
                  className={`relative flex size-11 items-center justify-center rounded-full ${
                    hub ? "bg-brand-gradient text-on-dark" : dark ? "bg-on-dark/10 text-amber" : "bg-ink/5 text-ink/70"
                  }`}
                >
                  <NIcon size={22} aria-hidden="true" />
                </span>
              </span>
              <span>
                <span className="block font-display text-body-sm font-bold">{n.title}</span>
                <span className={`mt-0.5 block text-small ${dark ? "text-on-dark/75" : "text-ink/75"}`}>{n.body}</span>
              </span>
            </div>
            {i < nodes.length - 1 && (
              <FlowLine still={!dark} className={`lg:w-8 lg:shrink-0 ${dark ? "text-amber" : "text-ink/30"}`} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

// Business VoIP explainer at the top of the page; the homepage "VoIP Overview"
// button links here. Real HTML, so every label is readable and indexable.
export function VoipDiagram() {
  return (
    <section id="how-voip-works" aria-labelledby="voip-diagram-title" className="scroll-mt-24 pt-20 lg:pt-28">
      <div className="container-page">
        <SectionHeading id="voip-diagram-title" eyebrow="VoIP Overview">
          VoIP vs. analog <span className="font-bold">phone systems.</span>
        </SectionHeading>
        <p data-reveal="fade" className="mt-3 max-w-[40rem] text-body">
          See how each one connects your calls, and what VoIP adds for your business.
        </p>

        <figure className="mt-10 lg:mt-12">
          <div className="grid gap-4">
            <div className="rounded-[1.25rem] bg-night p-5 text-on-dark lg:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-route-title font-bold">VoIP</h3>
                <p className="text-small text-on-dark/80">Calls travel over the internet.</p>
              </div>
              <div className="mt-6">
                <Chain nodes={voipChain} dark />
              </div>
            </div>

            <div className="rounded-[1.25rem] border border-line bg-sand p-5 lg:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-display text-route-title font-bold">Traditional analog</h3>
                <p className="text-small text-ink/80">Calls travel over a copper phone line.</p>
              </div>
              <div className="mt-6 lg:max-w-[60%]">
                <Chain nodes={analogChain} />
              </div>
            </div>
          </div>

          <h3 className="mt-10 font-display text-title font-bold lg:mt-12">What VoIP adds</h3>
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {adds.map((a) => {
              const AIcon = a.icon;
              return (
                <li key={a.title} className="rounded-[0.75rem] border border-line bg-soft-glow p-5">
                  <span className="flex size-11 items-center justify-center rounded-full bg-brand-gradient text-on-dark">
                    <AIcon size={22} aria-hidden="true" />
                  </span>
                  <h4 className="mt-3 font-display text-body-sm font-bold">{a.title}</h4>
                  <p className="mt-1 text-small text-ink/80">{a.body}</p>
                </li>
              );
            })}
          </ul>
          <figcaption className="mt-4 text-small text-ink/75">
            VoIP features depend on your plan and setup.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
