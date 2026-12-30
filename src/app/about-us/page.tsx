import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { AboutPageSections } from "@/components/sections/about/AboutPage";
import { webPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";

const path = "/about-us";
const title = "About Atlantis | Real People, Real Answers Since 1984";
const description =
  "Atlantis Utility has kept businesses connected since 1984. Meet the Ventura VoIP and IT company behind your phones and network: who we are, how we work and where we serve.";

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
      <AboutPageSections />
    </PageShell>
  );
}
