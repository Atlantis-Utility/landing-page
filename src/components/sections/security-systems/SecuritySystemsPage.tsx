import { CheckCircle } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqText } from "@/content/faq";
import { absoluteUrl, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { securitySystems as page } from "./content";

// Security Camera Systems. Laid out around the question people start with,
// "what do I need to see?", then how the cameras fit the network Atlantis
// already looks after. Claims stay general: no brands, storage lengths or
// monitoring, because none are confirmed.
export function SecuritySystemsPage() {
  const { path, title, description } = page;

  return (
    <PageShell
      schema={[
        webPageSchema("WebPage", path, title, description),
        {
          "@type": "Service",
          name: "Security Camera Systems",
          serviceType: "Business security camera systems",
          description,
          url: absoluteUrl(path),
          provider: { "@id": `${site.url}/#organization` },
        },
        {
          "@type": "FAQPage",
          mainEntity: page.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: faqText(f) },
          })),
        },
      ]}
    >
      <PageHero
        title={
          <>
            Security Camera Systems <br className="max-sm:hidden" />
            <span className="font-bold text-balance sm:block">For the Places That Matter</span>
          </>
        }
        body={page.heroBody}
        primary={{ label: "Plan Your Cameras", href: "/contact-us" }}
        secondary={{ label: "See Where Cameras Go", href: "#cameras-where" }}
      />

      <Zones />
      <Cameras />
      <Choosing />
      <HowItConnects />

      <FaqSplit
        id="cameras-faq-title"
        title={
          <>
            Security camera <span className="font-bold">questions, answered.</span>
          </>
        }
        items={page.faqs}
        ctaLabel="Talk to Us About Cameras"
      />
      <ClosingCta subline="Tell us what you need and we’ll put together a quote." image={null} />
    </PageShell>
  );
}

// Each place a camera goes, set large, with the question it answers.
function Zones() {
  return (
    <section id="cameras-where" aria-labelledby="cameras-where-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading id="cameras-where-title" eyebrow="Where Cameras Go">
            Cameras placed for <span className="font-bold">what you need to see.</span>
          </SectionHeading>
          <p data-reveal="fade" className="max-w-[34rem] text-body">
            Start with the questions you want answered after something happens. We plan where each camera goes from
            there.
          </p>
        </div>
        <ul className="mt-10 lg:mt-14">
          {page.zones.map((z) => (
            <li
              key={z.place}
              className="grid gap-2 border-t border-line py-6 last:border-b lg:grid-cols-2 lg:items-baseline lg:gap-16 lg:py-8"
            >
              <h3 className="font-display text-title-lg">{z.place}</h3>
              <p className="text-body text-ink/80">{z.answers}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// The camera types, set out like the phone catalog: photo, what it is, where
// it fits, and a way to ask about it.
function Cameras() {
  return (
    <section id="cameras-types" aria-labelledby="cameras-types-title" className="scroll-mt-24 bg-sand py-20 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="cameras-types-title" eyebrow="Security Cameras">
            The right camera <span className="font-bold">for each view.</span>
          </SectionHeading>
          <p data-reveal="fade" className="text-body-sm text-ink/80">
            {page.cameras.length} camera types
          </p>
        </div>
        <nav aria-label="Camera types" className="mt-8">
          <ul className="flex flex-wrap gap-3">
            {page.cameras.map((c) => (
              <li key={c.slug}>
                <a
                  href={`#camera-${c.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-card px-5 text-small font-bold transition-colors hover:border-brand-strong hover:text-brand-strong focus-visible:border-brand-strong focus-visible:text-brand-strong"
                >
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-[1.875rem]">
          {page.cameras.map((c) => (
            <li key={c.slug} id={`camera-${c.slug}`} className="scroll-mt-28">
              <article className="flex h-full flex-col rounded-[1.25rem] border border-line bg-card p-4 transition-colors duration-300 focus-within:border-brand hover:border-brand sm:p-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[0.75rem]">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className={`object-cover ${c.image.position}`}
                  />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-5 pb-1">
                  <p className="text-small font-bold text-subhead">{c.mount}</p>
                  <h3 className="mt-1 font-display text-title-lg font-bold">{c.name}</h3>
                  <p className="mt-2 text-body-sm text-ink/80">{c.body}</p>
                  <p className="mt-5 font-display text-small font-bold">Good for</p>
                  <ul className="mt-2 grid gap-1.5">
                    {c.goodFor.map((g) => (
                      <li key={g} className="flex items-center gap-2 text-small text-ink/80">
                        <CheckCircle size={16} weight="fill" aria-hidden="true" className="shrink-0 text-brand" />
                        {g}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-6">
                    <ButtonLink href="/contact-us" size="sm" variant="outline-brand" aria-label={`Ask about a ${c.name.toLowerCase()}`}>
                      Ask About This Camera
                    </ButtonLink>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[44rem] text-body-sm text-ink/80">
          Cameras record to a video recorder or other storage we set up with them. Which models fit depends on your
          space, so tell us what you need to see and we’ll recommend the cameras for it.
        </p>
      </div>
    </section>
  );
}

// What decides which camera goes where, so the choice makes sense.
function Choosing() {
  return (
    <section aria-labelledby="cameras-choosing-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading id="cameras-choosing-title" eyebrow="Choosing Cameras">
            What decides <span className="font-bold">the camera for each spot.</span>
          </SectionHeading>
          <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body">
            Two cameras can look alike and see very differently. These four things narrow it down.
          </p>
          <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-[0.625rem]">
            <Image
              src={page.photo.src}
              alt={page.photo.alt}
              fill
              unoptimized
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <dl className="grid gap-x-10 sm:grid-cols-2">
          {page.choosing.map((c) => (
            <div key={c.title} className="border-t border-line py-6">
              <dt className="font-display text-route-title font-bold">{c.title}</dt>
              <dd className="mt-2 text-body-snug text-ink/80">{c.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// Cable, network, viewing: the three parts of a camera system, joined by a
// line, because each depends on the one before.
function HowItConnects() {
  return (
    <section aria-labelledby="cameras-network-title">
      <div className="container-page">
        <div className="rounded-[1.25rem] bg-night p-7 text-on-dark lg:p-14">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h2 id="cameras-network-title" data-reveal="lines" className="text-h2">
                Part of the network <span className="font-bold">we already look after.</span>
              </h2>
              <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body text-on-dark/85">
                Cameras run on the same cabling and network as your phones and computers. With one team for all of it,
                they’re planned together from the start.
              </p>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-[0.625rem]">
              <Image
                src={page.cameraPhoto.src}
                alt={page.cameraPhoto.alt}
                fill
                unoptimized
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={`object-cover ${page.cameraPhoto.position}`}
              />
            </div>
          </div>
          <ol className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-0">
            {page.parts.map((part) => (
              <li key={part.title} className="relative border-t border-on-dark/25 pt-6 lg:pr-10">
                <span aria-hidden="true" className="absolute -top-1.5 left-0 size-3 rounded-full bg-amber" />
                <h3 className="font-display text-route-title font-bold text-amber">{part.title}</h3>
                <p className="mt-3 max-w-[22rem] text-body-snug text-on-dark/85">{part.body}</p>
                {part.link && (
                  <Link
                    href={part.link.href}
                    className="mt-4 inline-flex min-h-6 items-center font-display text-label font-bold underline underline-offset-4 transition-colors hover:text-amber focus-visible:text-amber"
                  >
                    {part.link.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
