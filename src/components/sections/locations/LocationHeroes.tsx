import { ArrowUpRight, Buildings, Headset, MapPin, Phone, Storefront, Wrench } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroGlow } from "@/components/ui/HeroGlow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { nearbyPhoto } from "@/content/location-photos";
import { type City, type County, getCity, listJoin, locationPath, placeName } from "@/content/locations";

// Hero designs for the service-area pages. Each city has a `layout` (0-4) and
// each county its own hero, so pages next to each other don't look alike.

type HeroCopy = { title: ReactNode; body: string; secondary: { label: string; href: string } };

function Buttons({ secondary, dark = true }: { secondary: HeroCopy["secondary"]; dark?: boolean }) {
  return (
    <div className="mt-8 flex flex-wrap gap-4 sm:gap-5">
      <ButtonLink href="/contact-us" data-intro className="w-full sm:w-auto sm:px-9">
        Get a Quote
      </ButtonLink>
      <ButtonLink href={secondary.href} data-intro variant={dark ? "outline-light" : "outline-brand"} className="w-full sm:w-auto sm:px-9">
        {secondary.label}
      </ButtonLink>
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p data-intro className="flex items-center gap-2 font-display text-eyebrow text-amber">
      <MapPin size={18} weight="fill" aria-hidden />
      {children}
    </p>
  );
}

// 1 — full-bleed photo with the text over it and three facts along the bottom.
export function PhotoHero({ copy, image, eyebrow, facts }: { copy: HeroCopy; image: City["image"]; eyebrow: string; facts: { label: string; text: string }[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-transparent to-night/60" />
      <div className="container-page pt-40 pb-10 lg:pt-52 lg:pb-12">
        <div className="max-w-[44rem]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 id="hero-title" data-intro="lines" className="mt-3 text-h2">
            {copy.title}
          </h1>
          <p data-intro className="mt-5 max-w-[37.5rem] text-body text-on-dark/85">
            {copy.body}
          </p>
          <Buttons secondary={copy.secondary} />
        </div>
        <dl data-intro className="mt-16 grid gap-px overflow-hidden rounded-[1.25rem] border border-on-dark/15 bg-on-dark/15 sm:grid-cols-3 lg:mt-24">
          {facts.map((f) => (
            <div key={f.label} className="bg-night/70 p-5 backdrop-blur-md lg:p-6">
              <dt className="font-display text-small font-bold uppercase tracking-[0.08em] text-amber">{f.label}</dt>
              <dd className="mt-1.5 text-body-snug text-on-dark/85">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// 2 — text on the left, two overlapping photos on the right.
export function CollageHero({ copy, eyebrow, main, second, tag }: { copy: HeroCopy; eyebrow: string; main: City["image"]; second: City["image"]; tag: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      <HeroGlow />
      <div className="container-page pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 id="hero-title" data-intro="lines" className="mt-3 text-h2">
              {copy.title}
            </h1>
            <p data-intro className="mt-5 max-w-[34rem] text-body text-on-dark/85">
              {copy.body}
            </p>
            <Buttons secondary={copy.secondary} />
          </div>
          <div data-intro className="relative pb-10 pl-10 sm:pb-14 sm:pl-16">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.75rem]">
              <Image src={main.src} alt={main.alt} fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-[46%] overflow-hidden rounded-[1.25rem] border-4 border-night shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]">
              <div className="relative aspect-square">
                <Image src={second.src} alt={second.alt} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
              </div>
            </div>
            <span className="absolute top-5 right-5 rounded-full bg-brand-gradient px-4 py-2 font-display text-small font-bold text-paper shadow-lg">
              {tag}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// 3 — centered heading, then a wide photo with the business districts on it.
export function PanoramaHero({ copy, eyebrow, image, districts }: { copy: HeroCopy; eyebrow: string; image: City["image"]; districts: string[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      <HeroGlow />
      <div className="container-page pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-[52rem] text-center">
          <div className="flex justify-center">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1 id="hero-title" data-intro="lines" className="mt-3 text-h2">
            {copy.title}
          </h1>
          <p data-intro className="mx-auto mt-5 max-w-[40rem] text-body text-on-dark/85">
            {copy.body}
          </p>
          <div className="flex justify-center">
            <Buttons secondary={copy.secondary} />
          </div>
        </div>
        <div data-intro className="relative mt-14 aspect-[16/9] overflow-hidden rounded-[1.75rem] sm:aspect-[21/8] lg:mt-20">
          <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-transparent" />
          <ul className="absolute inset-x-5 bottom-5 hidden flex-wrap gap-2 sm:flex lg:inset-x-8 lg:bottom-8">
            {districts.map((d) => (
              <li key={d} className="flex items-center gap-1.5 rounded-full bg-on-dark/15 px-3.5 py-1.5 text-small font-medium text-on-dark backdrop-blur-md">
                <Storefront size={14} weight="bold" aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// 4 — text on the left, an "at a glance" card on the right (no photo).
export function SnapshotHero({ copy, eyebrow, city, countyName }: { copy: HeroCopy; eyebrow: string; city: City; countyName: string }) {
  const rows = [
    { Icon: Buildings, label: "County", value: countyName },
    { Icon: Phone, label: "Local area codes", value: listJoin(city.areaCodes) },
    { Icon: Wrench, label: "On-site", value: "Phones, cabling, cameras and IT" },
    { Icon: Headset, label: "Support", value: "Our Ventura team, Mon to Fri, 8am to 5pm" },
  ];
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      <HeroGlow />
      <div className="container-page pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 id="hero-title" data-intro="lines" className="mt-3 text-h2">
              {copy.title}
            </h1>
            <p data-intro className="mt-5 max-w-[37.5rem] text-body text-on-dark/85">
              {copy.body}
            </p>
            <Buttons secondary={copy.secondary} />
          </div>
          <aside data-intro aria-label={`${city.name} at a glance`} className="rounded-[1.75rem] bg-card p-7 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] lg:p-9">
            <p className="font-display text-small font-bold uppercase tracking-[0.08em] text-brand-strong">{city.name} at a glance</p>
            <dl className="mt-5 divide-y divide-line-light">
              {rows.map(({ Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4 py-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
                    <Icon size={20} weight="bold" aria-hidden />
                  </span>
                  <div>
                    <dt className="text-small text-ink/60">{label}</dt>
                    <dd className="font-display font-bold">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-2 border-t border-line-light pt-5">
              <p className="text-small text-ink/60">Known for</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {city.knownFor.map((k) => (
                  <li key={k} className="rounded-full bg-sand px-3 py-1.5 text-small font-medium">
                    {k}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

// County hero: a three-photo mosaic beside the heading.
export function MosaicHero({ copy, eyebrow, images }: { copy: HeroCopy; eyebrow: string; images: City["image"][] }) {
  const [a, b, c] = images;
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      <HeroGlow />
      <div className="container-page pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 id="hero-title" data-intro="lines" className="mt-3 text-h2">
              {copy.title}
            </h1>
            <p data-intro className="mt-5 max-w-[34rem] text-body text-on-dark/85">
              {copy.body}
            </p>
            <Buttons secondary={copy.secondary} />
          </div>
          <div data-intro className="grid h-[26rem] grid-cols-2 grid-rows-[1.35fr_1fr] gap-3 sm:h-[32rem] lg:h-[34rem]">
            {[a, b, c].map((img, i) => (
              <div key={img.src} className={`relative overflow-hidden rounded-[1.25rem] ${i === 0 ? "col-span-2" : ""}`}>
                <Image src={img.src} alt={img.alt} fill preload={i === 0} loading={i === 0 ? undefined : "eager"} sizes={i === 0 ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 28vw, 50vw"} className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Body sections ──────────────────────────────────────────────────────────

// Intro with a photo on the left and the districts as chips (for layouts whose
// hero has no photo, or shows it small).
export function LocalIntroPhoto({ city, image, codes }: { city: City; image: City["image"]; codes: string }) {
  return (
    <section aria-labelledby="local-title" className="py-20 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal="wipe" className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] sm:aspect-[4/3] lg:aspect-[4/5]">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          <div className="absolute bottom-5 left-5 rounded-[1rem] bg-card/95 px-5 py-4 backdrop-blur-sm">
            <p className="font-display text-small font-bold uppercase tracking-[0.08em] text-brand-strong">Local numbers</p>
            <p className="mt-1 font-display text-title-lg font-bold tabular-nums">{city.areaCodes.join(" · ")}</p>
          </div>
        </div>
        <div>
          <SectionHeading id="local-title" eyebrow={`Doing business in ${city.name}`}>
            Phone service shaped around <span className="font-bold">{city.name} businesses.</span>
          </SectionHeading>
          <div data-reveal="fade" className="mt-6 space-y-5 text-body text-ink/80">
            <p>{city.intro}</p>
            <p>{city.profile}</p>
            <p>We can set up new local {codes} numbers for {city.name}, or check whether your current number can be transferred.</p>
          </div>
          <p data-reveal="fade" className="mt-8 font-display text-small font-bold uppercase tracking-[0.08em] text-ink/55">
            Where we work in {city.name}
          </p>
          <ul data-reveal="fade" className="mt-3 flex flex-wrap gap-2">
            {city.districts.map((d) => (
              <li key={d} className="flex items-center gap-1.5 rounded-full border border-line-light bg-card px-3.5 py-2 text-small font-medium">
                <Storefront size={14} weight="bold" aria-hidden className="text-brand" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Nearby places as cards: places with a page link to it.
export function NearbyCards({ city, tone = "light", children }: { city: City; tone?: "light" | "sand"; children?: ReactNode }) {
  return (
    <section aria-labelledby="nearby-title" className={`py-20 lg:py-28 ${tone === "sand" ? "bg-sand" : ""}`}>
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <SectionHeading id="nearby-title" eyebrow="Nearby">
            Also serving the areas <span className="font-bold">around {city.name}.</span>
          </SectionHeading>
          <p data-reveal="fade" className="text-body text-ink/75">
            The same team installs and supports phone systems in the communities next to {city.name}, so offices in more than one town
            can share one system.
          </p>
        </div>
        <ul data-reveal="fade" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {city.nearby.map((slug) => {
            const page = getCity(slug);
            const photo = nearbyPhoto(city, slug);
            const inner = (
              <>
                {photo ? (
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-paper shadow-[0_8px_20px_-10px_rgb(0_0_0/0.5)]">
                    <Image src={photo} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                ) : (
                  <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
                    <MapPin size={24} weight={page ? "fill" : "bold"} aria-hidden />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-title-sm font-bold">{placeName(slug)}</span>
                  <span className="block text-small text-ink/60">{page ? "Business phone systems" : "Served on-site"}</span>
                </span>
                {page && <ArrowUpRight size={20} weight="bold" aria-hidden className="text-ink/40 transition-colors group-hover:text-brand" />}
              </>
            );
            return (
              <li key={slug}>
                {page ? (
                  <Link
                    href={locationPath(slug)}
                    className="group flex items-center gap-4 rounded-[1.25rem] border border-line-light bg-card p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-24px_rgb(0_0_0/0.35)]"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex items-center gap-4 rounded-[1.25rem] border border-line-light bg-card/60 p-5">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        {children}
      </div>
    </section>
  );
}

// County page: a dark band with the county's local numbers and how many places it covers.
export function CountyFacts({ county, places }: { county: County; places: number }) {
  const facts = [
    { n: county.regions.length, label: "Areas covered" },
    { n: places, label: "Cities and communities" },
    { n: county.areaCodes.length, label: county.areaCodes.length === 1 ? "Local area code" : "Local area codes" },
  ];
  return (
    <section aria-label={`${county.name} coverage`} className="border-b border-line-light">
      <dl data-reveal="fade" className="container-page grid gap-y-8 py-10 sm:grid-cols-3 lg:py-12">
        {facts.map((s) => (
          <div key={s.label} className="border-line-light px-2 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-display text-stat font-bold tabular-nums text-brand-strong">{s.n}</span>
              <span className="mt-1 block text-body-snug text-ink/75">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
