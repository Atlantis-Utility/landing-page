import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Estimator, Faq, NextCaller, Toc, type FaqItem } from "./interactive";
import "./multi-line-phone-system.css";

// "How a Multi Line Phone System Helps Your Team Handle More Calls". A
// long-form guide with its own layout (hero, contents, "What does your next
// caller hear?", calls-at-once estimator, tables, printable Rush Hour Call
// Test, FAQ), so it has its own page rather than the plain PostPage. Its card
// on /blog and in the sitemap still comes from src/content/posts.ts. Styles:
// multi-line-phone-system.css, all scoped to .avp.

const slug = "multi-line-phone-system";
export const metadata = postMetadata(slug);

const published = "2026-12-21";
const publishedLabel = "December 21, 2026";
// The date Baljinder Singh reviewed the post. Leave it when the post is republished.
const lastReviewed = "2026-12-18";
const heroImage = "/images/blog/multi-line-phone-system-next-caller.jpg";

const tel = `tel:${business.phone.tel}`;
const callTestPdf = "/images/blog/multi-line-phone-system-rush-hour-call-test.pdf";

const src = {
  cfr93: "https://www.law.cornell.edu/cfr/text/47/9.3",
  cfr916: "https://www.law.cornell.edu/cfr/text/47/9.16",
  cfr917: "https://www.law.cornell.edu/cfr/text/47/9.17",
  karisLaw: "https://www.fcc.gov/node/235531",
  fccPorting: "https://www.fcc.gov/consumers/guides/porting-keeping-your-phone-number-when-you-change-providers",
  gxp2170:
    "https://www.grandstream.com/products/ip-voice-telephony/gxp-series-ip-phones/gxp-series-high-end-ip-phones/product/gxp2170",
  gxpFaq: "https://documentation.grandstream.com/knowledge-base/gxp21xx-faq/",
};

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const PhoneIcon = () => (
  <Icon>
    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
  </Icon>
);

const WarnIcon = () => (
  <Icon>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </Icon>
);

const CheckCircle = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9-5.5 5.5L8 12" />
  </Icon>
);

function Figure({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  return (
    <figure>
      <Image src={src} alt={alt} width={1600} height={900} unoptimized />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

// A three-column table whose first column is the row heading. `labels` are
// the column headings; the last two also label the cells on small screens.
type Row = [string, ReactNode, ReactNode];
function Table({ caption, labels, rows }: { caption: string; labels: [string, string, string]; rows: Row[] }) {
  return (
    <div className="tbl">
      <table>
        <caption className="sr">{caption}</caption>
        <thead>
          <tr>
            {labels.map((l) => (
              <th key={l} scope="col">
                {l}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([head, a, b]) => (
            <tr key={head}>
              <th scope="row">{head}</th>
              <td data-l={labels[1]}>{a}</td>
              <td data-l={labels[2]}>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const toc = [
  { id: "what-is-a-multi-line-phone-system", label: "What is it?" },
  { id: "what-line-means", label: 'What "line" means' },
  { id: "how-it-works", label: "How it works" },
  { id: "next-caller", label: "The next caller" },
  { id: "real-businesses", label: "Real business examples" },
  { id: "team-features", label: "Team features" },
  { id: "calls-at-once", label: "Calls at once" },
  { id: "busy-signals", label: "Why busy signals?" },
  { id: "rush-hour-call-test", label: "Rush Hour Call Test" },
  { id: "traditional-vs-cloud", label: "Traditional vs cloud" },
  { id: "911", label: "911 basics" },
  { id: "questions-to-ask", label: "Questions to ask" },
  { id: "faq", label: "FAQ" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
];

const lineKinds: Row[] = [
  [
    "A phone number",
    "The number customers dial: your main number, a direct number or a toll-free number. One number can receive several calls at once",
    "Which numbers do customers actually call?",
  ],
  [
    "Extensions",
    "A dedicated internal number for each person, desk or department, so customers and coworkers can reach them directly. Calls between extensions don't use an outside call path",
    "Who needs to be reachable inside the business?",
  ],
  [
    "Call paths (concurrent calls)",
    "How many outside calls your service can carry at the same time, incoming and outgoing together. Also called channels or simultaneous calls",
    "How many outside calls overlap during our busiest hour?",
  ],
  [
    "Line keys on a desk phone",
    "Buttons on the phone that show calls, let you pick them up and put them on hold. Many can also be set up for other jobs, like showing whether a coworker is busy",
    "How many calls does each person juggle at their desk?",
  ],
];

const callerGets: Row[] = [
  ["A busy signal", "Like the business is closed or doesn't want the call. Some won't try again", "Rarely a good choice for a business number"],
  ["Ringing with no answer", "Like nobody is there", "Not on its own. Set a time limit and a next step"],
  ["The next free phone (ring group or hunt group)", "Their call is picked up by whoever is free", "Several people can handle the same kinds of calls"],
  ["A queue with a message", "They know they're waiting and that someone will answer", "Calls come in bursts and callers will wait a short time"],
  ["A phone menu (auto attendant)", "They choose where to go and reach the right person faster", "Different people handle sales, service, billing or locations"],
  ["Voicemail to email, or a callback", "They leave a message and expect a quick reply", "After hours, or when a long wait would be worse than a callback"],
];

const examples: Row[] = [
  [
    "Dental or medical office",
    "Patients call to book or reschedule while the front desk is checking someone in",
    "A ring group for the front desk, a short queue and voicemail that reaches a shared inbox",
  ],
  [
    "Restaurant",
    "Guests call to order or book a table while staff are serving the dining room",
    "Enough call paths for the dinner rush, a short menu for orders and reservations, and an answering option for overflow",
  ],
  [
    "Property management",
    "Tenants and prospects call while the manager is out at a property",
    "The business number on a mobile app, and separate routes for leasing and maintenance",
  ],
  [
    "Plumbing, HVAC or electrical",
    "Customers call with urgent problems while technicians are on jobs",
    "Mobile answering, a ring group for the office and an after-hours route for emergencies",
  ],
  [
    "Law, accounting or insurance office",
    "Several clients call while staff are already on the phone",
    "Hold and transfer, busy lamp field lights and direct numbers for key people",
  ],
];

// Plan column checked against the compare table in src/content/plans.ts.
const teamFeatures: Row[] = [
  ["Hold and transfer", "Pause a call, then pass it to the right person without the caller dialing again", "Every plan"],
  ["Ring groups and hunt groups", "Ring several phones at once, or one after another, until someone answers", "Pro and up"],
  [
    "Shared lines",
    "A single line shared across several phones, so anyone at the front desk or on the team can answer or pick it up",
    "Pro and up",
  ],
  [
    "Busy lamp field (BLF)",
    "Lights on your phone show which coworkers are on a call, so you don't transfer to someone who's busy",
    "Pro and up",
  ],
  ["Call park", 'Put a call "in a parking spot" so someone at another phone can pick it up', "Pro and up"],
  ["Call pickup", "Answer a coworker's ringing phone from your own desk", "Pro and up"],
  ["Intercom and paging", "Speak to a desk phone directly, or make an announcement across phones", "Intercom and phone paging Pro and up; overhead paging is an add-on"],
  ["Call queues", "Hold callers in line, with a message, until someone is free", "Premium and up"],
  ["Mobile and desktop apps", "Answer the business number on a cell phone or laptop, away from the desk", "Mobile app on every plan, desktop app from Pro"],
  ["Key system emulation", "Line buttons that work like a traditional key system, for teams used to them", "Enterprise"],
];

const busySignals: Row[] = [
  [
    "A busy signal",
    "All call paths are in use, or the system is set to reject extra calls",
    "How many calls at once your service allows, and what happens to the next caller",
  ],
  ["Ringing with no answer", "Nobody is free and there's no time limit or next step", "Ring groups and where unanswered calls go"],
  ["Straight to voicemail", "Do not disturb, a phone offline, or the wrong business hours", "Phone status and business hours settings"],
  ["A long wait", "Not enough people answering, or queue settings that don't fit", "Queue reports and overflow options"],
  ["Passed around repeatedly", "Unclear routing or unclear responsibilities", "Menu options, department routing and who covers what"],
  ["Calls don't reach office phones during an outage", "Office internet or equipment is down", "Whether outage forwarding is set up, and to which number"],
  ["Calls reach the wrong person", "Menu or extension set up incorrectly", "Auto attendant choices and extension assignments"],
];

const callTest: Row[] = [
  ["First call", "Call your main number from an outside phone", "The greeting, where the call goes, and who answers"],
  ["Calls at the same time", "Make a second and third call while the first is still connected", "Whether each caller reaches the system, and what they hear"],
  ["Busy team", "Repeat while the people who normally answer are on other calls", "Queue, next group, forwarding or voicemail"],
  ["No answer", "Let a test call ring without answering", "How long it rings and where it goes next"],
  ["Transfer", "Answer a test call and transfer it to a coworker", "Whether the transfer works and the coworker can see who's calling"],
  ["Voicemail", "Leave a clearly marked test message", "Who receives it, how and how quickly"],
  ["After hours", "Make an agreed test call after closing", "Whether the greeting and instructions are right"],
];

const systemKinds = ["Traditional key system", "PBX at your office", "Hosted (cloud) system"] as const;
const systems: [string, string, string, string][] = [
  ["How calls are managed", "Shared physical lines with a button for each", "Equipment at your office routes calls", "The provider runs the central system"],
  ["Phones", "Usually key desk phones", "Compatible desk phones and software", "Compatible desk phones and apps"],
  ["Adding people", "Depends on equipment capacity", "Depends on hardware and licenses", "Usually a change in the admin portal"],
  ["Outside call capacity", "Depends on the lines connected", "Depends on trunks and setup", "Depends on the service you have"],
  ["Working away from the desk", "Usually limited", "Sometimes supported", "Commonly supported with apps"],
  ["Who maintains it", "You or a technician", "You, your IT person or a contractor", "The provider looks after the central system"],
];

const questions = [
  'When you say "lines", do you mean phone numbers, calls at the same time or buttons on the phone?',
  "How many calls at once does our service allow, and what happens to the next caller?",
  "Do forwarded calls or calls in a queue count toward that limit?",
  "Can we set up ring groups, queues and a menu, and who builds them?",
  "Which phones do you recommend for the front desk, and can we see who's on a call before transferring?",
  "Can we answer the business number on cell phones and laptops?",
  "Can we keep our current phone numbers, and who handles the transfer?",
  "What happens to calls if our office internet or power goes down? What if your service has a problem?",
  "How do you handle 911 direct dialing, notification and our location details?",
  "Who tests everything before we go live?",
];

// `a` is the answer (also used in the FAQ structured data); `more` is the
// extra line of links the page shows under some answers.
const faqs: FaqItem[] = [
  {
    q: "What is a multi line phone system in simple terms?",
    a: [
      "It's a business phone setup that lets more than one call happen at the same time and lets your team share those calls, so a customer can reach someone even when another person is already on the phone.",
    ],
  },
  {
    q: "Can two people call the same business number at the same time?",
    a: [
      "Yes, as long as your phone service has enough call capacity.",
      "Each call is then handled by your routing rules: answered by someone free, held in a queue or sent to voicemail.",
    ],
  },
  {
    q: "Does buying a 4-line phone give me four phone lines?",
    a: [
      "Not necessarily.",
      'A phone\'s "lines" describe what the handset can do.',
      "Your phone service and how it's set up decide how many outside calls your business can handle.",
    ],
  },
  {
    q: "What happens when all my lines are busy?",
    a: [
      "It depends on your system, your capacity and your overflow rules.",
      "Extra callers might be sent to a queue, another group or voicemail, or they might hear a busy signal.",
    ],
  },
  {
    q: "How many lines does a small business need?",
    a: [
      "Count how many outside calls overlap during your busiest hour, including outgoing calls, callers waiting and forwarded calls, then confirm the number with your provider.",
      "Many small offices need fewer calls at once than they have staff.",
    ],
  },
  {
    q: "What is the difference between a line and an extension?",
    a: [
      "A line usually means a connection to the outside world, or the capacity for one outside call.",
      "An extension is an internal number for a person, desk or department.",
    ],
  },
  {
    q: "Is a multi line phone system the same as a PBX?",
    a: [
      "Not exactly.",
      '"Multi-line" describes the ability to handle several calls at once.',
      "A PBX is one kind of system that does it, and today it's a common one.",
    ],
    more: (
      <>
        Our guide to <Link href="/blog/pbx-phone-system">how a PBX phone system works</Link> explains more.
      </>
    ),
  },
  {
    q: "Do I need to replace all my phones?",
    a: [
      "Not necessarily.",
      "It depends on your current phones, the technology they use and the service you're moving to.",
      "Many IP phones can be set up on a new system.",
    ],
  },
  {
    q: "Can I answer my business number on my cell phone?",
    a: ["Yes, with a hosted system and its mobile app.", "You can make and take business calls from your cell phone over Wi-Fi or cellular data."],
    more: (
      <>
        Our upcoming guide to {/* TODO link /blog/virtual-phone-system-small-business when live */}virtual phone systems for small business explains
        more.
      </>
    ),
  },
  {
    q: "Can I keep my current number?",
    a: [
      "Usually, yes.",
      "Moving a number to a new provider is called porting.",
      "The FCC advises not canceling your current service before the new company starts the transfer.",
    ],
    more: (
      <>
        See the <Ext href={src.fccPorting}>FCC&apos;s porting guide</Ext>, our <Link href="/number-porting">number porting</Link> page and our guide to{" "}
        <Link href="/blog/voip-number">how VoIP numbers work</Link>.
      </>
    ),
  },
  {
    q: "What happens to calls if the internet goes down?",
    a: [
      "If your office internet goes down, a hosted system can usually still receive calls and forward them to another number, such as a cell phone, if that's been set up.",
      "Staff may also keep using the mobile app over cellular data.",
      "An outage at the provider itself is a different situation, so ask your provider what backup they have.",
    ],
  },
];

const related = [
  {
    href: "/blog/real-cost-of-missed-business-calls",
    k: "Customer Experience",
    title: "The Real Cost of Missed Business Calls",
    body: "What unanswered calls cost a small business, and simple ways to fix it.",
  },
  {
    href: "/blog/signs-your-phone-system-is-costing-you-customers",
    k: "Phone Systems",
    title: "5 Signs Your Phone System Is Costing You Customers",
    body: "Warning signs that your current setup is turning callers away.",
  },
  {
    href: "/blog/pbx-phone-system",
    k: "Phone Systems",
    title: "How a PBX Phone System Works and Which Type Fits Your Business",
    body: "What a PBX does, the four ways to run one, and whether to keep or replace yours.",
  },
  {
    href: "/blog/voip-phone",
    k: "Business VoIP",
    title: "How a VoIP Phone Keeps Your Business Reachable Anywhere",
    body: "What a VoIP phone is, how it works and which kind a team needs.",
  },
];

export default function MultiLinePhoneSystemPost() {
  const post = getPost(slug)!;
  const path = postPath(post);
  const url = absoluteUrl(path);
  const description = post.metaDescription ?? post.summary;
  const ceoId = `${site.url}/about-us#ceo`;

  return (
    <PageShell
      schema={[
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: post.title,
          description,
          url,
          mainEntityOfPage: { "@id": `${url}#webpage` },
          image: { "@type": "ImageObject", url: absoluteUrl(heroImage), width: 3200, height: 1800 },
          datePublished: published,
          dateModified: published,
          inLanguage: "en-US",
          articleSection: post.category,
          wordCount: 4802,
          keywords: [
            "multi line phone system",
            "multi line phone systems",
            "multi-line phone system",
            "multi line business phone systems",
            "multiline telephone systems",
            "multi line office phone system",
            "multi line phone",
            "business phones with multiple lines",
            "what is a multi line phone system",
            "multi line phone system meaning",
            "multi line phone system for business",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "Multi-line telephone system" },
            { "@type": "Thing", name: "Business telephone system" },
            { "@type": "Thing", name: "Call routing" },
            { "@type": "Thing", name: "Kari's Law" },
          ],
        },
        {
          ...webPageSchema("WebPage", path, post.title, description),
          breadcrumb: { "@id": `${url}#breadcrumb` },
          reviewedBy: { "@id": ceoId },
          lastReviewed,
        },
        {
          "@type": "Person",
          "@id": ceoId,
          name: "Baljinder Singh",
          jobTitle: "CEO",
          description:
            "Nearly thirty years of technology experience, with a background in developing large systems and solving complex business challenges.",
          url: absoluteUrl("/about-us#leadership"),
          worksFor: { "@id": `${site.url}/#organization` },
        },
        breadcrumbSchema("/blog", { name: post.title, path }),
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })),
        },
      ]}
    >
      <div className="avp" id="multi-line-phone-system">
        {/* Hero */}
        <section className="hero" aria-labelledby="pbx-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">Multi Line Phone System</span>
                </nav>
                <h1 id="pbx-title">
                  How a Multi Line Phone System <b>Helps Your Team Handle More Calls</b>
                </h1>
                <p className="hero-lede">
                  What &quot;line&quot; really means, what your callers hear when your team is busy, and a free test to hear it for yourself.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={published}>{publishedLabel}</time>
                  </span>
                  <span>21 min read</span>
                  <span>By the Atlantis team</span>
                  <span className="rv">
                    <Icon>
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />
                      <path d="m16 9-5.5 5.5L8 12" />
                    </Icon>
                    Reviewed by <Link href="/about-us#leadership">Baljinder Singh, CEO</Link>
                  </span>
                </div>
                <div className="ctas">
                  <Link className="btn btn-grad" href="/contact-us">
                    Request a free consultation
                  </Link>
                  <a className="btn btn-ghost" href={tel}>
                    <PhoneIcon />
                    {business.phone.display}
                  </a>
                </div>
              </div>
              <div className="hero-img">
                <Image
                  src="/images/blog/multi-line-phone-system-next-caller.jpg"
                  alt="A team member on a call at his desk while line 2 rings, asking who answers the next caller"
                  width={1600}
                  height={900}
                  preload
                  unoptimized
                />
              </div>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="body">
          <div className="wrap">
            <div className="layout">
              <Toc items={toc} />

              <article className="col art">
                <p className="lead">What happens when a customer calls your business while you&apos;re already on the phone?</p>
                <p>Can someone else answer?</p>
                <p>Does the caller wait?</p>
                <p>Or do they hear a busy signal and call another company instead?</p>
                <p>
                  <strong>A multi line phone system lets your business handle several calls at the same time, even when every customer dials the same number.</strong>
                </p>
                <p>But having &quot;multiple lines&quot; doesn&apos;t automatically mean your customers are getting through.</p>
                <p>
                  This guide explains how a multi line phone system works, what the word &quot;line&quot; really means on a quote, what your callers hear when
                  your team is busy, and how to test your own phones before your next busy morning.
                </p>

                <div className="quick" role="note">
                  <span className="tag">The short version</span>
                  <ol className="qsteps">
                    <li>A multi line phone system lets your business take more than one call at once and share those calls across a team.</li>
                    <li>
                      A phone number, an extension, a call path and a button on a desk phone are four different things. Find out which one you&apos;re short of
                      before you buy anything.
                    </li>
                    <li>What matters most is what happens to the caller who can&apos;t get through right away.</li>
                    <li>Ring groups, queues, a phone menu and voicemail to email decide that, and so does how much call capacity your service has.</li>
                    <li>You can test what your callers hear with a few phones and a few coworkers.</li>
                  </ol>
                </div>

                {/* 01 */}
                <h2 id="what-is-a-multi-line-phone-system">
                  <span className="n">01</span>What Is a Multi Line Phone System?
                </h2>
                <p className="answer">
                  <strong>At Atlantis Utility, we define a multi line phone system as a business phone setup that can manage several calls at the same time.</strong>
                </p>
                <p>
                  Depending on how it&apos;s set up and how much capacity your service has, several customers can call the same business number and reach
                  different people, wait in a queue or follow another route you choose.
                </p>
                <p>A single home phone line carries one conversation.</p>
                <p>A multi-line system carries several, and lets your team answer, hold, transfer and share calls between them.</p>
                <p>The term is also a legal one.</p>
                <p>
                  In US rules, a <Ext href={src.cfr93}>multi-line telephone system</Ext> includes key telephone systems, PBX systems, hybrid systems and
                  network-based systems such as VoIP and Centrex, whether they&apos;re owned by businesses, government offices or nonprofits.
                </p>
                <p>That&apos;s why federal 911 rules for business phone systems use the same term, which we cover below.</p>
                <p>
                  <strong>Multi line phone system vs PBX:</strong> &quot;multi-line&quot; describes what the system can do, which is to handle several calls at
                  once.
                </p>
                <p>At Atlantis, we define a PBX as the system that runs your business calls: extensions, menus, transfers and call routing.</p>
                <p>It&apos;s one kind of system that handles several calls at once.</p>
                <p>
                  Our guide to <Link href="/blog/pbx-phone-system">how a PBX phone system works</Link> explains PBX systems in detail.
                </p>

                {/* 02 */}
                <h2 id="what-line-means">
                  <span className="n">02</span>What Does &quot;Line&quot; Actually Mean?
                </h2>
                <p className="answer">
                  <strong>When someone says &quot;line&quot;, they could mean a phone number, an extension, a call path or a button on a desk phone.</strong>
                </p>
                <p>These are four different things, and mixing them up is a common reason businesses buy the wrong fix.</p>
                <Figure
                  src="/images/blog/multi-line-phone-system-four-kinds-of-line.webp"
                  alt="Four things people call a line: a phone number customers dial, an extension inside the office, a call path for calls at the same time, and a line key on a desk phone"
                >
                  Four different things share one word.
                </Figure>
                <Table
                  caption="Four things people call a line"
                  labels={["What the business has", "What it means", "What to ask"]}
                  rows={lineKinds}
                />
                <p>
                  Here&apos;s how that looks for one small office: <strong>one main number</strong>, <strong>eight extensions</strong>,{" "}
                  <strong>five call paths</strong> and a <strong>12-key phone at the front desk</strong>.
                </p>
                <p>Customers see one number.</p>
                <p>Eight people can be reached inside the office.</p>
                <p>Five outside calls can happen at once.</p>
                <p>And the receptionist has buttons to manage several calls and see who&apos;s free.</p>

                <h3 id="more-capacity">You may not need another phone number. You may need more call capacity.</h3>
                <p>Adding a second business number doesn&apos;t stop busy signals on your main number.</p>
                <p>And buying a phone with more buttons doesn&apos;t add call capacity.</p>
                <p>The Grandstream GXP2170 is a good example.</p>
                <p>
                  It&apos;s sold as a <Ext href={src.gxp2170}>12-line phone</Ext> with six SIP accounts, and Grandstream&apos;s documentation says it{" "}
                  <Ext href={src.gxpFaq}>supports up to 12 lines</Ext>.
                </p>
                <p>Those are things the handset can do.</p>
                <p>They don&apos;t mean your phone service can carry 12 outside calls at once.</p>
                <p>Your real capacity depends on your service and how it&apos;s set up.</p>
                <p>
                  So before you buy anything, find out which limit you&apos;re actually hitting: not enough people free to answer, not enough call paths, or
                  calls going to the wrong place.
                </p>
                <p>The rest of this guide helps you work that out.</p>
                <p>
                  For more on numbers themselves, see <Link href="/blog/voip-number">what a VoIP number is and how it works</Link>.
                </p>

                {/* 03 */}
                <h2 id="how-it-works">
                  <span className="n">03</span>How a Multi Line Phone System Works
                </h2>
                <p className="answer">
                  <strong>A multi line phone system accepts calls from a shared pool of capacity, checks your routing rules and sends each call to the right people.</strong>
                </p>
                <p>If nobody is free, it follows the next rule you&apos;ve set.</p>

                <h3 id="then">Then: a button for every line</h3>
                <p>For decades, a multi-line phone meant a key telephone with a row of buttons, one for each phone company line.</p>
                <p>
                  The Bell System&apos;s 1A2 key system, introduced in the 1960s, is what many people still picture: a row of lit line buttons and a hold
                  button.
                </p>
                <p>Each outside line had its own button and its own connection, so adding a line meant new wiring and sometimes new phones.</p>

                <h3 id="now">Now: shared capacity and call routing</h3>
                <p>Today many multi-line systems are a PBX, either equipment at your office or a hosted system in the cloud.</p>
                <p>Calls arrive over SIP trunks, the internet or phone company lines, and the system decides where each one goes.</p>
                <p>
                  Here&apos;s what can happen when three customers call your main number at the same moment, in a setup with enough capacity, two people free
                  and a queue turned on:
                </p>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <b>All three calls reach your main number.</b>
                      <p>The system checks that it has room for three outside calls at once.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Each caller hears your greeting or menu,</b>
                      <p>if you use an {/* TODO link /blog/auto-attendant when live */}auto attendant.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Caller 1 reaches the receptionist.</b>
                      <p>A ring group rings several phones, so the first free person answers.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Caller 2 reaches another team member</b>
                      <p>who is free.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Caller 3 waits in a short queue</b>
                      <p>with a message, and is answered as soon as someone is free, or goes to voicemail if the wait runs too long.</p>
                    </div>
                  </li>
                </ol>
                <Figure
                  src="/images/blog/multi-line-phone-system-three-callers.webp"
                  alt="One business number, three callers: caller 1 reaches reception, caller 2 reaches a coworker and caller 3 waits in a short queue"
                >
                  An example with enough capacity, two people free and a queue turned on.
                </Figure>
                <p>That example assumes there&apos;s enough capacity.</p>
                <p>There are really two different &quot;busy&quot; situations, and they need different fixes:</p>
                <ul className="ul">
                  <li>
                    <strong>Everyone is busy, but the system can still accept the call.</strong> Your routing rules decide what the caller hears: a queue,
                    another group, voicemail or a callback. This is usually fixed in the settings.
                  </li>
                  <li>
                    <strong>The system has reached its limit of calls at once.</strong> Depending on your service, the next caller may hear a busy signal or
                    be sent to an overflow route. This is fixed by adding capacity or changing how calls are handled.
                  </li>
                </ul>

                {/* 04 */}
                <h2 id="next-caller">
                  <span className="n">04</span>What Happens to the Caller Who Can&apos;t Get Through?
                </h2>
                <p className="answer">
                  <strong>This is the question that matters most.</strong>
                </p>
                <p>Every business has busy moments.</p>
                <p>What your callers hear during those moments is a choice, even if nobody has made it on purpose.</p>
                <Table
                  caption="What a caller gets when your team is busy"
                  labels={["What the caller gets", "What it feels like to them", "Works well when"]}
                  rows={callerGets}
                />
                <p>Not sure what your callers get today?</p>
                <p>Answer two quick questions:</p>

                <NextCaller />

                <p>Your business may need a combination.</p>
                <p>For example: a short menu, then a ring group for each choice, then a short queue, then voicemail that lands in a shared inbox.</p>
                <p>The right mix depends on your calls and your team, not on a template.</p>
                <p>
                  At Atlantis, the auto attendant, business hours routing, voicemail to email and the mobile app come with{" "}
                  <Link href="/hosted-voip-pbx">every plan</Link>.
                </p>
                <p>Ring groups and simultaneous ring start on the Pro plan, and call queues on Premium.</p>
                <p>
                  To see why the next caller matters so much, read <Link href="/blog/real-cost-of-missed-business-calls">the real cost of missed business calls</Link>.
                </p>

                {/* 05 */}
                <h2 id="real-businesses">
                  <span className="n">05</span>What a Multi Line Phone System Looks Like in Real Businesses
                </h2>
                <p className="answer">
                  <strong>Busy moments look different in every business.</strong>
                </p>
                <p>These are illustrative examples, not customer stories:</p>
                <Table
                  caption="Illustrative business examples"
                  labels={["Business", "What happens at busy times", "What usually helps"]}
                  rows={examples}
                />
                <p>A restaurant during the dinner rush is a good example.</p>
                <p>One caller wants to order, another wants a table, and a third is asking about an order.</p>
                <p>They don&apos;t need three phone numbers.</p>
                <p>They need a system that can take all three calls and give each caller a sensible next step.</p>
                <p>
                  Atlantis also offers an AI receptionist as an add-on for businesses that want overflow calls answered. It works best when it&apos;s set up
                  for what that business actually needs.
                </p>
                <p>
                  See how Atlantis sets up phones for different <Link href="/industries">industries</Link>, and our upcoming guide to{" "}
                  {/* TODO link /blog/restaurant-phone-system when live */}restaurant phone systems.
                </p>

                {/* 06 */}
                <h2 id="team-features">
                  <span className="n">06</span>Features That Help a Team Share Calls
                </h2>
                <p className="answer">
                  <strong>Handling more calls isn&apos;t only about capacity.</strong>
                </p>
                <p>
                  <strong>It&apos;s about how easily your team can see, pass and pick up calls.</strong>
                </p>
                <p>These are the features that do that work, with the Atlantis plan where each one starts:</p>
                <Figure
                  src="/images/blog/multi-line-phone-system-share-calls.webp"
                  alt="A team member on a business call, with the features that help a team share calls: transfer, call park, call pickup, busy lights, ring groups and queues"
                >
                  The features that let a team pass calls without dropping them.
                </Figure>
                <Table
                  caption="Team features and the Atlantis plan for each"
                  labels={["Feature", "What it does for your team", "Atlantis plan"]}
                  rows={teamFeatures}
                />
                <p>
                  The full list is on our <Link href="/features">features page</Link>, and the plan comparison is on the{" "}
                  <Link href="/pricing">pricing page</Link>.
                </p>
                <p>Key system emulation is useful when a team has used the same key phones for years and doesn&apos;t want to relearn how to answer.</p>
                <p>
                  Atlantis&apos;s <Link href="/business-phone-systems">business phone systems</Link> use Grandstream desk phones, from simple 2-line models to
                  12-line phones for the front desk, plus Yealink desk and cordless phones.
                </p>
                <p>
                  For more on the phones themselves, see <Link href="/blog/voip-phone">how a VoIP phone keeps your business reachable anywhere</Link> and our
                  upcoming guide to {/* TODO link /blog/soft-phone-systems when live */}soft phone systems.
                </p>
                <p>
                  For step-by-step help using these features at the desk, see our upcoming guide on{" "}
                  {/* TODO link /blog/how-to-operate-a-multi-line-phone-system when live */}how to operate a multi line phone system.
                </p>

                {/* 07 */}
                <h2 id="calls-at-once">
                  <span className="n">07</span>How Many Calls at Once Do You Need?
                </h2>
                <p className="answer">
                  <strong>Start with your busiest hour, not your headcount.</strong>
                </p>
                <p>What you need is how many outside calls overlap when things are busiest, incoming and outgoing together.</p>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <b>Pick your busiest hour.</b>
                      <p>For many businesses it&apos;s first thing in the morning or just after lunch.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Count the outside calls that overlap.</b>
                      <p>Include incoming calls being answered, outgoing calls like callbacks and confirmations, and callers waiting in a queue.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Watch for calls that count twice.</b>
                      <p>On many services, a call forwarded to a cell phone uses two call paths, one coming in and one going out.</p>
                      <p>Ask your provider how they count forwarded calls.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Check your call logs.</b>
                      <p>Many systems show call history, so you can see when several calls overlapped.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Leave some room</b>
                      <p>for busier days and for growth, then confirm the number with your provider.</p>
                    </div>
                  </li>
                </ol>
                <p>Here&apos;s an example.</p>
                <p>A dental office has eight staff and one main number.</p>
                <p>
                  At 8:30 a.m., two receptionists are talking with patients, another person is making an outgoing call, and two more patients are waiting in
                  the queue.
                </p>
                <p>That&apos;s five outside calls at the same moment.</p>
                <p>That tells the office far more than counting staff does.</p>
                <p>
                  It still needs to allow for busier days, forwarded calls and the limits of its phone service, but five is a much better starting point than
                  eight.
                </p>
                <p>Try it with your own numbers:</p>

                <Estimator />

                <p>If your calls run over the internet, your connection matters too.</p>
                <p>
                  Atlantis plans for about <Link href="/hosted-voip-pbx">100 Kbps each way</Link> for each call happening at the same time.
                </p>
                <p>Connection quality, available bandwidth and what else is using your network all affect how calls sound.</p>
                <p>
                  Our upcoming guides to {/* TODO link /blog/voip-lines when live */}how many VoIP lines you need and{" "}
                  {/* TODO link /blog/voip-routers when live */}VoIP routers go deeper.
                </p>

                {/* 08 */}
                <h2 id="busy-signals">
                  <span className="n">08</span>Why Are Callers Still Getting Busy Signals?
                </h2>
                <p className="answer">
                  <strong>Buying a multi line phone system is only part of the fix.</strong>
                </p>
                <p>
                  Customers can still struggle to reach you if your call capacity is too low, your routing rules are wrong, or nobody is responsible for
                  overflow calls.
                </p>
                <p>Before you replace anything, find out where calls are getting stuck.</p>
                <Table
                  caption="Why callers still get busy signals: symptoms, causes and checks"
                  labels={["What customers experience", "Possible cause", "What to check first"]}
                  rows={busySignals}
                />
                <p>
                  Other common warning signs: voicemails pile up because nobody owns them, staff hand out personal cell numbers, nobody can tell who&apos;s on
                  a call before transferring, and adding a new hire or location needs a technician visit.
                </p>
                <p>Even one of these deserves attention if it regularly affects customers.</p>
                <p>
                  See <Link href="/blog/signs-your-phone-system-is-costing-you-customers">5 signs your phone system is costing you customers</Link> for more.
                </p>

                {/* 09 */}
                <h2 id="rush-hour-call-test">
                  <span className="n">09</span>The Rush Hour Call Test: Hear What Your Callers Hear
                </h2>
                <p className="answer">
                  <strong>You don&apos;t have to wait for a customer to complain.</strong>
                </p>
                <p>With a few coworkers and a few cell phones, you can find out what happens when several customers call at once.</p>
                <p>
                  Arrange the test for a quiet time, tell your team what you&apos;re doing, and avoid tying up the lines when real customers are likely to
                  call.
                </p>
                <p>The main tests take about ten to fifteen minutes.</p>
                <p>The after-hours check happens separately.</p>
                <Table caption="The Rush Hour Call Test" labels={["Test", "What to do", "What to notice"]} rows={callTest} />
                <p>Then write down what you expected and what actually happened.</p>
                <p>The free printable has a results sheet ready to fill in.</p>
                <Figure src="/images/blog/multi-line-phone-system-rush-hour-call-test.webp" alt="The printable Rush Hour Call Test on an office desk">
                  One page: seven tests, what should happen, what did, and who fixes it.
                </Figure>
                <div className="dl" id="call-test-download">
                  <div>
                    <b>
                      <Icon>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                        <rect x="6" y="14" width="12" height="8" rx="1" />
                      </Icon>
                      The Rush Hour Call Test
                    </b>
                    <span>One printable page with the seven tests, a results sheet and good signs to look for. Free, with no email required.</span>
                  </div>
                  <a className="btn btn-grad" href={callTestPdf} download>
                    <Icon>
                      <path d="M12 15V3" />
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <path d="m7 10 5 5 5-5" />
                    </Icon>
                    Download the free test (PDF)
                  </a>
                </div>
                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    Keep in mind
                  </span>
                  <p>A three-phone test shows how your setup behaves, but it doesn&apos;t prove your system&apos;s maximum capacity.</p>
                  <p>It doesn&apos;t replace a proper capacity review.</p>
                  <p>And never include 911 in a test unless it has been arranged with your provider and your local emergency center.</p>
                </div>
                <div className="icta">
                  <div>
                    <h3>Did anything surprise you?</h3>
                    <p>That doesn&apos;t necessarily mean you need a new phone system.</p>
                    <p>Some problems can be fixed by changing settings.</p>
                    <p>Others need more call capacity, different equipment or a change in who answers.</p>
                    <p>We can review your setup with you and help you work out which it is.</p>
                  </div>
                  <Link className="btn btn-grad" href="/contact-us">
                    Review my setup with Atlantis
                  </Link>
                </div>

                {/* 10 */}
                <h2 id="traditional-vs-cloud">
                  <span className="n">10</span>Traditional vs Cloud Multi Line Phone Systems
                </h2>
                <p className="answer">
                  <strong>
                    Key systems, on-site PBX systems and hosted systems can all handle several calls at once when they&apos;re equipped and set up to do it.
                  </strong>
                </p>
                <p>The differences are where the system lives, who looks after it and how easily it grows.</p>
                <div className="tbl">
                  <table>
                    <caption className="sr">Traditional key system vs PBX at your office vs hosted system</caption>
                    <thead>
                      <tr>
                        <th scope="col" />
                        {systemKinds.map((k) => (
                          <th key={k} scope="col">
                            {k}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {systems.map(([head, ...cells]) => (
                        <tr key={head}>
                          <th scope="row">{head}</th>
                          {cells.map((c, i) => (
                            <td key={systemKinds[i]} data-l={systemKinds[i]}>
                              {c}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>A PBX at your office isn&apos;t necessarily old.</p>
                <p>
                  Many use IP phones and <Link href="/sip-trunking">SIP trunks</Link>.
                </p>
                <p>
                  Older key systems and PBX systems that run on copper phone lines are worth checking, because{" "}
                  <Link href="/blog/copper-line-retirement">copper lines are being retired</Link> in many areas.
                </p>
                <p>
                  If you&apos;re weighing whether to keep or replace a system, see <Link href="/blog/pbx-phone-system">how a PBX phone system works</Link>,
                  and our upcoming guide on {/* TODO link /blog/digital-phone-systems when live */}upgrading digital phone systems.
                </p>
                <p>
                  If you&apos;re comparing providers, our guide on <Link href="/blog/voip-services">how to pick VoIP services that fit your business</Link>{" "}
                  walks through what to check.
                </p>

                {/* 11 */}
                <h2 id="911">
                  <span className="n">11</span>911 and Multi Line Phone Systems
                </h2>
                <p className="answer">
                  <strong>When you choose or upgrade a business phone system in the US, ask how it handles emergency calls.</strong>
                </p>
                <ul className="ul">
                  <li>
                    <strong>Direct dialing:</strong> under <Ext href={src.karisLaw}>Kari&apos;s Law</Ext> and the FCC&apos;s rules, covered multi-line
                    telephone systems must let anyone <Ext href={src.cfr916}>dial 911 without an extra digit, code or prefix</Ext>, such as 9 for an
                    outside line.
                  </li>
                  <li>
                    <strong>Notification:</strong> where the system can be set up to do it without new hardware or software, it must notify a central point
                    at the location, or another person or organization elsewhere, when a 911 call is made. The notice should go somewhere it&apos;s likely to
                    be seen or heard.
                  </li>
                  <li>
                    <strong>Location:</strong> related rules require the system to send a usable location with 911 calls. A street address alone may not be
                    enough in a building with several floors or suites, and different requirements apply to desk phones, phones that move around and people
                    working off site.
                  </li>
                </ul>
                <p>
                  Direct dialing and notification generally apply to systems made, sold, leased or installed after <Ext href={src.cfr917}>February 16, 2020</Ext>. The location rules came later, in January 2021 for fixed phones and January 2022 for phones that can move.
                </p>
                <p>Ask your provider how they apply to your system, including staff who work remotely or move between locations.</p>
                <p>
                  Our guide to <Link href="/blog/pbx-phone-system">how a PBX phone system works</Link> covers the dates, and our upcoming guide to{" "}
                  {/* TODO link /blog/voip-911 when live */}VoIP 911 covers setup.
                </p>
                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    Never test 911 on your own
                  </span>
                  <p>Never make a test call to 911 without arranging it first with your provider and your local emergency communications center.</p>
                </div>

                {/* 12 */}
                <h2 id="questions-to-ask">
                  <span className="n">12</span>Questions to Ask Before You Choose a Multi Line Phone System
                </h2>
                <ul className="tick">
                  {questions.map((q) => (
                    <li key={q}>
                      <CheckCircle />
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
                <p>
                  If you&apos;re a small business getting ready to buy, our upcoming guides to{" "}
                  {/* TODO link /blog/multi-line-phone-systems-small-business when live */}the multi line phone systems small business teams actually need,{" "}
                  {/* TODO link /blog/2-line-phone-system when live */}whether a 2-line phone system is enough and{" "}
                  {/* TODO link /blog/small-office-phone-systems when live */}small office phone systems go into plans and phones.
                </p>

                {/* FAQ */}
                <h2 id="faq">
                  <span className="n">13</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />

                {/* 14 */}
                <div className="help">
                  <h2 id="how-atlantis-helps">
                    <span className="n">14</span>Is Your Phone System Making It Hard for Customers to Reach You?
                  </h2>
                  <div className="proof">
                    <div>
                      <b>1984</b>
                      <span>Our business phone roots go back to</span>
                    </div>
                    <div>
                      <b>2 to 12</b>
                      <span>Line phones, from small desks to the front desk</span>
                    </div>
                  </div>
                  <p>You don&apos;t necessarily need more phone numbers or new equipment.</p>
                  <p>You need to know where your calls go and what happens when your team is busy.</p>
                  <p>Atlantis Utility is based in Ventura, California, and our roots in business phone systems go back to 1984.</p>
                  <p>
                    We set up <Link href="/business-phone-systems">multi line business phone systems</Link> around how your team actually works, build your
                    menus, ring groups and queues, and set up and test your phones before they ship.
                  </p>
                  <p>We support businesses across the United States.</p>
                  <p>
                    Whether you&apos;re upgrading an older system or trying to get more from the one you have, <Link href="/contact-us">talk to our team</Link>{" "}
                    or call {business.phone.display}, Monday to Friday, 8am to 5pm Pacific.
                  </p>
                  <div className="ctas">
                    <Link className="btn btn-grad" href="/contact-us">
                      Request a free consultation
                    </Link>
                    <a className="btn btn-ghost" href={tel}>
                      Call {business.phone.display}
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Related + sources */}
        <section className="rel-sec" aria-labelledby="pbx-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 id="pbx-rel">More guides on handling business calls</h2>
              </div>
              <Link className="btn btn-ink" href="/blog">
                All guides
              </Link>
            </div>
            <div className="rel">
              {related.map((r) => (
                <Link key={r.href} className="rc" href={r.href}>
                  <span className="k">{r.k}</span>
                  <b>{r.title}</b>
                  <p>{r.body}</p>
                  <span className="go">Read guide &rarr;</span>
                </Link>
              ))}
            </div>

            <div className="refs">
              <h2>Sources</h2>
              <ol>
                <li>
                  Cornell Legal Information Institute, <Ext href={src.cfr93}>47 CFR 9.3, Definitions, including &quot;multi-line telephone system&quot;</Ext>
                </li>
                <li>
                  Cornell Legal Information Institute, <Ext href={src.cfr916}>47 CFR 9.16, General obligations for multi-line telephone systems</Ext>
                </li>
                <li>
                  Cornell Legal Information Institute, <Ext href={src.cfr917}>47 CFR 9.17, Compliance dates</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.karisLaw}>Multi-line telephone systems: Kari&apos;s Law and RAY BAUM&apos;S Act 911 requirements</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.fccPorting}>Porting: keeping your phone number when you change providers</Ext>
                </li>
                <li>
                  Grandstream, <Ext href={src.gxp2170}>GXP2170 product page</Ext>
                </li>
                <li>
                  Grandstream, <Ext href={src.gxpFaq}>GXP21xx FAQ</Ext>
                </li>
              </ol>
              <p className="disc">
                Published {publishedLabel}. Plan features, phone models and 911 rules change, so check the linked sources and your own provider for the
                latest. Business examples in this guide are illustrative, not customer stories. Nothing here is legal advice. Spotted an error? Tell us at{" "}
                <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="pbx-final">
          <div className="wrap">
            <div className="final-in">
              <div>
                <h2 id="pbx-final">
                  Want more callers to reach someone? <b>Start with what they hear today.</b>
                </h2>
                <p>
                  Run the free Rush Hour Call Test, then talk to us about what you found.
                  <br />
                  We&apos;ll help you work out whether it&apos;s the settings, the capacity or the phones.
                </p>
              </div>
              <div className="ctas">
                <Link className="btn btn-grad" href="/contact-us">
                  Request a free consultation
                </Link>
                <a className="btn btn-ghost" href={tel}>
                  Call {business.phone.display}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
