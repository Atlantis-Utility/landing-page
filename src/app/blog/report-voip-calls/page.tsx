import {
  ArrowRight,
  Bank,
  ChatCircleText,
  CreditCard,
  DeviceMobile,
  IdentificationBadge,
  Money,
  Phone,
  PhoneCall,
  PhoneX,
  ShieldCheck,
  ShieldWarning,
} from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { CopyButton, Faq, Finder, Toc, type FinderItem } from "./interactive";
import "./report-voip-calls.css";

// "How to Report VoIP Scam Calls That Target Your Business". A long-form
// guide with its own layout (hero, contents, report helper, tables, template,
// printable incident report, FAQ), so it has its own page rather than the
// plain PostPage. Its card on /blog and in the sitemap still comes from
// src/content/posts.ts. Styles: report-voip-calls.css, all scoped to .avp.

const slug = "report-voip-calls";
export const metadata = postMetadata(slug);

const tel = `tel:${business.phone.tel}`;
const incidentPdf = "/images/blog/report-voip-calls-suspicious-call-incident-report.pdf";

const src = {
  ftcReport: "https://reportfraud.ftc.gov/",
  fccComplaints: "https://consumercomplaints.fcc.gov/",
  fccSpoofingGuide: "https://www.fcc.gov/consumers/guides/spoofing-and-caller-id",
  youmail:
    "https://www.prnewswire.com/news-releases/us-consumers-received-52-5-billion-robocalls-in-2025--over-4-1-billion-in-december-according-to-youmail-robocall-index-302656174.html",
  ftcImposter: "https://www.ftc.gov/news-events/news/press-releases/2026/06/ftc-data-show-people-reported-losing-3-point-5-billion-imposter-scams-2025",
  ftcSmallBiz: "https://www.ftc.gov/business-guidance/resources/scams-your-small-business-guide-business",
  google: "https://support.google.com/business/answer/6212928",
  ftcBlock: "https://consumer.ftc.gov/articles/how-block-unwanted-calls",
  ftcVoipPdf: "https://www.consumer.ftc.gov/sites/www.consumer.ftc.gov/files/how-to-stop-unwanted-calls-voip.pdf",
  ftcPhoneScams: "https://consumer.ftc.gov/articles/phone-scams",
  donotcall: "https://www.donotcall.gov/",
  ftcDnc: "https://www.ftc.gov/business-guidance/resources/qa-telemarketers-sellers-about-dnc-provisions-tsr-0",
  ftcB2b: "https://www.ftc.gov/node/84883",
  fedReg: "https://www.federalregister.gov/documents/2024/04/16/2024-07180/telemarketing-sales-rule",
  verizon7726: "https://www.verizon.com/support/knowledge-base-301493",
  ic3: "https://www.ic3.gov/",
  identityTheft: "https://www.identitytheft.gov/",
  itg: "https://docs.fcc.gov/public/attachments/DA-25-1100A2.pdf",
  att57: "https://www.att.com/support/smallbusiness/article/smb-local-long-distance/KM1065531/",
  xfinity57: "https://www.xfinity.com/support/articles/about-call-trace",
  fccSpoofingPdf: "https://www.fcc.gov/sites/default/files/caller_id_spoofing.pdf",
  bandwidth: "https://bandwidth.com/glossary/call-labeling",
  freeCallerRegistry: "https://freecallerregistry.com/",
  hiya: "https://hiya.com/products/registration",
  stir: "https://www.fcc.gov/node/228852",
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

const handset =
  "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384";

const PhoneIcon = () => (
  <Icon>
    <path d={handset} />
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

// The hero graphic: each kind of call and where to report it.
const routes = [
  { what: "Someone faked a company", whatNote: "or a government office", WhatIcon: IdentificationBadge, where: "FTC", whereNote: "ReportFraud.ftc.gov", WhereIcon: Bank },
  { what: "Robocalls or a faked number", whatNote: "including your own number", WhatIcon: PhoneX, where: "FCC", whereNote: "consumercomplaints.fcc.gov", WhereIcon: ShieldWarning },
  { what: "A scam text on a mobile phone", whatNote: "don't tap any links", WhatIcon: ChatCircleText, where: "Forward to 7726", whereNote: "it spells SPAM", WhereIcon: DeviceMobile },
  { what: "Money or card details were shared", whatNote: "this one can't wait", WhatIcon: Money, where: "Your bank first", whereNote: "then the FTC and IC3.gov", WhereIcon: CreditCard, urgent: true },
  { what: "Any suspicious call", whatNote: "to any of your business lines", WhatIcon: Phone, where: "Your phone provider", whereNote: "call blocking and call logs", WhereIcon: PhoneCall },
];

const toc = [
  { id: "where-to-report", label: "Where to report it" },
  { id: "why-voip-scam-calls", label: "Why scam calls use VoIP" },
  { id: "common-scam-calls", label: "Common scam calls" },
  { id: "during-the-call", label: "What to say on the call" },
  { id: "what-to-write-down", label: "What to write down" },
  { id: "how-to-report-voip-calls", label: "How to report, step by step" },
  { id: "provider-report-template", label: "Report for your provider" },
  { id: "after-you-report", label: "What happens next" },
  { id: "can-voip-calls-be-traced", label: "Can calls be traced?" },
  { id: "someone-using-your-number", label: "Your number is being used" },
  { id: "number-showing-as-spam", label: "Showing up as spam" },
  { id: "cut-down-scam-calls", label: "Cut down scam calls" },
  { id: "incident-report", label: "Free incident report" },
  { id: "faq", label: "FAQ" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
];

// The eight situations: shown as the "Where should I report this?" helper
// (with JavaScript) and always as the table under it.
const situations: FinderItem[] = [
  {
    what: "Someone pretended to be a company or government office",
    icon: (
      <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <line x1="17" x2="22" y1="8" y2="13" />
        <line x1="22" x2="17" y1="8" y2="13" />
      </Icon>
    ),
    where: (
      <>
        FTC at <Ext href={src.ftcReport}>ReportFraud.ftc.gov</Ext>, and tell the real company
      </>
    ),
    first: "Call the real company back on a number you already have",
  },
  {
    what: "You keep getting robocalls",
    icon: (
      <Icon>
        <path d="M16 2v6h6" />
        <path d="m22 2-6 6" />
        <path d={handset} />
      </Icon>
    ),
    where: (
      <>
        FCC at <Ext href={src.fccComplaints}>consumercomplaints.fcc.gov</Ext>, and your phone provider
      </>
    ),
    first: "Ask your provider about blocking and spam screening",
  },
  {
    what: "Someone is using your business number",
    icon: (
      <Icon>
        <path d="M14 6h8" />
        <path d="m18 2 4 4-4 4" />
        <path d={handset} />
      </Icon>
    ),
    where: "Your phone provider, then the FCC",
    first: "Check your call logs for calls your team never made",
  },
  {
    what: 'Customers see your number as "Spam Likely"',
    icon: (
      <Icon>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </Icon>
    ),
    where: "The caller ID companies (see the spam section below), and your provider",
    first: "Test your number on AT&T, Verizon and T-Mobile phones",
  },
  {
    what: "Someone on your team already sent money",
    icon: (
      <Icon>
        <rect width="20" height="12" x="2" y="6" rx="2" />
        <circle cx="12" cy="12" r="2" />
        <path d="M6 12h.01M18 12h.01" />
      </Icon>
    ),
    where: "Your bank or card company, then the FTC, then the FBI at IC3.gov",
    first: "Call the bank right now and ask them to stop or reverse it",
  },
  {
    what: "Someone shared a password or a login code",
    icon: (
      <Icon>
        <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
        <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
      </Icon>
    ),
    where: "Whoever runs that account, plus the FTC",
    first: "Change the password and turn on two-step login today",
  },
  {
    what: "A scam text came in",
    icon: (
      <Icon>
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
        <path d="M12 15h.01" />
        <path d="M12 7v4" />
      </Icon>
    ),
    where: "Forward it to 7726 if it hit a mobile phone, then report it to the FTC",
    first: "Don't tap any links in it",
  },
  {
    what: "So many calls come in that real customers can't get through",
    icon: (
      <Icon>
        <path d="m16 2 6 6" />
        <path d="m22 2-6 6" />
        <path d={handset} />
      </Icon>
    ),
    where: "Your phone provider, right away",
    first: "Tell them when it started and which numbers are being hit",
  },
];

const scams: { call: string; say: string; giveaway: ReactNode }[] = [
  {
    call: 'Fake "Google" robocall',
    say: "Your Google listing will be removed or marked closed unless you press 1",
    giveaway: (
      <>
        Google says it <Ext href={src.google}>doesn&apos;t make unsolicited sales calls from an automated system</Ext>
      </>
    ),
  },
  { call: "Directory listing", say: 'They just want to "confirm" your business details', giveaway: "A bill shows up later for a listing nobody ordered" },
  { call: "Utility shutoff", say: "Your power, gas or water gets cut off today unless you pay now", giveaway: "Pay-right-now pressure, often by gift card, wire or crypto" },
  { call: "Fake invoice", say: "You owe money for an ad, a listing or supplies", giveaway: "Nobody on your team remembers ordering it" },
  { call: "Tech support or website", say: "Your computer has a virus, or your domain is about to expire", giveaway: "They want remote access to a computer, or payment today" },
  { call: "Bank or card company", say: 'There\'s fraud on your account and they need to "verify" you', giveaway: "They ask for login codes, passwords or full card numbers" },
  { call: "Government or police", say: "You owe a fine or tax, or someone is in trouble", giveaway: "Threats, a deadline and a strange way to pay" },
  {
    call: '"New bank details" from a supplier',
    say: "A vendor has changed banks, so pay the next invoice to a new account",
    giveaway: "The change comes by phone or email, not on a call you made",
  },
];

const writeDown = [
  "The number on your caller ID",
  "Which of your numbers or extensions they called",
  "The date, the time and your time zone",
  'Who they said they were, and any name or "badge number" they gave',
  "What they wanted, and how they wanted to be paid",
  "Any callback number, website or email address",
  "Whether it was a recording or a live person",
];

const template = `Subject: Suspicious calls to [business name], account [number]

Hi, we're getting suspicious calls and would like help blocking and looking into them.

Number that showed on caller ID: [ ]
Our number or extension that was called: [ ]
Date, time and time zone: [ ]
How many times: [ ]
What the caller wanted: [ ]
Callback number they gave: [ ]
Recording or live person: [ ]
What we've already done: [blocked the number / reported to FTC / reported to FCC]

Can you tell us what you can see on your side, and what else we should turn on to protect our lines?

Thanks,
[Name, job title, best contact number]`;

const incident: { title: string; items: string[] }[] = [
  {
    title: "Call details",
    items: [
      "Date, time and time zone",
      "Our number or extension that was called",
      "Number on caller ID",
      "Who they said they were",
      "Callback number they gave",
      "What they asked for",
      "Recording or live person?",
    ],
  },
  {
    title: "What we saved",
    items: [
      "Call history or call detail record",
      "Voicemail, or a recording made where it's allowed",
      "Texts or screenshots",
      "Payment records, if money was involved",
    ],
  },
  {
    title: "What we did",
    items: [
      "Told the manager",
      "Contacted our phone provider",
      "Reported to the FTC (scam) or FCC (robocall or faked number)",
      "Called the bank or our IT person, if needed",
    ],
  },
];

const faqs = [
  {
    q: "How do I report a VoIP number?",
    a: [
      "Tell your phone provider so they can block it.",
      "Then report it to the FTC at ReportFraud.ftc.gov if it was a scam, or to the FCC at consumercomplaints.fcc.gov if it was a robocall or a faked number.",
      "Include the number, the number they called, the date and time, and what they said.",
      "The steps are the same whether the number is VoIP, mobile or a landline.",
    ],
  },
  {
    q: "Can VoIP calls be traced?",
    a: [
      "Yes.",
      "Phone companies can trace a call back through each network it passed through, and the Industry Traceback Group does this for reported illegal calls.",
      "Police can get records through the legal process.",
      "You usually can't trace one yourself, and the number on your screen may be faked.",
    ],
  },
  {
    q: "Does reporting a call actually do anything?",
    a: [
      "One report rarely stops the calls on its own.",
      "But reports are how regulators and phone companies find the people behind them, and the FTC shares reported numbers with phone companies to improve call blocking.",
    ],
  },
  {
    q: "Can VoIP calls be blocked?",
    a: [
      "Yes.",
      "Most business phone systems let you block specific numbers and anonymous callers, and many offer spam screening.",
      "Because scammers switch numbers, blocking works best together with a phone menu and a clear rule for your team.",
    ],
  },
  {
    q: "Does the Do Not Call Registry protect my business number?",
    a: [
      "Mostly not.",
      "Under FTC rules, most sales calls to businesses are exempt from the Do Not Call provisions.",
      "But lying in a business-to-business sales call is still against the rules, so report dishonest calls to the FTC.",
    ],
  },
  {
    q: "Is it illegal to fake caller ID?",
    a: [
      "It is when it's done to cheat people, cause harm or wrongly get something of value.",
      "Some changes are legal, like a business showing its main number when an employee calls from a cell phone.",
    ],
  },
  {
    q: "Should I call back a number that called my business?",
    a: [
      "Not if you think it was a scam.",
      "The number may be faked and belong to someone innocent, or calling back may tell the scammer your line is active.",
      "If the caller said they're from a company you deal with, call that company on a number you already have.",
    ],
  },
  {
    q: "What should I do if someone on my team already paid a scammer?",
    a: [
      "Call your bank or card company right away, change any passwords that were shared, and report it to the FTC and to the FBI at IC3.gov.",
      "Keep every receipt, message and call record.",
      "Watch out for anyone who contacts you offering to get the money back for a fee.",
      "That's a common follow-up scam.",
    ],
  },
];

const related = [
  { href: "/blog/voip-number", k: "Business VoIP", title: "What Is a VoIP Number? How It Works and Why Businesses Use One", body: "How VoIP numbers work, texting, costs and keeping your number when you switch." },
  { href: "/blog/voip-services", k: "Business VoIP", title: "How to Pick VoIP Services That Fit Your Business", body: "What's included, what to check and how to compare quotes fairly." },
  { href: "/blog/real-cost-of-missed-business-calls", k: "Customer Experience", title: "The Real Cost of Missed Business Calls", body: "What unanswered calls cost a small business, and simple ways to fix it." },
  { href: "/blog/voip-caller", k: "Business VoIP", title: "What Is a VoIP Caller and How to Get Customers to Pick Up", body: "What \"VoIP caller\" on your screen means, and how to get your own calls answered." },
];

export default function ReportVoipCallsPost() {
  const post = getPost(slug)!;
  const path = postPath(post);
  const url = absoluteUrl(path);

  return (
    <PageShell
      schema={[
        {
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: post.title,
          description: post.metaDescription ?? post.summary,
          url,
          mainEntityOfPage: url,
          image: { "@type": "ImageObject", url: absoluteUrl(post.image), width: 1600, height: 900 },
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: "en-US",
          articleSection: post.category,
          wordCount: 4595,
          keywords: [
            "how to report voip calls",
            "report voip scam calls",
            "voip scam calls",
            "how to report a voip number",
            "can voip calls be traced",
            "can voip calls be blocked",
            "how to block voip calls",
            "caller id spoofing",
            "business number showing as spam",
            "stir/shaken",
            "robocalls",
            "reportfraud.ftc.gov",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "Scam calls" },
            { "@type": "Thing", name: "Robocalls" },
            { "@type": "Thing", name: "Caller ID spoofing" },
            { "@type": "Thing", name: "Business VoIP" },
          ],
        },
        breadcrumbSchema("/blog", { name: post.title, path }),
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") } })),
        },
      ]}
    >
      <div className="avp" id="report-voip-calls">
        {/* Hero */}
        <section className="hero" aria-labelledby="arc-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">Report VoIP Calls</span>
                </nav>
                <h1 id="arc-title">
                  How to Report VoIP Scam Calls <b>That Target Your Business</b>
                </h1>
                <p className="hero-lede">
                  What to say on the call, what to save, where each report goes, and how to keep your own business number from being mistaken for spam.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={post.date}>December 16, 2026</time>
                  </span>
                  <span>18 min read</span>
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
              <figure data-reveal="fade" className="route" aria-labelledby="route-title">
                <p className="route-eyebrow">
                  <ShieldCheck size={15} weight="bold" aria-hidden="true" />
                  How to report VoIP scam calls
                </p>
                <p id="route-title" className="route-title">
                  Pick what happened. <span>Send it to the right place.</span>
                </p>
                <div className="route-head" aria-hidden="true">
                  <span>What happened</span>
                  <span>Where it goes</span>
                </div>
                <ul className="route-list">
                  {routes.map(({ what, whatNote, WhatIcon, where, whereNote, WhereIcon, urgent }) => (
                    <li key={what} className={urgent ? "urgent" : undefined}>
                      <div className="route-what">
                        <span className="route-ic">
                          <WhatIcon size={17} weight="bold" aria-hidden="true" />
                        </span>
                        <span>
                          <b>{what}</b>
                          <small>{whatNote}</small>
                        </span>
                      </div>
                      <span className="route-arrow" aria-hidden="true">
                        <ArrowRight size={14} weight="bold" />
                      </span>
                      <div className="route-where">
                        <span className="route-ic">
                          <WhereIcon size={17} weight="bold" aria-hidden="true" />
                        </span>
                        <span>
                          <b>{where}</b>
                          <small>{whereNote}</small>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </figure>
            </div>
          </div>
        </section>

        {/* Body */}
        <section className="body">
          <div className="wrap">
            <div className="layout">
              <Toc items={toc} />

              <article className="col art">
                <p className="lead">
                  If someone calls your business pretending to be your bank, your power company or Google, you don&apos;t need to figure out whether they
                  used a VoIP number before you report them.
                </p>
                <p>You need three things: what they wanted, what number showed up on your phone, and where to send the report.</p>
                <p>
                  <strong>Here&apos;s how to report VoIP calls that target your business:</strong>
                </p>
                <ul className="ul">
                  <li>
                    <strong>Scams and fake companies:</strong> report them to the FTC at <Ext href={src.ftcReport}>ReportFraud.ftc.gov</Ext>.
                  </li>
                  <li>
                    <strong>Robocalls and faked caller ID:</strong> report them to the FCC at <Ext href={src.fccComplaints}>consumercomplaints.fcc.gov</Ext>.
                  </li>
                  <li>
                    <strong>Your phone provider:</strong> call them to block the number and look into the calls.
                  </li>
                  <li>
                    <strong>Money already sent, or card details shared:</strong> call your bank or card company right now, before anything else.
                  </li>
                </ul>
                <p>Before you delete anything, save the call history, the voicemail and any texts.</p>
                <p>One more thing... the number on your caller ID may belong to someone who had nothing to do with the call.</p>
                <p>Scammers fake numbers all the time.</p>
                <p>That&apos;s why blocking one number rarely solves the problem on its own.</p>
                <p>
                  Below, we&apos;ll walk through what to say on the call, what to write down, where each report goes, and how to keep your own business
                  number from being mistaken for spam.
                </p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">The short version</span>
                  <ol className="qsteps">
                    <li>Hang up and don&apos;t press any buttons.</li>
                    <li>Write down the number that called, the number they called, the time and what they wanted.</li>
                    <li>Tell your phone provider.</li>
                    <li>Report scams to the FTC and robocalls or faked numbers to the FCC.</li>
                    <li>If money or passwords were involved, call your bank and change those passwords today.</li>
                  </ol>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="where-to-report">
                  <span className="n">01</span>Where to Report VoIP Scam Calls: Pick What Happened
                </h2>
                <p className="answer">
                  <strong>Different problems go to different places.</strong>
                  <br />
                  <strong>Find the row that matches what happened to you.</strong>
                </p>

                <Finder items={situations} />

                <p className="tbl-note">Here are all eight situations side by side:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">What happened</th>
                        <th scope="col">Where to report it</th>
                        <th scope="col">Do this first</th>
                      </tr>
                    </thead>
                    <tbody>
                      {situations.map((s) => (
                        <tr key={s.what}>
                          <th scope="row">{s.what}</th>
                          <td data-l="Where to report it">{s.where}</td>
                          <td data-l="Do this first">{s.first}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 02 */}
                <h2 data-reveal="lines" id="why-voip-scam-calls">
                  <span className="n">02</span>Why So Many Scam Calls Come From VoIP Numbers
                </h2>
                <p className="answer">
                  <strong>VoIP itself isn&apos;t the problem.</strong>
                  <br />
                  <strong>Millions of honest businesses use it, Atlantis customers included.</strong>
                  <br />
                  <strong>Scammers like it for the same reasons everyone else does: it&apos;s cheap, it works from anywhere, and it can make lots of calls at once.</strong>
                </p>
                <p>Two things make VoIP scam calls hard to deal with.</p>
                <p>
                  The caller ID can be <Ext href={src.fccSpoofingGuide}>faked</Ext>, so the number you see may not be the number that called.
                </p>
                <p>And a call can pass through several phone companies before it reaches you, so the number tells you very little about who actually dialed.</p>
                <p>
                  If you&apos;re curious how these numbers work in the first place, our guide to <Link href="/blog/voip-number">what a VoIP number is</Link>{" "}
                  covers the basics, and our guide to {/* TODO link /blog/what-is-voip when live */}what VoIP is explains the technology behind it.
                </p>
                <p>The volume is huge.</p>
                <p>
                  The YouMail Robocall Index estimated Americans got <Ext href={src.youmail}>52.5 billion robocalls in 2025</Ext>.
                </p>
                <p>That&apos;s all robocalls, not just scams.</p>
                <p>
                  People also told the FTC they <Ext href={src.ftcImposter}>lost $3.5 billion to imposter scams in 2025</Ext>, across phone, email, text and
                  other channels.
                </p>
                <p>Businesses get their share, and the scripts below are the ones that show up on business lines most.</p>

                {/* 03 */}
                <h2 data-reveal="lines" id="common-scam-calls">
                  <span className="n">03</span>Common VoIP Scam Calls That Target Businesses
                </h2>
                <p className="answer">
                  <strong>Most scam calls to businesses follow the same few scripts.</strong>
                  <br />
                  <strong>Once your team knows them, they can hang up in the first ten seconds.</strong>
                </p>
                <p>
                  The FTC keeps a guide to <Ext href={src.ftcSmallBiz}>scams that target small businesses</Ext>.
                </p>
                <p>These are the ones that most often show up on a business phone:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">The call</th>
                        <th scope="col">What they say</th>
                        <th scope="col">The giveaway</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scams.map((s) => (
                        <tr key={s.call}>
                          <th scope="row">{s.call}</th>
                          <td data-l="What they say">{s.say}</td>
                          <td data-l="The giveaway">{s.giveaway}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>The FTC&apos;s rule of thumb covers nearly all of these.</p>
                <p>If a caller wants payment by wire transfer, crypto or gift card, it&apos;s a scam.</p>
                <p>
                  And since caller ID can be faked, <Ext href={src.ftcSmallBiz}>don&apos;t trust it</Ext>.
                </p>
                <p>Hang up and call back on a number you already know, like the one on a real bill or on the back of your card.</p>

                {/* 04 */}
                <h2 data-reveal="lines" id="during-the-call">
                  <span className="n">04</span>What to Do (and Say) During a Suspicious Call
                </h2>
                <p className="answer">
                  <strong>Your team doesn&apos;t need to be a fraud expert.</strong>
                  <br />
                  <strong>They need a simple rule and one sentence to say.</strong>
                </p>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <p>
                        <strong>Don&apos;t press any buttons.</strong>
                        <br />
                        Google&apos;s own advice for fake &quot;Google&quot; robocalls is to <Ext href={src.google}>hang up without pressing anything</Ext>.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        <strong>Don&apos;t confirm details.</strong>
                        <br />
                        Skip &quot;yes, I&apos;m the owner&quot; or &quot;yes, that&apos;s our address.&quot;
                        <br />
                        Directory scammers often use a recording of the call later to say you agreed to something.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        <strong>Never pay or share a code because of a call you didn&apos;t expect.</strong>
                        <br />
                        Not a gift card, not a wire, not a &quot;one-time verification code.&quot;
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        <strong>Take a name and hang up.</strong>
                        <br />
                        Then call the company back on a number you already have.
                      </p>
                    </div>
                  </li>
                </ol>
                <p>Here&apos;s a line any front desk person can use:</p>
                <div data-reveal="fade" className="say" role="note">
                  <span className="lbl">
                    <Icon>
                      <path d="M14 14a2 2 0 0 0 2-2V8h-2" />
                      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                      <path d="M8 14a2 2 0 0 0 2-2V8H8" />
                    </Icon>
                    Say this
                  </span>
                  <p>
                    &quot;Thanks.
                    <br />
                    We don&apos;t make payments or share account details over the phone.
                    <br />
                    I&apos;ll call your company back on the number we have on file.&quot;
                  </p>
                </div>
                <p>It&apos;s polite, it ends the call, and a real company won&apos;t mind.</p>
                <Figure
                  src="/images/blog/report-voip-calls-front-desk-script.webp"
                  alt="Front desk script for a suspicious call, with four rules: don't press buttons, don't confirm details, never pay or share a code, call back on a number you know"
                >
                  One sentence and four rules.
                  <br />
                  Print it for whoever answers your phones.
                </Figure>

                {/* 05 */}
                <h2 data-reveal="lines" id="what-to-write-down">
                  <span className="n">05</span>What to Write Down Before You Report
                </h2>
                <p className="answer">
                  <strong>A report with details is far more useful than &quot;a scammer called.&quot;</strong>
                  <br />
                  The FTC asks for <Ext href={src.ftcBlock}>three numbers</Ext>: the number that was called, the number on your caller ID (even if you think
                  it&apos;s fake), and any callback number they gave you.
                </p>
                <p>Write these down while the call is fresh:</p>
                <ul className="tick">
                  {writeDown.map((w) => (
                    <li key={w}>
                      <CheckCircle />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
                <p>Keep the voicemail and take a screenshot of the call history.</p>
                <p>On a business phone system, your call logs and call detail records show the exact time, length and caller info for every call.</p>
                <p>
                  Every <Link href="/pricing">Atlantis plan</Link> includes both, so you can pull the record instead of trying to remember.
                </p>

                {/* 06 */}
                <h2 data-reveal="lines" id="how-to-report-voip-calls">
                  <span className="n">06</span>How to Report VoIP Calls, Step by Step
                </h2>
                <p className="answer">
                  <strong>Here&apos;s the order that works best for a business.</strong>
                </p>

                <h3>1. Tell your phone provider</h3>
                <p>Your phone provider can block numbers, look for patterns across your lines and pass reports along to other carriers.</p>
                <p>No provider can stop every scam call, but blocking and screening can often reduce them.</p>
                <p>Send them the number, the date and time, and which of your lines it hit.</p>
                <p>If you&apos;re with Atlantis, call us at {business.phone.display} or use the template below.</p>
                <p>
                  Our <Link href="/features">call blocking</Link> lets you block specific numbers or anonymous callers on every plan.
                </p>
                <p>Enhanced call blocking, which helps screen out spam and robocalls before they ring, comes with the Premium and Enterprise plans.</p>

                <h3>2. Report scams to the FTC</h3>
                <p>
                  Report scams, fake invoices and anyone pretending to be a business or government office at{" "}
                  <Ext href={src.ftcReport}>ReportFraud.ftc.gov</Ext>.
                </p>
                <p>
                  The FTC doesn&apos;t handle each complaint one by one, but it uses reports to spot patterns and build cases, and it shares them with other
                  law enforcement agencies.
                </p>
                <p>What about the Do Not Call Registry?</p>
                <p>
                  You can report unwanted sales calls at <Ext href={src.donotcall}>DoNotCall.gov</Ext>, but there&apos;s a catch for businesses.
                </p>
                <p>
                  Under FTC rules, <Ext href={src.ftcDnc}>most sales calls to a business are exempt</Ext> from the Do Not Call provisions.
                </p>
                <p>That doesn&apos;t make lying OK, though.</p>
                <p>
                  Since 2024, the FTC&apos;s telemarketing rule <Ext href={src.ftcB2b}>bans false or misleading statements in business-to-business calls too</Ext>.
                </p>
                <p>So a dishonest sales call to your business is still worth reporting to the FTC.</p>

                <h3>3. Report robocalls and faked numbers to the FCC</h3>
                <p>
                  File at <Ext href={src.fccComplaints}>consumercomplaints.fcc.gov</Ext>.
                </p>
                <p>
                  Choose <strong>Phone</strong>, then <strong>Unwanted Calls</strong>.
                </p>
                <p>That covers robocalls, calls you think were faked, and cases where your own number is being faked or wrongly labeled as a scam.</p>
                <p>You can also call the FCC at 1-888-225-5322.</p>

                <h3>4. Report scam texts</h3>
                <p>If the scam text landed on a mobile phone, forward it to 7726 (it spells SPAM).</p>
                <p>
                  The big US carriers accept these reports, and Verizon, for one, says <Ext href={src.verizon7726}>there&apos;s no charge</Ext>.
                </p>
                <p>If the text came into a business texting app or a VoIP number, 7726 may not work.</p>
                <p>Report it to your phone provider instead, and to the FTC.</p>

                <h3>5. If money, passwords or company systems were involved</h3>
                <p>This part can&apos;t wait.</p>
                <p>Match what happened:</p>
                <ul className="ul">
                  <li>
                    <strong>Money was sent:</strong> call your bank or payment company right away and ask them to stop or reverse it.
                    <br />
                    Then report it to the FTC and to the FBI at <Ext href={src.ic3}>IC3.gov</Ext>.
                  </li>
                  <li>
                    <strong>Card details were shared:</strong> call the card company and have the card canceled.
                  </li>
                  <li>
                    <strong>A password or login code was shared:</strong> change that password now, sign out other sessions, and turn on two-step login.
                    <br />
                    Tell whoever manages that account.
                  </li>
                  <li>
                    <strong>Someone&apos;s personal identity was used:</strong> that person can report it and get a recovery plan at{" "}
                    <Ext href={src.identityTheft}>IdentityTheft.gov</Ext>.
                  </li>
                  <li>
                    <strong>You think your phone system or account was broken into:</strong> call your phone provider today.
                    <br />
                    Look for outbound calls nobody on your team made, especially long or international ones.
                  </li>
                </ul>
                <p>If anyone was threatened, or your bank or insurer needs a police report, file one with your local police too.</p>

                <h3>6. Tell the company that was faked</h3>
                <p>Real companies want to know when someone uses their name.</p>
                <p>
                  Google has a page for <Ext href={src.google}>reporting calls that pretend to be from Google</Ext>.
                </p>
                <p>Your real bank, utility or supplier will want to hear about it too.</p>

                {/* 07 */}
                <h2 data-reveal="lines" id="provider-report-template">
                  <span className="n">07</span>Copy-and-Paste Report for Your Phone Provider
                </h2>
                <p className="answer">
                  <strong>Copy this into an email or support ticket, fill in the blanks, and send it.</strong>
                  <br />
                  <strong>It gives your provider everything they need to look into it.</strong>
                </p>
                <div className="tpl">
                  <div className="tpl-top">
                    <b>
                      <Icon>
                        <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                      </Icon>
                      Report template
                    </b>
                    <CopyButton text={template} />
                  </div>
                  <pre id="arc-tpl">{template}</pre>
                </div>
                <p>Don&apos;t put passwords, login codes or full card numbers in the message.</p>
                <p>Your provider will never need them for this.</p>

                {/* 08 */}
                <h2 data-reveal="lines" id="after-you-report">
                  <span className="n">08</span>What Happens After You Report VoIP Calls?
                </h2>
                <p className="answer">
                  <strong>Usually nothing you&apos;ll see right away.</strong>
                  <br />
                  <strong>That&apos;s normal.</strong>
                  <br />
                  <strong>Your report becomes one piece of a bigger picture.</strong>
                </p>
                <ul className="ul">
                  <li>
                    <strong>The FTC</strong> adds reports to a database that law enforcement uses to build cases.
                    <br />
                    It also <Ext href={src.ftcBlock}>shares the reported numbers publicly every business day</Ext> so phone companies can improve their call
                    blocking and labels.
                  </li>
                  <li>
                    <strong>The FCC</strong> uses complaints to spot trends and go after illegal robocallers and the companies that carry their calls.
                  </li>
                  <li>
                    <strong>Your phone provider</strong> can block numbers for you right away and watch for repeat patterns.
                  </li>
                  <li>
                    <strong>The traceback group</strong> follows reported illegal calls back to where they started.
                    <br />
                    Many traces end with the caller being warned or cut off.
                  </li>
                </ul>
                <p>Will one report stop the calls?</p>
                <p>Probably not.</p>
                <p>But reports from lots of businesses are how the people behind them get found.</p>

                {/* 09 */}
                <h2 data-reveal="lines" id="can-voip-calls-be-traced">
                  <span className="n">09</span>Can VoIP Calls Be Traced?
                </h2>
                <p className="answer">
                  <strong>Yes, but usually not by you.</strong>
                  <br />
                  <strong>Tracing happens between phone companies and law enforcement, one network at a time.</strong>
                </p>
                <p>
                  When an illegal call gets reported, the <Ext href={src.itg}>Industry Traceback Group</Ext>, the team the FCC picked to trace illegal
                  robocalls, asks the company that delivered the call where it came from.
                </p>
                <p>That company points to the one before it, and so on, until the trace reaches the company that started the call.</p>
                <p>In 2024 the group ran more than 5,000 traces.</p>
                <Figure
                  src="/images/blog/report-voip-calls-how-traceback-works.webp"
                  alt="Diagram of how a reported robocall is traced back through each phone network to the company that started it"
                >
                  Each company is asked where the call came from, until the trace reaches the start.
                </Figure>
                <p>So can a VoIP phone number be traced to a person?</p>
                <p>Phone companies keep records, and police can get them through the right legal process.</p>
                <p>A business owner can&apos;t get those records directly.</p>
                <p>Reverse lookup sites usually show which company owns the number, or nothing useful at all.</p>
                <p>And remember, the number on your screen may be faked.</p>
                <p>That&apos;s why you shouldn&apos;t call it back to complain.</p>
                <p>The trace has to follow the call itself, not the number you see.</p>

                <h3>Does *57 work on VoIP calls?</h3>
                <p>*57 is a call trace code.</p>
                <p>On many traditional phone lines, dialing it right after a threatening or harassing call flags that call for the phone company.</p>
                <p>
                  <Ext href={src.att57}>AT&amp;T</Ext> and <Ext href={src.xfinity57}>Xfinity</Ext> both say it only works on the very last call you got, so
                  you have to use it right away.
                </p>
                <p>The result goes to law enforcement, not to you, and some providers charge for it.</p>
                <p>Whether *57 works on a VoIP or business phone system depends on the provider and how it&apos;s set up.</p>
                <p>Ask yours before you need it.</p>

                {/* 10 */}
                <h2 data-reveal="lines" id="someone-using-your-number">
                  <span className="n">10</span>What If Someone Is Using Your Business Number?
                </h2>
                <p className="answer">
                  <strong>If people call back saying &quot;you just called me&quot; and nobody on your team did, there are two likely reasons.</strong>
                  <br />
                  <strong>They need different fixes.</strong>
                </p>
                <ul className="ul">
                  <li>
                    <strong>Your number is being faked (spoofed).</strong>
                    <br />A scammer makes your number show up on their calls, but the calls don&apos;t come from your system.
                  </li>
                  <li>
                    <strong>Someone is using your actual account.</strong>
                    <br />
                    If a password was stolen, calls can really go out from your system.
                    <br />
                    Your call logs will show calls nobody on your team made.
                  </li>
                </ul>
                <p>Check your outbound call logs first.</p>
                <p>If the calls aren&apos;t there, it&apos;s probably spoofing.</p>
                <p>If they are there, call your phone provider right away and change your system passwords.</p>
                <p>
                  For spoofing, the FCC suggests <Ext href={src.fccSpoofingPdf}>telling callers your number is being faked</Ext> and adding a short note to
                  your voicemail greeting.
                </p>
                <p>The FCC says scammers often switch to a new number within hours, but it can last longer, so keep reporting it if it keeps happening.</p>
                <ul className="ul">
                  <li>Tell your phone provider and ask what they can see on their side.</li>
                  <li>
                    File with the <Ext href={src.fccComplaints}>FCC</Ext> under Phone, then Unwanted Calls, and say your number is being faked.
                  </li>
                  <li>
                    Give your front desk one line to use: &quot;That call didn&apos;t come from us.
                    <br />
                    Someone is faking our number, and we never ask for payment by phone.&quot;
                  </li>
                  <li>Post a short notice on your website or Google Business Profile if customers are worried.</li>
                  <li>
                    Set a voicemail PIN.
                    <br />
                    The FCC warns that some voicemail boxes let anyone in who calls from your own number, which a spoofer can fake.
                  </li>
                </ul>
                <p>
                  Faking caller ID <Ext href={src.fccSpoofingPdf}>to cheat people, cause harm or wrongly get something of value is illegal</Ext> under the
                  Truth in Caller ID Act.
                </p>
                <p>Not every changed caller ID is illegal, though.</p>
                <p>A business showing its main number when staff call from their cell phones is normal and legal.</p>

                {/* 11 */}
                <h2 data-reveal="lines" id="number-showing-as-spam">
                  <span className="n">11</span>Why Is My Business Number Showing Up as Spam?
                </h2>
                <p className="answer">
                  <strong>Because the systems that protect your customers sometimes flag honest businesses too.</strong>
                  <br />
                  <strong>
                    The label comes from your customers&apos; mobile carriers and the call-screening companies they use, not from your own phone provider.
                  </strong>
                </p>
                <p>
                  Each big US carrier works with one of these companies:{" "}
                  <Ext href={src.bandwidth}>AT&amp;T with Hiya, T-Mobile with First Orion, and Verizon with TNS</Ext>.
                </p>
                <p>They look at how many calls a number makes, how long they last, how often people answer and how many people report it.</p>
                <p>An honest business can get flagged when it:</p>
                <ul className="ul">
                  <li>Makes lots of short calls in one day, like reminders or collections</li>
                  <li>Has a low answer rate, often because people don&apos;t recognize the number</li>
                  <li>Gets a few complaints, even unfair ones</li>
                  <li>Got a number that someone else misused before it was yours</li>
                  <li>Has had its number faked by scammers</li>
                </ul>

                <h3>How to get a spam label fixed</h3>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <p>
                        <strong>Test it.</strong>
                        <br />
                        Call a few phones on AT&amp;T, Verizon and T-Mobile from your business number and see what shows up.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        <strong>Register your numbers for free.</strong>
                        <br />
                        The <Ext href={src.freeCallerRegistry}>Free Caller Registry</Ext> sends your business numbers to First Orion, Hiya and TNS in one form.
                        <br />
                        Hiya also has <Ext href={src.hiya}>free registration</Ext> that shows how your numbers are labeled.
                        <br />
                        Registering helps, but it doesn&apos;t guarantee the label goes away.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        <strong>Ask for a review.</strong>
                        <br />
                        If a number is still labeled after you register it, contact the screening company for that carrier, and file with the FCC if the
                        label is clearly wrong.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        <strong>Keep your caller ID consistent.</strong>
                        <br />
                        Use one clear business name on outbound calls.
                        <br />
                        Caller ID with name comes with every Atlantis plan, and dynamic caller ID on Pro and up lets each team show the right name and number.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        <strong>Look at how you call.</strong>
                        <br />
                        Spread out big batches of calls, don&apos;t call the same people over and over, and stop calling anyone who asks.
                      </p>
                    </div>
                  </li>
                </ol>
                <p>
                  You may hear about <strong>STIR/SHAKEN</strong>.
                </p>
                <p>
                  It&apos;s the <Ext href={src.stir}>caller ID check</Ext> the FCC requires phone companies to use, so the network can tell whether a call
                  really comes from the number it shows.
                </p>
                <p>Calls get a rating of A, B or C depending on how much the phone company can confirm.</p>
                <p>It checks the number, not the caller.</p>
                <p>A call can pass the check and still be a scam.</p>
                <p>Want customers to pick up when you call?</p>
                <p>
                  Our guide to <Link href="/blog/voip-caller">what a VoIP caller is and how to get customers to answer</Link> goes deeper on
                  caller ID.
                </p>

                {/* 12 */}
                <h2 data-reveal="lines" id="cut-down-scam-calls">
                  <span className="n">12</span>How to Cut Down Scam Calls Without Blocking Real Customers
                </h2>
                <p className="answer">
                  <strong>You can&apos;t stop scammers from dialing.</strong>
                  <br />
                  <strong>You can make their calls waste less of your team&apos;s time, without shutting out the customers you want.</strong>
                </p>
                <ul className="ul">
                  <li>
                    <strong>Block repeat numbers, but be careful with &quot;block all anonymous calls.&quot;</strong>
                    <br />
                    Some real customers, doctors&apos; offices and government agencies hide their numbers.
                    <br />
                    If you turn on anonymous blocking, send those calls to voicemail instead of rejecting them outright.
                  </li>
                  <li>
                    <strong>Turn on spam screening if your plan has it.</strong>
                    <br />
                    On Atlantis, enhanced call blocking comes with Premium and Enterprise.
                  </li>
                  <li>
                    <strong>Put a short menu in front of your main line.</strong>
                    <br />
                    An {/* TODO link /blog/auto-attendant when live */}auto attendant (&quot;press 1 for service&quot;) filters out some simple robocalls.
                    <br />
                    Newer automated systems can get past menus, so treat it as one layer, not a wall.
                  </li>
                  <li>
                    <strong>Give your team one rule:</strong> nobody pays, shares a code or changes bank details because of a call they didn&apos;t expect.
                  </li>
                  <li>
                    <strong>Double-check payment changes.</strong>
                    <br />
                    If a supplier &quot;changes banks,&quot; confirm it with someone you already know there, on a number you already have.
                  </li>
                  <li>
                    <strong>Lock down your own phone system.</strong>
                    <br />
                    Use strong passwords, set voicemail PINs, turn on two-step login where you can, and turn off international calling if you never use it.
                    <br />
                    Every Atlantis plan includes fraud detection, which helps flag unusual calling activity.
                    <br />
                    Our {/* TODO link /blog/voip-phone-setup when live */}VoIP phone setup checklist covers the rest of the basics.
                  </li>
                  <li>
                    <strong>Record calls only where it&apos;s allowed.</strong>
                    <br />
                    Call recording (Pro plans and up) can show exactly what a caller said.
                    <br />
                    Some states require everyone on the call to agree, and calls between states can involve more than one state&apos;s rules, so tell callers
                    the call may be recorded and check with your attorney if you&apos;re not sure.
                  </li>
                </ul>
                <p>Missing real customers costs money too.</p>
                <p>
                  Our guide to <Link href="/blog/real-cost-of-missed-business-calls">the real cost of missed business calls</Link> shows why it&apos;s worth
                  getting the balance right.
                </p>

                {/* 13 */}
                <h2 data-reveal="lines" id="incident-report">
                  <span className="n">13</span>Free Printable: Suspicious Call Incident Report
                </h2>
                <p className="answer">
                  <strong>Print this and keep it by your phones.</strong>
                  <br />
                  <strong>It shows everyone on your team how to report VoIP calls the same way, and nothing gets forgotten.</strong>
                </p>
                <Figure
                  src="/images/blog/report-voip-calls-suspicious-call-incident-report.webp"
                  alt="Preview of the printable Suspicious Call Incident Report for a business front desk"
                >
                  A one-page form to keep by your phones.
                  <br />
                  Free to download, no email needed.
                </Figure>
                <div className="plan" id="arc-incident">
                  <div className="plan-top">
                    <b>Suspicious Call Incident Report</b>
                    <span>Tick it on screen, or print the PDF for your front desk.</span>
                  </div>
                  {incident.map((g) => (
                    <div key={g.title} className="grp">
                      <h3>{g.title}</h3>
                      <ul className="checks">
                        {g.items.map((item) => (
                          <li key={item}>
                            <label>
                              <input type="checkbox" />
                              <span>{item}</span>
                            </label>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <p className="plan-warn">
                    <WarnIcon />
                    Don&apos;t write passwords, login codes or full card numbers on this form.
                  </p>
                  <div className="plan-foot">
                    <a className="btn btn-ink" href={incidentPdf} download>
                      <Icon>
                        <path d="M12 15V3" />
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <path d="m7 10 5 5 5-5" />
                      </Icon>
                      Download the free incident report (PDF)
                    </a>
                  </div>
                </div>

                {/* FAQ */}
                <h2 data-reveal="lines" id="faq">
                  <span className="n">14</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />

                {/* 15 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">15</span>Need Help With Calls That Keep Getting Through?
                  </h2>
                  <div data-reveal="fade" className="proof">
                    <div>
                      <b>1984</b>
                      <span>Our business phone roots go back to</span>
                    </div>
                    <div>
                      <b>1,000+</b>
                      <span>Satisfied customers</span>
                    </div>
                  </div>
                  <p>Knowing how to report VoIP calls is half the job.</p>
                  <p>The other half is a phone system that helps you block and track them.</p>
                  <p>Atlantis Utility is a business phone company based in Ventura, California, serving businesses across the United States.</p>
                  <p>
                    Every plan includes call blocking, caller ID with name, call logs, call detail records and fraud detection, with spam screening on Premium
                    and Enterprise.
                  </p>
                  <p>
                    If scam calls are eating into your team&apos;s day, or your own number keeps getting flagged,{" "}
                    <Link href="/contact-us">talk to our team</Link> or call {business.phone.display}, Monday to Friday, 8am to 5pm Pacific.
                  </p>
                  <p>
                    You can also read more about <Link href="/business-voip">Atlantis business VoIP</Link>,{" "}
                    <Link href="/blog/voip-phone">how VoIP phones work</Link>, or <Link href="/blog/voip-services">how to pick VoIP services</Link> that fit
                    your business.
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
        <section className="rel-sec" aria-labelledby="arc-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="arc-rel">More guides for your phones</h2>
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
                  FTC, <Ext href={src.ftcReport}>ReportFraud.ftc.gov</Ext>
                </li>
                <li>
                  FTC, <Ext href={src.ftcImposter}>Imposter scam losses in 2025</Ext>
                </li>
                <li>
                  YouMail, <Ext href={src.youmail}>Robocall Index, 2025 totals</Ext>
                </li>
                <li>
                  FTC, <Ext href={src.ftcBlock}>How to block unwanted calls</Ext>
                </li>
                <li>
                  FTC, <Ext href={src.ftcVoipPdf}>How to stop unwanted calls if you use VoIP (PDF)</Ext>
                </li>
                <li>
                  FTC, <Ext href={src.ftcPhoneScams}>Phone scams</Ext>
                </li>
                <li>
                  FTC, <Ext href={src.ftcSmallBiz}>Scams and your small business</Ext>
                </li>
                <li>
                  FTC, <Ext href={src.ftcDnc}>Q&amp;A about the Do Not Call provisions of the TSR</Ext>
                </li>
                <li>
                  FTC Business Blog, <Ext href={src.ftcB2b}>Telemarketing Sales Rule update on B2B calls</Ext> (March 2024); Federal Register,{" "}
                  <Ext href={src.fedReg}>Telemarketing Sales Rule final rule</Ext> (April 16, 2024)
                </li>
                <li>
                  FTC, <Ext href={src.identityTheft}>IdentityTheft.gov</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.fccComplaints}>Consumer Complaint Center</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.fccSpoofingPdf}>Caller ID spoofing guide (PDF)</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.stir}>How will caller ID authentication help consumers?</Ext>
                </li>
                <li>
                  Industry Traceback Group, <Ext href={src.itg}>2024 letter to the FCC</Ext>
                </li>
                <li>
                  Google Business Profile Help, <Ext href={src.google}>Help protect against fraudulent calls and texts</Ext>
                </li>
                <li>
                  FBI, <Ext href={src.ic3}>Internet Crime Complaint Center</Ext>
                </li>
                <li>
                  Verizon, <Ext href={src.verizon7726}>Reporting spam texts to 7726</Ext>
                </li>
                <li>
                  AT&amp;T, <Ext href={src.att57}>Call Trace (*57)</Ext>; Xfinity, <Ext href={src.xfinity57}>About Call Trace</Ext>
                </li>
                <li>
                  Bandwidth, <Ext href={src.bandwidth}>Call labeling</Ext>
                </li>
                <li>
                  <Ext href={src.freeCallerRegistry}>Free Caller Registry</Ext>; Hiya, <Ext href={src.hiya}>Free number registration</Ext>
                </li>
              </ol>
              <p className="disc">
                Published December 16, 2026. Rules, agency websites and plan details change, so check the linked sources and our{" "}
                <Link href="/pricing">pricing page</Link> for the latest. Nothing here is legal advice. If you&apos;re in danger or being threatened, call 911.
                Spotted an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="arc-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="arc-final">
                  Fewer scam calls. <b>More real customers.</b>
                </h2>
                <p>
                  Tell us what&apos;s getting through to your phones today.
                  <br />
                  We&apos;ll walk you through the blocking and caller ID options that fit your lines.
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
