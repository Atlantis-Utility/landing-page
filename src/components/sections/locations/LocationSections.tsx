import {
  ArrowRight,
  Buildings,
  CheckCircle,
  MapPin,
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
import { type City, getCity, locationPath, placeName } from "@/content/locations";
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
    body: () => "Keep the numbers your customers already know. We handle the transfer and the timing.",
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
