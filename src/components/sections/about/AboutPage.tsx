import { ArrowRight, ChatsCircle, HandHeart, Handshake, PhoneCall } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { business, site } from "@/lib/site";

// The About page, top to bottom: photo hero, who we are, the foundation cards,
// what "one team" means, company details, service area, related pages, CTA.

const foundation = [
  {
    icon: PhoneCall,
    title: "We Pick Up",
    body: `Call during business hours and you reach our team in ${business.address.city}. In an emergency, we answer on nights, weekends and holidays too.`,
  },
  {
    icon: ChatsCircle,
    title: "Plain Answers",
    body: "We explain your options in plain language and give you a clear quote before any work starts.",
  },
  {
    icon: Handshake,
    title: "One Team",
    body: "Phones, network and cabling come from the same people, so you aren’t passed between providers.",
  },
  {
    icon: HandHeart,
    title: "Ongoing Support",
    body: "The team that sets you up stays with you, so you talk to someone who knows your setup.",
  },
];

const { address, phone } = business;

const details: { label: string; value: ReactNode }[] = [
  { label: "Company", value: business.legalName },
  { label: "Serving businesses since", value: site.foundingYear },
  {
    label: "Office",
    value: (
      <a href={address.mapUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-amber hover:underline">
        {address.street}, {address.city}, {address.region} {address.postalCode}
      </a>
    ),
  },
  { label: "Business hours", value: business.hoursSummary },
  {
    label: "Phone",
    value: (
      <a href={`tel:${phone.tel}`} className="underline-offset-4 hover:text-amber hover:underline">
        {phone.display}
      </a>
    ),
  },
];

const related = [
  { title: "Phone Systems", body: "Cloud and on-site systems, planned around how you take calls.", href: "/business-phone-systems" },
  { title: "Reviews", body: "What businesses say about working with Atlantis.", href: "/reviews" },
  { title: "Contact Us", body: "Tell us what you need and we’ll put together a quote.", href: "/contact-us" },
];

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      <div className="absolute inset-0 -z-10">
        {/* Mirrored so the people sit clear of the text. */}
        <Image
          src="/images/managed-it-team-reviewing-network-on-laptop-wide.jpg"
          alt=""
          fill
          priority
          unoptimized
          className="-scale-x-100 object-cover object-[35%_30%]"
        />
        <div className="absolute inset-0 bg-night/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/70 to-night/0" />
      </div>
      <div className="container-page pt-40 pb-20 lg:pt-52 lg:pb-32">
        <p data-intro className="font-display text-eyebrow">
          Atlantis Utility · {address.city}, California
        </p>
        <h1 id="hero-title" data-intro="lines" className="mt-4 max-w-[44rem] text-h1">
          Keeping businesses connected <span className="font-bold">since {site.foundingYear}.</span>
        </h1>
        <p data-intro className="mt-5 max-w-[36rem] text-body text-on-dark/85">
          Atlantis Utility is a business phone, network and cabling company based in {address.city}, California.
        </p>
        <ButtonLink href="/contact-us" data-intro className="mt-8 w-full sm:w-auto sm:px-9">
          Get a Free Quote
        </ButtonLink>
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section aria-labelledby="who-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="who-title" data-reveal="lines" className="text-h2 font-bold">
            Who we are
          </h2>
          <div data-reveal="fade" className="mt-6 space-y-5 text-body text-ink/80">
            <p>
              Atlantis Utility sets up and supports the systems a business runs on: phones, internet, network and
              cabling. We plan them together, so you have one team to call instead of several vendors.
            </p>
            <p>
              Our roots go back to {site.foundingYear}, when Affordable Telephone Systems started out in business phone
              systems. Atlantis later took the business on. Calls have since moved from copper lines to VoIP and the
              cloud, and we’ve moved with them.
            </p>
          </div>
        </div>
        <div data-reveal="wipe" className="relative aspect-[6/5] overflow-hidden rounded-[1.25rem]">
          <Image
            src="/images/about-team-smiling-in-office-meeting.jpg"
            alt="Business team smiling together during a meeting in a bright office"
            fill
            unoptimized
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
      </div>
    </section>
  );
}

function Foundation() {
  return (
    <section aria-labelledby="foundation-title" className="bg-night py-20 text-on-dark lg:py-28">
      <div className="container-page">
        <h2 id="foundation-title" data-reveal="lines" className="text-h2 font-bold">
          The Atlantis foundation
        </h2>
        <p data-reveal="fade" className="mt-4 max-w-[40rem] text-body text-on-dark/85">
          Four things you can expect when you work with us.
        </p>
        <ul data-reveal="fade" className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {foundation.map(({ icon: Icon, title, body }) => (
            <li key={title} className="rounded-[1.25rem] bg-card p-7 text-ink">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand-strong/10 text-brand-strong">
                <Icon size={24} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-title font-bold">{title}</h3>
              <p className="mt-2 text-body-sm text-ink/75">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function TextBand({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="bg-canvas py-16 lg:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-[56rem]">
          <h2 id={id} data-reveal="lines" className="text-h2 font-bold">
            {title}
          </h2>
          <div data-reveal="fade" className="mt-5 text-body text-ink/80">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

function CompanyDetails() {
  return (
    <section aria-labelledby="details-title" className="bg-night py-16 text-on-dark lg:py-24">
      <div className="container-page">
        <div className="mx-auto max-w-[56rem]">
          <h2 id="details-title" data-reveal="lines" className="text-h2 font-bold">
            Company details
          </h2>
          <dl data-reveal="fade" className="mt-8 divide-y divide-on-dark/15 border-y border-on-dark/15">
            {details.map(({ label, value }) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[16rem_1fr] sm:gap-6">
                <dt className="text-body text-on-dark/70">{label}</dt>
                <dd className="font-display text-body font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function RelatedPages() {
  return (
    <section aria-labelledby="related-title" className="bg-sand py-16 lg:py-24">
      <div className="container-page">
        <h2 id="related-title" data-reveal="lines" className="text-h2 font-bold">
          Related pages
        </h2>
        <ul data-reveal="fade" className="mt-8 grid gap-5 md:grid-cols-3">
          {related.map(({ title, body, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[1.25rem] border border-line-light bg-card p-7 transition-colors hover:border-brand-strong focus-visible:border-brand-strong"
              >
                <h3 className="font-display text-title-lg font-bold">{title}</h3>
                <p className="mt-2 flex-1 text-body-sm text-ink/75">{body}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-display font-bold text-brand-strong">
                  View page
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutPageSections() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <Foundation />
      <TextBand id="one-team-title" title="What “one team” means">
        <p>
          The systems in your office depend on each other, whoever installed them. Phones need a network. The network
          needs cabling. When one team plans and sets them up together, there’s one number to call when something needs
          to change.
        </p>
      </TextBand>
      <CompanyDetails />
      <TextBand id="area-title" title="Where we work">
        <p>
          We work on site with businesses across Ventura, Santa Barbara and Los Angeles counties. Based somewhere else?
          We configure, ship and support phone systems nationwide.
        </p>
        <Link
          href="/locations"
          className="group mt-5 inline-flex items-center gap-2 font-display font-bold text-brand-strong underline-offset-4 hover:underline"
        >
          See our service areas
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </TextBand>
      <RelatedPages />
      <ClosingCta
        title={
          <>
            Have a project <span className="font-bold">in mind?</span>
          </>
        }
        subline="Tell us what you need and where you are, and we’ll put together a quote."
      />
    </>
  );
}
