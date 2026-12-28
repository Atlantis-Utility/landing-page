import { ArrowRight, Buildings, CurrencyDollar, Headset, MapPin, Wrench } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PlaceLink } from "@/components/sections/locations/LocationBlocks";
import { LocationOfferings } from "@/components/sections/locations/LocationSections";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroGlow } from "@/components/ui/HeroGlow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { type Faq, faqText } from "@/content/faq";
import { fixed } from "@/content/location-photos";
import { cities, counties, listJoin, locationPath, locationsPath } from "@/content/locations";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { business } from "@/lib/site";
import { ogImage } from "@/lib/seo";

// Everything here is built from the county list in src/content/locations.ts,
// so adding a county (with its regions) updates the copy, counts and map.
const countyNames = listJoin(counties.map((c) => c.name));
const allPlaces = [...new Set(counties.flatMap((c) => c.regions.flatMap((r) => r.places)))];
const areaCodes = [...new Set(counties.flatMap((c) => c.areaCodes))];

const title = "Service Areas in Southern California | Atlantis";
const description = `Atlantis installs and supports business phone systems, VoIP, network cabling and security cameras on-site across ${countyNames}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: locationsPath },
  openGraph: { url: locationsPath, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

const faqs: Faq[] = [
  {
    question: "Do you serve my city?",
    answer: `If your business is in ${countyNames}, yes: our technicians come to you to install phones, run cabling and set up cameras. Outside those areas we can still set up your phone service and ship phones ready to plug in.`,
    link: { href: "/contact-us", label: "Ask about your location" },
  },
  {
    question: "Do prices change from one area to another?",
    answer: "No. Plans start at $19.99 per user per month in every area we serve, and we quote phones, cabling and installation up front.",
    link: { href: "/pricing", label: "See plans and pricing" },
  },
  {
    question: "Can locations in different cities share one phone system?",
    answer: "Yes. Every location joins the same system, so staff dial extensions and transfer calls between sites, and each office can have its own local number.",
  },
  {
    question: "Can we move our current phone numbers to Atlantis?",
    answer: `Most business numbers can be transferred, but it depends on the number and your current carrier. We check each one, including ${listJoin(areaCodes.slice(0, 5))} numbers, and if a number can move we coordinate the date with you.`,
    link: { href: "/number-porting", label: "How number porting works" },
  },
];

const promises = [
  { Icon: Wrench, title: "Installed on-site", body: "A technician sets up and tests your phones, cabling and cameras at your location." },
  { Icon: Buildings, title: "One system for every site", body: "Offices in different cities share one phone system, with transfers between them." },
  { Icon: CurrencyDollar, title: "The same plans everywhere", body: "Pricing doesn’t change by city or county. Everything is quoted up front." },
  { Icon: Headset, title: "Support from Ventura", body: `Our own team answers, ${business.hoursSummary.replace("Mon to Fri", "Monday to Friday")}.` },
];

export default function LocationsPage() {
  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: faqText(f) } })),
  };

  return (
    <PageShell schema={[webPageSchema("CollectionPage", locationsPath, title, description), breadcrumbSchema(locationsPath), faqSchema]}>
      {/* Hero: one photo per county, each linking to its page. */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
        <HeroGlow />
        <div className="container-page pt-36 pb-16 lg:pt-44 lg:pb-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14">
            <div>
              <p data-intro className="font-display text-eyebrow text-amber">
                Areas We Serve
              </p>
              <h1 id="hero-title" data-intro="lines" className="mt-3 text-h2">
                Business phone systems, <span className="font-bold">installed on-site near you.</span>
              </h1>
              <p data-intro className="mt-5 max-w-[34rem] text-body text-on-dark/85">
                From our office in Ventura, our team installs and supports business phone systems, network cabling and
                security cameras across {countyNames}.
              </p>
              <div data-intro className="mt-8 flex flex-wrap gap-4 sm:gap-5">
                <ButtonLink href="/contact-us" className="w-full sm:w-auto sm:px-9">
                  Get a Quote
                </ButtonLink>
                <ButtonLink href="#counties" variant="outline-light" className="w-full sm:w-auto sm:px-9">
                  Find Your Area
                </ButtonLink>
              </div>
            </div>
            <div data-intro className="grid h-[26rem] grid-cols-2 grid-rows-[1.35fr_1fr] gap-3 sm:h-[32rem] lg:h-[34rem]">
              {counties.slice(0, 3).map((c, i) => (
                <Link
                  key={c.slug}
                  href={locationPath(c.slug)}
                  className={`group relative overflow-hidden rounded-[1.25rem] ${i === 0 ? "col-span-2" : ""}`}
                >
                  <Image src={fixed.hubTiles[c.slug].src} alt={fixed.hubTiles[c.slug].alt} fill preload={i === 0} loading={i === 0 ? undefined : "eager"} sizes={i === 0 ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 28vw, 50vw"} className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
                  <span className="absolute inset-x-4 bottom-4 font-display text-title-sm font-bold text-on-dark">{c.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coverage in numbers, all derived from the data. */}
      <section aria-label="Coverage" className="border-b border-line-light">
        <dl data-reveal="fade" className="container-page grid grid-cols-1 gap-y-8 py-10 sm:grid-cols-3 lg:py-12">
          {[
            { n: allPlaces.length, label: "Cities and communities" },
            { n: areaCodes.length, label: "Local area codes" },
            { n: 1, label: "Team for phones, network and cameras" },
          ].map((s) => (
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

      {/* One row per county, alternating sides. */}
      <section id="counties" aria-labelledby="counties-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading id="counties-title" eyebrow="Service Areas">
            Every area, <span className="font-bold">one local team.</span>
          </SectionHeading>
          <div className="mt-12 grid gap-16 lg:mt-16 lg:gap-24">
            {counties.map((c, i) => {
              const pages = cities.filter((x) => x.county === c.slug);
              const places = c.regions.reduce((n, r) => n + r.places.length, 0);
              return (
                <article
                  key={c.slug}
                  data-reveal="fade"
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  <div className={`relative aspect-[3/2] overflow-hidden rounded-[1.5rem] ${i % 2 ? "lg:order-2" : ""}`}>
                    <Image src={fixed.hubRows[c.slug].src} alt={fixed.hubRows[c.slug].alt} fill unoptimized sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" />
                    <p className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-card/95 px-4 py-2 text-small font-bold text-ink">
                      <MapPin size={16} weight="fill" aria-hidden className="text-brand" />
                      {places} communities · {c.regions.length} areas
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-h2">
                      <Link href={locationPath(c.slug)} className="hover:text-brand-strong">
                        {c.name}
                      </Link>
                    </h3>
                    <p className="mt-4 text-body text-ink/80">{c.landscape[0]}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {c.regions.map((r) => (
                        <li key={r.name} className="rounded-full border border-line-light bg-card px-3.5 py-1.5 text-small font-medium text-ink/80">
                          {r.name}
                        </li>
                      ))}
                    </ul>
                    {pages.length > 0 && (
                      <p className="mt-6 text-body-snug text-ink/75">
                        <span className="font-bold text-ink">City pages: </span>
                        {pages.map((p, j) => (
                          <span key={p.slug}>
                            {j > 0 && ", "}
                            <PlaceLink slug={p.slug} />
                          </span>
                        ))}
                      </p>
                    )}
                    <Link
                      href={locationPath(c.slug)}
                      className="mt-8 inline-flex items-center gap-2 font-display font-bold text-brand-strong hover:underline"
                    >
                      Explore {c.name} <ArrowRight size={16} weight="bold" aria-hidden />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* What stays the same wherever a customer is. */}
      <section aria-labelledby="promise-title" className="bg-sand py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading id="promise-title" eyebrow="Wherever You Are">
            The same service <span className="font-bold">in every city we cover.</span>
          </SectionHeading>
          <ul data-reveal="fade" className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {promises.map(({ Icon, title: t, body }) => (
              <li key={t} className="rounded-[1.25rem] bg-card p-7">
                <span className="flex size-12 items-center justify-center rounded-full bg-brand-gradient text-paper">
                  <Icon size={24} weight="bold" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-title-sm font-bold">{t}</h3>
                <p className="mt-2 text-body-snug text-ink/75">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocationOfferings place="Southern California" />

      <FaqSplit
        id="areas-faq-title"
        title={
          <>
            Service area <span className="font-bold">questions.</span>
          </>
        }
        items={faqs}
        ctaLabel="Get a Quote"
      />

      <ClosingCta
        eyebrow="Local business phone service"
        image={fixed.hubCta.src}
        imageAlt={fixed.hubCta.alt}
        title={
          <>
            Talk to our team about <span className="font-bold">your business phones.</span>
          </>
        }
      />
    </PageShell>
  );
}
