import { ArrowRight } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHero } from "@/components/sections/PageHero";
import { LocationServices, PlaceChips } from "@/components/sections/locations/LocationSections";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { citiesIn, counties, listJoin, locationPath, locationsPath } from "@/content/locations";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";

// Built from the county list, so adding a county updates the copy too.
const countyNames = listJoin(counties.map((c) => c.name));
const title = "Service Areas in Southern California | Atlantis";
const description = `Atlantis installs and supports business phone systems, VoIP, network cabling and security cameras on-site across ${countyNames}.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: locationsPath },
  openGraph: { url: locationsPath, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

export default function LocationsPage() {
  return (
    <PageShell schema={[webPageSchema("CollectionPage", locationsPath, title, description), breadcrumbSchema(locationsPath)]}>
      <PageHero
        title={
          <>
            Areas <span className="font-bold">We Serve</span>
          </>
        }
        body={`From our office in Ventura, our team installs and supports business phone systems, cabling and cameras on-site across ${countyNames}.`}
        primary={{ label: "Get a Quote", href: "/contact-us" }}
        secondary={{ label: "Find Your Area", href: "#counties" }}
      />

      <section id="counties" aria-labelledby="counties-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading id="counties-title" eyebrow="Service Areas">
            Every area, <span className="font-bold">one local team.</span>
          </SectionHeading>
          <ul data-reveal="stagger" className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
            {counties.map((c) => (
              <li key={c.slug} className="flex flex-col rounded-[1.5rem] border border-line-light bg-card p-7">
                <h3 className="font-display text-title-lg font-bold">
                  <Link href={locationPath(c.slug)} className="hover:text-brand-strong">
                    {c.name}
                  </Link>
                </h3>
                <p className="mt-4 text-body-snug text-ink/80">{c.intro}</p>
                <div className="mt-6">
                  <PlaceChips slugs={citiesIn(c.slug).map((x) => x.slug)} />
                </div>
                <Link
                  href={locationPath(c.slug)}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-small font-medium text-brand-strong underline underline-offset-4 hover:no-underline"
                >
                  All of {c.name}
                  <ArrowRight size={13} weight="bold" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocationServices />

      <ClosingCta
        eyebrow="Local business phone service"
        image="/images/business-phone-woman-on-mobile-call-wide.jpg"
        title={
          <>
            Talk to our team about <span className="font-bold">your business phones.</span>
          </>
        }
      />
    </PageShell>
  );
}
