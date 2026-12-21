import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";

const phoneLinks = [
  { label: "Hosted VoIP", href: "/hosted-voip-pbx" },
  { label: "SIP trunking", href: "/sip-trunking" },
  { label: "Number porting", href: "/number-porting" },
  { label: "Copper line replacement", href: "/pots-line-replacement" },
];

const networkLinks = [
  { label: "Managed IT", href: "/it-services/managed-it-services" },
  { label: "Routers, switches and Wi-Fi", href: "/it-services/managed-it-services" },
  { label: "Structured cabling", href: "/network-cabling" },
];

function LinkList({ links, dark = false }: { links: { label: string; href: string }[]; dark?: boolean }) {
  return (
    <ul className={`mt-8 divide-y border-y ${dark ? "divide-on-dark/20 border-on-dark/20" : "divide-line border-line"}`}>
      {links.map((l) => (
        <li key={l.href}>
          <Link
            href={l.href}
            className={`group flex items-center justify-between gap-4 py-3.5 font-display text-card-title font-bold transition-colors ${
              dark ? "hover:text-amber focus-visible:text-amber" : "hover:text-brand-strong focus-visible:text-brand-strong"
            }`}
          >
            {l.label}
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

// What Atlantis does, as two halves: the phones, and the network they run on.
export function AboutServices() {
  return (
    <section aria-labelledby="services-title" className="bg-canvas py-20 lg:py-32">
      <div className="container-page">
        <h2 id="services-title" data-reveal="lines" className="max-w-[44rem] text-h2">
          Business phones at our core, <span className="font-bold">and the network behind them.</span>
        </h2>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-2">
          <article className="flex flex-col rounded-[1.25rem] border border-line bg-card p-8 lg:p-12">
            <h3 className="font-display text-route-title font-bold">Phones</h3>
            <p className="mt-4 max-w-[30rem] text-body text-ink/80">
              Phone systems are the heart of what we do. We help businesses leave older systems behind for modern
              communications, and we stay on hand with support once you’re up and running.
            </p>
            <LinkList links={phoneLinks} />
          </article>

          <article className="relative isolate flex flex-col overflow-hidden rounded-[1.25rem] bg-night p-8 text-on-dark lg:p-12">
            <Image
              src="/images/about-team-reviewing-network-server-room.jpg"
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="-z-10 object-cover object-[30%_center] opacity-35"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/80 to-night/40" />
            <h3 className="font-display text-route-title font-bold">The network</h3>
            <p className="mt-4 max-w-[30rem] text-body text-on-dark/85">
              Good calls depend on a solid network. We handle IT, routers, switches, Wi-Fi and cabling too, so your
              phones and network come from one team. We can run it for you, or work alongside the IT provider you
              already have.
            </p>
            <LinkList links={networkLinks} dark />
          </article>
        </div>
      </div>
    </section>
  );
}
