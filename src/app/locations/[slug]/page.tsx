import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import Image from "next/image";
import { DistrictList, IndustryCards, RegionGrid } from "@/components/sections/locations/LocationBlocks";
import {
  LocationNeeds,
  LocationOfferings,
  LocationServices,
  LocationSteps,
} from "@/components/sections/locations/LocationSections";
import {
  CountyFacts,
  LocalIntroPhoto,
  NearbyCards,
  PhotoCredit,
  PhotoHero,
} from "@/components/sections/locations/LocationHeroes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { type Faq, faqText } from "@/content/faq";
import { ctaOf, fixed, heroOf } from "@/content/location-photos";
import {
  type City,
  type County,
  cities,
  counties,
  getCity,
  getCounty,
  listJoin,
  locationPath,
  locationsPath,
  nearbyPages,
  placeName,
} from "@/content/locations";
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { ogImage } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...counties.map((c) => ({ slug: c.slug })), ...cities.map((c) => ({ slug: c.slug }))];
}

function cityText(city: City) {
  const county = getCounty(city.county)!;
  const codes = listJoin(city.areaCodes);
  const title = `Business Phone Systems in ${city.name}, CA | Atlantis`;
  const description = `Business phone systems, VoIP, cabling and security cameras for ${city.name} businesses, installed on-site by Atlantis. Local ${codes} numbers. Plans from $19.99/user.`;
  const keywords = [
    `business phone systems ${city.name}`,
    `VoIP phone service ${city.name}`,
    `business phone installation ${city.name} CA`,
    `hosted PBX ${city.name}`,
    `network cabling ${city.name}`,
    `security cameras ${city.name}`,
    `${county.name} business phone provider`,
  ];
  return { county, codes, title, description, keywords };
}

function countyText(county: County) {
  const title = `Business Phone Systems in ${county.name}, CA | Atlantis`;
  const description = `Business phone systems, VoIP, network cabling and security cameras across ${county.name}, installed and supported on-site by Atlantis from our Ventura office.`;
  return { title, description };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = getCity(slug);
  const county = getCounty(slug);
  if (!city && !county) notFound();
  const { title, description } = city ? cityText(city) : countyText(county!);
  const keywords = city ? cityText(city).keywords : undefined;
  const path = locationPath(slug);
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { url: path, title, description, images: [ogImage] },
    twitter: { title, description, images: [ogImage.url] },
  };
}

function cityFaqs(city: City, countyName: string, codes: string): Faq[] {
  const nearby = nearbyPages(city).map(placeName);
  return [
    {
      question: `Do you install business phone systems on-site in ${city.name}?`,
      answer: `Yes. Our technicians come to your ${city.name} location to install and test your phones, run network cabling and set up security cameras. We're based in Ventura and serve businesses across ${countyName}.`,
    },
    {
      question: `Can we keep our ${codes} phone number?`,
      answer: `Yes. You keep your current numbers, including main lines, direct numbers, toll-free and fax numbers. We handle the transfer and coordinate the date with you. If you need a new local ${city.areaCodes[0]} number, we can set that up too.`,
      link: { href: "/number-porting", label: "How number porting works" },
    },
    {
      question: `Which areas near ${city.name} do you serve?`,
      answer: `We also serve ${listJoin(nearby)}, and the rest of ${countyName}. Businesses with several locations can keep every site on one phone system.`,
    },
    {
      question: `How much does a business phone system cost in ${city.name}?`,
      answer: `Plans start at $19.99 per user per month and are the same in every area we serve. We quote any phones, cabling and installation up front, before anything is scheduled.`,
      link: { href: "/pricing", label: "See plans and pricing" },
    },
    {
      question: `What do ${city.name} businesses usually need from a phone system?`,
      answer: `It depends on the business. Common ones in ${city.name} include ${city.needs.map((n) => n.title.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}. We'll recommend a setup that fits how your team works.`,
    },
    {
      question: "What happens to our calls if the internet goes down?",
      answer:
        "Every plan can forward calls to another number, such as a cell phone, if your office phones go offline, so customers can still reach your team.",
    },
  ];
}

function countyFaqs(county: County, places: string[]): Faq[] {
  return [
    {
      question: `Do you provide on-site service across ${county.name}?`,
      answer: `Yes. Our technicians install phones, run cabling and set up cameras on-site across ${county.name}${places.length ? `, including ${listJoin(places.slice(0, 6))}` : ""}.`,
    },
    {
      question: `Can we keep our ${listJoin(county.areaCodes)} numbers?`,
      answer:
        "Yes. You keep your current numbers when you switch to Atlantis. We handle the transfer and coordinate the date with you. We can also set up new local numbers.",
      link: { href: "/number-porting", label: "How number porting works" },
    },
    {
      question: "Can several locations share one phone system?",
      answer:
        "Yes. Staff on every plan can dial extensions and transfer calls between locations, so customers reach the right person wherever they are.",
    },
    {
      question: "How much does a business phone system cost?",
      answer:
        "Plans start at $19.99 per user per month. We quote any phones, cabling and installation up front, before anything is scheduled.",
      link: { href: "/pricing", label: "See plans and pricing" },
    },
  ];
}

function faqSchema(items: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: faqText(f) },
    })),
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const city = getCity(slug);
  if (city) return <CityPage city={city} />;
  const county = getCounty(slug);
  if (county) return <CountyPage county={county} />;
  notFound();
}

function CityPage({ city }: { city: City }) {
  const path = locationPath(city.slug);
  const { county, codes, title, description } = cityText(city);
  const faqs = cityFaqs(city, county.name, codes);
  const layout = city.layout;
  const eyebrow = `${city.name}, ${county.name}`;
  const copy = {
    title: (
      <>
        Business Phone Systems in <span className="font-bold">{city.name}, CA</span>
      </>
    ),
    body: `VoIP phone service, business phone installation, network cabling and security cameras for ${city.name} businesses, installed on-site by our team from Ventura.`,
    secondary: { label: "Our Services", href: "#services" },
  };

  // Five designs. Each city's `layout` picks the hero and the order and style
  // of the sections below it.
  // Same hero on every service-area page: a full-width photo with three facts.
  const hero = (
    <PhotoHero
      copy={copy}
      image={heroOf(city)}
      eyebrow={eyebrow}
      facts={[
        { label: "On-site", text: `Installs, cabling and cameras at your ${city.name} location.` },
        { label: "Local numbers", text: `Keep your current number, or get a new local ${codes} number.` },
        { label: "Known for", text: city.knownFor.slice(0, 3).join(" · ") },
      ]}
    />
  );

  const introText = (
    <section aria-labelledby="local-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <SectionHeading id="local-title" eyebrow={`Doing business in ${city.name}`}>
            Business phone service for <span className="font-bold">{city.name} businesses.</span>
          </SectionHeading>
          <div data-reveal="fade" className="mt-6 max-w-[40rem] space-y-5 text-body text-ink/80">
            <p>{city.intro}</p>
            <p>{city.profile}</p>
          </div>
          <p data-reveal="fade" className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-2 border-brand pl-4 text-body-snug text-ink/80">
            <span className="font-display font-bold text-ink">Local numbers: {city.areaCodes.join(", ")}</span>
            Keep your current number, or get a new local {codes} number for {city.name}.
          </p>
        </div>
        <div data-reveal="fade" className="self-start">
          <DistrictList districts={city.districts} place={city.name} />
        </div>
      </div>
    </section>
  );
  const second = fixed.citySecond[city.slug];
  const introPhoto = second ? <LocalIntroPhoto city={city} image={second} codes={codes} /> : introText;
  const other = <OtherAreas currentCity={city.slug} county={county} />;

  const body =
    layout === 1 ? (
      <>
        {introText}
        <IndustryCards page={city.slug} slugs={city.industries} place={city.name} tone="sand" />
        <LocationNeeds city={city} variant={1} />
        <LocationSteps place={city.name} />
        <LocationOfferings place={city.name} />
        <NearbyCards city={city}>{other}</NearbyCards>
      </>
    ) : layout === 2 ? (
      <>
        <LocationNeeds city={city} variant={2} />
        {introPhoto}
        <IndustryCards page={city.slug} slugs={city.industries} place={city.name} tone="sand" />
        <LocationOfferings place={city.name} />
        <NearbyCards city={city}>{other}</NearbyCards>
        <LocationSteps place={city.name} />
      </>
    ) : layout === 3 ? (
      <>
        {introPhoto}
        <LocationNeeds city={city} variant={0} />
        <LocationOfferings place={city.name} />
        <IndustryCards page={city.slug} slugs={city.industries} place={city.name} />
        <LocationSteps place={city.name} />
        <NearbyCards city={city} tone="sand">{other}</NearbyCards>
      </>
    ) : layout === 4 ? (
      <>
        {introPhoto}
        <LocationNeeds city={city} variant={2} />
        <IndustryCards page={city.slug} slugs={city.industries} place={city.name} tone="sand" />
        <LocationSteps place={city.name} />
        <LocationOfferings place={city.name} />
        <NearbyCards city={city}>{other}</NearbyCards>
      </>
    ) : (
      <>
        {introText}
        <LocationNeeds city={city} />
        <IndustryCards page={city.slug} slugs={city.industries} place={city.name} />
        <LocationOfferings place={city.name} />
        <LocationSteps place={city.name} />
        <NearbyCards city={city}>{other}</NearbyCards>
      </>
    );

  const ctaTitles = [
    <>Talk to our team about <span className="font-bold">your {city.name} office.</span></>,
    <>Ready to upgrade phones <span className="font-bold">in {city.name}?</span></>,
    <>Let&apos;s plan your <span className="font-bold">{city.name} phone system.</span></>,
    <>Get a quote for <span className="font-bold">your {city.name} business.</span></>,
    <>One team for {city.name} <span className="font-bold">phones, network and cameras.</span></>,
  ];

  return (
    <PageShell
      schema={[
        webPageSchema("WebPage", path, title, description),
        breadcrumbSchema(path),
        {
          "@type": "Service",
          name: `Business phone systems in ${city.name}, CA`,
          serviceType: "Business phone systems, VoIP, network cabling and security cameras",
          description,
          url: absoluteUrl(path),
          provider: { "@id": `${site.url}/#organization` },
          areaServed: {
            "@type": "City",
            name: `${city.name}, CA`,
            containedInPlace: { "@type": "AdministrativeArea", name: `${county.name}, California` },
          },
        },
        faqSchema(faqs),
      ]}
    >
      {hero}
      {body}

      <FaqSplit
        id="location-faq-title"
        title={
          <>
            {city.name} phone system <span className="font-bold">questions.</span>
          </>
        }
        items={faqs}
        ctaLabel="Get a Quote"
      />

      <ClosingCta eyebrow={`Serving ${city.name} and ${county.name}`} image={ctaOf(city)?.src ?? null} imageAlt={ctaOf(city)?.alt ?? ""} credit={<PhotoCredit photo={ctaOf(city)} />} title={ctaTitles[layout]} />
    </PageShell>
  );
}

function CountyPage({ county }: { county: County }) {
  const path = locationPath(county.slug);
  const { title, description } = countyText(county);
  const places = [...new Set(county.regions.flatMap((r) => r.places))];
  const faqs = countyFaqs(county, places.map(placeName));

  const countyCopy = {
    title: (
      <>
        Business Phone Systems in <span className="font-bold">{county.name}</span>
      </>
    ),
    body: county.intro,
    secondary: { label: "Areas We Serve", href: "#areas" },
  };

  return (
    <PageShell
      schema={[
        webPageSchema("WebPage", path, title, description),
        breadcrumbSchema(path),
        {
          "@type": "Service",
          name: `Business phone systems in ${county.name}, CA`,
          serviceType: "Business phone systems, VoIP, network cabling and security cameras",
          description,
          url: absoluteUrl(path),
          provider: { "@id": `${site.url}/#organization` },
          areaServed: { "@type": "AdministrativeArea", name: `${county.name}, California` },
        },
        faqSchema(faqs),
      ]}
    >
      <PhotoHero
        copy={countyCopy}
        image={fixed.countyHero[county.slug]}
        eyebrow={`${county.name}, California`}
        facts={[
          { label: "Our office", text: "Based in Ventura, with technicians across the county." },
          { label: "Local numbers", text: `Keep your current numbers, or get new local ${listJoin(county.areaCodes)} numbers.` },
          { label: "On-site", text: "Phones, cabling, cameras and managed IT." },
        ]}
      />
      <CountyFacts county={county} places={places.length} />

      <section aria-labelledby="landscape-title" className="py-20 lg:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="landscape-title" eyebrow={`Doing business in ${county.name}`}>
              One provider for <span className="font-bold">the whole county.</span>
            </SectionHeading>
            <div data-reveal="fade" className="mt-6 space-y-5 text-body text-ink/80">
              {county.landscape.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </div>
          <div data-reveal="wipe" className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
            <Image src={fixed.countyBody[county.slug].src} alt={fixed.countyBody[county.slug].alt} fill unoptimized sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
            <div className="absolute inset-x-5 bottom-5 rounded-[1rem] bg-card/95 p-5 backdrop-blur-sm">
              <p className="font-display text-small font-bold uppercase tracking-[0.08em] text-brand-strong">Local numbers</p>
              <p className="mt-1 font-display text-title-lg font-bold tabular-nums">{county.areaCodes.join(" · ")}</p>
              <p className="mt-1 text-small text-ink/70">Keep your current numbers, or get new local ones.</p>
            </div>
          </div>
        </div>
      </section>

      <RegionGrid county={county} />
      <IndustryCards page={county.slug} slugs={county.industries} place={county.name} />
      <LocationServices place={county.name} />

      <section aria-label="More service areas" className="pb-4">
        <div className="container-page">
          <OtherAreas county={county} />
        </div>
      </section>

      <FaqSplit
        id="location-faq-title"
        title={
          <>
            {county.name} phone system <span className="font-bold">questions.</span>
          </>
        }
        items={faqs}
        ctaLabel="Get a Quote"
      />

      <ClosingCta
        eyebrow={`Serving ${county.name}`}
        image={county.cta.src}
        imageAlt={county.cta.alt}
        title={
          <>
            Talk to our team about <span className="font-bold">your business phones.</span>
          </>
        }
      />
    </PageShell>
  );
}

// Links across the service-area pages: this county's pages grouped by area, then the other counties.
function OtherAreas({ county, currentCity }: { county: County; currentCity?: string }) {
  const hasPage = new Set(cities.map((c) => c.slug));
  const groups = currentCity
    ? county.regions
        .map((r) => ({
          name: r.name,
          places: r.places
            .filter((slug) => hasPage.has(slug) && slug !== currentCity)
            .sort((x, y) => placeName(x).localeCompare(placeName(y))),
        }))
        .filter((r) => r.places.length > 0)
    : [];
  const others = counties.filter((c) => c.slug !== county.slug);
  return (
    <div data-reveal="fade" className="mt-12 border-t border-line-light pt-10">
      {groups.length > 0 && (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-title-sm font-bold">More service areas in {county.name}</h3>
            <Link
              href={locationPath(county.slug)}
              className="text-small font-semibold text-brand-strong hover:underline"
            >
              {county.name} overview →
            </Link>
          </div>
          <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {groups.map((g) => (
              <div key={g.name}>
                <p className="text-small font-bold text-ink">{g.name}</p>
                <ul className="mt-3 space-y-1.5 border-l border-line-light pl-4">
                  {g.places.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={locationPath(slug)}
                        className="text-small text-ink/80 transition-colors hover:text-brand-strong"
                      >
                        {placeName(slug)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}
      <div className={groups.length > 0 ? "mt-10 border-t border-line-light pt-8" : ""}>
        <h3 className="font-display text-title-sm font-bold">Other counties we serve</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {others.map((c) => (
            <Link
              key={c.slug}
              href={locationPath(c.slug)}
              className="rounded-full border border-line-light bg-card px-5 py-2.5 text-small font-semibold transition-colors hover:border-brand hover:text-brand-strong"
            >
              {c.name} →
            </Link>
          ))}
          <Link
            href={locationsPath}
            className="rounded-full bg-brand-gradient px-5 py-2.5 text-small font-semibold text-white"
          >
            All service areas →
          </Link>
        </div>
      </div>
    </div>
  );
}
