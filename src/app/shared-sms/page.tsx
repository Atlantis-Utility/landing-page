import {
  AddressBook,
  ArrowRight,
  CalendarBlank,
  ChatsCircle,
  CheckSquare,
  ClockCountdown,
  EyeSlash,
  Gauge,
  HandPalm,
  Image as PhotoIcon,
  MagnifyingGlass,
  Microphone,
  NotePencil,
  Printer,
  Buildings,
  Lock,
  Tag,
  Briefcase,
  CalendarCheck,
  FirstAidKit,
  Megaphone,
  UsersThree,
  Voicemail,
  WhatsappLogo,
} from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { FaqSplit } from "@/components/sections/FaqSplit";
import { PageHero } from "@/components/sections/PageHero";
import { AppPreview } from "@/components/sections/shared-sms/AppPreview";
import { Overview } from "@/components/sections/shared-sms/Overview";
import { Photo } from "@/components/sections/shared-sms/AppPreview";
import { BrandLogo } from "@/components/sections/shared-sms/BrandLogos";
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
  messagingRates,
  priceTiles,
  sampleBill,
  sharedSmsFaqs,
  taskPoints,
  useCases,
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
  [ChatsCircle, PhotoIcon, UsersThree, ArrowRight],
  [Tag, MagnifyingGlass, AddressBook, EyeSlash],
  [NotePencil, CheckSquare, CalendarBlank, Microphone],
];
// Two replies from different teammates, as the customer and the team see them.
const teamReplies = [
  { by: "Sam", who: "sam" as const, time: "9:14 AM", text: "Yes, your installation is confirmed for Thursday at 9:00 AM." },
  { by: "Jordan", who: "jordan" as const, time: "9:20 AM", text: "I’ll be your technician and will bring a spare handset." },
];
const safeguardIcons = [HandPalm, Gauge, ClockCountdown];
const portalIcons = [Voicemail, Printer];
const useCaseIcons = [Briefcase, Megaphone, CalendarCheck, FirstAidKit];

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
        body="Your whole team reads and replies to customer texts from one shared inbox on your business number. Customers always hear from your company, and you can see which team member handled each conversation. Then let workflows send the reminders and updates you send every week."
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
              One inbox, one team, <span className="font-bold">no customer left on read.</span>
            </SectionHeading>
            <p data-reveal="fade" className="max-w-[30rem] text-body text-ink/80">
              Texts to your business number land in one place. Everyone sees where the conversation left off, so customers
              get one clear answer instead of three, or none.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line lg:mt-16 lg:grid-cols-3">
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
          <div className="mt-6 grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)]">
            <div className="bg-sand p-6 lg:p-8">
              <p className="font-display text-eyebrow text-subhead">One company voice</p>
              <h3 className="mt-2 font-display text-route-title font-bold">
                Customers hear from your company. Your team knows who replied.
              </h3>
              <p className="mt-3 text-body-snug text-ink/80">
                Every text goes out from your company number, with no staff names attached. Inside the inbox, each reply
                is tracked to the person who sent it, so you always know who handled a conversation.
              </p>
            </div>
            <div className="bg-paper p-6 lg:p-8">
              <p className="flex items-center gap-2 text-small font-bold text-ink/70">
                <ChatsCircle size={18} aria-hidden="true" className="text-brand" /> What the customer sees
              </p>
              <div className="mt-4 rounded-[1.25rem] bg-card p-4 shadow-[0_20px_40px_-30px_rgb(0_0_0/0.5)]">
                <div className="flex items-center gap-2.5 border-b border-line-light pb-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-night text-on-dark">
                    <Buildings size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-small font-bold">Your business</span>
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

          <div className="mt-6 flex flex-col gap-4 rounded-[1.5rem] bg-night p-6 text-on-dark sm:flex-row sm:items-center lg:p-8">
            <WhatsappLogo size={40} aria-hidden="true" className="shrink-0 text-amber" />
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-3 font-display text-title font-bold">
                WhatsApp in the same inbox <Badge dark>Early access</Badge>
              </p>
              <p className="mt-1 text-body-snug text-on-dark/80">
                WhatsApp conversations sit beside your texts, with read ticks and approved templates for starting a
                conversation.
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
              Texts that go out on time, <span className="font-bold">without anyone remembering.</span>
            </SectionHeading>
            <p data-reveal="fade" className="mt-4 max-w-[34rem] text-body text-ink/80">
              Set a text once and let it repeat. Send it to one conversation or a list of numbers, with an optional end
              date. Times follow Pacific time, daylight saving included.
            </p>
            <ul aria-label="How often a scheduled text can repeat" className="mt-8 flex flex-wrap gap-2">
              {repeatOptions.map((o) => (
                <li key={o} className="rounded-full border border-line bg-card px-5 py-2.5 font-display text-label font-bold">
                  {o}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[34rem] text-body-snug text-ink/80">
              You can see every scheduled text and whether it was sent or not, with the reason, so you always know
              what went out.
            </p>
          </div>
          <RunHistory />
        </div>

        <div className="container-page mt-14 lg:mt-20">
          <ul className="grid gap-x-10 sm:grid-cols-3">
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
              Start from a template, <span className="font-bold">not a blank screen.</span>
            </SectionHeading>
            <p data-reveal="fade" className="max-w-[30rem] text-body text-ink/80">
              Reminders, billing notices, outage alerts, closures and team reminders are already written. Pick one and
              schedule it.
            </p>
          </div>
          <div className="mt-12 lg:mt-16">
            <TemplateTabs />
          </div>
        </div>
      </section>

      {/* Who uses it: four kinds of teams. */}
      <section aria-labelledby="uses-title" className="pb-20 lg:pb-28">
        <div className="container-page">
          <SectionHeading id="uses-title" eyebrow="How Teams Use It">
            Built for teams <span className="font-bold">that live on the phone.</span>
          </SectionHeading>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {useCases.map((u, i) => {
              const Icon = useCaseIcons[i];
              return (
                <li key={u.title} className="rounded-[1.25rem] border border-line-light bg-card p-6">
                  <Icon size={30} aria-hidden="true" className="text-brand" />
                  <h3 className="mt-4 font-display text-title-sm font-bold">{u.title}</h3>
                  <p className="mt-1.5 text-body-snug text-ink/80">{u.body}</p>
                </li>
              );
            })}
          </ul>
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
                Every follow-up has an owner, <span className="font-bold">so nothing is left unattended.</span>
              </h2>
            </div>
            <ul className="grid gap-x-8 gap-y-6 self-end sm:grid-cols-2">
              {taskPoints.map((t) => (
                <li key={t.title} className="border-t border-on-dark/20 pt-4">
                  <h3 className="font-display text-card-title font-bold">{t.title}</h3>
                  <p className="mt-1 text-body-snug text-on-dark/75">{t.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-12 lg:mt-16">
            <TaskBoard />
          </div>
        </div>
      </section>

      {/* Integrations: available now, early access and coming soon. */}
      <section id="integrations" aria-labelledby="integrations-title" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <SectionHeading id="integrations-title" eyebrow="Integrations">
              Connect the tools <span className="font-bold">your business already runs on.</span>
            </SectionHeading>
            <p data-reveal="fade" className="max-w-[30rem] text-body text-ink/80">
              Bring in your contacts, calendars and lists, and tell your other systems when something happens.
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {integrationsNow.map((x) => (
              <li key={x.name} className="rounded-[1.25rem] border border-line-light bg-card p-6">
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

          <div className="mt-6 grid gap-6 rounded-[1.5rem] bg-sand p-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:p-8">
            <div>
              <p className="font-display text-title font-bold">Coming soon</p>
              <p className="mt-1 text-body-snug text-ink/80">
                Zapier, Make and n8n already work today through the incoming and outgoing webhooks.
              </p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {integrationsSoon.map((name) => (
                <li key={name} className="rounded-full border border-line bg-card px-4 py-2 text-small font-bold text-ink/75">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing: per user, per campaign, plus usage. */}
      <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 pb-20 lg:pb-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
            <SectionHeading id="pricing-title" eyebrow="Pricing">
              Simple pricing <span className="font-bold">for your whole team.</span>
            </SectionHeading>
            <p data-reveal="fade" className="max-w-[30rem] text-body text-ink/80">
              One shared inbox on a single eligible U.S. business number. Pay per user, per approved campaign, and for
              the messages you send and receive.
            </p>
          </div>

          <dl className="mt-12 grid overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-brand-from to-brand-to text-on-dark sm:grid-cols-3 lg:mt-16">
            {priceTiles.map((t) => (
              <div key={t.label} className="border-on-dark/20 px-7 py-8 not-last:border-b sm:not-last:border-r sm:not-last:border-b-0 lg:px-10 lg:py-10">
                <dt className="sr-only">{t.label}</dt>
                <dd>
                  <span className="block font-display text-stat font-bold">{t.value}</span>
                  <span className="mt-1 block text-body-sm font-bold">{t.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
            <div>
              <h3 className="font-display text-route-title font-bold">Messaging and registration</h3>
              <table className="mt-4 w-full text-left">
                <tbody>
                  {messagingRates.map((r) => (
                    <tr key={r.item} className="border-b border-line">
                      <th scope="row" className="py-4 pr-4 text-body-snug font-normal">
                        {r.item}
                      </th>
                      <td className="py-4 text-right font-display text-body-sm font-bold whitespace-nowrap text-brand-strong">
                        {r.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-small text-ink/70">
                Rates apply to incoming and outgoing messages. Long texts and texts with emojis may count as multiple SMS
                segments. Contact us for pricing on additional numbers.
              </p>
            </div>
            <div className="grid content-start gap-4">
              <div className="rounded-[1.25rem] border-l-4 border-brand bg-brand/8 p-6">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-title-sm font-bold">{sampleBill.title}</h3>
                  <p className="font-display text-route-title font-bold text-brand-strong">{sampleBill.total}</p>
                </div>
                <p className="mt-2 text-body-snug text-ink/80">{sampleBill.breakdown}</p>
              </div>
              <div className="rounded-[1.25rem] bg-sand p-6">
                <h3 className="font-display text-title-sm font-bold">What does the campaign fee cover?</h3>
                <p className="mt-2 text-body-snug text-ink/80">
                  A 10DLC campaign describes how your business uses a local number for texting. Once approved, each
                  active campaign costs $10 per month, even if you send no texts. You pay it once per campaign, however
                  many users share it.
                </p>
              </div>
              <ButtonLink href="/contact-us" className="w-full sm:w-auto sm:px-9">
                Get Started With Shared SMS
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Also in the portal, and a pointer to texting registration. */}
      <section aria-labelledby="portal-title" className="bg-soft-glow py-20 lg:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <SectionHeading id="portal-title" eyebrow="Also in the Portal">
              Texts, calls and faxes, <span className="font-bold">all in one place.</span>
            </SectionHeading>
            <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body text-ink/80">
              Before you text customers, US carriers require your business and number to be registered. Your initial
              registration and first campaign review are included, and we walk you through it.
            </p>
            <ButtonLink href="/business-sms" variant="outline-brand" data-reveal="fade" className="mt-8 w-full sm:w-auto sm:px-9">
              About Business Texting
            </ButtonLink>
          </div>
          <ul className="grid content-center gap-4">
            {alsoInPortal.map((p, i) => {
              const Icon = portalIcons[i];
              return (
                <li key={p.title} className="flex gap-5 rounded-[1.25rem] border border-line-light bg-card p-6">
                  <Icon size={32} aria-hidden="true" className="shrink-0 text-brand" />
                  <div>
                    <h3 className="font-display text-title-sm font-bold">{p.title}</h3>
                    <p className="mt-1 text-body-snug text-ink/80">{p.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div id="faq" className="scroll-mt-24 pt-20 lg:pt-28">
        <FaqSplit
          id="shared-sms-faq-title"
          flushTop
          title={
            <>
              Shared texting <span className="font-bold">questions, answered.</span>
            </>
          }
          items={sharedSmsFaqs}
          ctaLabel="Ask About a Shared Inbox"
        />
      </div>

      <ClosingCta
        title={
          <>
            Give your team <span className="font-bold">one inbox for every text.</span>
          </>
        }
        image="/images/business-sms-reply-from-laptop-and-phone.jpg"
        imagePosition="object-[50%_45%]"
      />
    </PageShell>
  );
}
