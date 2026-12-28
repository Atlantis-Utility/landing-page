import { ArrowUpRight, MapPin, Storefront } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { nearbyPhoto, type Photo } from "@/content/location-photos";
import { type City, type County, getCity, locationPath, nearbyPages, placeName } from "@/content/locations";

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
/** Attribution line for an openly licensed photo. */
export function PhotoCredit({ photo, className = "" }: { photo?: Photo | null; className?: string }) {
  const c = photo?.credit;
  if (!c) return null;
  return (
    <p className={`text-[0.6875rem] leading-4 ${className}`}>
      Photo:{" "}
      <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-2">
        {c.author}
      </a>
      ,{" "}
      {c.licenseUrl ? (
        <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline decoration-dotted underline-offset-2">
          {c.license}
        </a>
      ) : (
        c.license
      )}
    </p>
  );
}

export function PhotoHero({ copy, image, eyebrow, facts }: { copy: HeroCopy; image?: Photo; eyebrow: string; facts: { label: string; text: string }[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      {image ? (
        <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="-z-10 object-cover" />
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute -top-40 -right-32 size-[36rem] rounded-full bg-brand/35 blur-3xl" />
          <div className="absolute -bottom-48 left-1/4 size-[30rem] rounded-full bg-amber/15 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.07)_1px,transparent_0)] bg-[length:28px_28px]" />
        </div>
      )}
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
        <PhotoCredit photo={image} className="mt-4 text-right text-on-dark/55" />
      </div>
    </section>
  );
}

// ── Body sections ──────────────────────────────────────────────────────────

// Intro with a photo on the left and the districts as chips (for layouts whose
// hero has no photo, or shows it small).
export function LocalIntroPhoto({ city, image, codes }: { city: City; image: Photo; codes: string }) {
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
            <p>Keep your current number when you switch, or get a new local {codes} number for {city.name}.</p>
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
          {nearbyPages(city).map((slug) => {
            const page = getCity(slug);
            const photo = nearbyPhoto(city, slug);
            const inner = (
              <>
                {photo ? (
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-full ring-2 ring-paper shadow-[0_8px_20px_-10px_rgb(0_0_0/0.5)]">
                    <Image src={photo.src} alt="" fill sizes="64px" className="object-cover" />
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
        <NearbyCredits city={city} />
        {children}
      </div>
    </section>
  );
}

function NearbyCredits({ city }: { city: City }) {
  const credited = nearbyPages(city).map((slug) => ({ slug, photo: nearbyPhoto(city, slug) })).filter((x) => x.photo?.credit);
  if (!credited.length) return null;
  return (
    <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-ink/50">
      {credited.map(({ slug, photo }) => (
        <span key={slug} className="flex gap-1 text-[0.6875rem] leading-4">
          {placeName(slug)}: <PhotoCredit photo={photo} />
        </span>
      ))}
    </div>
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
