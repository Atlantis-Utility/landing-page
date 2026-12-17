import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PageHero } from "@/components/sections/PageHero";
import {
  CheckList,
  IndustryChips,
  LocationHeroMedia,
  LocationNeeds,
  LocationOfferings,
  LocationServices,
  LocationStats,
  LocationSteps,
  PlaceChips,
} from "@/components/sections/locations/LocationSections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { type Faq, faqText } from "@/content/faq";
import {
  type City,
  type County,
  cities,
  citiesIn,
  counties,
  getCity,
  getCounty,
  listJoin,
  locationPath,
  locationsPath,
  placeName,
} from "@/content/locations";
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { ogImage } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...counties.map((c) => ({ slug: c.slug })), ...cities.map((c) => ({ slug: c.slug }))];
}

const ctaImage = "/images/business-phone-woman-on-mobile-call-wide.jpg";

function cityText(city: City) {
  const county = getCounty(city.county)!;
  const codes = listJoin(city.areaCodes);
  const title = `Business Phone Systems in ${city.name}, CA | Atlantis`;
  const description = `Business phone systems, VoIP, cabling and security cameras for ${city.name} businesses, installed on-site by Atlantis. Keep your ${codes} number. Plans from $19.99/user.`;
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
  const nearby = city.nearby.map(placeName);
  return [
    {
      question: `Do you install business phone systems on-site in ${city.name}?`,
      answer: `Yes. Our technicians come to your ${city.name} location to install and test your phones, run network cabling and set up security cameras. We're based in Ventura and serve businesses across ${countyName}.`,
    },
    {
      question: `Can we keep our ${codes} phone number?`,
      answer: `Yes. We transfer your existing numbers to Atlantis, including main lines, direct numbers, toll-free and fax numbers, and coordinate the date with you. If you need a new local ${city.areaCodes[0]} number, we can set that up too.`,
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
      answer: `It depends on the business, but we often hear about ${city.needs.map((n) => n.title.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}. We'll recommend a setup that fits how your team works.`,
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
        "Yes. We transfer your existing business numbers to Atlantis and coordinate the date with you, or set up new local numbers if you need them.",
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
      <PageHero
        title={
          <>
            Business Phone Systems in <span className="font-bold">{city.name}, CA</span>
          </>
        }
        body={`VoIP phone service, business phone installation, network cabling and security cameras for ${city.name} businesses, installed on-site by our team from Ventura.`}
        primary={{ label: "Get a Quote", href: "/contact-us" }}
        secondary={{ label: "Our Services", href: "#services" }}
        media={<LocationHeroMedia city={city} countyName={county.name} />}
      />
      <LocationStats city={city} />

      <section aria-labelledby="local-title" className="py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <SectionHeading id="local-title" eyebrow={`${city.name}, ${county.name}`}>
              Business phone service for <span className="font-bold">{city.name} businesses.</span>
            </SectionHeading>
            <p data-reveal="fade" className="mt-5 max-w-[38rem] text-body">
              {city.intro}
            </p>
            <div data-reveal="fade" className="mt-8">
              <IndustryChips slugs={city.industries} />
            </div>
          </div>

          <aside data-reveal="fade" className="self-start rounded-[1.5rem] bg-night p-7 text-on-dark lg:p-8">
            <p className="font-display text-eyebrow text-amber">Local numbers</p>
            <p className="mt-3 font-display text-stat font-bold tabular-nums">{city.areaCodes.join(" · ")}</p>
            <p className="mt-3 text-body-snug text-on-dark/80">
              Keep your current {codes} number, or add new local numbers for {city.name}.
            </p>
            <div className="mt-6 border-t border-on-dark/15 pt-6">
              <CheckList
                items={[
                  "Desk phones and the mobile app on one system",
                  "Calls forward to cell phones during outages",
                  "One bill for every location",
                ]}
              />
            </div>
          </aside>
        </div>
      </section>

      <LocationNeeds city={city} />
      <LocationServices place={city.name} />
      <LocationOfferings place={city.name} />
      <LocationSteps place={city.name} />

      <section aria-labelledby="nearby-title" className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading id="nearby-title" eyebrow="Nearby">
            Also serving the areas <span className="font-bold">around {city.name}.</span>
          </SectionHeading>
          <div data-reveal="fade" className="mt-10">
            <PlaceChips slugs={city.nearby} />
          </div>
          <OtherAreas currentCity={city.slug} county={county} />
        </div>
      </section>

      <FaqSplit
        id="location-faq-title"
        flushTop
        title={
          <>
            {city.name} phone system <span className="font-bold">questions.</span>
          </>
        }
        items={faqs}
        ctaLabel="Get a Quote"
      />

      <ClosingCta
        eyebrow={`Serving ${city.name} and ${county.name}`}
        image={ctaImage}
        title={
          <>
            Talk to our team about <span className="font-bold">your {city.name} office.</span>
          </>
        }
      />
    </PageShell>
  );
}

function CountyPage({ county }: { county: County }) {
  const path = locationPath(county.slug);
  const { title, description } = countyText(county);
  const here = citiesIn(county.slug);
  const faqs = countyFaqs(county, here.map((c) => c.name));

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
      <PageHero
        title={
          <>
            Business Phone Systems in <span className="font-bold">{county.name}</span>
          </>
        }
        body={county.intro}
        primary={{ label: "Get a Quote", href: "/contact-us" }}
        secondary={{ label: "Areas We Serve", href: "#areas" }}
      />

      <section id="areas" aria-labelledby="areas-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading id="areas-title" eyebrow={county.name}>
            Cities and communities <span className="font-bold">we serve.</span>
          </SectionHeading>
          <div data-reveal="fade" className="mt-10">
            <PlaceChips slugs={here.map((c) => c.slug)} />
          </div>
          <OtherAreas county={county} />
        </div>
      </section>

      <LocationServices place={county.name} />
      <LocationSteps place={county.name} />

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
        image={ctaImage}
        title={
          <>
            Talk to our team about <span className="font-bold">your business phones.</span>
          </>
        }
      />
    </PageShell>
  );
}

// Links across the service-area pages: the rest of this county, then the other counties.
function OtherAreas({ county, currentCity }: { county: County; currentCity?: string }) {
  const sameCounty = currentCity ? citiesIn(county.slug).filter((c) => c.slug !== currentCity) : [];
  const others = counties.filter((c) => c.slug !== county.slug);
  const link = "font-medium text-brand-strong underline underline-offset-4 hover:no-underline";
  return (
    <div data-reveal="fade" className="mt-10 grid gap-6 border-t border-line-light pt-8 lg:grid-cols-2 lg:gap-12">
      {currentCity && (
        <div>
          <h3 className="font-display text-title-sm font-bold">
            More of{" "}
            <Link href={locationPath(county.slug)} className={link}>
              {county.name}
            </Link>
          </h3>
          {sameCounty.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-body-snug">
              {sameCounty.map((c) => (
                <li key={c.slug}>
                  <Link href={locationPath(c.slug)} className={link}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div>
        <h3 className="font-display text-title-sm font-bold">Other counties we serve</h3>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-body-snug">
          {others.map((c) => (
            <li key={c.slug}>
              <Link href={locationPath(c.slug)} className={link}>
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link href={locationsPath} className={link}>
              All service areas
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
