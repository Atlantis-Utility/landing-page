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
import Image from "next/image";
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
export function LocationHeroMedia({ city, countyName }: { city: City; countyName: string }) {
  return (
    <div data-parallax="4" className="relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
        <Image src={city.image.src} alt={city.image.alt} fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent" />
        <div className="absolute inset-x-5 bottom-5 flex flex-wrap gap-2">
          {city.knownFor.slice(0, 3).map((k) => (
            <span key={k} className="rounded-full bg-night/60 px-3 py-1.5 text-small font-medium text-on-dark backdrop-blur-sm">
              {k}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute -top-5 -left-4 hidden rounded-[1.25rem] bg-card p-4 pr-6 text-ink shadow-[0_24px_48px_-24px_rgb(0_0_0/0.6)] sm:flex sm:items-center sm:gap-3 lg:-left-8">
        <span className="flex size-11 items-center justify-center rounded-full bg-brand-gradient text-paper">
          <MapPin size={22} weight="fill" aria-hidden />
        </span>
        <span>
          <b className="block font-display text-title-sm">{city.name}, CA</b>
          <span className="block text-small text-ink/65">
            {countyName} · {city.areaCodes.slice(0, 3).join(", ")}
            {city.areaCodes.length > 3 ? "…" : ""}
          </span>
        </span>
      </div>
      <div className="absolute -right-3 -bottom-5 hidden items-center gap-2.5 rounded-full bg-card px-4 py-2.5 text-small font-bold text-ink shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] sm:flex lg:-right-6">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-free opacity-60 motion-reduce:hidden" />
          <span className="relative inline-flex size-2.5 rounded-full bg-status-free" />
        </span>
        On-site installs in {city.name}
      </div>
    </div>
  );
}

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
export function LocationNeeds({ city, variant = 0 }: { city: City; variant?: number }) {
  if (variant === 1) return <NeedsRows city={city} />;
  if (variant === 2) return <NeedsBand city={city} />;
  const [first, ...rest] = city.needs;
  const FirstIcon = needIcons[first.icon];
  return (
    <section aria-labelledby="needs-title" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <SectionHeading id="needs-title" eyebrow={`What ${city.name} businesses need`}>
            Built around how <span className="font-bold">{city.name} works.</span>
          </SectionHeading>
          <ul data-reveal="fade" className="flex flex-wrap gap-2 lg:max-w-[30rem] lg:justify-end">
            {city.knownFor.map((k) => (
              <li key={k} className="rounded-full border border-line-light bg-card px-3.5 py-1.5 text-small font-medium text-ink/80">
                {k}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal="stagger" className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <article className="relative flex flex-col justify-end overflow-hidden rounded-[1.5rem] bg-night p-8 text-on-dark lg:row-span-2 lg:min-h-[24rem] lg:p-10">
            <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-brand/30 blur-3xl" />
            <span className="relative flex size-14 items-center justify-center rounded-[1rem] bg-brand-gradient text-paper">
              <FirstIcon size={28} weight="bold" aria-hidden />
            </span>
            <h3 className="relative mt-8 font-display text-route-title font-bold">{first.title}</h3>
            <p className="relative mt-3 max-w-[32rem] text-body text-on-dark/80">{first.body}</p>
          </article>
          {rest.map((n) => {
            const Icon = needIcons[n.icon];
            return (
              <article key={n.title} className="flex gap-5 rounded-[1.5rem] border border-line-light bg-card p-7">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-[0.875rem] bg-brand/10 text-brand-strong">
                  <Icon size={24} weight="bold" aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-title-sm font-bold">{n.title}</h3>
                  <p className="mt-2 text-body-snug text-ink/80">{n.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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

function NeedsRows({ city }: { city: City }) {
  return (
    <section aria-labelledby="needs-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="needs-title" eyebrow={`What ${city.name} businesses need`}>
            Built around how <span className="font-bold">{city.name} works.</span>
          </SectionHeading>
          <ul data-reveal="fade" className="mt-8 grid gap-2.5">
            {city.knownFor.map((k) => (
              <li key={k} className="flex items-center gap-2.5 text-body-snug text-ink/75">
                <span className="size-1.5 rounded-full bg-brand" />
                {k}
              </li>
            ))}
          </ul>
        </div>
        <ol data-reveal="fade" className="divide-y divide-line-light border-y border-line-light">
          {city.needs.map((n, i) => {
            const Icon = needIcons[n.icon];
            return (
              <li key={n.title} className="grid gap-4 py-8 sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-start sm:gap-8">
                <span className="font-display text-stat font-bold tabular-nums text-brand/80">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-title-lg font-bold">{n.title}</h3>
                  <p className="mt-2 max-w-[36rem] text-body text-ink/75">{n.body}</p>
                </div>
                <span className="hidden size-12 items-center justify-center rounded-full bg-brand/10 text-brand-strong sm:flex">
                  <Icon size={24} weight="bold" aria-hidden />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function NeedsBand({ city }: { city: City }) {
  return (
    <section aria-labelledby="needs-title" className="relative overflow-hidden bg-night py-20 text-on-dark lg:py-28">
      <div aria-hidden className="absolute -top-40 -right-40 size-[30rem] rounded-full bg-brand/25 blur-3xl" />
      <div className="container-page relative">
        <p data-reveal="fade" className="font-display text-eyebrow text-amber">
          What {city.name} businesses need
        </p>
        <h2 id="needs-title" data-reveal="lines" className="mt-3 max-w-[44rem] text-h2">
          Built around how <span className="font-bold">{city.name} works.</span>
        </h2>
        <ul data-reveal="fade" className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] bg-on-dark/10 lg:mt-16 lg:grid-cols-3">
          {city.needs.map((n) => {
            const Icon = needIcons[n.icon];
            return (
              <li key={n.title} className="flex flex-col bg-night/90 p-8 lg:p-10">
                <span className="flex size-12 items-center justify-center rounded-[0.875rem] bg-brand-gradient text-paper">
                  <Icon size={24} weight="bold" aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-title-lg font-bold">{n.title}</h3>
                <p className="mt-3 text-body-snug text-on-dark/75">{n.body}</p>
              </li>
            );
          })}
        </ul>
        <ul data-reveal="fade" className="mt-8 flex flex-wrap gap-2">
          {city.knownFor.map((k) => (
            <li key={k} className="rounded-full border border-on-dark/15 px-3.5 py-1.5 text-small text-on-dark/75">
              {k}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
