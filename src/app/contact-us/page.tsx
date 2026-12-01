import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ReviewRotator } from "@/components/sections/contact/ReviewRotator";
import { ContactForm } from "@/components/sections/ContactForm";
import { reviews } from "@/content/reviews";
import { webPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";

const path = "/contact-us";
const title = "Contact Atlantis | Business Phone Systems";
const description =
  "Call, email or send a message to Atlantis about a new business phone system, copper line replacement or support. Based in Ventura, CA.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

// Reviews shown beside the form, picked by their opening words so the text
// always comes straight from src/content/reviews.ts.
const picks = [
  "Atlantis offers sophisticated",
  "Great customer service from Atlantis",
  "The folks at Atlantis",
  "The service is very dependable",
];
const heroReviews = picks.flatMap((start) => reviews.filter((r) => r.quote.startsWith(start)));

// Layout from the client's staging contact page: the welcome and a review on
// the left, the form on a white card on the right, on the soft sand ground used by the SIP Trunking adapters section.
export default function ContactPage() {
  return (
    <PageShell solidHeader schema={[webPageSchema("ContactPage", path, title, description)]}>
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-soft-glow text-ink">
        <div className="container-page relative grid items-start gap-12 pt-36 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14 lg:pt-44 lg:pb-24">
          <div className="lg:pt-4">
            <h1 id="hero-title" data-intro="lines" className="text-h2">
              Contact Atlantis Utility.{" "}
              <span className="font-bold">Let’s talk about your business phone needs.</span>
            </h1>
            <p data-intro className="mt-6 max-w-[35rem] text-body text-ink/80">
              Contact the Atlantis team for help with your business phone system. Whether you’re exploring an
              upgrade, have a question about your service or need support with your current setup, we’re here to
              discuss your needs and available options.
            </p>
            <div data-intro className="mt-10 max-w-[35rem] border-t border-line-strong/30 pt-8">
              <h2 className="sr-only">What our customers say</h2>
              <ReviewRotator reviews={heroReviews} />
            </div>
          </div>

          <div id="contact-form" className="scroll-mt-28 rounded-[1.25rem] border border-line bg-card p-6 text-ink sm:p-8">
            <h2 className="font-display text-title-lg font-bold">Get in touch with Atlantis Team.</h2>
            <p className="mt-2 text-body-sm text-ink/80">
              Have a question or want to discuss something with us? Fill out the form below and let us know the best
              way to reach you.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
