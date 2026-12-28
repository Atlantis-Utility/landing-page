import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Faq, SetupBuilder, Toc, type FaqItem } from "./interactive";
import "./multi-line-phone-systems-small-business.css";

// "The Multi Line Phone Systems Small Business Teams Actually Need". A
// long-form guide with its own layout (hero, contents, five roles, six setups,
// "Build your setup" planner, phone table, quote checklist, printable Small
// Business Phone Setup Planner, FAQ), so it has its own page rather than the
// plain PostPage. Its card on /blog and in the sitemap still comes from
// src/content/posts.ts. Styles: multi-line-phone-systems-small-business.css,
// all scoped to .avp.

const slug = "multi-line-phone-systems-small-business";
export const metadata = postMetadata(slug);

const published = "2026-12-23";
const publishedLabel = "December 23, 2026";
const heroImage = "/images/blog/small-business-multi-line-phone-system-who-answers.jpg";

const tel = `tel:${business.phone.tel}`;
const plannerPdf = "/images/blog/small-business-phone-setup-planner.pdf";

const src = {
  sba: "https://advocacy.sba.gov/wp-content/uploads/2026/02/FINAL_FAQsAboutSmallBusiness_2026_012826.pdf",
  census: "https://www.census.gov/library/stories/2025/05/small-business-week.html",
  fccMlts: "https://www.fcc.gov/mlts-911-requirements",
  cfr916: "https://www.law.cornell.edu/cfr/text/47/9.16",
  usc2511: "https://www.law.cornell.edu/uscode/text/18/2511",
  caPenal632: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=632",
  fccPorting: "https://www.fcc.gov/consumers/guides/porting-keeping-your-phone-number-when-you-change-providers",
  gxpAdmin: "https://documentation.grandstream.com/knowledge-base/gxp21xx-series-administration-guide/",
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
    <figure data-reveal="fade">
      <Image src={src} alt={alt} width={1600} height={900} unoptimized />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

// A table whose first column is the row heading. `labels` are the column
// headings; the others also label the cells on small screens.
type Row = ReactNode[];
function Table({ caption, labels, rows }: { caption: string; labels: string[]; rows: Row[] }) {
  return (
    <div data-reveal="fade" className="tbl">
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
          {rows.map(([head, ...cells], r) => (
            <tr key={r}>
              <th scope="row">{head}</th>
              {cells.map((c, i) => (
                <td key={labels[i + 1]} data-l={labels[i + 1]}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="tick">
      {items.map((t) => (
        <li key={t}>
          <CheckCircle />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

const toc = [
  { id: "what-counts", label: "What counts as small?" },
  { id: "who-answers", label: "Start with who answers" },
  { id: "six-setups", label: "Six setups" },
  { id: "need-now", label: "Need now, add later" },
  { id: "build-your-setup", label: "Build your setup" },
  { id: "which-phone", label: "Which phone where" },
  { id: "lines-nobody-counts", label: "Lines nobody counts" },
  { id: "before-you-buy", label: "Before you buy" },
  { id: "read-a-quote", label: "Read a quote" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "near-you", label: "Near you?" },
  { id: "planner", label: "Free planner" },
  { id: "faq", label: "FAQ" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
];

const systemTypes: Row[] = [
  [
    "A traditional multi-line phone",
    "One location with simple calling, using the 2-line and 4-line models sold in stores",
    "Carriers are retiring the copper lines many of them depend on",
  ],
  [
    <>
      A <Link href="/hosted-voip-pbx">hosted phone system</Link>
    </>,
    "Teams that share calls, work from more than one place or want the business number on their cell phones",
    "A stable internet connection. This is what most of this guide describes",
  ],
  [
    "The system you already have",
    "Businesses with a phone system on site",
    <>
      Whether it can still be supported or connected to a modern phone service. See our guide to{" "}
      <Link href="/blog/pbx-phone-system">PBX phone systems</Link>
    </>,
  ],
];

const fiveRoles: Row[] = [
  [
    "The front desk",
    "Receptionist, office manager, host stand, service counter",
    "See who is busy, then hold, transfer and park calls",
    "A desk phone with plenty of keys that show who is on a call, or an attendant console on screen",
  ],
  [
    "The specialists",
    "Owner, advisor, estimator, provider, account manager",
    "Their own extension, a direct number if needed, quick voicemail and calls on their cell when out",
    "A mid-range desk phone plus the mobile app",
  ],
  [
    "The movers",
    "Shop floor, warehouse, kitchen, maintenance, retail staff",
    "Answer calls anywhere they actually work, and hear announcements",
    "A cordless handset with coverage tested where they work, plus paging",
  ],
  [
    "The field team",
    "Technicians, agents, drivers, sales reps, remote staff",
    "The business number on their cell, with calls that follow them",
    "The mobile app, sometimes the desktop app",
  ],
  [
    "Shared spaces",
    "Lobbies, break rooms, conference rooms, staff who rarely use the phone",
    "A way for anyone to reach someone inside the business and dial 911",
    "A simple shared desk phone",
  ],
];

// Plan column checked against the compare table in src/content/plans.ts.
const setupPlans: Row[] = [
  ["Owner and a few people", "Basic", "Ring groups, simultaneous ring (Pro)"],
  ["Front desk office", "Pro", "Call queues, attendant console (Premium)"],
  ["Shop floor or counter", "Pro", "Overhead paging, business texting"],
  ["Office with a field team", "Pro", "AI receptionist add-on"],
  ["Phone-heavy team", "Premium", "More business texts, AI receptionist add-on"],
  ["More than one location", "Depends on the features you need", "Enterprise for multi-site management"],
];

const dayOne = [
  "A main business number everyone shares, with the numbers you want to keep moved over",
  "A phone menu and business hours routing, so callers hear your hours and reach the right person",
  "A plan for when the right person is busy, nobody answers or you are closed",
  "Voicemail to email, so messages don't sit unheard",
  "The mobile app for anyone who isn't always at a desk",
  "A plan for internet and power outages, set up before you need it",
  "911 location details set up for each location and phone",
];

// Every phone links to its page under /products (slugs in src/content/products.ts).
const whichPhone: Row[] = [
  [
    "A busy front desk",
    "Keys with lights that show who is on a call, a large screen, headset support",
    <>
      <Link href="/products/grandstream-gxp2160">Grandstream GXP2160</Link> (6 line keys and 24 on-screen busy lamp field keys) or{" "}
      <Link href="/products/grandstream-gxp2170">GXP2170</Link> (12 line keys and 48 on-screen busy lamp field keys).{" "}
      <Link href="/products/yealink-t54w">Yealink SIP-T54W</Link>, which takes up to three EXP50 expansion modules for more keys
    </>,
  ],
  [
    "A manager or specialist",
    "A clear screen, Bluetooth for a headset, Wi-Fi where there is no network cable",
    <>
      <Link href="/products/yealink-t54w">Yealink SIP-T54W</Link> or <Link href="/products/yealink-t53w">SIP-T53W</Link>, both with Wi-Fi and
      Bluetooth built in
    </>,
  ],
  [
    "An everyday desk",
    "A simple, reliable phone for light to medium calling",
    <>
      <Link href="/products/grandstream-gxp1620">Grandstream GXP1620</Link> or <Link href="/products/grandstream-gxp1625">GXP1625</Link>
    </>,
  ],
  [
    "A shared space",
    "Simple to use and easy to dial 911 from",
    <>
      <Link href="/products/yealink-t53">Yealink SIP-T53</Link>, <Link href="/products/grandstream-gxp1610">Grandstream GXP1610</Link> or{" "}
      <Link href="/products/grandstream-gxp1615">GXP1615</Link>
    </>,
  ],
  [
    "Staff on the move",
    "Cordless handsets that work as part of the phone system",
    <>
      <Link href="/products/yealink-w73p">Yealink W73P</Link>, with a <Link href="/products/yealink-w70b">W70B</Link> base for up to 10 handsets.
      For large spaces, a Yealink W80 system run by a <Link href="/products/yealink-w80dm">W80DM</Link>, with up to 30 base stations and 100
      handsets
    </>,
  ],
  [
    "An executive desk",
    "A large touch screen and a premium feel",
    <>
      <Link href="/products/yealink-t57w">Yealink SIP-T57W</Link>, with a 7-inch touch screen
    </>,
  ],
  [
    "A fax machine, alarm or older analog phone",
    "An adapter that connects analog devices to the new system",
    <>
      <Link href="/products/grandstream-ht801-v2">Grandstream HT801 V2</Link> (one device) or{" "}
      <Link href="/products/grandstream-ht802-v2">HT802 V2</Link> (two devices). See <a href="#lines-nobody-counts">the next section</a> before you
      connect an alarm or elevator phone
    </>,
  ],
];

const quoteChecks: [string, string][] = [
  ["Users", "Does the number match the people on your role list? How are shared phones in lobbies and break rooms handled?"],
  ["Phones", "Is each phone matched to a person or a job?"],
  ["Your current phones", "Which of your current phones and headsets can stay?"],
  ["Features", "Which features come with the plan, and which are add-ons?"],
  ["Call handling", "What happens when the right person is busy, when nobody answers, after hours and during an outage?"],
  ["Numbers", "Which numbers are moving, including fax and alarm lines? Is the transfer included?"],
  ["Devices on copper lines", "Who identifies each device, who confirms the replacement and who tests it?"],
  ["On-site work", "Does your office need new cabling, power for phones, network equipment or a cordless coverage check?"],
  ["911", "Who sets up and keeps the location details for each phone?"],
  ["Setup and testing", "Who builds your phone menu, ring groups and business hours? What is tested before the phones arrive?"],
  ["Admin and security", "Who can make changes? How do you remove a former employee? Can international calling be limited?"],
  ["Timeline", "When do the phones arrive, and when do your numbers move?"],
  ["Taxes and fees", "Are they shown or estimated? Listed plan prices often leave them out."],
  ["Support", "Support hours, the number to call and who helps after go-live"],
  ["Your current service", "Any early termination fees, and when it is safe to cancel"],
];

const signOff = [
  "Call each of your numbers from an outside phone, including any that just moved",
  "Call a customer or a cell phone and check that your business number shows",
  "Dial a coworker by extension, then hold and transfer a call",
  "Let a call ring with nobody answering, and after hours, and check where it goes",
  "Leave a voicemail and check that it arrives by email",
  "Make and take a call in the mobile app",
  "Walk the building with each cordless handset",
  "Confirm the 911 location details for each phone, without calling 911",
  "Have your alarm company or elevator contractor confirm their devices work",
];

// Quotes from src/content/reviews.ts (our Google reviews); names left out on purpose.
const quotes = [
  { q: "Very reliable company, always easy to get a hold of and very pleasant to deal with.", by: "Google review" },
  { q: "Atlantis utility goes above and beyond. If there was an option to give more than five stars they would get.", by: "Google review" },
  { q: "Extremely knowledgeable and professional!", by: "Google review" },
];

// `a` is the answer (also used in the FAQ structured data); `more` is the
// extra line of links the page shows under some answers.
const faqs: FaqItem[] = [
  {
    q: "What is the best multi line phone system for a small business?",
    a: [
      "The one that fits how your team takes calls.",
      "For most small businesses today, that is a hosted system with a shared main number, a phone menu, voicemail to email and a mobile app, plus the right phone for each role.",
    ],
  },
  {
    q: "How many lines does a small business need?",
    a: [
      "Count the outside calls that overlap in your busiest hour, not the number of people on staff.",
      "Many small offices need fewer calls at once than they have people.",
    ],
    more: (
      <>
        Our guide to <Link href="/blog/multi-line-phone-system">multi line phone systems</Link> shows a quick way to estimate it, and our upcoming guide
        to {/* TODO link /blog/voip-lines when live */}how many VoIP lines you need goes deeper.
      </>
    ),
  },
  {
    q: "Can several people answer the same business number?",
    a: [
      "Yes.",
      "A business phone system can send calls from one number to several people, in an order you choose, with a plan for when nobody answers.",
      "On Atlantis, ring groups and hunt groups start on our Pro plan.",
    ],
  },
  {
    q: "Do I need a desk phone for every employee?",
    a: [
      "No.",
      "Every Atlantis plan includes the mobile app, so people who work away from a desk can use the business number on their cell phone.",
      "Desk phones make the most sense for front desks, shared spaces and people who spend most of the day at a desk.",
    ],
  },
  {
    q: "Is a 2-line or 4-line phone enough for a small business?",
    a: [
      "It can be for one or two people with simple calling and few overlapping calls.",
      "Once several people share calls, transfer callers or work from different places, call routing features matter more than the number of buttons.",
    ],
    more: (
      <>
        Our upcoming guide asks {/* TODO link /blog/2-line-phone-system when live */}whether a 2-line phone system is enough.
      </>
    ),
  },
  {
    q: "What is the best phone system for recording small business calls?",
    a: [
      "One with call recording that fits your training needs and lets you control who can listen.",
      "On Atlantis, call recording starts on our Pro plan.",
      "Check the federal and state consent rules before you switch it on.",
    ],
  },
  {
    q: "Will my fax machine and alarm keep working?",
    a: [
      "Fax machines usually connect through an adapter or move to fax to email.",
      "Fire alarms, security alarms and elevator phones have their own rules, so the replacement is confirmed and tested before the old line is canceled.",
    ],
  },
  {
    q: "How long does it take to switch?",
    a: [
      "It depends on how many phones and numbers you have.",
      "With Atlantis, you get an estimated timeline with your quote, and number transfers depend on your current carrier.",
    ],
  },
];

const related = [
  {
    href: "/blog/multi-line-phone-system",
    k: "Phone Systems",
    title: "How a Multi Line Phone System Helps Your Team Handle More Calls",
    body: 'What "line" really means, what callers hear when you are busy, and a free test.',
  },
  {
    href: "/blog/pbx-phone-system",
    k: "Phone Systems",
    title: "How a PBX Phone System Works and Which Type Fits Your Business",
    body: "What a PBX does, the four ways to run one, and whether to keep or replace yours.",
  },
  {
    href: "/blog/copper-line-retirement",
    k: "Copper Lines",
    title: "Copper Line Retirement",
    body: "What the copper shutdown means for your phones, alarms and fax lines.",
  },
  {
    href: "/blog/what-to-expect-when-switching-phone-systems",
    k: "Switching",
    title: "What to Expect When You Switch Business Phone Systems",
    body: "How a switch works, step by step, so nothing gets missed.",
  },
];

function Setup({
  id,
  n,
  title,
  who,
  start,
  add,
  watch,
}: {
  id: string;
  n: number;
  title: string;
  who: ReactNode;
  start: ReactNode;
  add: ReactNode;
  watch: ReactNode;
}) {
  return (
    <div className="setup" id={id}>
      <h3>
        <span className="sn">{n}</span>
        {title}
      </h3>
      <dl>
        <dt>Who</dt>
        <dd>{who}</dd>
        <dt>Start with</dt>
        <dd>{start}</dd>
        <dt>Add when needed</dt>
        <dd>{add}</dd>
        <dt>Watch for</dt>
        <dd>{watch}</dd>
      </dl>
    </div>
  );
}

export default function SmallBusinessMultiLinePost() {
  const post = getPost(slug)!;
  const path = postPath(post);
  const url = absoluteUrl(path);
  const description = post.metaDescription ?? post.summary;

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
          wordCount: 5417,
          keywords: [
            "multi line phone systems small business",
            "multi line phone systems for small business",
            "small business multi line phone system",
            "multi line phone system for business",
            "best multi line phone system for small business",
            "small business phone system",
            "office phone system with multiple lines",
            "small business phone system with cordless handsets",
            "business multi line phone system",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "Business telephone system" },
            { "@type": "Thing", name: "Multi-line telephone system" },
            { "@type": "Thing", name: "Small business" },
            { "@type": "Thing", name: "IP phone" },
            { "@type": "Thing", name: "Number porting" },
          ],
        },
        {
          ...webPageSchema("WebPage", path, post.title, description),
          breadcrumb: { "@id": `${url}#breadcrumb` },
        },
        breadcrumbSchema("/blog", { name: post.title, path }),
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })),
        },
      ]}
    >
      <div className="avp" id="multi-line-phone-systems-small-business">
        {/* Hero */}
        <section className="hero" aria-labelledby="sb-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">Multi Line Phone Systems for Small Business</span>
                </nav>
                <h1 id="sb-title">
                  The Multi Line Phone Systems <b>Small Business Teams Actually Need</b>
                </h1>
                <p className="hero-lede">
                  Plan your phone system around the people who answer: the right phone for each person, the features to start with, and a free planner to
                  map it out.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={published}>{publishedLabel}</time>
                  </span>
                  <span>23 min read</span>
                  <span>By the Atlantis team</span>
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
              <div data-intro className="hero-img">
                <Image
                  src={heroImage}
                  alt="A smiling front desk employee answering a call on a desk phone"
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
                <p className="lead">&ldquo;I called yesterday and nobody picked up.&rdquo;</p>
                <p>Most small business owners have heard some version of that from a customer.</p>
                <p>And most of the time, someone was at work.</p>
                <p>The front desk was already on a call, the owner was out on a job, or the one phone that rings sat on an empty desk over lunch.</p>
                <p>More lines wouldn&apos;t have saved that call.</p>
                <p>A plan for who picks up next would have.</p>
                <p>
                  <strong>
                    The multi line phone system a small business needs is one that rings the right person first, tries someone else when they&apos;re busy
                    and reaches people who are away from their desk.
                  </strong>
                </p>
                <p>
                  For most small teams, that means a hosted system with one shared number, a phone chosen for each person&apos;s job and a clear rule for
                  calls nobody is free to answer.
                </p>
                <p>
                  This guide walks you through planning it person by person: which phone goes on which desk, the features to start with, the lines people
                  forget and how to read a quote before you sign.
                </p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">The short version</span>
                  <ol className="qsteps">
                    <li>Plan your system around people and their jobs, not around a number of lines.</li>
                    <li>
                      Not everyone needs a desk phone. Some people need a front desk phone with lots of keys, some need a cordless handset and some only need
                      the mobile app.
                    </li>
                    <li>
                      Start with the features that fix problems you already have. If callers already wait, you may need a call queue on day one. If nobody
                      needs recorded calls or CRM integrations, those can wait.
                    </li>
                    <li>Find every device that still uses a phone line, like fax machines, alarm panels, elevator phones and gate call boxes.</li>
                    <li>Ask for one itemized quote that shows every phone, every feature and who is responsible for what.</li>
                  </ol>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="what-counts">
                  <span className="n">01</span>What Counts as a Small Business Phone System?
                </h2>
                <p className="answer">
                  <strong>&quot;Small business&quot; covers a lot of ground.</strong>
                </p>
                <p>
                  For research, the US Small Business Administration counts any independent business with fewer than 500 employees as small (
                  <Ext href={src.sba}>SBA Office of Advocacy, 2026</Ext>).
                </p>
                <p>
                  Yet most are tiny: 55.7% of US business locations with paid staff had fewer than five employees in 2022 (
                  <Ext href={src.census}>US Census Bureau</Ext>).
                </p>
                <p>So the right small business phone system depends less on your size than on how your people handle calls.</p>
                <p>
                  <strong>At Atlantis Utility, we define a multi line phone system as a business phone setup that can manage several calls at the same time.</strong>
                </p>
                <p>
                  For a small business, that usually means one or more business numbers shared by a team, with rules for who answers each call and what
                  happens when everyone is busy.
                </p>
                <p>
                  If you&apos;re new to the idea, start with{" "}
                  <Link href="/blog/multi-line-phone-system">how a multi line phone system helps your team handle more calls</Link>.
                </p>
                <p>This guide is about what to buy.</p>

                <h3 id="system-types">Hosted, traditional or the system you already have?</h3>
                <p>Before you pick phones, decide what they will connect to.</p>
                <Table
                  caption="Hosted, traditional or the system you already have"
                  labels={["Type", "Can suit", "Check first"]}
                  rows={systemTypes}
                />

                {/* 02 */}
                <h2 data-reveal="lines" id="who-answers">
                  <span className="n">02</span>Start With Who Answers, Not How Many Lines
                </h2>
                <p className="answer">
                  <strong>Counting lines first leads to two common mistakes.</strong>
                </p>
                <p>One is buying a phone with more buttons when the real problem is where calls go.</p>
                <p>The other is buying a desk phone for every person when half the team is rarely at a desk.</p>
                <p>Instead, write down everyone who makes or takes business calls, then sort them by how they work.</p>
                <p>In most small businesses, people fall into five roles:</p>
                <Figure
                  src="/images/blog/small-business-phone-system-five-roles.webp"
                  alt="A small office where one person takes a call at her desk while colleagues handle other work"
                >
                  Plan by person, not by line.
                  <br />
                  Most small business teams fit five roles.
                </Figure>
                <Table
                  caption="Five roles in a small business phone system"
                  labels={["Role", "Who it usually is", "What they need most", "What usually fits"]}
                  rows={fiveRoles}
                />
                <p>Once your team is sorted, you know how many of each kind of phone you need and which features matter.</p>
                <p>
                  A five-person business might need one front desk phone, two mid-range desk phones and two people on the mobile app, not five identical
                  desk phones.
                </p>
                <p>Keep your list.</p>
                <p>
                  It is the most useful thing you can bring to a phone system quote, and the <a href="#planner">free planner</a> gives you a page to write it
                  on.
                </p>

                {/* 03 */}
                <h2 data-reveal="lines" id="six-setups">
                  <span className="n">03</span>Six Small Business Setups and What Each One Needs
                </h2>
                <p className="answer">
                  <strong>Most small businesses look like one of these six setups, or a mix of two.</strong>
                </p>
                <p>Find the closest one, then adjust it for your team.</p>
                <p>For each one we name the Atlantis plan that includes the features it needs.</p>
                <p>The features you need decide the plan, not your industry.</p>

                <Setup
                  id="setup-owner"
                  n={1}
                  title="The owner and a few people"
                  who={<p>Two to five people, with the owner often out with clients.</p>}
                  start={
                    <>
                      <p>
                        One main number, a phone menu, a direct extension for each person, voicemail to email, business hours routing and the mobile app, so
                        the owner can answer the business number from a cell phone.
                      </p>
                      <p>On Atlantis, all of this comes with the Basic plan.</p>
                      <p>See our upcoming guide to the {/* TODO link /blog/auto-attendant when live */}auto attendant.</p>
                    </>
                  }
                  add={
                    <>
                      <p>If more than one person needs to answer the same calls, you will want ring groups or simultaneous ring.</p>
                      <p>Both start on our Pro plan.</p>
                    </>
                  }
                  watch={
                    <>
                      <p>Personal cell numbers on business cards.</p>
                      <p>Once customers have them, it&apos;s hard to take them back.</p>
                    </>
                  }
                />

                <Setup
                  id="setup-front-desk"
                  n={2}
                  title="The front desk office"
                  who={<p>One or two people answer for everyone, as in many medical and dental offices, law firms, salons and churches.</p>}
                  start={
                    <>
                      <p>A front desk phone that shows when a coworker is already on a call.</p>
                      <p>We call this busy lamp field.</p>
                      <p>The receptionist can see who is free before transferring a call.</p>
                      <p>Add a ring group for the front desk, call park and intercom.</p>
                      <p>All of these start on our Pro plan.</p>
                      <p>Hold and transfer come with every plan.</p>
                    </>
                  }
                  add={
                    <>
                      <p>Call queues with a message, on our Premium plan, if callers often wait.</p>
                      <p>
                        Premium also adds a web attendant console, which lets the receptionist answer, hold, transfer and park calls from a computer screen.
                      </p>
                    </>
                  }
                  watch={
                    <>
                      <p>Everything depending on one person.</p>
                      <p>Decide where calls go at lunch, on sick days and during the morning rush.</p>
                    </>
                  }
                />

                <Setup
                  id="setup-shop"
                  n={3}
                  title="The shop floor or service counter"
                  who={<p>Staff who move around, as in retail stores, restaurants, auto shops and warehouses.</p>}
                  start={
                    <>
                      <p>
                        A phone menu that answers common questions like hours and location, cordless handsets for people who move around, and a ring group
                        so the call reaches whoever is free.
                      </p>
                      <p>Paging and intercom, which start on our Pro plan, let staff call someone to the phone.</p>
                      <p>Overhead paging, which connects your phone system to overhead speakers, is an add-on.</p>
                    </>
                  }
                  add={
                    <>
                      <p>
                        <Link href="/business-sms">Business texting</Link> for order confirmations, appointment reminders or repair updates.
                      </p>
                      <p>Pro includes 250 business texts a month and Premium includes 1,000.</p>
                      <p>Carriers require business numbers to be registered before texting, and we walk you through it.</p>
                      <p>Get each customer&apos;s permission first.</p>
                    </>
                  }
                  watch={
                    <>
                      <p>Spots where cordless phones lose signal, like kitchens, stockrooms and rooms behind thick walls.</p>
                      <p>Make test calls where staff actually work, and ask about a repeater or another base station if a spot drops calls.</p>
                    </>
                  }
                />

                <Setup
                  id="setup-field"
                  n={4}
                  title="The office with a field team"
                  who={<p>A small office with people out on jobs, as in HVAC, plumbing, construction, property management and real estate.</p>}
                  start={
                    <>
                      <p>
                        A ring group for the office, the mobile app for everyone in the field, simultaneous ring or find me, follow me so calls reach people
                        wherever they are, and an after-hours route for emergencies.
                      </p>
                      <p>Ring groups, simultaneous ring and find me, follow me start on our Pro plan.</p>
                    </>
                  }
                  add={
                    <>
                      <p>
                        If customers often call while everyone is on a job, an <Link href="/ai-voice-agents/ai-receptionist">AI receptionist</Link> can
                        answer and send callers where you have told it to.
                      </p>
                      <p>It is an add-on on any plan.</p>
                      <p>Decide which calls it handles and which always go to a person.</p>
                    </>
                  }
                  watch={
                    <>
                      <p>Technicians calling customers from personal phones.</p>
                      <p>Calls made from the mobile app show your business number instead.</p>
                    </>
                  }
                />

                <Setup
                  id="setup-phone-heavy"
                  n={5}
                  title="The phone-heavy team"
                  who={<p>Teams where calls are the work, like scheduling desks, inside sales and support.</p>}
                  start={
                    <>
                      <p>
                        Call queues with queue messages, advanced call distribution, skill-based routing, call center reporting, CRM integrations and screen
                        pops.
                      </p>
                      <p>These start on our Premium plan.</p>
                      <p>Check that your CRM is one we connect with.</p>
                      <p>Call recording, which starts on Pro, helps with training.</p>
                    </>
                  }
                  add={<p>More business texts, or an AI receptionist for overflow and after-hours calls.</p>}
                  watch={
                    <>
                      <p>
                        The <a href="#recording">recording rules</a> where you and your callers are, good headsets and staffing for your busiest hours.
                      </p>
                      <p>See our upcoming guide to {/* TODO link /blog/voip-call-center when live */}VoIP call center solutions.</p>
                    </>
                  }
                />

                <Setup
                  id="setup-multi-site"
                  n={6}
                  title="More than one location"
                  who={<p>Franchises, practices with two offices, or a shop with a separate warehouse.</p>}
                  start={
                    <p>
                      One phone system across all your locations, so staff can dial each other by extension and transfer calls between sites, and a phone
                      menu that sends callers to the right location.
                    </p>
                  }
                  add={
                    <>
                      <p>A second location does not automatically mean our Enterprise plan.</p>
                      <p>
                        Choose it when you want multi-site management, device inventory, hoteling or key system emulation for teams used to traditional line
                        buttons.
                      </p>
                    </>
                  }
                  watch={<p>911 location details for every site and every phone that moves between them.</p>}
                />

                <Table
                  caption="Six small business setups and the Atlantis plan that includes what each needs"
                  labels={["Setup", "Atlantis plan that includes what it needs", "Add when needed"]}
                  rows={setupPlans}
                />
                <p>Most businesses are a mix, like a front desk office with two people in the field.</p>
                <p>Start with the setup that describes how most of your calls arrive.</p>
                <p>
                  Our <Link href="/industries">solutions by industry</Link> show how this works for 19 kinds of business.
                </p>

                {/* 04 */}
                <h2 data-reveal="lines" id="need-now">
                  <span className="n">04</span>Need Now, Add Later, Skip for Now
                </h2>
                <p className="answer">
                  <strong>Most small businesses can sort the long list of phone features into three groups.</strong>
                </p>
                <p>Treat this as a guide: some businesses need queues, paging or recording from day one.</p>
                <Figure src="/images/blog/small-business-phone-system-need-now-add-later.webp" alt="A hand picking up the handset of an office desk phone">
                  Start with what fixes today&apos;s problems.
                  <br />
                  Add the rest when you feel the need.
                </Figure>

                <h3 id="day-one">Need from day one</h3>
                <Ticks items={dayOne} />

                <h3 id="add-later">Add when you feel the need</h3>
                <ul className="ul">
                  <li>Call queues, once callers regularly wait for the next free person</li>
                  <li>Call recording, once you have a training or quality reason and a plan for telling callers</li>
                  <li>Business texting, once customers start asking to text you</li>
                  <li>CRM integrations and screen pops, once your team works from a CRM all day</li>
                  <li>An AI receptionist, once calls during busy hours or after hours are going unanswered</li>
                  <li>Extra numbers, such as a second location or a campaign number. Every Atlantis plan already includes one toll-free number.</li>
                </ul>

                <h3 id="skip">Usually skip at the start</h3>
                <ul className="ul">
                  <li>A desk phone for someone who works from their cell phone all day</li>
                  <li>Expansion modules, unless your front desk needs to watch more coworkers than the phone&apos;s keys can show</li>
                  <li>A separate number for every department, when a phone menu would do the same job</li>
                  <li>Reporting nobody will read. If no one will check the queue reports, you may not need the plan that includes them yet.</li>
                </ul>
                <p>A simple test: if you can&apos;t name the person who will use a phone or feature, it can probably wait.</p>
                <p>
                  Our <Link href="/features">features page</Link> lists everything, and the <Link href="/pricing">pricing page</Link> shows which plan
                  includes each feature.
                </p>

                {/* 05 */}
                <h2 data-reveal="lines" id="build-your-setup">
                  <span className="n">05</span>Build Your Setup
                </h2>
                <p className="answer">
                  <strong>Put your own team into the planner below.</strong>
                </p>
                <p>It turns your roles and needs into a starting list of phones, features and the Atlantis plan that includes them.</p>

                <SetupBuilder />

                <noscript>
                  <p>The planner needs JavaScript. Every table on this page works without it, and the free printable planner covers the same steps.</p>
                </noscript>

                {/* 06 */}
                <h2 data-reveal="lines" id="which-phone">
                  <span className="n">06</span>Which Phone Goes on Which Desk?
                </h2>
                <p className="answer">
                  <strong>
                    The best phone for your receptionist is rarely the best phone for your warehouse staff, and some people do not need a desk phone at
                    all.
                  </strong>
                </p>
                <p>Desk phones are a one-time equipment cost on your quote, so match each one to the work it will do.</p>
                <p>Here are the most common jobs in a small business, with phones from our own range:</p>
                <Table
                  caption="Which phone goes on which desk"
                  labels={["The job", "What to look for", "Phones we use for it"]}
                  rows={whichPhone}
                />
                <p>
                  The line and key counts for the Grandstream phones come from <Ext href={src.gxpAdmin}>Grandstream&apos;s own documentation</Ext>.
                </p>
                <p>
                  You can see our full range on the <Link href="/products">products page</Link>.
                </p>
                <div className="note" role="note">
                  <p>
                    <strong>Lines on a phone are not lines on your service.</strong>
                  </p>
                  <p>The number of lines, keys or accounts on a phone doesn&apos;t tell you how many outside calls your service can carry at once.</p>
                  <p>
                    Our guide to <Link href="/blog/multi-line-phone-system">multi line phone systems</Link> explains the difference.
                  </p>
                </div>

                <h3 id="existing-phones">Already have phones?</h3>
                <p>We&apos;ll check whether your current phones work with our system before you buy new ones.</p>
                <p>Write down the make and model of each phone, which ones are cordless, and any headsets or phone system box on site.</p>
                <p>Don&apos;t buy replacements until you know what can stay.</p>
                <p>
                  For the people who don&apos;t need a desk phone at all, see{" "}
                  <Link href="/blog/voip-phone">how a VoIP phone keeps your business reachable anywhere</Link> and our upcoming guide to{" "}
                  {/* TODO link /blog/wifi-voip-phone when live */}WiFi VoIP phones.
                </p>

                {/* 07 */}
                <h2 data-reveal="lines" id="lines-nobody-counts">
                  <span className="n">07</span>The Lines Nobody Counts
                </h2>
                <p className="answer">
                  <strong>Phones are not the only things plugged into your phone lines.</strong>
                </p>
                <p>Many small businesses still have devices that dial out over traditional copper lines, and they are easy to forget until they stop working.</p>
                <Figure
                  src="/images/blog/small-business-phone-lines-nobody-counts.webp"
                  alt="A corded office desk phone with a caller ID screen, the kind of phone that may still run on a copper line"
                >
                  Fax machines, alarms, elevator phones and gate call boxes often still use copper lines.
                </Figure>
                <ul className="ul">
                  <li>Fire and security alarm panels that call the monitoring center</li>
                  <li>Fax machines</li>
                  <li>Elevator emergency phones</li>
                  <li>Gate and door call boxes that ring a phone to let visitors in</li>
                  <li>Boiler, freezer and water alarms that call when something fails</li>
                  <li>Card terminals</li>
                </ul>
                <p>
                  At Atlantis, we describe POTS (plain old telephone service) lines as lines that run over copper wiring that carriers are phasing out, in
                  stages.
                </p>
                <p>Fax machines, call boxes and analog phones usually connect to the new system through a small adapter, and fax can also move to fax to email.</p>
                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    Alarms and elevator phones are different
                  </span>
                  <p>Fire alarms, security alarms and elevator phones have their own rules, so never assume a device will work just because it plugs in.</p>
                  <p>We confirm the replacement for a fire or security alarm with your monitoring company first, and check elevator phones against your local requirements.</p>
                  <p>Each device is then tested with your alarm company or elevator contractor, and copper is canceled only once everything works.</p>
                </div>
                <p>To find these lines, start with a recent phone bill and match every number on it to a phone or a device.</p>
                <p>Then walk the building with whoever looks after it, since some devices sit on a separate account.</p>
                <p>Ask about any number or cable you cannot explain before you cancel anything.</p>
                <p>
                  For more, see our <Link href="/pots-line-replacement">copper line replacement service</Link>, our guide to{" "}
                  <Link href="/blog/copper-line-retirement">copper line retirement</Link> and our upcoming guide to the{" "}
                  {/* TODO link /blog/analog-telephone-adapter when live */}analog telephone adapter.
                </p>

                {/* 08 */}
                <h2 data-reveal="lines" id="before-you-buy">
                  <span className="n">08</span>Five Things to Settle Before You Buy
                </h2>
                <p className="answer">
                  <strong>Phones and features are only half the decision.</strong>
                </p>
                <p>These five questions decide whether the system keeps working on a bad day.</p>

                <h3 id="internet">1. Your internet connection</h3>
                <p>A hosted multi line phone system needs a stable internet connection.</p>
                <p>As a planning estimate, we allow about 100 Kbps each way for every call happening at the same time.</p>
                <p>
                  Speed alone doesn&apos;t guarantee clear calls: a steady connection, wired desk phones where possible and a router that handles voice well
                  all matter.
                </p>
                <p>Our upcoming guide to {/* TODO link /blog/voip-routers when live */}VoIP routers covers what to look for.</p>

                <h3 id="outage">2. What happens in an outage</h3>
                <p>Internet-based phones need power and a working internet connection.</p>
                <p>Decide now where calls should go if either one fails.</p>
                <p>
                  With Atlantis, you can forward calls to a cell phone or another number when your phones are offline, either in the online portal or by
                  asking our team.
                </p>
                <p>Staff can also keep taking calls in the mobile app, as long as their phone has cell data or another working connection.</p>
                <p>Set this up and test it before an outage, not during one.</p>

                <h3 id="911">3. 911 at every location</h3>
                <p>Federal rules cover 911 on business phone systems.</p>
                <p>
                  Under Kari&apos;s Law, a multi-line telephone system must let anyone dial 911 directly, without a prefix like 9, and, where it can be done without new hardware or software, must notify someone,
                  such as a front desk or security office, when a 911 call is made.
                </p>
                <p>
                  These rules apply to systems made, sold or installed after February 16, 2020 (<Ext href={src.fccMlts}>FCC</Ext>).
                </p>
                <p>
                  Rules under the RAY BAUM&apos;S Act add a &quot;dispatchable location&quot; to 911 calls: the street address plus details like the floor
                  or room, so responders can find the caller.
                </p>
                <p>
                  The deadlines were January 6, 2021 for desk phones fixed in one place and January 6, 2022 for phones that move around or are used off
                  site (<Ext href={src.cfr916}>47 CFR 9.16</Ext>).
                </p>
                <p>When you buy, ask who will set up and keep the location details for each phone, including people who work from home.</p>
                <p>Our upcoming guide to {/* TODO link /blog/voip-911 when live */}VoIP 911 covers setup.</p>
                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    Never test 911 on your own
                  </span>
                  <p>Never make a test call to 911 without arranging it first with your provider and your local emergency communications center.</p>
                </div>

                <h3 id="recording">4. Call recording and consent</h3>
                <p>Call recording starts on our Pro plan and helps with training.</p>
                <p>Having the feature doesn&apos;t mean every call can be recorded, so know the rules where you and your callers are.</p>
                <p>
                  Federal law generally allows a call to be recorded when the person recording is on the call or one person on the call has agreed, with
                  exceptions, such as recording to commit a crime (<Ext href={src.usc2511}>18 U.S.C. 2511</Ext>).
                </p>
                <p>
                  California is stricter: it requires the consent of all parties to record a confidential communication (
                  <Ext href={src.caPenal632}>California Penal Code section 632</Ext>).
                </p>
                <p>Some other states have similar rules.</p>
                <p>
                  Before you switch it on, decide how callers will be told (many businesses play a short message), who can listen and how long you keep
                  recordings.
                </p>
                <p>This is general information, not legal advice.</p>

                <h3 id="numbers">5. Moving your numbers</h3>
                <p>Moving your numbers to a new provider is called porting.</p>
                <p>The FCC advises against canceling your existing service before starting service with the new company.</p>
                <p>
                  It also says your old company can&apos;t refuse to port your number because you owe them money, although you may still owe it (
                  <Ext href={src.fccPorting}>FCC</Ext>).
                </p>
                <p>With Atlantis, number transfer is included on every plan.</p>
                <p>Whether a number can move depends on the number and your current carrier.</p>
                <p>
                  We check your main, toll-free and fax numbers before you switch, and coordinate the transfer date for the ones that can move. See{" "}
                  <Link href="/number-porting">number porting</Link> or <Link href="/contact-us">contact us</Link> to check yours.
                </p>
                <p>Keep your current service active until your numbers ring on the new system.</p>
                <p>
                  If your phone service is bundled with your internet, check what else changes when you cancel, and look for early termination fees.
                </p>
                <p>
                  See our <Link href="/number-porting">number porting page</Link> and our guide to <Link href="/blog/voip-number">VoIP numbers</Link>.
                </p>

                {/* 09 */}
                <h2 data-reveal="lines" id="read-a-quote">
                  <span className="n">09</span>How to Read a Multi Line Phone System Quote
                </h2>
                <p className="answer">
                  <strong>
                    At Atlantis, you get one itemized quote before you order, listing the monthly service, the one-time equipment cost, the features included
                    and an estimated timeline.
                  </strong>
                </p>
                <p>Whether you buy a small business multi line phone system from us or from someone else, check these lines:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <caption className="sr">What to check on a multi line phone system quote</caption>
                    <thead>
                      <tr>
                        <th scope="col">On the quote</th>
                        <th scope="col">What to check</th>
                      </tr>
                    </thead>
                    <tbody>
                      {quoteChecks.map(([head, check]) => (
                        <tr key={head}>
                          <th scope="row">{head}</th>
                          <td data-l="What to check">{check}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>If a quote says &quot;lines&quot; without saying what they are, ask: it could mean phone numbers, calls at the same time or buttons on a phone.</p>
                <p>
                  For cost, see our upcoming guide on {/* TODO link /blog/how-to-choose-a-business-phone-system when live */}how to choose a business phone
                  system without overpaying.
                </p>

                <h3 id="sign-off">Before you sign off on the new system</h3>
                <p>Once your phones are plugged in and your numbers have moved, make a few test calls of your own:</p>
                <Ticks items={signOff} />

                {/* 10 */}
                <h2 data-reveal="lines" id="mistakes">
                  <span className="n">10</span>Common Mistakes When Buying a Small Business Phone System
                </h2>
                <ul className="ul">
                  <li>
                    <strong>Buying for headcount instead of roles.</strong> Ten people may need ten user accounts, but that doesn&apos;t mean ten identical
                    desk phones. Choose each phone for the work that person does.
                  </li>
                  <li>
                    <strong>Buying a phone because the box says 2-line or 4-line.</strong> Check that the whole system handles the routing and backup your
                    team needs. Many store-bought models rely on analog lines that carriers are retiring. Our upcoming guide asks{" "}
                    {/* TODO link /blog/2-line-phone-system when live */}whether a 2-line phone system is enough.
                  </li>
                  <li>
                    <strong>Canceling the old service too early.</strong> Keep it until your numbers ring on the new system and your devices have been tested.
                  </li>
                  <li>
                    <strong>Leaving the next caller to chance.</strong> Decide what happens when everyone is busy, before your first busy morning.
                  </li>
                  <li>
                    <strong>Setting it up once and never looking again.</strong> Revisit your phone menu and ring groups when you hire, change your hours or
                    open a new location.
                  </li>
                </ul>
                <p>
                  For signs your current setup is already letting customers down, see{" "}
                  <Link href="/blog/signs-your-phone-system-is-costing-you-customers">5 signs your phone system is costing you customers</Link> and{" "}
                  <Link href="/blog/real-cost-of-missed-business-calls">the real cost of missed business calls</Link>.
                </p>

                {/* 11 */}
                <h2 data-reveal="lines" id="near-you">
                  <span className="n">11</span>Looking for Multi Line Phone Systems for Small Business Near You?
                </h2>
                <p className="answer">
                  <strong>When you search for a phone system near you, you want someone who will help when something stops working.</strong>
                </p>
                <p>Many hosted phone systems are set up remotely, with phones configured before they arrive.</p>
                <p>Some offices still need someone on site, for new cabling, cordless coverage across a large building, overhead paging or older equipment.</p>
                <p>So the real question is whether your provider can set up, deliver and support what your business needs.</p>
                <p>Atlantis is based in Ventura, California, and our roots in business phone systems go back to 1984.</p>
                <p>
                  We configure, ship and support <Link href="/business-phone-systems">business phone systems</Link> for businesses across California and the
                  rest of the US, and our team works on site when a job needs it.
                </p>
                <p>Here is how it works:</p>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <b>Proposal:</b>
                      <p>One itemized quote, in plain language, before you order.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Configuration:</b>
                      <p>Your phones, numbers and call flow are set up to your specifications.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Testing:</b>
                      <p>Phones and call routes are tested before go-live.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Shipping:</b>
                      <p>Your phones arrive set up and ready to plug in.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Handover and support:</b>
                      <p>
                        You plug in and start calling, and our team is there when you need help, Monday to Friday, 8am to 5pm Pacific, at{" "}
                        {business.phone.display}.
                      </p>
                    </div>
                  </li>
                </ol>
                <div className="quotes" role="note">
                  <span className="tag">What customers say about us on Google</span>
                  {quotes.map((r) => (
                    <figure key={r.by}>
                      <blockquote>&ldquo;{r.q}&rdquo;</blockquote>
                      <figcaption>{r.by}</figcaption>
                    </figure>
                  ))}
                  <Link className="more" href="/reviews">
                    Read more reviews &rarr;
                  </Link>
                </div>
                <p>
                  For what the switch itself looks like, see{" "}
                  <Link href="/blog/what-to-expect-when-switching-phone-systems">what to expect when you switch business phone systems</Link> and our
                  upcoming guide to {/* TODO link /blog/business-phone-system-installation when live */}business phone system installation.
                </p>

                {/* 12 */}
                <h2 data-reveal="lines" id="planner">
                  <span className="n">12</span>Free Printable: The Small Business Phone Setup Planner
                </h2>
                <p className="answer">
                  <strong>A four-page worksheet to plan your system before you ask for quotes.</strong>
                </p>
                <p>
                  It covers your people and their phones, what happens when nobody answers, the features you need now and later, every number and device on
                  your phone bill, the five questions above, and the quote and sign-off checklists.
                </p>
                <p>It works whichever provider you choose.</p>
                <Figure
                  src="/images/blog/small-business-phone-setup-planner.webp"
                  alt="A business owner on a call while filling in a checklist on a clipboard"
                >
                  Four pages: people, calls, numbers and devices, and the quote and sign-off checks.
                </Figure>
                <div data-reveal="fade" className="dl" id="planner-download">
                  <div>
                    <b>
                      <Icon>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                        <rect x="6" y="14" width="12" height="8" rx="1" />
                      </Icon>
                      Small Business Phone Setup Planner
                    </b>
                    <span>Four printable pages, letter size. Free, with no email required.</span>
                  </div>
                  <a className="btn btn-grad" href={plannerPdf} download>
                    <Icon>
                      <path d="M12 15V3" />
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <path d="m7 10 5 5 5-5" />
                    </Icon>
                    Download the free planner (PDF)
                  </a>
                </div>

                {/* FAQ */}
                <h2 data-reveal="lines" id="faq">
                  <span className="n">13</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />

                {/* 14 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">14</span>Not Sure Which Setup Fits Your Team?
                  </h2>
                  <div data-reveal="fade" className="proof">
                    <div>
                      <b>1984</b>
                      <span>Our business phone roots go back to</span>
                    </div>
                  </div>
                  <p>You don&apos;t need to know which phones or features to choose before you talk to us.</p>
                  <p>
                    Start with three things: a list of the people who handle calls, the phones and devices you use today, and the problems you want your next
                    phone system to fix.
                  </p>
                  <p>A recent phone bill helps too, with payment details covered.</p>
                  <p>
                    We&apos;ll suggest the phones and features your team actually needs, show everything on one itemized quote, and set up and test your
                    system before it ships.
                  </p>
                  <p>Atlantis Utility is based in Ventura, California, and serves businesses across the US.</p>
                  <p>
                    <Link href="/contact-us">Request a free consultation</Link> or call {business.phone.display}, Monday to Friday, 8am to 5pm Pacific.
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
        <BlogServices slug={slug} />
        <section className="rel-sec" aria-labelledby="sb-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="sb-rel">More guides for choosing a phone system</h2>
              </div>
              <Link className="btn btn-ink" href="/blog">
                All guides
              </Link>
            </div>
            <div data-reveal="fade" className="rel">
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
              <h2 data-reveal="lines">Sources</h2>
              <ol>
                <li>
                  US Small Business Administration, Office of Advocacy,{" "}
                  <Ext href={src.sba}>Frequently Asked Questions About Small Business, February 2026</Ext>
                </li>
                <li>
                  US Census Bureau, <Ext href={src.census}>Small Business Week story, May 2025 (County Business Patterns 2022)</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.fccMlts}>Multi-line telephone systems: Kari&apos;s Law and RAY BAUM&apos;S Act 911 requirements</Ext>
                </li>
                <li>
                  Cornell Legal Information Institute, <Ext href={src.cfr916}>47 CFR 9.16, General obligations for multi-line telephone systems</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.fccPorting}>Porting: keeping your phone number when you change providers</Ext>
                </li>
                <li>
                  Cornell Legal Information Institute, <Ext href={src.usc2511}>18 U.S.C. 2511, Interception of wire, oral or electronic communications</Ext>
                </li>
                <li>
                  California Legislative Information, <Ext href={src.caPenal632}>Penal Code section 632</Ext>
                </li>
                <li>
                  Grandstream, <Ext href={src.gxpAdmin}>GXP21xx Series Administration Guide</Ext>
                </li>
              </ol>
              <p className="disc">
                Published {publishedLabel}. Plan features, phone models, and 911 and recording rules change, so check the linked sources and your own
                provider for the latest. The six setups are typical examples, not customer stories. Review quotes come from our Google reviews. Nothing here
                is legal advice. Spotted an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="sb-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="sb-final">
                  Bring your list of people. <b>We&apos;ll match the phones to them.</b>
                </h2>
                <p>
                  Fill in the free planner, then talk to us about what you found.
                  <br />
                  We&apos;ll show everything on one itemized quote, and test your system before it ships.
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
