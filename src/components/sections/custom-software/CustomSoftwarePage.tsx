import { Check } from "@phosphor-icons/react/ssr";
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
import { AutomationApp } from "./AutomationApp";
import { customSoftware as page } from "./content";
import { EverydayJobs } from "./EverydayJobs";

// Custom Software & AI Development. Visitors arrive with a problem, not a
// product, so the page opens with routine jobs being automated, then the kinds
// of things we build and how a build actually runs.
export function CustomSoftwarePage() {
  const { path, title, description } = page;

  return (
    <PageShell
      schema={[
        webPageSchema("WebPage", path, title, description),
        {
          "@type": "Service",
          name: "Custom Software & AI Development",
          serviceType: "Custom software and AI development for businesses",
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
            Custom Software & AI <br className="max-sm:hidden" />
            <span className="font-bold text-balance sm:block">Built Around How You Work</span>
          </>
        }
        body={page.heroBody}
        primary={{ label: "Tell Us What You Need", href: "/contact-us" }}
        secondary={{ label: "See Everyday Examples", href: "#everyday-jobs" }}
        below={<AutomationApp />}
      />

      <EverydayJobs />
      <Builds />
      <Ideas />
      <Process />
      <FromACall />

      <FaqSplit
        id="software-faq-title"
        title={
          <>
            Custom software <span className="font-bold">questions, answered.</span>
          </>
        }
        items={page.faqs}
        ctaLabel="Tell Us What You Need"
      />
      <ClosingCta subline="Tell us which job your team would love to hand off, and we’ll put together a quote." image={page.banner.src} imageAlt={page.banner.alt} imagePosition={page.banner.position} />
    </PageShell>
  );
}

// Four kinds of build, each with the problem it solves and what you end up with.
function Builds() {
  return (
    <section id="software-builds" aria-labelledby="software-builds-title" className="scroll-mt-24 pb-20 lg:pb-28">
      <div className="container-page">
        <SectionHeading id="software-builds-title" eyebrow="What We Build">
          Tools that fit <span className="font-bold">the way your business runs.</span>
        </SectionHeading>
        <ul className="mt-10 grid border-t border-line lg:mt-14 lg:grid-cols-2">
          {page.builds.map((b) => (
            <li
              key={b.title}
              className="flex flex-col border-b border-line py-8 lg:px-10 lg:py-10 lg:odd:border-r lg:odd:pl-0 lg:even:pr-0"
            >
              <h3 className="font-display text-title-lg">{b.title}</h3>
              <p className="mt-3 mb-6 max-w-[32rem] text-body text-ink/80">{b.body}</p>
              <p className="rounded-[0.5rem] bg-sand px-5 py-4 text-body-snug lg:mt-auto">
                <span className="font-display font-bold text-brand-strong">What you get: </span>
                {b.example}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Starting points grouped by the team that would use them. Follows the builds
// grid directly, so it only pads its bottom.
function Ideas() {
  return (
    <section aria-labelledby="software-ideas-title" className="pb-20 lg:pb-28">
      <div className="container-page">
        <div>
          <SectionHeading id="software-ideas-title" eyebrow="Ideas to Start From">
            Not sure what to build? <br />
            <span className="font-bold">Start with what your team repeats.</span>
          </SectionHeading>
          <p data-reveal="fade" className="mt-4 max-w-[44rem] text-body">
            Listen for “I do this every single day.” That’s often the job worth handing off. Here are some places to look.
          </p>
        </div>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {page.ideas.map((g) => (
            <li key={g.team} className="border-t-2 border-brand pt-6 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <h3 className="font-display text-route-title font-bold">{g.team}</h3>
              <ul className="mt-4 grid gap-3">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-3 text-body-snug text-ink/80">
                    <Check size={20} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Share, Build, Test, Go live: the same steps as our AI voice agents. A real
// sequence, so it's numbered, set down a single line.
function Process() {
  return (
    <section id="software-process" aria-labelledby="software-process-title" className="scroll-mt-24 bg-sand py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="software-process-title" eyebrow="How a Build Works">
            Built from <span className="font-bold">what you tell us.</span>
          </SectionHeading>
          <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body">
            You don’t need a spec or a technical team. Show us how the job gets done today, and check our work at every step.
          </p>
          <div className="relative mt-8 hidden aspect-[3/2] overflow-hidden rounded-[0.625rem] lg:block">
            <Image src={page.photo.src} alt={page.photo.alt} fill unoptimized sizes="45vw" className="object-cover" />
          </div>
        </div>
        <ol className="relative">
          {page.steps.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 pb-12 last:pb-0">
              {i < page.steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-12 bottom-0 left-6 w-px bg-line" />
              )}
              <span
                aria-hidden="true"
                className="relative flex size-12 items-center justify-center rounded-full bg-brand-gradient font-display text-route-title font-bold text-on-dark"
              >
                {i + 1}
              </span>
              <div className="pt-2">
                <h3 className="font-display text-title font-bold">{s.title}</h3>
                <p className="mt-2 max-w-[30rem] text-body text-ink/80">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Why the team behind your phones builds this: most of it starts with a call.
function FromACall() {
  return (
    <section aria-labelledby="software-call-title" className="pt-20 lg:pt-28">
      <div className="container-page">
        <div className="grid gap-8 rounded-[1.25rem] bg-night p-7 text-on-dark lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16 lg:p-14">
          <div>
            <h2 id="software-call-title" data-reveal="lines" className="text-h2">
              A lot of it starts <span className="font-bold">with a phone call.</span>
            </h2>
            <p data-reveal="fade" className="mt-4 max-w-[36rem] text-body text-on-dark/85">
              A new lead, a booking, a support request. If the details only live in someone’s head after they hang up, the
              next step depends on them remembering it. We can connect your calls to the rest of your business, so the
              details go where the work happens.
            </p>
          </div>
          <ul className="grid gap-3 font-display text-label font-bold">
            <li>
              <Link
                href="/ai-voice-agents"
                className="inline-flex min-h-6 items-center underline underline-offset-4 transition-colors hover:text-amber focus-visible:text-amber"
              >
                See our AI voice agents
              </Link>
            </li>
            <li>
              <Link
                href="/integrations"
                className="inline-flex min-h-6 items-center underline underline-offset-4 transition-colors hover:text-amber focus-visible:text-amber"
              >
                See phone system integrations
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
