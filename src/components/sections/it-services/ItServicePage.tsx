import { Check, CheckCircle, Desktop, HardDrives, SecurityCamera, WifiHigh } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SecurityChecklist } from "./SecurityChecklist";
import { faqText } from "@/content/faq";
import type { ItServicePage as Page } from "@/content/it-services";
import { absoluteUrl, webPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";
import { site } from "@/lib/site";

export function itServiceMetadata({ path, title, description }: Page): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description, images: [ogImage] },
    twitter: { title, description, images: [ogImage.url] },
  };
}

// One template for the IT service pages: what we handle, the problems it fixes,
// the one section each page has to itself, the "one team" case for phones and
// the network, then questions and the closing banner.
export function ItServicePage({ page }: { page: Page }) {
  const { path, title, description } = page;

  return (
    <PageShell
      schema={[
        webPageSchema("WebPage", path, title, description),
        {
          "@type": "Service",
          name: page.service.name,
          serviceType: page.service.serviceType,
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
            {page.hero.lead} <br className="max-sm:hidden" />
            <span className="font-bold text-balance sm:block">{page.hero.bold}</span>
          </>
        }
        body={page.hero.body}
        primary={{ label: "Talk to Atlantis", href: "/contact-us" }}
        secondary={{ label: "See What We Handle", href: "#it-overview" }}
      />

      <Overview page={page} />
      <Fixes page={page} />
      <FeatureSection feature={page.feature} />
      <OneTeam page={page} />
      <FaqSplit
        id="it-faq-title"
        title={
          <>
            {page.faqTitle.lead} <span className="font-bold">{page.faqTitle.bold}</span>
          </>
        }
        items={page.faqs}
        ctaLabel={page.faqCta}
      />
      <ClosingCta image={page.banner.src} imagePosition={page.banner.position} />
    </PageShell>
  );
}

// The photo stretches to the height of the copy on desktop; the list is the
// work itself, set as plain ruled lines rather than cards.
function Overview({ page }: { page: Page }) {
  const { overview, photo } = page;
  const photoRight = page.photoSide === "right";
  return (
    <section id="it-overview" aria-labelledby="it-overview-title" className="scroll-mt-24 bg-sand py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={`relative aspect-[3/2] overflow-hidden rounded-[0.625rem] lg:aspect-auto ${photoRight ? "lg:order-last" : ""}`}>
          <Image src={photo.src} alt={photo.alt} fill unoptimized sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <SectionHeading id="it-overview-title" eyebrow={overview.eyebrow}>
            {overview.lead} <span className="font-bold">{overview.bold}</span>
          </SectionHeading>
          {overview.body.map((p) => (
            <p key={p} data-reveal="fade" className="mt-4 max-w-[34rem] text-body">
              {p}
            </p>
          ))}
          <ul className="mt-8 border-b border-line">
            {overview.items.map((item) => (
              <li key={item} className="flex gap-3 border-t border-line py-3.5 text-body-snug">
                <Check size={20} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Each problem, what it causes, and what we do about it, as in Number Porting.
function Fixes({ page }: { page: Page }) {
  const { fixes } = page;
  return (
    <section aria-labelledby="it-fixes-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="it-fixes-title" eyebrow={fixes.eyebrow}>
          {fixes.lead} <span className="font-bold">{fixes.bold}</span>
        </SectionHeading>
        <ul className="mt-10 lg:mt-14">
          {fixes.items.map((f) => (
            <li
              key={f.topic}
              className="grid gap-x-10 gap-y-3 border-t border-line py-7 last:border-b lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,5fr)]"
            >
              <h3 className="font-display text-route-title">{f.topic}</h3>
              <p className="text-body-snug text-ink/80">{f.before}</p>
              <p className="flex gap-3 text-body-snug font-medium">
                <CheckCircle size={24} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                {f.after}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Atlantis's case for these services: phones and the network from one team.
// The two panels split on a hairline instead of sitting in separate cards.
function OneTeam({ page }: { page: Page }) {
  const { team } = page;
  return (
    <section aria-labelledby="it-team-title">
      <div className="container-page">
        <div className="grid gap-10 rounded-[1.25rem] bg-night p-7 text-on-dark lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-14">
          <div>
            <h2 id="it-team-title" data-reveal="lines" className="text-h2">
              {team.lead} <span className="font-bold">{team.bold}</span>
            </h2>
            <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body text-on-dark/85">
              {team.body}
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-on-dark/20">
            {team.panels.map((panel) => (
              <div key={panel.title} className="border-t border-on-dark/20 pt-6 sm:border-t-0 sm:px-8 sm:pt-0 sm:first:pl-0 sm:last:pr-0">
                <h3 className="font-display text-route-title font-bold text-amber">{panel.title}</h3>
                <p className="mt-3 text-body-snug text-on-dark/85">{panel.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const placeIcons = { desk: Desktop, wifi: WifiHigh, camera: SecurityCamera, closet: HardDrives };

// The section only this page has. It follows the problems list, so it starts
// without top padding of its own.
function FeatureSection({ feature }: { feature: Page["feature"] }) {
  const heading = (
    <SectionHeading id="it-feature-title" eyebrow={feature.eyebrow}>
      {feature.lead} <span className="font-bold">{feature.bold}</span>
    </SectionHeading>
  );
  const intro = (
    <p data-reveal="fade" className="mt-4 max-w-[34rem] text-body">
      {feature.body}
    </p>
  );

  return (
    <section aria-labelledby="it-feature-title" className="pb-20 lg:pb-28">
      <div className="container-page">
        {feature.kind === "steps" && (
          <>
            {heading}
            {intro}
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
              {feature.items.map((step, i) => (
                <li key={step.title} className="border-t-2 border-brand pt-6 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                  <p aria-hidden="true" className="font-display text-number text-brand">
                    {i + 1}
                  </p>
                  <h3 className="mt-4 font-display text-route-title font-bold">{step.title}</h3>
                  <p className="mt-2 text-body-snug text-ink/80">{step.body}</p>
                </li>
              ))}
            </ol>
          </>
        )}

        {feature.kind === "checklist" && (
          <div className="grid gap-10 rounded-[1.25rem] border border-line bg-card p-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-12">
            <div>
              {heading}
              {intro}
            </div>
            <SecurityChecklist
              items={feature.items}
              allDone={feature.allDone}
              someLeft={feature.someLeft}
              labelledBy="it-feature-title"
            />
          </div>
        )}

        {feature.kind === "places" && (
          <>
            <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
              {heading}
              {intro}
            </div>
            <ul className="mt-10 grid border-t border-line sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
              {feature.items.map(({ icon, place, body }) => {
                const Icon = placeIcons[icon];
                return (
                  <li key={place} className="border-b border-line py-8 sm:px-6 sm:odd:pl-0 lg:border-b-0 lg:border-l lg:px-8 lg:first:border-l-0 lg:first:pl-0 lg:[&:nth-child(3)]:pl-8">
                    <Icon size={32} aria-hidden="true" className="text-brand" />
                    <h3 className="mt-6 font-display text-title font-bold">{place}</h3>
                    <p className="mt-2 text-body-snug text-ink/80">{body}</p>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
