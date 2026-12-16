import { ArrowRight, ChatsCircle, Check } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ComparePlans } from "@/components/sections/business-phone-systems/ComparePlans";
import { Plans } from "@/components/sections/business-phone-systems/Plans";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { planCatalogSchema, webPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";

const path = "/pricing";
const title = "Business Phone Plans and Pricing | Atlantis Utility";
const description =
  "Compare Atlantis business phone plans from $19.99 per user per month. See what’s included in Basic, Pro, Premium and Enterprise, plus add-ons like the Shared SMS Inbox.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

export default function PricingPage() {
  return (
    <PageShell schema={[webPageSchema("WebPage", path, title, description), planCatalogSchema(path)]}>
      <PageHero
        title={
          <>
            Business Phone <span className="font-bold">Plans</span>
          </>
        }
        body="Pick the plan that fits your team. Every plan includes a business number, mobile app, and phone menu."
        primary={{ label: "Contact Atlantis", href: "/contact-us" }}
        secondary={{ label: "Features", href: "#compare" }}
      />
      <Plans standalone />
      <SharedSmsAddOn />
      <ComparePlans allOpen />
      <Faq />
      <ClosingCta
        eyebrow="Simple Setup. Plug and Play."
        image="/images/pricing-two-colleagues-reviewing-plan-wide.jpg"
        imageAlt="Two colleagues reviewing a phone plan together"
        imagePosition="object-[40%_0%]"
        title={
          <>
            Let’s get your business connected <span className="font-bold">with Atlantis.</span>
          </>
        }
      />
    </PageShell>
  );
}

const smsIncludes = [
  "One shared inbox for your team's customer texts",
  "Scheduled texts, templates and tasks",
  "First 10DLC registration and campaign review included",
];

function SharedSmsAddOn() {
  return (
    <section aria-labelledby="sms-addon-title" className="-mt-8 pb-20 lg:-mt-12 lg:pb-28">
      <div className="container-page">
        <div
          data-reveal="fade"
          className="grid gap-8 overflow-hidden rounded-[1.5rem] border border-line-light bg-card p-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto] lg:items-center lg:gap-12 lg:p-10"
        >
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-small font-bold text-brand-strong">
              <ChatsCircle size={16} weight="fill" aria-hidden="true" />
              Add-on
            </p>
            <h2 id="sms-addon-title" className="mt-4 font-display text-industry-title font-bold">
              Shared SMS Inbox
            </h2>
            <p className="mt-2 text-body text-ink/80">
              Team texting on your business number. Add it to any phone plan, or use it on its own.
            </p>
          </div>

          <ul className="space-y-2.5">
            {smsIncludes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-body-snug">
                <Check size={16} weight="bold" aria-hidden="true" className="mt-[0.3rem] shrink-0 text-brand" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4 lg:items-end lg:text-right">
            <p>
              <span className="font-display text-stat font-bold tabular-nums">$19.99</span>
              <span className="block text-small text-ink/70">per user / month + $10 per campaign + usage</span>
            </p>
            <ButtonLink href="/shared-sms#pricing" variant="primary">
              See Shared SMS Pricing
            </ButtonLink>
            <Link href="/shared-sms" className="inline-flex items-center gap-1.5 text-small font-medium text-brand-strong underline underline-offset-4 hover:no-underline">
              How the shared inbox works
              <ArrowRight size={13} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
