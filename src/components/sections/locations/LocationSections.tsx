import {
  ArrowRight,
  Buildings,
  ChatsCircle,
  CheckCircle,
  DeviceMobile,
  Globe,
  MapPin,
  Megaphone,
  MicrosoftTeamsLogo,
  PlugsConnected,
  Queue,
  Record,
  ShieldCheck,
  TreeStructure,
  TrendUp,
  UsersThree,
  NetworkSlash,
  Phone,
  PhoneTransfer,
  SecurityCamera,
  ShareNetwork,
  Wrench,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import type { ComponentType } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { type City, getCity, listJoin, locationPath, type NeedIcon, placeName } from "@/content/locations";
import { isLive } from "@/lib/pages";

type IconType = ComponentType<{ size?: number; weight?: "bold" | "fill" | "regular"; className?: string; "aria-hidden"?: boolean }>;

const services: { title: string; body: (place: string) => string; href: string; Icon: IconType }[] = [
  {
    title: "Business phone systems and VoIP",
    body: (p) => `Desk phones, the mobile app and a phone menu, set up and tested at your ${p}office.`,
    href: "/business-phone-systems",
    Icon: Phone,
  },
  {
    title: "Number porting",
    body: () => "We check whether your current numbers can be transferred and, if they can, handle the timing.",
    href: "/number-porting",
    Icon: PhoneTransfer,
  },
  {
    title: "Network cabling",
    body: (p) => `New runs for phones, computers and Wi-Fi, installed and labeled at your ${p}location.`,
    href: "/network-cabling",
    Icon: ShareNetwork,
  },
  {
    title: "Security cameras",
    body: () => "Cameras placed for what you need to see, with remote viewing on your phone.",
    href: "/security-systems",
    Icon: SecurityCamera,
  },
  {
    title: "Managed IT",
    body: () => "One team for your phones and your network, so problems aren't passed between providers.",
    href: "/it-services/managed-it-services",
    Icon: Wrench,
  },
  {
    title: "Copper line replacement",
    body: () => "Move alarm, fax and elevator lines off old copper lines before they're retired.",
    href: "/pots-line-replacement",
    Icon: NetworkSlash,
  },
];

const steps = [
  { title: "Tell us how you take calls", body: "Users, locations, numbers and any lines for alarms or fax. We send a clear quote." },
  { title: "We prepare everything", body: "Numbers are scheduled to transfer, and phones are set up before install day." },
  { title: "On-site install", body: "A technician installs and tests your phones and cabling, then shows your team the basics." },
  { title: "Ongoing support", body: "Call our Ventura team when something needs changing, Monday to Friday, 8am to 5pm." },
];

// Services available on-site; a card links only when its page is live.
export function LocationServices({ place }: { place?: string }) {
  const where = place ? `${place} ` : "";
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="services-title" eyebrow={place ? `On-site in ${place}` : "On-site Services"}>
          Phones, cabling and cameras, <span className="font-bold">installed by our team.</span>
        </SectionHeading>
        <ul data-reveal="stagger" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map(({ title, body, href, Icon }) => {
            const live = isLive(href);
            const inner = (
              <>
                <span className="flex size-11 items-center justify-center rounded-[0.75rem] bg-brand/10 text-brand-strong">
                  <Icon size={22} weight="bold" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-title-sm font-bold">{title}</h3>
                <p className="mt-2 text-body-snug text-ink/80">{body(where)}</p>
                {live && (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-small font-medium text-brand-strong">
                    Learn more <ArrowRight size={13} weight="bold" aria-hidden />
                  </span>
                )}
              </>
            );
            return (
              <li key={title}>
                {live ? (
                  <Link
                    href={href}
                    className="block h-full rounded-[1.25rem] border border-line-light bg-card p-6 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgb(0_0_0/0.35)] motion-reduce:hover:translate-y-0"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="h-full rounded-[1.25rem] border border-line-light bg-card p-6">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function LocationSteps({ place }: { place: string }) {
  return (
    <section aria-labelledby="steps-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="steps-title" eyebrow="How It Works">
          From quote to dial tone <span className="font-bold">in {place}.</span>
        </SectionHeading>
        <ol data-reveal="stagger" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-[1.25rem] bg-card p-6">
              <span aria-hidden="true" className="font-display text-stat font-bold text-brand tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-title-sm font-bold">{s.title}</h3>
              <p className="mt-2 text-body-snug text-ink/80">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// A row of place chips; places with a page are links.
export function PlaceChips({ slugs }: { slugs: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {slugs.map((slug) => {
        const hasPage = !!getCity(slug);
        const cls =
          "inline-flex items-center gap-1.5 rounded-full border border-line-light bg-card px-4 py-2 text-small font-medium";
        return (
          <li key={slug}>
            {hasPage ? (
              <Link href={locationPath(slug)} className={`${cls} transition-colors hover:border-brand hover:text-brand-strong`}>
                <MapPin size={14} weight="bold" aria-hidden className="text-brand" />
                {placeName(slug)}
              </Link>
            ) : (
              <span className={cls}>
                <MapPin size={14} weight="bold" aria-hidden className="text-ink/40" />
                {placeName(slug)}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function IndustryChips({ slugs }: { slugs: string[] }) {
  const live = slugs.filter((s) => isLive(`/industries/${s}`));
  if (!live.length) return null;
  return (
    <ul className="flex flex-wrap gap-2.5">
      {live.map((s) => (
        <li key={s}>
          <Link
            href={`/industries/${s}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-4 py-2 text-small font-medium text-brand-strong transition-colors hover:bg-brand/15"
          >
            <Buildings size={14} weight="bold" aria-hidden />
            {placeTitle(s)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

const placeTitle = (industry: string) =>
  ({ "manufacturing-warehousing": "Manufacturing & Warehousing", "non-profit": "Nonprofit", "auto-shops": "Auto Shops" })[industry] ??
  industry.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-body-snug">
          <CheckCircle size={20} weight="fill" aria-hidden className="mt-0.5 shrink-0 text-brand" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export type { City };

// ── City page visuals ───────────────────────────────────────────────────────

const needIcons: Record<NeedIcon, IconType> = {
  people: UsersThree,
  mobile: DeviceMobile,
  menu: TreeStructure,
  paging: Megaphone,
  camera: SecurityCamera,
  cable: ShareNetwork,
  record: Record,
  teams: MicrosoftTeamsLogo,
  text: ChatsCircle,
  queue: Queue,
  globe: Globe,
  shield: ShieldCheck,
  plug: PlugsConnected,
  scale: TrendUp,
};

// Hero photo with a floating card: where this is, local area codes, on-site badge.
// Four plain facts under the hero: what we do here, where, support and price.
export function LocationStats({ city }: { city: City }) {
  const nearby = city.nearby.slice(0, 3).map(placeName);
  const facts = [
    { label: "On-site service", text: `Phone installation, network cabling and security cameras at your ${city.name} location.` },
    { label: "Coverage", text: `${city.name}, ${listJoin(nearby)} and the rest of the area.` },
    { label: "Support", text: "Our Ventura team, Monday to Friday, 8am to 5pm Pacific." },
    { label: "Pricing", text: "Plans from $19.99 per user per month, quoted up front." },
  ];
  return (
    <section aria-label={`Atlantis in ${city.name}`} className="border-b border-line-light">
      <dl data-reveal="stagger" className="container-page grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {facts.map((f) => (
          <div key={f.label} className="border-line-light lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
            <dt className="font-display text-small font-bold uppercase tracking-[0.08em] text-brand-strong">{f.label}</dt>
            <dd className="mt-2 text-body-snug text-ink/85">{f.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// What local businesses need most. Three designs, so neighbouring city pages
// don't look alike: a feature card with two smaller cards, numbered rows, or
// a dark band of three columns.

// Keyword-rich list of everything available in the area, linking live pages.
const offerings = [
  { label: "VoIP phone systems", href: "/business-voip" },
  { label: "Hosted PBX", href: "/hosted-voip-pbx" },
  { label: "SIP trunking", href: "/sip-trunking" },
  { label: "Unified communications (UCaaS)", href: "/ucaas" },
  { label: "Business phone numbers and porting", href: "/number-porting" },
  { label: "Business texting (SMS)", href: "/business-sms" },
  { label: "Shared SMS inbox", href: "/shared-sms" },
  { label: "AI receptionist", href: "/ai-voice-agents/ai-receptionist" },
  { label: "Copper line (POTS) replacement", href: "/pots-line-replacement" },
  { label: "Network cabling", href: "/network-cabling" },
  { label: "Security camera systems", href: "/security-systems" },
  { label: "Managed IT services", href: "/it-services/managed-it-services" },
];

export function LocationOfferings({ place }: { place: string }) {
  return (
    <section aria-labelledby="offerings-title" className="relative overflow-hidden bg-night py-20 text-on-dark lg:py-28">
      <div aria-hidden className="absolute -bottom-40 -left-40 size-[28rem] rounded-full bg-brand/20 blur-3xl" />
      <div className="container-page relative grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p data-reveal="fade" className="font-display text-eyebrow text-amber">
            Business phone service in {place}
          </p>
          <h2 id="offerings-title" data-reveal="lines" className="text-h2">
            Everything your {place} office needs, <span className="font-bold">from one provider.</span>
          </h2>
          <p data-reveal="fade" className="mt-5 text-body text-on-dark/75">
            Business phone installation, VoIP service and IT support in {place}: one team, one bill and one number to call.
          </p>
        </div>
        <ul data-reveal="stagger" className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
          {offerings.map((o) => {
            const live = isLive(o.href);
            const content = (
              <>
                <CheckCircle size={18} weight="fill" aria-hidden className="shrink-0 text-amber" />
                <span>
                  {o.label} <span className="sr-only">in {place}</span>
                </span>
              </>
            );
            return (
              <li key={o.label} className="border-b border-on-dark/10">
                {live ? (
                  <Link href={o.href} className="flex items-center gap-3 py-3.5 text-body-snug transition-colors hover:text-amber">
                    {content}
                  </Link>
                ) : (
                  <span className="flex items-center gap-3 py-3.5 text-body-snug">{content}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// Local pain points and how Atlantis fixes them. Three light layouts so the
// section never looks like the dark photo hero above it.
export function LocationNeeds({ city, variant = 0 }: { city: City; variant?: number }) {
  if (variant === 1) return <NeedsRows city={city} />;
  if (variant === 2) return <NeedsCompare city={city} />;
  return (
    <section aria-labelledby="needs-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="needs-title" eyebrow={`Sound familiar, ${city.name}?`}>
          The phone problems {city.name} businesses run into, <span className="font-bold">and how we fix them.</span>
        </SectionHeading>
        <ul data-reveal="stagger" className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
          {city.needs.map((n) => {
            const Icon = needIcons[n.icon];
            return (
              <li key={n.title} className="flex flex-col overflow-hidden rounded-[1.5rem] border border-line-light bg-card">
                <div className="flex-1 p-7 lg:p-8">
                  <span className="flex size-12 items-center justify-center rounded-[0.875rem] bg-brand/10 text-brand-strong">
                    <Icon size={24} weight="bold" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-display text-title-lg font-bold">{n.title}</h3>
                  <p className="mt-3 text-body-snug text-ink/70">{n.pain}</p>
                </div>
                <div className="border-t border-line-light bg-brand/5 p-7 lg:px-8">
                  <p className="flex items-center gap-2 font-display text-small font-bold text-brand-strong">
                    <CheckCircle size={18} weight="fill" aria-hidden /> How we fix it
                  </p>
                  <p className="mt-2 text-body-snug text-ink/85">{n.fix}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function NeedsRows({ city }: { city: City }) {
  return (
    <section aria-labelledby="needs-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="needs-title" eyebrow={`Sound familiar, ${city.name}?`}>
            What slows {city.name} businesses down, <span className="font-bold">and how we fix it.</span>
          </SectionHeading>
          <p data-reveal="fade" className="mt-6 max-w-[26rem] text-body text-ink/70">
            Common phone headaches for businesses in {city.name}, each with a straightforward fix.
          </p>
        </div>
        <ol data-reveal="fade" className="divide-y divide-line-light border-y border-line-light">
          {city.needs.map((n, i) => {
            const Icon = needIcons[n.icon];
            return (
              <li key={n.title} className="py-9">
                <div className="flex items-center gap-4">
                  <span className="font-display text-stat font-bold tabular-nums text-brand/70">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-title-lg font-bold">{n.title}</h3>
                </div>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 sm:gap-6">
                  <p className="rounded-[1rem] bg-sand p-5 text-body-snug text-ink/75">
                    <span className="mb-1.5 block font-display text-small font-bold text-ink/55">The problem</span>
                    {n.pain}
                  </p>
                  <p className="rounded-[1rem] border border-brand/25 bg-brand/5 p-5 text-body-snug text-ink/85">
                    <span className="mb-1.5 flex items-center gap-1.5 font-display text-small font-bold text-brand-strong">
                      <Icon size={16} weight="bold" aria-hidden /> The fix
                    </span>
                    {n.fix}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function NeedsCompare({ city }: { city: City }) {
  return (
    <section aria-labelledby="needs-title" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-[44rem] text-center">
          <p data-reveal="fade" className="font-display text-eyebrow text-brand-strong">
            Sound familiar, {city.name}?
          </p>
          <h2 id="needs-title" data-reveal="lines" className="mt-3 text-h2">
            Before and after <span className="font-bold">Atlantis.</span>
          </h2>
          <p data-reveal="fade" className="mt-5 text-body text-ink/70">
            Common day-to-day phone headaches in {city.name}, next to how we solve them.
          </p>
        </div>
        <div data-reveal="fade" className="mt-12 overflow-hidden rounded-[1.5rem] border border-line-light lg:mt-16">
          <div aria-hidden className="hidden grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] bg-sand px-8 py-4 font-display text-small font-bold md:grid">
            <span className="text-ink/60">What&rsquo;s happening now</span>
            <span />
            <span className="text-brand-strong">With Atlantis</span>
          </div>
          <ul className="divide-y divide-line-light">
            {city.needs.map((n) => {
              const Icon = needIcons[n.icon];
              return (
                <li key={n.title} className="grid gap-4 bg-card px-6 py-7 md:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] md:items-center md:px-8">
                  <div>
                    <h3 className="font-display text-title-sm font-bold">{n.title}</h3>
                    <p className="mt-2 text-body-snug text-ink/70">{n.pain}</p>
                  </div>
                  <span className="flex size-10 items-center justify-center rounded-full bg-brand-gradient text-paper md:mx-auto">
                    <ArrowRight size={18} weight="bold" aria-hidden className="rotate-90 md:rotate-0" />
                  </span>
                  <p className="flex gap-3 text-body-snug text-ink/85">
                    <Icon size={22} weight="bold" aria-hidden className="mt-0.5 shrink-0 text-brand-strong" />
                    {n.fix}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
