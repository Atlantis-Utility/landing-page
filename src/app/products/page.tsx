import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PageHero } from "@/components/sections/PageHero";
import { ProductGrid } from "@/components/sections/products/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { catalogFaqs } from "@/content/catalog";
import { faqText } from "@/content/faq";
import { type Product, productName, productPath, products } from "@/content/products";
import { absoluteUrl, webPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";

const path = "/products";
const title = "Business Phones: Grandstream and Yealink | Atlantis";
const description =
  "Grandstream and Yealink desk and cordless phones, configured to your specifications and shipped ready to plug in. Compare features and specs for each phone.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

const isCordless = (p: Product) => p.series.startsWith("DECT");
const isAdapter = (p: Product) => p.kind === "Analog Telephone Adapter";

const groups = [
  {
    id: "grandstream",
    title: "Grandstream desk phones",
    body: "Grandstream GRP and GXP series IP desk phones, from basic models to phones for the front desk.",
    items: products.filter((p) => p.brand === "Grandstream" && !isAdapter(p)),
  },
  {
    id: "yealink",
    title: "Yealink desk phones",
    body: "Yealink T5 series IP desk phones with color screens and HD audio.",
    items: products.filter((p) => p.brand === "Yealink" && !isCordless(p)),
  },
  {
    id: "cordless",
    title: "Yealink cordless phones",
    body: "DECT cordless handsets, base stations and multi-cell systems for moving around the office.",
    items: products.filter(isCordless),
  },
  {
    id: "adapters",
    title: "Grandstream analog adapters",
    body: "Analog telephone adapters that keep analog phones, fax machines and other equipment working over the internet.",
    items: products.filter(isAdapter),
  },
];

export default function ProductsPage() {
  return (
    <PageShell
      schema={[
        webPageSchema("CollectionPage", path, title, description),
        {
          "@type": "ItemList",
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: productName(p),
            url: absoluteUrl(productPath(p)),
          })),
        },
        {
          "@type": "FAQPage",
          mainEntity: catalogFaqs.map((f) => ({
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
            Business Phones,{" "}
            <br className="max-sm:hidden" />
            <span className="font-bold">Configured and Ready to Plug In</span>
          </>
        }
        body="Desk and cordless phones from Grandstream and Yealink. We set up each one for your business and ship it ready to use."
        primary={{ label: "Ask Which Phone Fits", href: "/contact-us" }}
        secondary={{ label: "See Plans and Pricing", href: "/pricing" }}
      />

      <section id="all-phones" aria-labelledby="all-phones-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading id="all-phones-title" eyebrow="All Phones">
              Find the right phone <span className="font-bold">for your team.</span>
            </SectionHeading>
            <p data-reveal="fade" className="text-body-sm text-ink/80">
              {products.length} products
            </p>
          </div>
          {/* One group per brand and type; other pages link straight to each one. */}
          <nav aria-label="Phone types" className="mt-8">
            <ul className="flex flex-wrap gap-3">
              {groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-small font-bold transition-colors hover:border-brand-strong hover:text-brand-strong focus-visible:border-brand-strong focus-visible:text-brand-strong"
                  >
                    {g.title} <span className="ml-2 font-normal text-ink/70">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-6 max-w-[40rem] text-body-sm text-ink/80">
            Not sure whether someone needs a desk phone, a cordless phone or just the app? Our{" "}
            <Link href="/blog/voip-phone" className="font-bold text-brand-strong underline underline-offset-4 hover:no-underline">
              guide to VoIP phones
            </Link>{" "}
            walks through which kind fits each person.
          </p>
          {groups.map((g) => (
            <div key={g.id} id={g.id} className="mt-14 scroll-mt-28 lg:mt-20">
              <h3 id={`${g.id}-title`} className="font-display text-title-lg font-bold">
                {g.title}
              </h3>
              <p className="mt-2 max-w-[40rem] text-body-sm text-ink/80">{g.body}</p>
              <div className="mt-6 lg:mt-8">
                <ProductGrid products={g.items} headingLevel="h4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqSplit
        id="catalog-faq-title"
        title={
          <>
            Questions about <span className="font-bold">our phones.</span>
          </>
        }
        items={catalogFaqs}
      />
      <ClosingCta image={null} />
    </PageShell>
  );
}
