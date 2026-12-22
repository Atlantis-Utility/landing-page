import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { AboutMotto, AboutPromises, AboutVoices } from "@/components/sections/about/AboutCulture";
import { AboutIntro } from "@/components/sections/about/AboutIntro";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { PageHero } from "@/components/sections/PageHero";
import { webPageSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { ogImage } from "@/lib/seo";

const path = "/about-us";
const title = "About Atlantis | Real People, Real Answers Since 1984";
const description =
  "Atlantis Utility has kept businesses connected since 1984. Meet the culture behind it: we pick up, explain things plainly, answer emergencies after hours and treat your business like our own.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

const schema = [webPageSchema("AboutPage", path, title, description)];

export default function AboutPage() {
  return (
    <PageShell schema={schema}>
      <PageHero
        title={
          <>
            Serving businesses <span className="font-bold">since {site.foundingYear}.</span>
          </>
        }
        body="For four decades we’ve kept businesses connected. Here’s the culture behind it: how we work, how we treat our clients and what you can count on from our team."
        primary={{ label: "Talk to Our Team", href: "/contact-us" }}
        secondary={{ label: "Read Our Reviews", href: "/reviews" }}
      />
      <AboutMotto />
      <AboutPromises />
      <AboutIntro />
      <AboutVoices />
      <ClosingCta image="/images/about-cafe-owner-answering-business-call.jpg" imageAlt="Café owner answering a business call at the counter" imagePosition="object-[55%_30%]" />
    </PageShell>
  );
}
