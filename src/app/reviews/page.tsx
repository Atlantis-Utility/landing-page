import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/layout/PageShell";
import { PageHero } from "@/components/sections/PageHero";
import { ReviewCard } from "@/components/sections/ReviewCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { reviews } from "@/content/reviews";
import { webPageSchema } from "@/lib/schema";
import { business } from "@/lib/site";
import { ogImage } from "@/lib/seo";

const path = "/reviews";
const title = "Customer Reviews | Atlantis Business Phone Systems";
const description =
  "Read what businesses say about Atlantis phone systems, setup and support, and share your own experience on Google.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
  // Index the page once each review's star rating is confirmed.
  robots: { index: false, follow: true },
};

export default function ReviewsPage() {
  return (
    <PageShell schema={[webPageSchema("WebPage", path, title, description)]}>
      <PageHero
        title={
          <>
            What our customers say{" "}
            <br className="max-sm:hidden" />
            <span className="font-bold">about working with Atlantis</span>
          </>
        }
        body="Reviews from businesses whose phone systems we’ve set up and support."
        primary={{ label: "Read Our Google Reviews", href: business.reviewsUrl }}
        secondary={{ label: "Submit Review", href: business.reviewsUrl }}
      />

      <section aria-labelledby="all-reviews-title" className="py-20 lg:py-28">
        <div className="container-page">
          <h2 id="all-reviews-title" className="sr-only">
            All reviews
          </h2>
          {/* Columns, so a one-line review doesn't stretch to match a long one beside it. */}
          <ul className="gap-[1.875rem] md:columns-2 lg:columns-3">
            {reviews.map((r, i) => (
              <li key={i} className="mb-[1.875rem] break-inside-avoid rounded-[1.25rem] border border-line px-5 pt-[1.5625rem] pb-8 sm:px-8">
                <ReviewCard review={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="leave-review-title" className="relative isolate overflow-hidden bg-night py-24 text-on-dark lg:py-36">
        <Image
          src="/images/reviews-five-star-rating-on-phone-wide.jpg"
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className="-z-10 object-cover object-[75%_40%]"
        />
        {/* Darkest behind the text on the left; the stars stay bright on the right. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-night/60 to-night/10" />
        <div className="container-page flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="leave-review-title" data-reveal="lines" className="text-h2">
              Worked with Atlantis?{" "}
              <br className="max-sm:hidden" />
              <span className="font-bold">Tell others how it went.</span>
            </h2>
            <p data-reveal="fade" className="mt-4 max-w-[35rem] text-body text-on-dark/85">
              Your review helps other businesses choose a phone system with
              confidence, and tells our team what to keep doing.
            </p>
          </div>
          <ButtonLink href={business.reviewsUrl} data-reveal="fade" className="w-full shrink-0 sm:w-auto sm:px-9">
            Write a Google Review
          </ButtonLink>
        </div>
      </section>
    </PageShell>
  );
}
