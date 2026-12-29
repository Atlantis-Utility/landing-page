import type { Icon } from "@phosphor-icons/react";
import {
  ArrowRight,
  ArrowUpRight,
  Code,
  Cpu,
  Desktop,
  HandHeart,
  Handshake,
  PhoneCall,
  Plugs,
  Quotes,
  SecurityCamera,
  ShieldCheck,
  Star,
  UsersThree,
  WifiHigh,
  Wine,
} from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { type Review, reviews } from "@/content/reviews";
import { business, site } from "@/lib/site";
import { ReviewerAvatar } from "./ReviewerAvatar";

// The About page, top to bottom: photo hero, our story, values with reviews,
// the foundation cards, services, what "one team" means, company details,
// service area, related pages, CTA.

/** A review from the shared list, found by how it starts, so quotes stay as written. */
function review(start: string) {
  const found = reviews.find((r) => r.quote.startsWith(start));
  if (!found) throw new Error(`About page: no review starts with "${start}"`);
  return found;
}

const valueReviews = [
  { review: review("Great customer service from Atlantis Utility!"), icon: PhoneCall },
  { review: review("Atlantis utility goes above and beyond."), icon: Star },
  { review: review("Very reliable company"), icon: Handshake },
];
const backgroundReview = review("Extremely time efficient");
const itReviews = [
  { review: review("Our internet went out"), icon: WifiHigh },
  { review: review("Fantastic company"), icon: Plugs },
];

const services = [
  {
    icon: PhoneCall,
    title: "Business VoIP",
    body: "Calling over your internet, on desk phones, cell phones and laptops.",
    href: "/business-voip",
  },
  {
    icon: Desktop,
    title: "Managed IT Services",
    body: "Your network looked after by the team that runs your phones.",
    href: "/it-services/managed-it-services",
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    body: "Firewalls, secure Wi-Fi and safe remote access, set up and kept current.",
    href: "/it-services/network-security",
  },
  {
    icon: Plugs,
    title: "Network Cabling",
    body: "The cabling behind your phones, computers, Wi-Fi and cameras.",
    href: "/network-cabling",
  },
  {
    icon: SecurityCamera,
    title: "Security Cameras",
    body: "Cameras planned, cabled and set up on your network.",
    href: "/security-systems",
  },
  {
    icon: Code,
    title: "Custom Software & AI",
    body: "AI automation, integrations and software built for your business.",
    href: "/it-services/custom-software-development",
  },
];

const foundation = [
  {
    icon: UsersThree,
    title: "People Above Profits",
    body: "Our culture is built on honesty, fairness, flexibility, and respect. We value people, recognize individual contributions, and believe that doing the right thing always comes before making a profit.",
  },
  {
    icon: HandHeart,
    title: "Simplicity at Heart",
    body: "We believe technology should make life easier, not more complicated. We listen, communicate in plain language, and deliver practical solutions without unnecessary complexity.",
  },
  {
    icon: Cpu,
    title: "Technology in Our DNA",
    body: "With a strong IT foundation and decades of hands-on experience, we embrace innovation and emerging technologies while focusing on what genuinely adds value to your business.",
  },
  {
    icon: Handshake,
    title: "Your Business, Our Commitment",
    body: "We take the complexity out of technology so you can focus on what you do best: running and growing your business. We take care of your technology while you take care of your business.",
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
        <div data-drift className="absolute inset-0">
          <Image
            src="/images/managed-it-team-reviewing-network-on-laptop-wide.jpg"
            alt=""
            fill
            priority
            unoptimized
            className="-scale-x-100 object-cover object-[35%_30%]"
          />
        </div>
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
          Atlantis Utility is a VoIP and IT company based in {address.city}, California.
        </p>
        <ButtonLink href="/contact-us" data-intro className="mt-8 w-full sm:w-auto sm:px-9">
          Get a Free Quote
        </ButtonLink>
      </div>
    </section>
  );
}

/** `icon` stands in for the reviewer until we have a name. The whole card opens Google reviews. */
function ReviewCard({ review: { quote, name }, icon }: { review: Review; icon: Icon }) {
  return (
    <div>
    <figure className="group relative flex h-full flex-col rounded-[1.25rem] border border-line-light bg-card p-7 text-ink focus-within:border-brand-strong transition duration-300 hover:-translate-y-1 hover:border-brand-strong hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <Quotes size={28} weight="fill" aria-hidden="true" className="text-brand-strong/80" />
      <blockquote className="mt-4 flex-1 text-body text-ink/85">“{quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <ReviewerAvatar name={name} icon={icon} />
        <span>
          <span className="block font-display text-body-sm font-bold">{name ?? "Atlantis customer"}</span>
          <a
            href={business.reviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-small text-brand-strong underline-offset-4 after:absolute after:inset-0 after:rounded-[1.25rem] hover:underline"
          >
            See our Google reviews
            <ArrowUpRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </span>
      </figcaption>
    </figure>
    </div>
  );
}

const story = [
  "Our story began in 1984, when Affordable Telephone Systems started helping businesses stay connected. Atlantis Utility carried that legacy forward, bringing together decades of telecommunications experience, a strong IT foundation, and a passion for helping businesses succeed.",
  "A lot has changed since those early days. We’ve seen business communications evolve from traditional copper lines and phone closets to VoIP, cloud technology, and artificial intelligence. We’ve grown and adapted along the way, never losing sight of what matters most—the people who use these technologies every day.",
  "We believe technology should make life easier, not more complicated. It should be practical, easy to use, and fit naturally into the way your business operates.",
  "That’s why we take the time to listen, understand your challenges, and learn what matters to you. We explain your options in plain language and help you find solutions that make sense for your business.",
  "At the heart of Atlantis Utility is a culture of honesty, fairness, flexibility, and genuine respect for people. We value relationships, recognize human contributions, and believe that doing the right thing is more important than making a profit.",
  "For us, success isn’t just about delivering great technology. It’s about earning your trust, being there when you need us, and growing together.",
];

function OurStory() {
  return (
    <section aria-labelledby="story-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page grid items-start gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <h2 id="story-title" data-reveal="lines" className="text-h2">
            Our Story and <br />
            <span className="font-bold">What We Believe</span>
          </h2>
          <div data-reveal="stagger" className="mt-6 space-y-5 text-body text-ink/80">
            {story.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <p
            data-reveal="fade"
            className="mt-8 border-l-4 border-brand-strong pl-5 font-display text-route-title font-bold text-ink"
          >
            Technology is what we do. <br />
            People are why we do it.
          </p>
        </div>
        <div data-reveal="wipe" className="relative aspect-[6/5] overflow-hidden rounded-[1.25rem] lg:sticky lg:top-28 lg:aspect-[4/5]">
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
      <div data-reveal="fade" className="container-page mt-12 lg:mt-16">
        <ReviewCard review={backgroundReview} icon={Wine} />
      </div>
    </section>
  );
}

function Values() {
  return (
    <section aria-labelledby="values-title" className="bg-canvas py-20 lg:py-28">
      <div className="container-page">
        <p data-reveal="fade" className="font-display text-eyebrow text-brand-strong">
          Our Values
        </p>
        <h2 id="values-title" data-reveal="lines" className="mt-3 text-h2">
          Our customers <span className="font-bold">come first.</span>
        </h2>
        <p data-reveal="fade" className="mt-5 max-w-[44rem] text-body text-ink/80">
          We value our customers over everything, and looking after them is our first priority. That means listening
          before we recommend anything, being honest about what you do and don’t need, and being there when something
          goes wrong.
        </p>
        <div data-reveal="stagger" className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3">
          {valueReviews.map((r) => (
            <ReviewCard key={r.review.quote} {...r} />
          ))}
        </div>
        <ArrowLink href="/reviews">Read all reviews</ArrowLink>
      </div>
    </section>
  );
}

function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="mt-6 inline-flex items-center gap-2 font-display font-bold text-brand-strong underline-offset-4 hover:underline"
    >
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}

function Services() {
  return (
    <section aria-labelledby="services-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <p data-reveal="fade" className="font-display text-eyebrow text-brand-strong">
          What We Do
        </p>
        <h2 id="services-title" data-reveal="lines" className="mt-3 text-h2">
          More than phones. <br />
          <span className="font-bold">We handle your IT.</span>
        </h2>
        <p data-reveal="fade" className="mt-5 max-w-[44rem] text-body text-ink/80">
          Your phones, computers, Wi-Fi and cameras all share one network. We can look after all of it, or just the part
          you need help with.
        </p>
        <ul data-reveal="stagger" className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, body, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full gap-5 rounded-[1.25rem] border border-line-light bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-brand-strong hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:border-brand-strong"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-strong/10 text-brand-strong transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon size={24} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-title font-bold">{title}</h3>
                  <p className="mt-1 text-body-sm text-ink/75">{body}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div data-reveal="stagger" className="mt-5 grid gap-5 lg:grid-cols-2">
          {itReviews.map((r) => (
            <ReviewCard key={r.review.quote} {...r} />
          ))}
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
        <ul data-reveal="stagger" className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {foundation.map(({ icon: Icon, title, body }) => (
            <li key={title} className="group rounded-[1.25rem] bg-card p-7 text-ink">
              <span className="flex size-12 items-center justify-center rounded-full bg-brand-strong/10 text-brand-strong transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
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
          <dl data-reveal="stagger" className="mt-8 divide-y divide-on-dark/15 border-y border-on-dark/15">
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
        <ul data-reveal="stagger" className="mt-8 grid gap-5 md:grid-cols-3">
          {related.map(({ title, body, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-[1.25rem] border border-line-light bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-strong hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:border-brand-strong"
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
      <OurStory />
      <Values />
      <Foundation />
      <Services />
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
        <ArrowLink href="/locations">See our service areas</ArrowLink>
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
