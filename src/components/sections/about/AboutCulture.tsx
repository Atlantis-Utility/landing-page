import { ArrowUpRight, ChatsCircle, HandHeart, Handshake, PhoneCall, Quotes, Star } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { business, site } from "@/lib/site";

// How Atlantis treats its clients: the motto, the promises behind it, and
// what customers say in their own words (unedited Google reviews, no names).

const promises = [
  {
    icon: PhoneCall,
    title: "We pick up",
    body: `During business hours (${business.hoursSummary}) you reach our team in ${business.address.city}. When it’s an emergency, we answer on late nights, weekends and holidays too.`,
  },
  {
    icon: ChatsCircle,
    title: "Plain answers",
    body: "We explain your options in plain language, tell you what you need and what you don’t, and give you a clear quote before any work starts.",
  },
  {
    icon: Handshake,
    title: "One team, no runaround",
    body: "Phones, network and cabling come from the same team, so you aren’t passed between providers when something needs attention.",
  },
  {
    icon: HandHeart,
    title: "Your business, like our own",
    body: "We’re a business too, so we know what downtime costs. The team that sets you up stays with you, and when you’re up and running, so are we.",
  },
];

const voices = [
  "Very reliable company, always easy to get a hold of and very pleasant to deal with.",
  "Quick and easy to help us out. Better than major service providers because you can get help so easily…",
  "Atlantis utility goes above and beyond. If there was an option to give more than five stars they would get.",
];

export function AboutMotto() {
  return (
    <section aria-labelledby="motto-title" className="bg-night py-20 text-on-dark lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-end lg:gap-20">
        <div>
          <p data-reveal="fade" className="font-display text-eyebrow text-amber">
            Our Motto
          </p>
          <h2 id="motto-title" data-reveal="lines" className="mt-3 text-h2">
            Real people, <span className="font-bold">real answers.</span>
          </h2>
        </div>
        <div data-reveal="fade" className="space-y-5 text-body text-on-dark/85">
          <p>
            When your phones or network go down, your business stops. We understand, because we’re a business too.
            Since {site.foundingYear}, when you call Atlantis you talk to someone who knows your setup and can actually
            help.
          </p>
          <p>
            That’s why we don’t stop at 5 PM. If it’s an emergency, we answer on late nights, weekends and even
            holidays, and we stay with you until you’re back up and running.
          </p>
        </div>
      </div>
    </section>
  );
}

export function AboutPromises() {
  return (
    <section aria-labelledby="promises-title" className="bg-canvas py-20 lg:py-32">
      <div className="container-page">
        <p data-reveal="fade" className="font-display text-eyebrow text-brand-strong">
          How We Treat Our Clients
        </p>
        <h2 id="promises-title" data-reveal="lines" className="mt-3 max-w-[44rem] text-h2">
          The way we work, <span className="font-bold">every day.</span>
        </h2>

        <ul data-reveal="fade" className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, body }, i) => (
            <li
              key={title}
              className="group relative flex flex-col rounded-[1.25rem] border border-line bg-card p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)] motion-reduce:transition-none lg:p-8"
            >
              <span className="font-display text-small font-bold text-ink/35">0{i + 1}</span>
              <span className="mt-6 flex size-12 items-center justify-center rounded-full bg-brand-strong/10 text-brand-strong">
                <Icon size={24} weight="duotone" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-card-title font-bold">{title}</h3>
              <p className="mt-3 text-body-sm text-ink/75">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutVoices() {
  return (
    <section aria-labelledby="voices-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-reveal="fade" className="font-display text-eyebrow text-brand-strong">
              In Our Clients’ Words
            </p>
            <h2 id="voices-title" data-reveal="lines" className="mt-3 max-w-[40rem] text-h2">
              What it’s like <span className="font-bold">to work with us.</span>
            </h2>
          </div>
          <Link
            href="/reviews"
            data-reveal="fade"
            className="group inline-flex items-center gap-2 font-display font-bold text-ink hover:text-brand-strong focus-visible:text-brand-strong"
          >
            Read all reviews
            <ArrowUpRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </Link>
        </div>

        <ul data-reveal="fade" className="mt-12 grid gap-5 lg:grid-cols-3">
          {voices.map((quote) => (
            <li key={quote} className="flex flex-col rounded-[1.25rem] bg-card p-7 lg:p-8">
              <Quotes size={32} weight="fill" aria-hidden="true" className="text-brand-strong/80" />
              <blockquote className="mt-4 flex-1 text-body text-ink/85">“{quote}”</blockquote>
              <p className="mt-6 flex gap-0.5 text-amber" aria-label="5 out of 5 stars on Google">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={16} weight="fill" aria-hidden="true" />
                ))}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
