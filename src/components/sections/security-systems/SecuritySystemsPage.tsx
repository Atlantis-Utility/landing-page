import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PageHero } from "@/components/sections/PageHero";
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
        media={
          <div className="relative aspect-[3/2] overflow-hidden rounded-[0.625rem]">
            <Image
              src={page.photo.src}
              alt={page.photo.alt}
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      />

      <Zones />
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
      <ClosingCta image={null} />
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
