import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Checklist, Faq, Toc } from "./interactive";
import "./voip-number.css";

// "What Is a VoIP Number? How It Works and Why Businesses Use One". A
// long-form guide with its own layout (hero, contents, tables, checklist,
// FAQ), so it has its own page rather than the plain PostPage. Its card on
// /blog and in the sitemap still comes from src/content/posts.ts. Styles:
// voip-number.css, all scoped to .avp.

const slug = "voip-number";
export const metadata = postMetadata(slug);

const tel = `tel:${business.phone.tel}`;
const checklistPdf = "/images/blog/voip-number-business-phone-number-planning-checklist.pdf";

const src = {
  fccVoiceReport: "https://docs.fcc.gov/public/attachments/DOC-418460A1.pdf",
  fccTollFree: "https://www.fcc.gov/consumers/guides/what-toll-free-number-and-how-does-it-work",
  nanpa555: "https://nanpa.com/numbering/555-line-numbers",
  xfinity: "https://www.xfinity.com/support/articles/voice-over-internet-protocol",
  twilio: "https://www.twilio.com/docs/lookup/v2-api/line-type-intelligence",
  tcr: "https://www.campaignregistry.com/",
  ctia: "https://api.ctia.org/wp-content/uploads/2023/05/230523-CTIA-Messaging-Principles-and-Best-Practices-FINAL.pdf",
  microsoft: "https://support.microsoft.com/account-billing/troubleshooting-verification-code-issues-409090c4-92b5-42b9-8ae6-bcc97e62fc48",
  cisa: "https://www.cisa.gov/MFA",
  fccSpoofing: "https://www.fcc.gov/consumers/guides/spoofing-and-caller-id",
  ftcScams: "https://consumer.ftc.gov/articles/phone-scams",
  ftcReport: "https://reportfraud.ftc.gov/",
  fccStir: "https://www.fcc.gov/call-authentication",
  fcc911: "https://www.fcc.gov/consumers/guides/voip-and-911-service",
  fccPorting: "https://www.fcc.gov/consumers/guides/porting-keeping-your-phone-number-when-you-change-providers",
  ecfr911: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-9/subpart-D/section-9.11",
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

const QuoteIcon = () => (
  <Icon>
    <path d="M14 14a2 2 0 0 0 2-2V8h-2" />
    <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
    <path d="M8 14a2 2 0 0 0 2-2V8H8" />
  </Icon>
);

const WarnIcon = () => (
  <Icon>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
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

const toc = [
  { id: "what-is-a-voip-number", label: "What is a VoIP number?" },
  { id: "what-does-a-voip-number-look-like", label: "What one looks like" },
  { id: "how-does-a-voip-number-work", label: "How it works" },
  { id: "why-does-my-number-show-up-as-voip", label: "Why your number shows as VoIP" },
  { id: "fixed-vs-non-fixed-voip-numbers", label: "Fixed vs. non-fixed" },
  { id: "voip-vs-landline-vs-cell", label: "VoIP vs. landline vs. cell" },
  { id: "what-is-a-voip-number-used-for", label: "What it's used for" },
  { id: "how-many-phone-numbers", label: "How many numbers you need" },
  { id: "voip-number-texting", label: "Texting" },
  { id: "banks-and-apps-reject-voip-numbers", label: "Banks and security codes" },
  { id: "voip-number-scammer", label: "VoIP number scams" },
  { id: "internet-or-power-outage", label: "Internet or power outages" },
  { id: "keep-your-business-number", label: "Moving your number" },
  { id: "voip-number-911", label: "911" },
  { id: "voip-number-cost", label: "What it costs" },
  { id: "planning-checklist", label: "Planning checklist" },
  { id: "get-a-voip-number", label: "How to get one" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
  { id: "faq", label: "FAQ" },
];

const faqs = [
  {
    q: "What is a VoIP number in simple terms?",
    a: ["A phone number that works through the internet.", "People call it like any other number, and you can answer it on a desk phone, your cell or a computer."],
  },
  {
    q: "Is a VoIP number a real phone number?",
    a: ["Yes.", "It's a normal US phone number on the public phone network.", "Anyone can call it, and it may be possible to move it to another provider later, depending on the number and the carrier."],
  },
  {
    q: "Is a VoIP number a cell phone number?",
    a: [
      "No, but it can ring on your cell.",
      "A cell number comes from a mobile carrier and a SIM card.",
      "A VoIP number comes from an internet-based phone service, and you answer it on your cell through an app.",
    ],
  },
  {
    q: "Is a VoIP number free?",
    a: ["Some personal apps give out free VoIP numbers.", "Business VoIP numbers come with a paid phone service, and the main number is usually included in the plan."],
  },
  {
    q: "How can I tell if a number is VoIP?",
    a: ["Not by looking at it.", "A phone number lookup service can show the line type, but its records can be out of date if the number has moved recently."],
  },
  {
    q: "Can a VoIP number be traced?",
    a: [
      "The company that issued the number knows which account it belongs to.",
      "A lookup can show you the carrier and the line type, but not who is using it.",
      "And if the caller ID was faked, the number you see may not belong to the caller at all.",
    ],
  },
  {
    q: "Can a VoIP number be transferred to a cell phone?",
    a: [
      "It depends on the number and the carrier.",
      "The FCC says numbers can move between landline, internet and wireless companies when you stay in the same area.",
      "Ask the cell carrier to check the number first.",
    ],
  },
  {
    q: "Can a business have more than one VoIP number?",
    a: ["Yes.", "Many have a main number plus a toll-free number, direct numbers or numbers for other locations.", "Just make sure each extra number has a job to do."],
  },
];

const related = [
  { href: "/blog/voip-phone", k: "Business VoIP", title: "How a VoIP Phone Keeps Your Business Reachable Anywhere", body: "What a VoIP phone is, how it works and which kind your team needs." },
  { href: "/blog/voip-services", k: "Business VoIP", title: "How to Pick VoIP Services That Fit Your Business", body: "What's included, what to check and how to compare quotes fairly." },
  { href: "/blog/real-cost-of-missed-business-calls", k: "Customer Experience", title: "The Real Cost of Missed Business Calls", body: "What unanswered calls cost a small business, and simple ways to fix it." },
  { href: "/blog/copper-line-retirement", k: "Copper Lines", title: "Copper Line Retirement: Protect Your Business Before the Deadline", body: "Which business lines are affected, what replaces copper, and how to plan the switch." },
];

export default function VoipNumberPost() {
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
          wordCount: 4876,
          keywords: [
            "what is a voip number",
            "voip number",
            "voip phone number",
            "business phone number",
            "virtual phone number",
            "fixed voip number",
            "non-fixed voip number",
            "voip number text",
            "voip number scammer",
            "toll-free number",
            "number porting",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "VoIP number" },
            { "@type": "Thing", name: "Business VoIP" },
            { "@type": "Thing", name: "Local number portability" },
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
      <div className="avp" id="voip-number">
        {/* Hero */}
        <section className="hero" aria-labelledby="avn-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">VoIP Number</span>
                </nav>
                <h1 id="avn-title">
                  What Is a VoIP Number? <b>How It Works and Why Businesses Use One</b>
                </h1>
                <p className="hero-lede">
                  A plain-English guide to VoIP numbers: how they work, what businesses use them for, texting, costs, and how number porting works when you
                  switch.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={post.date}>December 14, 2026</time>
                  </span>
                  <span>20 min read</span>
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
                  src="/images/blog/voip-number-one-number-rings-every-device.webp"
                  alt="One VoIP number ringing on a desk phone, a cell phone app and a laptop at the same time"
                  width={1600}
                  height={900}
                  priority
                  unoptimized
                />
                <div className="hero-badge" aria-hidden="true">
                  <span className="dot" />
                  <span>
                    <b>One number, every device</b>
                    <small>Desk phone, cell app and laptop.</small>
                  </span>
                </div>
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
                <p className="lead">
                  <strong>What is a VoIP number?</strong>
                </p>

                <p>It&apos;s a regular phone number that makes and receives calls over the internet instead of an old copper phone line.</p>

                <p>It has an area code and 10 digits like any other US number, and people call it from a cell phone or a landline the same way they always have.</p>

                <p>For a business, the useful part is where those calls can go.</p>
                <p>
                  Calls to a <strong>VoIP number</strong> can ring at the office, on your cell phone through an app, or on your laptop.
                </p>
                <p>And if it&apos;s eligible, you can move the number your customers have been calling for years.</p>

                <p>There are a few things to know before you switch, though.</p>
                <p>
                  Not every VoIP number can send texts, some banks and apps won&apos;t send security codes to one, and you need a plan for calls if your
                  internet goes down.
                </p>
                <p>
                  This guide covers all of that in plain English, including how many numbers your business really needs and what to check before you move the
                  number you already have.
                </p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">What is a VoIP number, in short?</span>
                  <p>A normal phone number that works over the internet.</p>
                  <p>Callers don&apos;t need anything special to reach it.</p>
                  <p>It can ring on desk phones, cell phones and computers, depending on how it&apos;s set up.</p>
                  <p>Your current business number may be able to move with you, depending on the number and your carrier.</p>
                  <p>Texting, security codes, 911 and internet outages each need a little planning, and this guide shows you how.</p>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="what-is-a-voip-number">
                  <span className="n">01</span>What Is a VoIP Number?
                </h2>
                <p className="answer">
                  <strong>A VoIP number is a phone number handled by an internet-based phone service instead of a traditional phone line.</strong>
                  <br />
                  VoIP stands for Voice over Internet Protocol, which just means your voice travels as internet data.
                </p>

                <p>It helps to separate the number from the service behind it.</p>
                <p>The number is the 10 digits customers dial.</p>
                <p>The VoIP service decides where those calls go and which phones ring.</p>
                <p>When a number moves from a landline company to a VoIP provider, most customers won&apos;t notice the switch.</p>

                <p>You&apos;ll also see the terms &quot;virtual phone number&quot; and &quot;cloud phone number.&quot;</p>
                <p>They overlap with VoIP number, but they aren&apos;t always the same thing.</p>
                <p>Some virtual numbers only forward calls to another phone and don&apos;t come with a full business phone system behind them.</p>

                <p>VoIP numbers are also far more common than most people realize.</p>
                <p>
                  At the end of 2024, the <Ext href={src.fccVoiceReport}>FCC counted</Ext> about 64 million interconnected VoIP phone subscriptions in the US,
                  compared with about 16 million traditional phone lines.
                </p>
                <p>&quot;Interconnected&quot; simply means the VoIP service can call, and be called by, regular phone numbers.</p>
                <p>
                  So if you&apos;ve called a doctor&apos;s office, a restaurant or a property manager lately, there&apos;s a good chance you dialed a VoIP number
                  without knowing it.
                </p>

                {/* 02 */}
                <h2 data-reveal="lines" id="what-does-a-voip-number-look-like">
                  <span className="n">02</span>What Does a VoIP Number Look Like?
                </h2>
                <p className="answer">
                  <strong>A US VoIP number looks exactly like any other US phone number: a three-digit area code and seven more digits.</strong>
                  <br />
                  There&apos;s no way to tell it&apos;s a VoIP number just by looking at it.
                </p>

                <p>So what is a VoIP number example you&apos;d actually see on a business card?</p>
                <p>Here are a few.</p>
                <p>
                  The phone numbers use the 555-0100 to 555-0199 range, which is <Ext href={src.nanpa555}>set aside for fictional use</Ext>, so none of them
                  belong to a real business.
                </p>

                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Kind of number</th>
                        <th scope="col">What it looks like</th>
                        <th scope="col">Good for</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Local number", "(805) 555-0142", "A business that serves one area and wants a number locals recognize"],
                        ["Toll-free number", "Starts with 800, 888, 877, 866, 855, 844 or 833", "Customers calling from more than one state"],
                        ["Vanity number", "A toll-free number that spells a word", "A number people can remember from an ad or a truck"],
                        ["Direct number", "(602) 555-0119, ringing one person", "Someone customers need to reach without going through a menu"],
                      ].map(([kind, looks, good]) => (
                        <tr key={kind}>
                          <th scope="row">{kind}</th>
                          <td data-l="What it looks like">{looks}</td>
                          <td data-l="Good for">{good}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>These are kinds of numbers, not different technologies.</p>
                <p>Any of them can run on VoIP.</p>
                <p>
                  For toll-free numbers, the <Ext href={src.fccTollFree}>FCC points out</Ext> that each prefix is separate, so 800 and 888 versions of the same
                  seven digits can belong to two different businesses.
                </p>
                <p>Its own example of a vanity number is 1-800-FLOWERS.</p>

                {/* 03 */}
                <h2 data-reveal="lines" id="how-does-a-voip-number-work">
                  <span className="n">03</span>How Does a VoIP Number Work?
                </h2>
                <p className="answer">
                  <strong>
                    When someone dials your VoIP number, the phone network hands the call to your VoIP provider, and the provider sends it over the internet to
                    the phones and apps you&apos;ve chosen.
                  </strong>
                  <br />
                  Your provider follows the rules you&apos;ve set, like business hours and who should ring first.
                </p>

                <ol className="steps">
                  {[
                    "A customer dials your number from any phone.",
                    "The phone network passes the call to your VoIP provider.",
                    "Your provider checks your settings: the time of day, your phone menu, who is available.",
                    "The call rings where you've told it to: a desk phone, the app on someone's cell, a computer, or several of these at once.",
                  ].map((s) => (
                    <li key={s} className="step">
                      <div>
                        <p>{s}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p>Calls you make go the other way.</p>
                <p>When your team calls from a desk phone or the business app, customers usually see your business number rather than a personal cell number.</p>
                <p>That depends on how the account is set up, so check it during setup.</p>
                <p>Some systems, including ours on Pro and up, also let you choose which number and name show for different departments.</p>

                <p>The one thing a VoIP number can&apos;t do without is a steady internet connection.</p>
                <p>As a rough guide, plan for about 100 Kbps each way for every call happening at the same time, and more for video.</p>
                <p>
                  Our guide on <Link href="/blog/voip-phone">how a VoIP phone works</Link> covers the equipment side in more detail.
                </p>

                <div className="quote" role="note">
                  <span className="lbl">
                    <QuoteIcon />
                    From an Atlantis customer review
                  </span>
                  <p>
                    One customer said you can &quot;take the phone with you on vacation and plug it into the internet&quot; and answer calls as if you were at
                    the office.
                  </p>
                  <p>That&apos;s true, and it&apos;s a big part of why people like VoIP.</p>
                  <p>Just update that phone&apos;s 911 address before you do it.</p>
                  <p>We explain why further down.</p>
                </div>

                {/* 04 */}
                <h2 data-reveal="lines" id="why-does-my-number-show-up-as-voip">
                  <span className="n">04</span>Why Does My Number Show Up as VoIP?
                </h2>
                <p className="answer">
                  <strong>Because a lot of phone service runs on VoIP today, including some services people think of as a landline.</strong>
                  <br />
                  If a lookup tool or an app says your number is VoIP, it usually just means an internet-based service handles your calls.
                </p>

                <p>Many people who search &quot;what is a VoIP number&quot; are really asking why their own number shows up as one.</p>
                <p>These are the most common reasons:</p>

                <ul className="ul">
                  <li>
                    <strong>Your phone service comes from a cable or internet company.</strong>
                    <br />
                    Comcast, for example, says its <Ext href={src.xfinity}>Xfinity Voice service uses VoIP technology</Ext>, even though you plug a normal phone
                    into it.
                  </li>
                  <li>
                    <strong>Your business uses a cloud phone system.</strong>
                    <br />
                    If calls to your office ring through a hosted system, your main number is a VoIP number.
                  </li>
                  <li>
                    <strong>It&apos;s a number from a phone app.</strong>
                    <br />
                    Apps that give you a second number on your cell, such as Google Voice, use VoIP numbers.
                  </li>
                  <li>
                    <strong>The records are out of date.</strong>
                    <br />
                    Lookup tools read databases, and those aren&apos;t always current, especially after a number has moved from one company to another.
                  </li>
                </ul>

                <p>Banks, apps and websites use lookup services to sort numbers into types: mobile, landline, toll-free, fixed VoIP and non-fixed VoIP.</p>
                <p>
                  That label is what decides whether some of them will send you a security code, which is why it&apos;s worth understanding the two VoIP types.
                </p>

                {/* 05 */}
                <h2 data-reveal="lines" id="fixed-vs-non-fixed-voip-numbers">
                  <span className="n">05</span>Fixed vs. Non-Fixed VoIP Numbers
                </h2>
                <p className="answer">
                  <strong>A fixed VoIP number is linked to a physical address or device.</strong>
                  <br />
                  <strong>A non-fixed VoIP number can be set up online and used from almost anywhere.</strong>
                  <br />
                  <Ext href={src.twilio}>Twilio</Ext>, one of the companies that runs these lookups, gives Comcast and Vonage as examples of fixed VoIP and
                  Google Voice as an example of non-fixed VoIP.
                </p>

                <div data-reveal="fade" className="tbl">
                  <table className="first-blank">
                    <thead>
                      <tr>
                        <th scope="col" />
                        <th scope="col">Fixed VoIP number</th>
                        <th scope="col">Non-fixed VoIP number</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Linked to a place", "Yes, an address or a piece of equipment", "No"],
                        ["How you usually get one", "From a phone provider that records where the service is", "Online, often in minutes"],
                        ["Typical examples", "Cable home phone service, many business phone systems", "Second-number apps on your cell"],
                        ["Security codes from banks and apps", "Accepted more often", "Refused more often"],
                      ].map(([row, fixed, nonFixed]) => (
                        <tr key={row}>
                          <th scope="row">{row}</th>
                          <td data-l="Fixed VoIP number">{fixed}</td>
                          <td data-l="Non-fixed VoIP number">{nonFixed}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>Keep in mind that these labels come from lookup companies.</p>
                <p>They aren&apos;t official categories, providers don&apos;t always describe their numbers this way, and one business phone system can include both kinds.</p>
                <p>What matters is what the label leads to, which we cover in the section on banks and apps below.</p>

                <p>You may also see a website ask for a &quot;non-VoIP number.&quot;</p>
                <p>That usually means a number from a mobile carrier, the kind tied to a SIM card, which some sites trust more when they send security codes.</p>

                {/* 06 */}
                <h2 data-reveal="lines" id="voip-vs-landline-vs-cell">
                  <span className="n">06</span>VoIP Number vs. Landline vs. Cell Phone Number
                </h2>
                <p className="answer">
                  <strong>To the person calling you, all three look the same.</strong>
                  <br />
                  <strong>The differences are in how each one connects, where it can ring and what you can do with it.</strong>
                </p>

                <div data-reveal="fade" className="tbl">
                  <table className="first-blank">
                    <thead>
                      <tr>
                        <th scope="col" />
                        <th scope="col">Landline number</th>
                        <th scope="col">Cell phone number</th>
                        <th scope="col">VoIP number</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["How it connects", "A phone company line into one building", "The cell network, through a SIM card", "The internet, through your phone provider"],
                        ["Where it rings", "Phones wired to that line", "Your cell, plus any devices your carrier lets you add", "The desk phones, apps and computers you set up"],
                        ["Call handling", "Basic, unless you add a phone system", "Basic", "Menus, ring groups, business hours and more, depending on the plan"],
                        ["Text messages", "Usually not", "Yes", "Only if texting is turned on for the number"],
                        ["Moving offices", "Usually needs the phone company", "Goes wherever the phone goes", "Goes wherever you have internet, once you update the 911 address"],
                        [
                          "If the power or internet is out",
                          "Traditional copper lines often keep working",
                          "Works while the battery and signal last",
                          "Desk phones stop, but calls can go to cell phones if you set that up beforehand",
                        ],
                      ].map(([row, landline, cell, voip]) => (
                        <tr key={row}>
                          <th scope="row">{row}</th>
                          <td data-l="Landline number">{landline}</td>
                          <td data-l="Cell phone number">{cell}</td>
                          <td data-l="VoIP number">{voip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>Phone companies across the country are retiring old copper lines, so many landline numbers are moving to VoIP whether their owners planned it or not.</p>
                <p>
                  Our post on <Link href="/blog/copper-line-retirement">copper phone line retirement</Link> explains what that means for a business.
                </p>

                {/* 07 */}
                <h2 data-reveal="lines" id="what-is-a-voip-number-used-for">
                  <span className="n">07</span>What Is a VoIP Number Used For?
                </h2>
                <p className="answer">
                  <strong>
                    Businesses use VoIP numbers so customers can reach the right person through one number, wherever that person is working, without anyone
                    handing out a personal cell number.
                  </strong>
                </p>

                <p>Here&apos;s a typical situation.</p>
                <p>Say you run an electrical company with four people.</p>
                <p>You&apos;re out on jobs most of the day, and the person who answers the office phone sometimes has to step out too.</p>
                <p>
                  With a VoIP number, calls to your main number can ring the office phone first and then your cell, so the customer who found you on Google
                  isn&apos;t left listening to it ring.
                </p>
                <p>When you call them back from the app, they see your business number, not your personal one.</p>

                <p>These are the most common ways businesses use VoIP numbers:</p>

                <ul className="ul">
                  <li>
                    <strong>One main number that rings more than one person,</strong> at the same time or one after another.
                    <br />
                    On most services these are plan features.
                    <br />
                    On Atlantis plans, ring groups and simultaneous ring start on the Pro plan.
                  </li>
                  <li>
                    <strong>Direct numbers</strong> for people customers need to reach without going through a menu.
                  </li>
                  <li>
                    <strong>A local number in another area you serve,</strong> so customers there see a number they recognize.
                  </li>
                  <li>
                    <strong>A toll-free number</strong> for customers in more than one state.
                  </li>
                  <li>
                    <strong>Texting customers</strong> from the number they already know.
                  </li>
                  <li>
                    <strong>Keeping business and personal calls apart,</strong> so you can stop answering work calls on your personal number.
                  </li>
                  <li>
                    <strong>Seeing which ads bring in calls,</strong> by putting a different number on each ad or listing.
                  </li>
                </ul>

                <p>Call routing won&apos;t stop every missed call, but it means fewer calls ring out with nobody there to pick up.</p>
                <p>
                  If you want to know what those calls are worth, read{" "}
                  <Link href="/blog/real-cost-of-missed-business-calls">the real cost of missed business calls</Link>.
                </p>
                <p>
                  You can see the call handling options we offer on our <Link href="/features">features page</Link>.
                </p>

                {/* 08 */}
                <h2 data-reveal="lines" id="how-many-phone-numbers">
                  <span className="n">08</span>How Many Phone Numbers Does Your Business Really Need?
                </h2>
                <p className="answer">
                  <strong>Most small businesses need fewer phone numbers than they expect.</strong>
                  <br />
                  <strong>
                    Customers dial a phone number, but the person they reach inside your business is usually an extension, and extensions don&apos;t need their
                    own public number.
                  </strong>
                </p>

                <p>Four words get mixed up a lot when you compare providers, so here&apos;s what each one means:</p>

                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Term</th>
                        <th scope="col">What it means</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Phone number", "The 10 digits customers dial. Each one is a number you can advertise."],
                        [
                          "Extension",
                          "A short internal number, like 104, for one person or phone inside your system. Callers can reach it through your main number's menu.",
                        ],
                        ["User", "A person with a login on your phone system. Business VoIP is usually priced per user."],
                        ["Phone or device", "The desk phone, app or computer someone answers on. One user can have several."],
                      ].map(([term, means]) => (
                        <tr key={term}>
                          <th scope="row">{term}</th>
                          <td data-l="What it means">{means}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>Take a dental office with six staff.</p>
                <p>One main number is often enough.</p>
                <p>Callers press 1 for appointments or 2 for billing, the right people ring, and every staff member has an extension.</p>
                <p>A seventh number for the office manager only makes sense if patients really need to call her directly.</p>

                <Figure
                  src="/images/blog/voip-number-numbers-vs-extensions.webp"
                  alt="Diagram of one main VoIP number reaching six staff extensions through a phone menu"
                >
                  One main number, a simple menu and an extension for each person.
                  <br />A direct number only when customers really need one.
                </Figure>

                <p>You probably do need more than one number if you have:</p>

                <ul className="ul">
                  <li>A second location that customers call directly.</li>
                  <li>Customers in several states who would rather call a toll-free number.</li>
                  <li>A team customers call directly, like a service or parts desk.</li>
                  <li>Ads or listings you want to track separately.</li>
                  <li>A fax machine you still use.</li>
                </ul>

                <p>
                  On Atlantis plans, the main business number is included, each person gets their own extension, and extra numbers are available as add-ons when
                  you need them.
                </p>

                {/* 09 */}
                <h2 data-reveal="lines" id="voip-number-texting">
                  <span className="n">09</span>Can a VoIP Number Send and Receive Texts?
                </h2>
                <p className="answer">
                  <strong>Many can, but not all of them.</strong>
                  <br />
                  <strong>A VoIP number can only send and receive texts if your provider has turned on texting for that number.</strong>
                </p>

                <p>
                  When people search &quot;what is a VoIP number text,&quot; they usually mean one of two things: can you text a VoIP number, and why did I get
                  a text from one?
                </p>
                <p>The first is covered here.</p>
                <p>If a text from a VoIP number looks suspicious, the scam section below applies to texts too.</p>

                <p>It&apos;s worth checking texting for every number you advertise.</p>
                <p>If a number on your website can&apos;t receive texts, customers who text it may never get a reply, and you won&apos;t know they tried.</p>

                <p>For business texting, there are a few extra rules in the US:</p>

                <ul className="ul">
                  <li>
                    <strong>Local numbers need to be registered.</strong>
                    <br />
                    Before a business texts customers from a local number, US carriers require the business and the kind of messages it sends to be registered
                    through <Ext href={src.tcr}>The Campaign Registry</Ext>.
                    <br />
                    Texts from unregistered business numbers can be blocked or filtered.
                  </li>
                  <li>
                    <strong>Toll-free numbers go through their own check.</strong>
                    <br />
                    They need a separate verification before carriers let them send texts.
                  </li>
                  <li>
                    <strong>Customers have to agree first.</strong>
                    <br />
                    The <Ext href={src.ctia}>wireless industry&apos;s messaging guidelines</Ext> say businesses should get a customer&apos;s consent before
                    texting them, get written consent before sending marketing texts, and stop when someone replies STOP.
                  </li>
                  <li>
                    <strong>Approval takes time.</strong>
                    <br />
                    How long varies, so start registration well before you plan to send your first texts.
                  </li>
                </ul>

                <Figure
                  src="/images/blog/voip-number-business-texting-steps.webp"
                  alt="The steps a business VoIP number goes through before it can text customers"
                >
                  Turn on texting, register the number, wait for approval, get consent, then text.
                </Figure>

                <p>
                  Atlantis includes the first registration with the <Link href="/shared-sms">Shared SMS Inbox</Link>, so your team can text customers from
                  your business number once it is approved.
                </p>

                <p>
                  With Atlantis, <Link href="/business-sms">business texting</Link> is included on Pro and up, you can text from the number customers already
                  call, and we walk you through the carrier registration during setup.
                </p>

                {/* 10 */}
                <h2 data-reveal="lines" id="banks-and-apps-reject-voip-numbers">
                  <span className="n">10</span>Why Do Some Banks and Apps Reject VoIP Numbers?
                </h2>
                <p className="answer">
                  <strong>Because VoIP numbers can be easy to get, some banks and apps treat them as higher risk and won&apos;t send security codes to them.</strong>
                  <br />
                  It&apos;s a fraud check, not a problem with your number.
                </p>

                <p>Microsoft is a clear example.</p>
                <p>
                  Its <Ext href={src.microsoft}>support page</Ext> says VoIP numbers can&apos;t be added to a personal Microsoft account as a way to sign in or
                  get verification codes.
                </p>

                <p>This catches a lot of business owners out when they switch.</p>
                <p>Your office number can work perfectly for customers and texting and still be refused by your bank.</p>
                <p>Texting customers and receiving security codes are two different things.</p>

                <p>So before you move a number that&apos;s tied to important accounts, check which sign-in methods each account supports.</p>
                <p>Where an account offers an authenticator app or a passkey, that&apos;s usually a better choice than a text code anyway.</p>
                <p>
                  The federal cybersecurity agency, <Ext href={src.cisa}>CISA</Ext>, calls phishing-resistant sign-in, such as security keys and passkeys, the
                  standard to aim for.
                </p>

                {/* 11 */}
                <h2 data-reveal="lines" id="voip-number-scammer">
                  <span className="n">11</span>What Is a VoIP Number Scammer, and Should You Worry?
                </h2>
                <p className="answer">
                  <strong>A VoIP number scammer is someone who uses cheap, quick-to-get internet numbers, or fakes the caller ID, to make scam calls.</strong>
                  <br />
                  <strong>But a number showing up as VoIP doesn&apos;t mean the caller is a scammer.</strong>
                  <br />
                  Millions of honest businesses use VoIP numbers every day.
                </p>

                <p>Scammers like VoIP for the same reasons businesses do.</p>
                <p>Numbers are easy to get, they can show any area code, and calls can be made from anywhere.</p>
                <p>
                  Many also use spoofing, which the <Ext href={src.fccSpoofing}>FCC describes</Ext> as deliberately faking what shows up on your caller ID to
                  hide who is calling.
                </p>

                <p>So don&apos;t judge a call by the type of number.</p>
                <p>Judge it by what the caller asks you to do.</p>
                <p>
                  The <Ext href={src.ftcScams}>FTC&apos;s warning signs</Ext> are a good list to share with whoever answers your phones:
                </p>

                <ul className="ul">
                  <li>The caller pushes you to decide right now.</li>
                  <li>
                    They ask for a Social Security number, passwords or account details.
                    <br />
                    Government agencies don&apos;t call to ask for these.
                  </li>
                  <li>They want payment by gift card, wire transfer, cryptocurrency or a payment app.</li>
                  <li>
                    They say they&apos;re from your bank, a supplier or an agency.
                    <br />
                    Hang up and call the number on your statement or their official website.
                  </li>
                </ul>

                <p>
                  Carriers also use a system called <Ext href={src.fccStir}>STIR/SHAKEN</Ext> to check that the number on the caller ID wasn&apos;t faked as
                  the call passes between phone networks.
                </p>
                <p>It helps, but it only checks the number.</p>
                <p>It can&apos;t tell you whether the person calling is honest.</p>

                <p>
                  If you lost money or have details about a scammer, the FTC asks you to report it at <Ext href={src.ftcReport}>ReportFraud.ftc.gov</Ext>.
                </p>
                <p>Real business numbers sometimes get wrongly labeled as spam too.</p>
                <p>That&apos;s a separate problem with its own fixes, and we&apos;ll cover it in its own guide.</p>

                {/* 12 */}
                <h2 data-reveal="lines" id="internet-or-power-outage">
                  <span className="n">12</span>What Happens to a VoIP Number if the Internet or Power Goes Out?
                </h2>
                <p className="answer">
                  <strong>Desk phones on a VoIP number stop working until the internet and power come back.</strong>
                  <br />
                  <strong>The number itself keeps working, so calls can go somewhere else, but only if you set that up beforehand.</strong>
                </p>

                <p>Most business VoIP services let you choose where calls go when your phones are offline, such as your cell phones or another office.</p>
                <p>
                  With Atlantis, you can set calls to forward to another number, like a cell phone, if your phones go offline, and the mobile app keeps working
                  over cell data.
                </p>

                <p>Set this up on a quiet day, not in the middle of an outage.</p>
                <p>Then test it: unplug one desk phone and call your main number from a cell to see where the call goes.</p>

                <p>
                  The <Ext href={src.fcc911}>FCC warns</Ext> that VoIP service, including 911, may not work during a power outage or an internet failure.
                </p>
                <p>A battery backup for your internet equipment can keep things running through a short power cut.</p>

                <div className="quote" role="note">
                  <span className="lbl">
                    <QuoteIcon />
                    What it looks like in real life
                  </span>
                  <p>Outages still happen, and how quickly your provider responds matters.</p>
                  <p>
                    In reviews on our site, one customer whose internet went out on December 24, 2025 said our team came out and &quot;put a temporary hot spot
                    so our business could continue.&quot;
                  </p>
                  <p>Another said we had their phone lines &quot;back up and running within 10 minutes.&quot;</p>
                </div>

                {/* 13 */}
                <h2 data-reveal="lines" id="keep-your-business-number">
                  <span className="n">13</span>Can You Move Your Existing Business Number?
                </h2>
                <p className="answer">
                  <strong>It depends on the number and your current carrier.</strong>
                  <br />
                  <strong>
                    Moving your number to a new provider is called porting, and the <Ext href={src.fccPorting}>FCC says</Ext> you can keep your number when you
                    switch providers as long as you stay in the same area.
                  </strong>
                  <br />
                  Each number still has to be checked for eligibility first.
                </p>

                <p>Think about everywhere your number already appears: your website, your Google Business Profile, invoices, business cards, ads and maybe the side of your trucks.</p>
                <p>Changing all of that would cost far more than changing phone systems, which is why keeping the number matters.</p>

                <Figure
                  src="/images/blog/voip-number-everywhere-your-number-lives.webp"
                  alt="Places a business phone number appears, from the website to the company truck"
                >
                  Your number is printed in more places than you remember.
                  <br />
                  That&apos;s why it pays to check whether it can move before you switch.
                </Figure>

                <p>The FCC also says numbers can move between landline, internet and wireless companies.</p>
                <p>So a VoIP number may be able to move to a cell carrier later, and a cell number may be able to move to VoIP.</p>
                <p>Some numbers can&apos;t move because of where they are or who provides them, so ask your new provider to check every number before you sign anything.</p>

                <p>To move a number, you&apos;ll usually need:</p>

                <ul className="ul">
                  <li>A recent bill from your current provider.</li>
                  <li>Your account number.</li>
                  <li>The account name and service address, exactly as your current provider has them.</li>
                  <li>A transfer PIN, if your provider uses one.</li>
                  <li>The person who is authorized on the account.</li>
                  <li>A list of every number you want to move, including fax and spare lines.</li>
                </ul>

                <p>Details that don&apos;t match the old account can get a transfer request rejected, so copy them straight from your bill.</p>
                <p>If your phone number is bundled with your internet service, the move needs extra planning so the internet stays on.</p>

                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    The one rule that matters most
                  </span>
                  <p>Don&apos;t cancel your old service until your numbers have moved and your new phones are working.</p>
                  <p>The FCC gives the same advice.</p>
                  <p>Cancel too early and you can lose the number.</p>
                  <p>When you move with Atlantis, we check each number first, number transfer is included, and we&apos;ll tell you when it&apos;s safe to cancel.</p>
                  <p>
                    Our <Link href="/number-porting">number porting</Link> page walks through each step, or <Link href="/contact-us">contact us</Link> to
                    check your numbers.
                  </p>
                </div>

                {/* 14 */}
                <h2 data-reveal="lines" id="voip-number-911">
                  <span className="n">14</span>Do VoIP Numbers Work With 911?
                </h2>
                <p className="answer">
                  <strong>Yes.</strong>
                  <br />
                  <strong>
                    Business VoIP numbers that connect to the regular phone network can call 911, but emergency services need to know where you are, so each
                    phone&apos;s location has to be set up and kept current.
                  </strong>
                </p>

                <p>
                  Under <Ext href={src.ecfr911}>FCC rules</Ext>, these providers must get your address before service starts, give you an easy way to update it,
                  and send what the rules call a dispatchable location with 911 calls.
                </p>
                <p>That&apos;s a street address plus details like a floor or suite number.</p>
                <p>Providers also have to tell you in plain language when 911 may not work, for example during a power or internet outage.</p>

                <p>This matters most when phones move.</p>
                <p>If someone takes a desk phone home, or on vacation like the customer earlier in this guide, update its 911 address before using it there.</p>
                <p>Business phone systems also have their own 911 rules, like letting people dial 911 without pressing 9 first.</p>
                <p>
                  Our <Link href="/blog/voip-phone#voip-911">VoIP phone guide</Link> explains them in plain English.
                </p>

                <p>One more thing: elevator phones, fire alarm lines and similar safety lines have their own requirements.</p>
                <p>Don&apos;t move them to an ordinary business phone line without checking first.</p>
                <p>
                  Our <Link href="/pots-line-replacement">copper line replacement</Link> service handles those lines separately.
                </p>

                {/* 15 */}
                <h2 data-reveal="lines" id="voip-number-cost">
                  <span className="n">15</span>How Much Does a VoIP Number Cost?
                </h2>
                <p className="answer">
                  <strong>With a business phone service, the number itself is usually included.</strong>
                  <br />
                  <strong>What you really pay for is the service around it, and that&apos;s usually priced per user, per month.</strong>
                </p>

                <p>Free VoIP numbers exist, mostly in apps meant for personal use.</p>
                <p>
                  They&apos;re fine for a side number, but they usually don&apos;t come with what a business needs, like a phone menu, ring groups, support or
                  help moving your existing number.
                </p>

                <p>When you compare business quotes, these are the things that change the price:</p>

                <ul className="ul">
                  <li>
                    <strong>How many users you have.</strong>
                    <br />
                    Each person with a login usually counts.
                  </li>
                  <li>
                    <strong>Extra numbers.</strong>
                    <br />
                    The main number is usually included.
                    <br />
                    More numbers usually cost extra.
                  </li>
                  <li>
                    <strong>Your plan level.</strong>
                    <br />
                    Texting, ring groups and call recording often sit on higher plans.
                  </li>
                  <li>
                    <strong>How many texts you send.</strong>
                    <br />
                    Plans usually include a set number each month.
                  </li>
                  <li>
                    <strong>Desk phones.</strong>
                    <br />
                    These are usually a one-time cost.
                    <br />
                    The apps come with the service.
                  </li>
                  <li>
                    <strong>Moving your numbers.</strong>
                    <br />
                    Some providers charge for it.
                    <br />
                    Your old provider may also have an early termination fee, so check your contract.
                  </li>
                  <li>
                    <strong>Taxes and fees.</strong>
                    <br />
                    These are usually not included in the advertised price.
                  </li>
                </ul>

                <p>
                  On Atlantis plans, the main business number, number transfer and one toll-free number are included on every plan, and desk phones are a
                  one-time cost shown in one itemized quote.
                </p>
                <p>
                  You can see our current plans on the <Link href="/pricing">pricing page</Link>.
                </p>
                <p>We&apos;d still rather talk with you first, because the right setup depends on how your calls actually come in.</p>

                {/* 16 */}
                <h2 data-reveal="lines" id="planning-checklist">
                  <span className="n">16</span>Business Phone Number Planning Checklist
                </h2>
                <p className="answer">
                  <strong>Use this before you talk to any phone provider, us included.</strong>
                  <br />
                  It takes about 20 minutes, and it can save you from paying for numbers you don&apos;t need or losing one you do.
                </p>

                <Figure
                  src="/images/blog/voip-number-business-phone-number-planning-checklist.webp"
                  alt="Business phone number planning checklist with 12 items to tick before switching providers"
                >
                  The same 12 checks, ready to print.
                </Figure>

                <Checklist pdf={checklistPdf} />

                {/* 17 */}
                <h2 data-reveal="lines" id="get-a-voip-number">
                  <span className="n">17</span>How to Get a VoIP Number for Your Business
                </h2>
                <p className="answer">
                  <strong>Pick a business phone provider, then move your current numbers if they&apos;re eligible, or choose new ones.</strong>
                  <br />
                  After that, you decide where each number rings.
                </p>

                <ol className="steps">
                  {[
                    "Go through the checklist above.",
                    "Choose a provider and a plan that covers the features on your list.",
                    "Move your existing numbers if they're eligible, or pick new ones with area codes your customers know.",
                    "Set up where calls ring, texting registration and 911 addresses, then test everything before the switch date.",
                  ].map((s) => (
                    <li key={s} className="step">
                      <div>
                        <p>{s}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <p>
                  If you&apos;re comparing providers, our guide on <Link href="/blog/voip-services">how to pick VoIP services that fit your business</Link>{" "}
                  walks you through what to ask.
                </p>

                {/* 18 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">18</span>How Atlantis Utility Can Help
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
                  <p>Atlantis Utility is a business phone company based in Ventura, California.</p>
                  <p>
                    Our roots go back to 1984, when Affordable Telephone Systems started out in business phone systems, and today we set up, ship and support
                    business phone systems for companies across the US.
                  </p>
                  <p>More than 1,000 customers have trusted us with their phones.</p>
                  <p>
                    You can read <Link href="/reviews">what our customers say</Link> or <Link href="/about-us">learn more about us</Link>.
                  </p>
                  <p>Here&apos;s what that means for your numbers:</p>
                  <ul className="ul">
                    <li>
                      <strong>Check the numbers you have.</strong>
                      <br />
                      We check whether your numbers can move before you switch. Your main business number and number transfer are included on every plan.
                    </li>
                    <li>
                      <strong>A toll-free number on every plan.</strong>
                      <br />
                      One comes free with every <Link href="/business-voip">business VoIP</Link> plan.
                    </li>
                    <li>
                      <strong>Extensions for everyone,</strong> and extra numbers when you really need them.
                    </li>
                    <li>
                      <strong>Answer anywhere.</strong>
                      <br />
                      The mobile app comes with every plan, and the desktop app and web phone come with Pro and up.
                    </li>
                    <li>
                      <strong>Texting from your business number</strong> on Pro and up, with help getting it registered.
                    </li>
                    <li>
                      <strong>Phones ready when they arrive.</strong>
                      <br />
                      We set up and test your <Link href="/products">desk phones</Link> before we ship them, so your team plugs them in and starts taking calls.
                    </li>
                  </ul>
                  <p>
                    If you&apos;d like your whole phone system in the cloud, see our <Link href="/hosted-voip-pbx">hosted VoIP PBX</Link> service.
                  </p>
                  <p>Not sure which numbers you need?</p>
                  <p>
                    <Link href="/contact-us">Request a free consultation</Link> or call us at <strong>{business.phone.display}</strong>.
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

                {/* FAQ */}
                <h2 data-reveal="lines" id="faq">
                  <span className="n">19</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />
              </article>
            </div>
          </div>
        </section>

        {/* Related + sources */}
        <BlogServices slug={slug} />
        <section className="rel-sec" aria-labelledby="avn-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="avn-rel">More guides for your phones</h2>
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
                  FCC. <em>Voice Telephone Services: Status as of December 31, 2024</em> (released February 2026).{" "}
                  <Ext href={src.fccVoiceReport}>docs.fcc.gov</Ext>
                </li>
                <li>
                  FCC. <em>What Is a Toll-Free Number and How Does It Work?</em>. <Ext href={src.fccTollFree}>fcc.gov</Ext>
                </li>
                <li>
                  NANPA. <em>555 Line Numbers</em>. <Ext href={src.nanpa555}>nanpa.com</Ext>
                </li>
                <li>
                  Xfinity. <em>What Is Voice Over Internet Protocol (VoIP)?</em>. <Ext href={src.xfinity}>xfinity.com</Ext>
                </li>
                <li>
                  Twilio. <em>Line Type Intelligence</em>. <Ext href={src.twilio}>twilio.com</Ext>
                </li>
                <li>
                  The Campaign Registry. <em>10DLC registration</em>. <Ext href={src.tcr}>campaignregistry.com</Ext>
                </li>
                <li>
                  CTIA. <em>Messaging Principles and Best Practices</em>. <Ext href={src.ctia}>api.ctia.org</Ext>
                </li>
                <li>
                  Microsoft. <em>Troubleshooting verification code issues</em>. <Ext href={src.microsoft}>support.microsoft.com</Ext>
                </li>
                <li>
                  CISA. <em>More than a Password</em>. <Ext href={src.cisa}>cisa.gov</Ext>
                </li>
                <li>
                  FCC. <em>Caller ID Spoofing</em>. <Ext href={src.fccSpoofing}>fcc.gov</Ext>
                </li>
                <li>
                  FTC. <em>Phone Scams</em>. <Ext href={src.ftcScams}>consumer.ftc.gov</Ext>
                </li>
                <li>
                  FCC. <em>Call Authentication Trust Anchor (STIR/SHAKEN)</em>. <Ext href={src.fccStir}>fcc.gov</Ext>
                </li>
                <li>
                  FCC. <em>VoIP and 911 Service</em>. <Ext href={src.fcc911}>fcc.gov</Ext>
                </li>
                <li>
                  FCC. <em>Porting: Keeping Your Phone Number When You Change Providers</em>. <Ext href={src.fccPorting}>fcc.gov</Ext>
                </li>
                <li>
                  eCFR. <em>47 CFR 9.11, E911 Service</em>. <Ext href={src.ecfr911}>ecfr.gov</Ext>
                </li>
              </ol>
              <p className="disc">
                Published December 14, 2026. Rules, figures and plan details change, so check the linked sources and our <Link href="/pricing">pricing page</Link>{" "}
                for the latest. Phone numbers in our examples use the 555-0100 to 555-0199 range set aside for fictional use. Nothing here is legal advice.
                Spotted an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="avn-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="avn-final">
                  Your business number. <b>Answer it anywhere.</b>
                </h2>
                <p>
                  Tell us how calls come into your business today.
                  <br />
                  We&apos;ll check your numbers and recommend the setup that fits.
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
