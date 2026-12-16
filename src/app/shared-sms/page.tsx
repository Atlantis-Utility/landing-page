import {
  AddressBook,
  ArrowRight,
  Hash,
  CalendarBlank,
  ChatsCircle,
  CheckCircle,
  CheckSquare,
  ClockCountdown,
  EyeSlash,
  Gauge,
  HandPalm,
  Info,
  Image as PhotoIcon,
  MagnifyingGlass,
  Microphone,
  NotePencil,
  Printer,
  Lock,
  Tag,
  UsersThree,
  Voicemail,
  WhatsappLogo,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PageHero } from "@/components/sections/PageHero";
import { AppPreview } from "@/components/sections/shared-sms/AppPreview";
import { IndustryPicker } from "@/components/sections/shared-sms/IndustryPicker";
import { Overview } from "@/components/sections/shared-sms/Overview";
import { Photo } from "@/components/sections/shared-sms/AppPreview";
import { BrandLogo, LogoImage } from "@/components/sections/shared-sms/BrandLogos";
import { RunHistory } from "@/components/sections/shared-sms/SharedSmsVisuals";
import { TaskBoard } from "@/components/sections/shared-sms/TaskBoard";
import { TemplateTabs } from "@/components/sections/shared-sms/TemplateTabs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqText } from "@/content/faq";
import {
  alsoInPortal,
  inboxGroups,
  integrationsEarly,
  integrationsNow,
  integrationsSoon,
  repeatOptions,
  safeguards,
  feeRows,
  planIncludes,
  planPrice,
  pricingNotes,
  sampleBill,
  sharedSmsFaqs,
  taskPoints,
} from "@/content/shared-sms";
import { absoluteUrl, webPageSchema } from "@/lib/schema";
import { ogImage } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/shared-sms";
const title = "Shared SMS Inbox and Text Automation for Teams | Atlantis";
const description =
  "A shared SMS inbox for your team from $19.99 per user per month, with notes, tasks and tags, scheduled texts, 40+ templates, a task board and integrations.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { url: path, title, description, images: [ogImage] },
  twitter: { title, description, images: [ogImage.url] },
};

const inboxIcons = [
  [ChatsCircle, PhotoIcon, UsersThree, Hash],
  [Tag, MagnifyingGlass, AddressBook, EyeSlash],
  [NotePencil, CheckSquare, CalendarBlank, Microphone],
];
// Two replies from different teammates, as the customer and the team see them.
const teamReplies = [
  { by: "Sam", who: "sam" as const, time: "9:14 AM", text: "Yes, your installation is confirmed for Thursday at 9:00 AM." },
  { by: "Jordan", who: "jordan" as const, time: "9:20 AM", text: "I’ll be your technician and will bring a spare handset." },
];
const relatedLinks = [
  { label: "Business SMS", href: "/business-sms" },
  { label: "Number porting", href: "/number-porting" },
  { label: "Phone plans", href: "/pricing" },
  { label: "Phone systems", href: "/business-phone-systems" },
  { label: "Integrations", href: "/integrations" },
  { label: "VoIP numbers guide", href: "/blog/voip-number" },
];

const safeguardIcons = [HandPalm, Gauge, ClockCountdown];
const portalIcons = [Voicemail, Printer];

function Badge({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-bold whitespace-nowrap ${
        dark ? "bg-amber/20 text-amber" : "bg-amber/15 text-subhead"
      }`}
    >
      {children}
    </span>
  );
}

export default function SharedSmsPage() {
  return (
    <PageShell
      schema={[
        webPageSchema("WebPage", path, title, description),
        {
          "@type": "Service",
          name: "Shared SMS inbox",
          serviceType: "Shared business text messaging and text automation",
          description,
          url: absoluteUrl(path),
          provider: { "@id": `${site.url}/#organization` },
          offers: {
            "@type": "Offer",
            price: "19.99",
            priceCurrency: "USD",
            description: "Per user per month, plus $10 per campaign per month and SMS/MMS usage.",
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: sharedSmsFaqs.map((f) => ({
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
            Every Customer Text,{" "}
            <br className="max-sm:hidden" />
            <span className="font-bold">One Shared Inbox</span>
          </>
        }
        body="One inbox for your team’s customer texts. Customers hear from your company, you see who replied, and workflows handle the routine messages."
        primary={{ label: "Get a Shared Inbox", href: "/contact-us" }}
        secondary={{ label: "See Pricing", href: "#pricing" }}
        below={<AppPreview />}
      />

      <Overview />

      {/* The shared inbox: three columns of what the team can do together. */}
      <section id="inbox" aria-labelledby="inbox-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <SectionHeading id="inbox-title" eyebrow="Shared Texting">
              One shared inbox <span className="font-bold">for your entire team.</span>
            </SectionHeading>
            <p data-reveal="fade" className="max-w-[30rem] text-body text-ink/80">
              Shared team texting on your business number, with full visibility on every conversation.
            </p>
          </div>

          <div data-reveal="fade" className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line lg:mt-16 lg:grid-cols-3">
            {inboxGroups.map((group, g) => (
              <div key={group.title} className="bg-paper p-6 lg:p-8">
                <p className="font-display text-eyebrow text-subhead">{group.title}</p>
                <ul className="mt-6 grid gap-6">
                  {group.items.map((item, i) => {
                    const Icon = inboxIcons[g][i];
                    return (
                      <li key={item.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
                        <span className="flex size-10 items-center justify-center rounded-full bg-sand text-brand">
                          <Icon size={22} aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-card-title font-bold">{item.title}</h3>
                          <p className="mt-1 text-body-snug text-ink/80">{item.body}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* One voice outside, full accountability inside. */}
          <div data-reveal="fade" className="mt-6 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)]">
            <div className="bg-sand p-6 lg:p-8">
              <p className="font-display text-eyebrow text-subhead">One company voice</p>
              <h3 className="mt-2 font-display text-route-title font-bold">
                Customers hear from your company. Your team knows who replied.
              </h3>
              <ul className="mt-4 grid gap-2 text-body-snug text-ink/80">
                <li className="flex gap-2.5">
                  <CheckCircle size={18} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" /> Sent from your company number
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle size={18} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" /> No staff names shown to customers
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle size={18} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" /> Every reply tracked to a teammate
                </li>
              </ul>
            </div>
            <div className="bg-paper p-6 lg:p-8">
              <p className="flex items-center gap-2 text-small font-bold text-ink/70">
                <ChatsCircle size={18} aria-hidden="true" className="text-brand" /> What the customer sees
              </p>
              <div className="mt-4 rounded-[1.25rem] bg-card p-4 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.5)]">
                <div className="flex items-center gap-2.5 border-b border-line-light pb-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-night">
                    <Image src="/images/atlantis-logo.svg" alt="" width={98} height={60} unoptimized className="h-auto w-[78%]" />
                  </span>
                  <span>
                    <span className="block text-small font-bold">Atlantis Utility</span>
                    <span className="block text-xs text-ink/60">(805) 555-0100</span>
                  </span>
                </div>
                {teamReplies.map((m) => (
                  <p key={m.by} className="mt-3 max-w-[95%] rounded-[1rem] rounded-bl-sm bg-sand px-3 py-2 text-small">
                    {m.text}
                  </p>
                ))}
                <p className="mt-3 text-xs text-ink/55">No staff names, just your company.</p>
              </div>
            </div>
            <div className="bg-paper p-6 lg:p-8">
              <p className="flex items-center gap-2 text-small font-bold text-ink/70">
                <EyeSlash size={18} aria-hidden="true" className="text-brand" /> What your team sees
              </p>
              <div className="mt-4 rounded-[1.25rem] bg-card p-4 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.5)]">
                <div className="flex items-center gap-2.5 border-b border-line-light pb-3">
                  <Photo who="maria" size="md" />
                  <span>
                    <span className="block text-small font-bold">Maria Lopez</span>
                    <span className="block text-xs text-ink/60">Main line · (805) 555-0187</span>
                  </span>
                </div>
                {teamReplies.map((m) => (
                  <div key={m.by} className="mt-3 flex items-end justify-end gap-2">
                    <div className="max-w-[85%] text-right">
                      <p className="rounded-[1rem] rounded-br-sm bg-brand px-3 py-2 text-left text-small text-on-dark">{m.text}</p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-ink/65">
                        <Lock size={11} aria-hidden="true" /> Sent by {m.by} · {m.time}
                      </p>
                    </div>
                    <Photo who={m.who} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div data-reveal="fade" className="mt-6 flex flex-col gap-4 rounded-[1.5rem] bg-night p-6 text-on-dark sm:flex-row sm:items-center lg:p-8">
            <WhatsappLogo size={40} aria-hidden="true" className="shrink-0 text-amber" />
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-3 font-display text-title font-bold">
                WhatsApp in the same inbox <Badge dark>Early access</Badge>
              </p>
              <p className="mt-1 text-body-snug text-on-dark/80">
                WhatsApp chats beside your texts, with read ticks and approved templates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflows: how often texts repeat, the sending history and the safety rails. */}
      <section id="workflows" aria-labelledby="workflows-title" className="scroll-mt-24 bg-sand py-20 lg:py-28">
        <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading id="workflows-title" eyebrow="Workflows">
              Scheduled texts, <span className="font-bold">sent automatically.</span>
            </SectionHeading>
            <p data-reveal="fade" className="mt-4 max-w-[34rem] text-body text-ink/80">
              Automated SMS on a schedule, to one customer or a whole list. Pacific time, optional end date.
            </p>
            <ul aria-label="How often a scheduled text can repeat" className="mt-8 flex flex-wrap gap-2">
              {repeatOptions.map((o) => (
                <li key={o} className="rounded-full border border-line bg-card px-5 py-2.5 font-display text-label font-bold">
                  {o}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[34rem] text-body-snug text-ink/80">
              Every send logged: sent or not, with the reason.
            </p>
          </div>
          <div data-reveal="fade">
            <RunHistory />
          </div>
        </div>

        <div className="container-page mt-14 lg:mt-20">
          <ul data-reveal="stagger" className="grid gap-x-10 sm:grid-cols-3">
            {safeguards.map((s, i) => {
              const Icon = safeguardIcons[i];
              return (
                <li key={s.title} className="border-t-2 border-brand py-6">
                  <Icon size={28} aria-hidden="true" className="text-brand" />
                  <h3 className="mt-3 font-display text-title-sm font-bold">{s.title}</h3>
                  <p className="mt-2 text-body-snug text-ink/80">{s.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Templates: the library by group, with a sample message. */}
      <section id="templates" aria-labelledby="templates-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <SectionHeading id="templates-title" eyebrow="Over 40 Ready-Made Templates">
              Ready-made templates <span className="font-bold">for routine messages.</span>
            </SectionHeading>
            <p data-reveal="fade" className="max-w-[30rem] text-body text-ink/80">
              40+ business SMS templates, ready to send or schedule.
            </p>
          </div>
          <div className="mt-12 lg:mt-16">
            <div data-reveal="fade">
              <TemplateTabs />
            </div>
          </div>
        </div>
      </section>

      {/* How teams use it: industry cards, each with a sample text. */}
      <section aria-labelledby="uses-title" className="pb-20 lg:pb-28">
        <div className="container-page">
          <SectionHeading id="uses-title" eyebrow="How Teams Use It">
            Built for teams <span className="font-bold">that work by text.</span>
          </SectionHeading>
        </div>
        <div data-reveal="fade" className="mt-10 lg:mt-14">
          <IndustryPicker />
        </div>
      </section>

      {/* Tasks: follow-ups from conversations on a board, on a dark band. */}
      <section id="tasks" aria-labelledby="tasks-title" className="relative isolate scroll-mt-24 overflow-hidden bg-night py-20 text-on-dark lg:py-28">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <p data-reveal="fade" className="font-display text-eyebrow text-amber">
                Tasks
              </p>
              <h2 id="tasks-title" data-reveal="lines" className="text-h2">
                Every follow-up <span className="font-bold">assigned and tracked.</span>
              </h2>
            </div>
            <ul data-reveal="stagger" className="grid gap-x-8 gap-y-6 self-end sm:grid-cols-2">
              {taskPoints.map((t) => (
                <li key={t.title} className="border-t border-on-dark/20 pt-4">
                  <h3 className="font-display text-card-title font-bold">{t.title}</h3>
                  <p className="mt-1 text-body-snug text-on-dark/75">{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-12 lg:mt-16">
            <div data-reveal="fade">
              <TaskBoard />
            </div>
          </div>
        </div>
      </section>

      {/* Integrations: available now, early access and coming soon. */}
      <section id="integrations" aria-labelledby="integrations-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <SectionHeading id="integrations-title" eyebrow="Integrations">
              Connect the tools <span className="font-bold">your business already uses.</span>
            </SectionHeading>
            <p data-reveal="fade" className="max-w-[30rem] text-body text-ink/80">
              Sync contacts, calendars and lists. Trigger your other tools.{" "}
              <Link href="/integrations" className="font-medium text-brand-strong underline underline-offset-4 hover:no-underline">
                See all integrations
              </Link>
            </p>
          </div>

          <ul data-reveal="stagger" className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {integrationsNow.map((x) => (
              <li key={x.name} className="rounded-[1.25rem] border border-line-light bg-card p-6 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:hover:translate-y-0 hover:shadow-[0_24px_40px_-28px_rgb(0_0_0/0.35)]">
                <div className="flex items-center gap-3">
                  <BrandLogo brand={x.brand} />
                  <h3 className="font-display text-title-sm font-bold">{x.name}</h3>
                  <span className="ml-auto shrink-0 rounded-full bg-status-free/12 px-2.5 py-0.5 text-xs font-bold whitespace-nowrap text-status-free">Available</span>
                </div>
                <p className="mt-2 text-body-snug text-ink/80">{x.body}</p>
              </li>
            ))}
            {integrationsEarly.map((x) => (
              <li key={x.name} className="rounded-[1.25rem] border border-dashed border-line-dashed bg-paper p-6">
                <div className="flex items-center gap-3">
                  <BrandLogo brand={x.brand} />
                  <h3 className="font-display text-title-sm font-bold">{x.name}</h3>
                  <span className="ml-auto shrink-0">
                    <Badge>Early access</Badge>
                  </span>
                </div>
                <p className="mt-2 text-body-snug text-ink/80">{x.body}</p>
              </li>
            ))}
          </ul>

          <div data-reveal="fade" className="mt-6 rounded-[1.5rem] bg-sand p-6 lg:p-8">
            <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-display text-title font-bold">Coming soon</p>
                <p className="mt-1 text-body-snug text-ink/75">Available today through webhooks with Zapier, Make and n8n.</p>
              </div>
              <ul aria-label="Automation platforms that connect today" className="flex gap-2">
                {["zapier", "make", "n8n"].map((b) => (
                  <li key={b}>
                    <LogoImage src={`/images/shared-sms/logos/${b}.png`} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[minmax(0,4.3fr)_minmax(0,2fr)]">
              {integrationsSoon.map((g) => (
                <div key={g.group}>
                  <p className="font-display text-label font-bold text-subhead">{g.group}</p>
                  <ul className={`mt-3 grid gap-2.5 sm:grid-cols-2 ${g.items.length > 4 ? "xl:grid-cols-4 lg:grid-cols-2" : "lg:grid-cols-1 xl:grid-cols-2"}`}>
                    {g.items.map((x) => (
                      <li key={x.name} className="flex min-h-[4.25rem] items-center gap-3 rounded-[1rem] border border-line-light bg-card px-3 py-2.5">
                        {x.brand ? <BrandLogo brand={x.brand} size="sm" /> : <LogoImage src={x.logo!} size="sm" />}
                        <span className="text-small font-bold text-ink/85">{x.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing: per user, per campaign, plus usage. */}
      <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 pb-20 lg:pb-28">
        <div className="container-page">
          <SectionHeading id="pricing-title" eyebrow="Shared SMS Pricing">
            Per-user pricing <span className="font-bold">for team texting.</span>
          </SectionHeading>

          <div data-reveal="stagger" className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            {/* The plan */}
            <div className="flex flex-col rounded-[1.5rem] bg-night p-7 text-on-dark lg:p-10">
              <p className="font-display text-eyebrow text-amber">Shared SMS Inbox</p>
              <p className="mt-4 flex items-end gap-2">
                <span className="font-display text-stat font-bold">{planPrice.value}</span>
                <span className="pb-2 text-body-sm text-on-dark/70">{planPrice.unit}</span>
              </p>
              <p className="mt-1 text-small text-on-dark/60">+ $10 per campaign / month + SMS and MMS usage</p>
              <ul className="mt-8 grid gap-3 border-t border-on-dark/15 pt-8">
                {planIncludes.map((x) => (
                  <li key={x} className="flex items-center gap-3 text-body-snug">
                    <CheckCircle size={20} weight="fill" aria-hidden="true" className="shrink-0 text-amber" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-10">
                <ButtonLink href="/contact-us" className="w-full">
                  Get Started With Shared SMS
                </ButtonLink>
              </div>
            </div>

            {/* Usage, fees and a sample bill */}
            <div className="grid gap-5 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="rounded-[1.5rem] border border-line-light bg-card p-6 lg:p-7">
                <h3 className="font-display text-title-sm font-bold">Usage and fees</h3>
                <table className="mt-3 w-full text-left">
                  <tbody>
                    {feeRows.map((r) => (
                      <tr key={r.item} className="border-b border-line-light last:border-b-0">
                        <th scope="row" className="py-3 pr-4 font-normal">
                          <span className="block text-body-snug font-bold">{r.item}</span>
                          <span className="block text-small text-ink/60">{r.detail}</span>
                        </th>
                        <td className="py-3 text-right font-display text-body-sm font-bold whitespace-nowrap text-brand-strong">{r.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col gap-5">
                <div className="rounded-[1.5rem] bg-sand p-6 lg:p-7">
                  <h3 className="font-display text-title-sm font-bold">{sampleBill.title}</h3>
                  <dl className="mt-3 grid gap-2 text-body-snug">
                    {sampleBill.lines.map((l) => (
                      <div key={l.item} className="flex justify-between gap-4">
                        <dt className="text-ink/75">{l.item}</dt>
                        <dd className="tabular-nums">{l.amount}</dd>
                      </div>
                    ))}
                    <div className="mt-1 flex items-end justify-between gap-4 border-t border-dashed border-line pt-3">
                      <dt className="font-bold">Total / month</dt>
                      <dd className="font-display text-route-title font-bold text-brand-strong tabular-nums">{sampleBill.total}</dd>
                    </div>
                  </dl>
                  <p className="mt-1 text-xs text-ink/55">{sampleBill.note}</p>
                </div>
                <ul className="grid gap-2.5 px-1">
                  {pricingNotes.map((n) => (
                    <li key={n} className="flex gap-2.5 text-small text-ink/75">
                      <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calls, voicemail and fax: portal features that come with a phone plan. */}
      <section aria-labelledby="portal-title" className="bg-soft-glow py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <SectionHeading id="portal-title" eyebrow="With an Atlantis Phone Plan">
              Texts, calls and fax <span className="font-bold">in one portal.</span>
            </SectionHeading>
            <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body text-ink/80">
              The Shared SMS plan covers texting. Calls, voicemail and fax are added with an Atlantis phone plan.
            </p>
            <ButtonLink href="/pricing" variant="outline-brand" data-reveal="fade" className="mt-8 w-full sm:w-auto sm:px-9">
              See Phone Plans
            </ButtonLink>
          </div>
          <ul data-reveal="stagger" className="grid content-center gap-4">
            {alsoInPortal.map((p, i) => {
              const Icon = portalIcons[i];
              return (
                <li key={p.title} className="flex gap-5 rounded-[1.25rem] border border-line-light bg-card p-6">
                  <Icon size={32} aria-hidden="true" className="shrink-0 text-brand" />
                  <div>
                    <h3 className="flex flex-wrap items-center gap-3 font-display text-title-sm font-bold">
                      {p.title} {p.badge && <Badge>{p.badge}</Badge>}
                    </h3>
                    <p className="mt-1 text-body-snug text-ink/80">{p.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <nav aria-labelledby="related-title" className="pt-20 lg:pt-28">
        <div className="container-page">
          <div data-reveal="fade" className="flex flex-col gap-5 border-y border-line-light py-6 lg:flex-row lg:items-center lg:gap-8">
            <h2 id="related-title" className="shrink-0 font-display text-small font-bold uppercase tracking-[0.08em] text-ink/70">
              Related
            </h2>
            <ul className="flex flex-wrap gap-2 xl:flex-nowrap">
              {relatedLinks.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line-light bg-card px-4 py-2 text-small font-medium transition-colors hover:border-brand hover:text-brand-strong"
                  >
                    {r.label}
                    <ArrowRight size={13} weight="bold" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>

      <div id="faq" className="scroll-mt-24 pt-20 lg:pt-28">
        <FaqSplit
          id="shared-sms-faq-title"
          flushTop
          title={
            <>
              Shared SMS <span className="font-bold">questions.</span>
            </>
          }
          items={sharedSmsFaqs}
          ctaLabel="Ask About a Shared Inbox"
        />
      </div>

      <ClosingCta
        title={
          <>
            One shared inbox <span className="font-bold">for every customer text.</span>
          </>
        }
        image="/images/business-sms-reply-from-laptop-and-phone.jpg"
        imagePosition="object-[50%_45%]"
      />
    </PageShell>
  );
}
