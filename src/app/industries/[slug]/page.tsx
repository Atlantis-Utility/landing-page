import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { CallerRoutes } from "@/components/sections/industry/CallerRoutes";
import { IndustryAudiences } from "@/components/sections/industry/IndustryAudiences";
import { IndustryNote } from "@/components/sections/industry/IndustryNote";
import { IndustryServices } from "@/components/sections/industry/IndustryServices";
import { PhoneProblems } from "@/components/sections/industry/PhoneProblems";
import { PageHero } from "@/components/sections/PageHero";
import { PlanRows } from "@/components/sections/PlanRows";
import { faqText } from "@/content/faq";
import { getIndustryPage, industryPageFaqs, industryPages, industryPath } from "@/content/industry-pages";
import { absoluteUrl, webPageSchema } from "@/lib/schema";
import { shareImages } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industryPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getIndustryPage((await params).slug);
  // src/proxy.ts turns unknown slugs into a real 404 before this runs.
  if (!page) notFound();
  const { title, description } = page;
  const path = industryPath(page);
  const images = shareImages(page.photo);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description, images: images.openGraph },
    twitter: { title, description, images: images.twitter },
  };
}

// One template for every industry, in the order the Healthcare page set:
// what callers ask, the problems and fixes, who it suits, the services behind
// it, an optional plain answer, plans, then questions.
export default async function IndustryPageRoute({ params }: Props) {
  const page = getIndustryPage((await params).slug);
  if (!page) notFound();

  const path = industryPath(page);
  const faqs = industryPageFaqs(page);

  return (
    <PageShell
      schema={[
        webPageSchema("WebPage", path, page.title, page.description),
        {
          "@type": "Service",
          name: page.service.name,
          serviceType: page.service.serviceType,
          description: page.description,
          url: absoluteUrl(path),
          provider: { "@id": `${site.url}/#organization` },
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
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
        secondary={{ label: "See Plans and Pricing", href: "/pricing" }}
        wide
      />
      <CallerRoutes calls={page.calls} photo={page.photo} />
      <PhoneProblems problems={page.problems} />
      <IndustryAudiences audiences={page.audiences} />
      <IndustryServices services={page.services} />
      {page.note && <IndustryNote note={page.note} />}
      <PlanRows
        id="industry-plans-title"
        title={
          <>
            {page.plans.lead} <span className="font-bold">{page.plans.bold}</span>
          </>
        }
        intro={page.plans.intro}
      />
      <FaqSplit
        id="industry-faq-title"
        title={
          <>
            {page.faqTitle.lead} <span className="font-bold">{page.faqTitle.bold}</span>
          </>
        }
        items={faqs}
      />
      <ClosingCta image={page.banner?.src} imageAlt={page.banner?.alt} imagePosition={page.banner?.position} />
    </PageShell>
  );
}
