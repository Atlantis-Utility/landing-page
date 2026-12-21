import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { faqText } from "@/content/faq";
import type { ItServiceBase, SplitHeading } from "@/content/it-services";
import { absoluteUrl, webPageSchema } from "@/lib/schema";
import { shareImages } from "@/lib/seo";
import { site } from "@/lib/site";

export function itServiceMetadata({ path, title, description, photo }: ItServiceBase): Metadata {
  const images = shareImages(photo);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description, images: images.openGraph },
    twitter: { title, description, images: images.twitter },
  };
}

/** A split heading: light lead, bold finish. */
export function Split({ h }: { h: SplitHeading }) {
  return (
    <>
      {h.lead} <span className="font-bold">{h.bold}</span>
    </>
  );
}

// What every IT service page shares: the JSON-LD, the questions and the
// closing banner. Each page brings its own hero and sections as children.
export function ItServiceShell({
  page,
  children,
  faqFlushTop = false,
}: {
  page: ItServiceBase;
  children: ReactNode;
  faqFlushTop?: boolean;
}) {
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
      {children}
      <FaqSplit
        id="it-faq-title"
        title={<Split h={page.faqTitle} />}
        items={page.faqs}
        ctaLabel={page.faqCta}
        flushTop={faqFlushTop}
      />
      <ClosingCta subline="Tell us what you need and we’ll put together a quote." image={page.banner.src} imageAlt={page.banner.alt} imagePosition={page.banner.position} />
    </PageShell>
  );
}

/** The dark band each page uses for its "one team" case, with two panels. */
export function TeamCard({
  id,
  team,
  footer,
}: {
  id: string;
  team: SplitHeading & { body: string; panels: { title: string; body: string }[] };
  footer?: ReactNode;
}) {
  return (
    <div className="rounded-[1.25rem] bg-night p-7 text-on-dark lg:p-14">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id={id} data-reveal="lines" className="text-h2">
            <Split h={team} />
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
      {footer}
    </div>
  );
}
