import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { AboutLeader, ceo } from "@/components/sections/about/AboutLeader";
import { AboutServices } from "@/components/sections/about/AboutServices";
import { AboutIntro } from "@/components/sections/about/AboutIntro";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHero } from "@/components/sections/PageHero";
import { absoluteUrl, webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { ogImage } from "@/lib/seo";

const path = "/about-us";
const title = "About Atlantis | Serving Businesses Since 1984";
const description =
  "Meet Atlantis Utility, a business phone team with roots going back to 1984, led by CEO Baljinder Singh: VoIP, cloud phone systems and the network behind them.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

const schema = [
  webPageSchema("AboutPage", path, title, description),
  {
    "@type": "Person",
    "@id": `${absoluteUrl(path)}#ceo`,
    name: ceo.name,
    jobTitle: ceo.role,
    image: absoluteUrl(ceo.photo),
    worksFor: { "@id": `${site.url}/#organization` },
  },
];

export default function AboutPage() {
  return (
    <PageShell schema={schema}>
      <PageHero
        title={
          <>
            A business phone team <span className="font-bold">since {site.foundingYear}.</span>
          </>
        }
        body="From the desk phones of 1984 to today’s VoIP and cloud systems, Atlantis Utility keeps businesses connected, with the network behind their phones covered too."
        primary={{ label: "Talk to Our Team", href: "/contact-us" }}
        secondary={{ label: "Read Our Reviews", href: "/reviews" }}
      />
      <AboutIntro />
      <AboutLeader />
      <AboutServices />
      <ClosingCta image="/images/about-cafe-owner-answering-business-call.jpg" imageAlt="Café owner answering a business call at the counter" imagePosition="object-[55%_30%]" />
    </PageShell>
  );
}
