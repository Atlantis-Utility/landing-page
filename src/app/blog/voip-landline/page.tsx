import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Faq, Toc } from "./interactive";
import "./voip-landline.css";

// "Should Your Business Switch to a VoIP Landline Before Copper Lines Are
// Retired?". A long-form guide with its own layout (hero, contents, tables,
// printable migration checklist, FAQ), so it has its own page rather than the
// plain PostPage. Its card on /blog and in the sitemap still comes from
// src/content/posts.ts. Styles: voip-landline.css, all scoped to .avp.
//
// The California section (AT&T and Verizon filings, the Ninth Circuit case)
// is time-sensitive: review it every quarter.
//
// No FAQPage structured data on purpose: Google no longer shows FAQ rich
// results, so the questions stay on the page as normal content only.

const slug = "voip-landline";
export const metadata = postMetadata(slug);

// Publish date, shown in the hero and under Sources and used in the JSON-LD.
// Keep it in step with the post's date in src/content/posts.ts.
const published = "2026-12-23";
const publishedLabel = "December 23, 2026";

const tel = `tel:${business.phone.tel}`;
const checklistPdf = "/images/blog/voip-landline-migration-checklist.pdf";
const heroJpg = "/images/blog/voip-landline-switch-before-copper-retired.jpg";

const src = {
  fccVoip: "https://www.fcc.gov/consumers/guides/voice-over-internet-protocol-voip",
  fccOrder: "https://docs.fcc.gov/public/attachments/FCC-26-19A1.pdf",
  fedReg: "https://www.federalregister.gov/d/2026-07622",
  // Same AT&T California sources as /blog/pbx-phone-system.
  fccAttCa: "https://docs.fcc.gov/public/attachments/DA-26-539A1.pdf",
  cpucWireCenters: "https://www.cpuc.ca.gov/fccfiling",
  cpucPetition:
    "https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/communications-division/documents/att-ruling-2026/cpuc-v-fcc-colrdkt-1petition-for-review-1.pdf",
  cpucVerizon: "https://www.cpuc.ca.gov/verizonfccapplication",
  fccDocket: "https://www.fcc.gov/ecfs/search/search-filings/results?q=%28proceedings.name:%28%2226-252%22%29%29",
  fccTechTransitions: "https://www.fcc.gov/tech-transitions",
  fccPorting: "https://www.fcc.gov/consumers/guides/porting-keeping-your-phone-number-when-you-change-providers",
  grandstreamHt802: "https://www.grandstream.com/products/gateways-and-atas/analog-telephone-adaptors/product/ht802v2",
  fccFema: "https://www.fcc.gov/fcc-fema-emergency-tips",
  fccVoip911: "https://www.fcc.gov/consumers/guides/voip-and-911-service",
  fccMlts: "https://www.fcc.gov/mlts-911-requirements",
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

const CheckCircle = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9-5.5 5.5L8 12" />
  </Icon>
);

function Tick({ items }: { items: ReactNode[] }) {
  return (
    <ul className="tick">
      {items.map((item, i) => (
        <li key={i}>
          <CheckCircle />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Figure({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  return (
    <figure data-reveal="fade">
      <Image src={src} alt={alt} width={1600} height={900} unoptimized />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

const toc = [
  { id: "what-is", label: "What is a VoIP landline?" },
  { id: "compare", label: "Landline vs VoIP" },
  { id: "whats-changing", label: "What is changing" },
  { id: "now-or-later", label: "Switch now or plan first?" },
  { id: "each-line", label: "What happens to each line" },
  { id: "keep", label: "Your number and phones" },
  { id: "outages", label: "Power and internet outages" },
  { id: "emergency-911", label: "911 on a VoIP landline" },
  { id: "how-we-switch", label: "How the switch works" },
  { id: "questions", label: "Questions to ask" },
  { id: "checklist", label: "Free checklist" },
  { id: "faq", label: "FAQ" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
];

const compare: { what: string; copper: string; voip: string }[] = [
  { what: "Connection", copper: "Copper line from the phone company to your building", voip: "Your internet connection, carrying calls as data" },
  {
    what: "Equipment",
    copper: "Analog phones, or a phone system connected to copper lines",
    voip: "IP desk phones, the mobile app, a computer, or analog phones on an adapter",
  },
  {
    what: "Power",
    copper: "The phone company powers the line, so a corded phone often keeps working in a power outage",
    voip: "Phones, adapters, modem and router all need power at your building",
  },
  { what: "Internet", copper: "Not needed", voip: "Needed. Calls stop if the connection fails, unless you have a backup connection" },
  {
    what: "Call quality",
    copper: "Steady, set by the phone company",
    voip: "Clear on a stable connection. Depends on your internet, network setup and router",
  },
  { what: "911", copper: "Location tied to the line's address", voip: "Location registered with your provider, which you must keep up to date" },
  {
    what: "Your number",
    copper: "Tied to one line at one address",
    voip: "Usually kept when you switch, and can ring on desk phones, cell phones and computers",
  },
  { what: "Working away from the desk", copper: "Only by forwarding calls", voip: "The same number on a mobile app or computer" },
  {
    what: "Call routing and voicemail",
    copper: "Basic, with extras sold separately by the carrier",
    voip: "Phone menu, ring groups and voicemail to email, depending on the plan",
  },
  {
    what: "Older equipment",
    copper: "Works as it always has, while copper lasts",
    voip: "Analog devices may need an adapter or a different replacement, and must be tested",
  },
  {
    what: "Support and repairs",
    copper: "Carrier repair tickets, on the carrier's schedule",
    voip: "Most changes made online or remotely by your provider; on-site help for wiring and equipment",
  },
  { what: "Adding a line", copper: "A new copper order, where the carrier still sells one", voip: "Added through your provider, usually without new wiring" },
  {
    what: "Outage planning",
    copper: "Mostly handled by the phone company",
    voip: "Planned by you and your provider: backup power, backup connection and call forwarding",
  },
];

const dates: { date: string; means: string }[] = [
  { date: "Application filed", means: "The carrier asks the FCC for permission to stop a service in certain areas" },
  { date: "Approval (grant)", means: "The FCC allows it. Many applications are now granted automatically after a review period" },
  { date: "Earliest authorized date", means: "The first day the carrier may stop the service in those areas. It is not a shutdown date for everyone" },
  { date: "Your service end date", means: "The date in the notice your carrier sends you. This is the one to plan around" },
];

const lines: { line: string; replace: string; test: string; who: string }[] = [
  {
    line: "Standard desk phone",
    replace: "A VoIP landline on an IP desk phone or the mobile app, or the same phone on an adapter",
    test: "Incoming and outgoing calls, caller ID, voicemail",
    who: "You",
  },
  {
    line: "Multi-line analog phone",
    replace: "An IP desk phone, or one adapter port per line it used",
    test: "Every line button rings and transfers as expected",
    who: "You",
  },
  {
    line: "Phone system on site (PBX or key system)",
    replace: "SIP trunks into the same system if it supports them, or a move to a hosted phone system",
    test: "Calls in and out on every trunk, phone menu, transfers",
    who: "You, with whoever maintains the system",
  },
  {
    line: "Fax machine",
    replace: "Fax to email, or the fax machine on an adapter that supports T.38 fax",
    test: "Send and receive several real faxes, including multi-page ones",
    who: "You",
  },
  {
    line: "Security alarm communicator",
    replace: "Often a cellular or internet communicator, or an adapter if the alarm company approves it",
    test: "A test signal reaches the monitoring center",
    who: "Your alarm company",
  },
  {
    line: "Fire alarm communicator",
    replace: "A communicator the alarm company and local fire authority accept, often cellular or IP",
    test: "A test signal reaches the monitoring center, and backup power works",
    who: "Your fire alarm company and the local fire authority",
  },
  {
    line: "Elevator emergency phone",
    replace: "A replacement your elevator contractor approves, which may include its own backup power",
    test: "A test call from the elevator car reaches the right place",
    who: "Your elevator contractor and inspector",
  },
  {
    line: "Gate or door intercom",
    replace: "An adapter or a cellular unit, so it keeps calling the right phone",
    test: "Visitors can call through and the gate or door opens",
    who: "You, with the installer",
  },
  {
    line: "Older card terminal",
    replace: "An internet or cellular connection, or an adapter for some older models",
    test: "A test transaction goes through",
    who: "Your payment processor",
  },
  {
    line: "A line nobody can explain",
    replace: "Nothing, once you are sure nothing depends on it",
    test: "Trace it to a device or confirm it is unused",
    who: "You, and the landlord if it is a building line",
  },
];

const outages: { fails: string; stops: string; helps: string; limit: string }[] = [
  {
    fails: "Power at your building",
    stops: "Desk phones, adapters, modem and router",
    helps: "Battery backup (UPS) on the network equipment and adapters; staff on the mobile app",
    limit: "A UPS lasts for a set time, and the internet service outside must still be working",
  },
  {
    fails: "Your internet connection",
    stops: "All calls on desk phones and adapters",
    helps: "A backup connection, such as a cellular router that takes over automatically; forwarding calls to cell phones",
    limit: "A cellular backup needs good signal at your building, and forwarding must be set up in advance",
  },
  {
    fails: "Equipment in your office",
    stops: "The phones or devices behind it",
    helps: "Spare equipment, remote management and fast support",
    limit: "Someone still has to swap or reset the faulty device",
  },
  {
    fails: "Your phone provider",
    stops: "Calls through that provider",
    helps: "Ask how your provider handles its own outages; keep cell phones as a fallback",
    limit: "Settings stored with the provider may not work during its own outage",
  },
  {
    fails: "The cellular backup",
    stops: "The backup path",
    helps: "Test it regularly and check signal before relying on it",
    limit: "It is a backup, not a guarantee",
  },
];

const providerQuestions = [
  "Will you review every line on my bill, not just the ones with phones on them?",
  "Which lines need another company's approval, and who arranges it?",
  "Can my existing phone system or phones stay, and how do you check?",
  "Does my internet connection need an upgrade or a backup connection?",
  "What happens to calls if my power, my internet or your service goes down?",
  "Who sets up and maintains the 911 address for each phone?",
  "Can every number move, and when will each one move?",
  "What do you test on switch day, and when is it safe to cancel copper?",
  "Who do I call after the switch, and when are you available?",
  "Is everything on one itemized quote, including equipment, taxes and fees?",
];

const faqs: { q: string; a: ReactNode[] }[] = [
  {
    q: "Is a VoIP landline the same as a landline?",
    a: [
      "Not technically.",
      "A traditional landline runs on the phone company's copper network.",
      "A VoIP landline gives you the same experience, a fixed number on a desk phone, but carries calls over your internet connection.",
    ],
  },
  {
    q: "Can I keep my landline number if I switch to VoIP?",
    a: ["It depends on the number and your current carrier.", "If it’s eligible, the number is ported from your current carrier.", "Keep your current service active until the number rings on the new system."],
  },
  {
    q: "What is a VoIP landline adapter?",
    a: [
      "An analog telephone adapter.",
      "It connects a regular phone, fax machine or other analog device to an internet phone service.",
      "It works for many devices, but alarms and elevator phones need approval from the company that services them.",
    ],
  },
  {
    q: "Does VoIP work during a power outage?",
    a: [
      "Not without backup power for your phones and network equipment.",
      "Common steps are adding battery backup, setting calls to forward to cell phones and use the mobile app, and some add a backup internet connection.",
    ],
  },
  {
    q: "Will my phone company move me over automatically?",
    a: [
      "Your carrier has to notify you before it ends a service, and its notice will usually offer its own replacement.",
      "You don't have to take it.",
      "You can choose any provider, as long as every line moves before the date in your notice.",
    ],
  },
  {
    q: "When will copper lines be shut off in California?",
    a: [
      "There is no single statewide date.",
      "AT&T may stop copper business line service in portions of 360 wire centers on or after June 1, 2027, and Verizon has applied to do the same in parts of its Frontier territory.",
      "Your date is the one in your carrier's notice.",
    ],
  },
];

const related = [
  {
    href: "/blog/copper-line-retirement",
    k: "Copper Lines",
    title: "Copper Line Retirement",
    body: "What the copper shutdown means for your phones, alarms and fax lines.",
  },
  {
    href: "/blog/pbx-phone-system",
    k: "Phone Systems",
    title: "How a PBX Phone System Works and Which Type Fits Your Business",
    body: "What a PBX does, the four ways to run one, and whether to keep or replace yours.",
  },
  { href: "/blog/voip-number", k: "VoIP Numbers", title: "What Is a VoIP Number?", body: "How business numbers work on VoIP, and how to keep the one you have." },
  {
    href: "/blog/what-to-expect-when-switching-phone-systems",
    k: "Switching",
    title: "What to Expect When You Switch Business Phone Systems",
    body: "How a switch works, step by step, so nothing gets missed.",
  },
];

export default function VoipLandlinePost() {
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
          image: { "@type": "ImageObject", url: absoluteUrl(heroJpg), width: 3200, height: 1800 },
          datePublished: published,
          dateModified: published,
          inLanguage: "en-US",
          articleSection: post.category,
          wordCount: 4635,
          keywords: [
            "voip landline",
            "voip landline phone",
            "landline business phone service",
            "voip vs landline for business",
            "copper landline retirement",
            "voip landline adapter",
            "keep landline number with voip",
            "does voip work during a power outage",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "Voice over IP" },
            { "@type": "Thing", name: "Plain old telephone service" },
            { "@type": "Thing", name: "Copper line retirement" },
            { "@type": "Thing", name: "Number porting" },
            { "@type": "Thing", name: "Analog telephone adapter" },
          ],
        },
        {
          ...webPageSchema("WebPage", path, post.title, description),
          breadcrumb: { "@id": `${url}#breadcrumb` },
        },
        breadcrumbSchema("/blog", { name: post.title, path }),
      ]}
    >
      <div className="avp" id="voip-landline">
        {/* Hero */}
        <section className="hero" aria-labelledby="vl-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">VoIP Landline</span>
                </nav>
                <h1 id="vl-title">
                  Should Your Business Switch to a VoIP Landline <b>Before Copper Lines Are Retired?</b>
                </h1>
                <p className="hero-lede">
                  What a VoIP landline really is, what happens to every line you have now, and how to switch on your schedule, with a free migration
                  checklist.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={published}>{publishedLabel}</time>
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
                  src={heroJpg}
                  alt="A hand holding a corded phone handset in front of a network rack with fiber cables"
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
                <p className="lead">Your business landline still works, which is exactly why this decision keeps getting pushed to next month.</p>
                <p>Meanwhile, the copper network under it is being retired.</p>
                <p>Many businesses have been getting letters from their carrier saying their copper phone service will be discontinued.</p>
                <p>A lot of those letters get filed with the bills, because the line still rings.</p>
                <p>The trouble is that the date in that letter covers more than your phones.</p>
                <p>The fax line, the alarm panel in the back closet and the elevator phone nobody has picked up in years may all run on the same copper.</p>
                <p>
                  <strong>For many businesses, the answer is yes: plan your move off copper now, on your own schedule, instead of waiting for the carrier&apos;s date.</strong>
                </p>
                <p>
                  For your everyday phones, that usually means a VoIP landline: the same number on a desk phone, carried over your internet connection instead of
                  the phone company&apos;s copper line.
                </p>
                <p>Alarms, elevator phones and some older phone systems need their own replacement, chosen with the company that services them.</p>
                <p>This guide helps you find out whether you&apos;re affected, decide what each line should become and make the switch with as little disruption as possible.</p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">The short answer, by situation</span>
                  <p>
                    <strong>You have a carrier notice:</strong> start now.
                  </p>
                  <p>Every line has to move before the date in it, and some need another company to sign off.</p>
                  <p>
                    <strong>No notice yet and your phones work:</strong> plan now and switch when it suits you, for example after your busy season.
                  </p>
                  <p>
                    <strong>You have alarms, an elevator phone or an older phone system on copper:</strong> plan those first.
                  </p>
                  <p>They take the longest.</p>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="what-is">
                  <span className="n">01</span>What Is a VoIP Landline?
                </h2>
                <p>&quot;VoIP landline&quot; is how most people search for this, not a technical category.</p>
                <p>A traditional landline, often called POTS (plain old telephone service), comes from the phone company over copper wire.</p>
                <p>VoIP (Voice over Internet Protocol) sends your calls as data over an internet connection.</p>
                <p>
                  At Atlantis Utility, we use &quot;VoIP landline&quot; to mean a fixed business phone line, with your number on a phone at a desk or counter,
                  that carries calls over your internet connection instead of the phone company&apos;s copper line.
                </p>
                <p>On a good connection, most callers won&apos;t notice a difference, and the number usually stays the same.</p>
                <p>
                  For more on how the phones themselves work, see <Link href="/blog/voip-phone">how a VoIP phone keeps your business reachable anywhere</Link>.
                </p>
                <Figure src="/images/blog/voip-landline-same-desk-new-line.jpg" alt="An IP desk phone with a display screen and keypad on an office desk">
                  A VoIP landline keeps the desk phone and the number.
                  <br />
                  Only the line behind it changes.
                </Figure>
                <p>A few things surprise people:</p>
                <ul className="ul">
                  <li>
                    <strong>The phone on the desk doesn&apos;t tell you much.</strong> A modern-looking phone with a screen and several line buttons can still be
                    on analog copper lines. An IP desk phone can look almost the same.
                  </li>
                  <li>
                    <strong>Your old phones may be able to stay.</strong> A regular analog phone or fax machine can often work on VoIP through a small box called
                    an analog telephone adapter.
                  </li>
                  <li>
                    <strong>Your phone system may be able to stay.</strong> If you have a phone system on site that supports it, the copper lines feeding it can
                    be replaced with SIP trunks, internet-based lines, while the system itself keeps working.
                  </li>
                  <li>
                    <strong>Not every line becomes VoIP.</strong> An alarm, elevator phone or monitoring device may need a different replacement, such as a
                    cellular communicator, approved by the company that services it.
                  </li>
                  <li>
                    <strong>Copper cabling inside your building isn&apos;t going anywhere.</strong> The network cables that connect IP phones are copper too.
                    What&apos;s being retired is the phone company&apos;s copper line service, not the wiring in your walls.
                  </li>
                </ul>

                <h3>How to tell what you have today</h3>
                <p>Look at what each phone plugs into.</p>
                <p>A phone connected with a thin phone cord to a wall jack is on an analog line or connected to an older phone system.</p>
                <p>A phone connected with a network cable, often with a second network port for a computer, is usually an IP phone.</p>
                <p>Then check your phone bill.</p>
                <p>
                  Line items such as &quot;business line&quot;, &quot;access line&quot; or &quot;measured rate business service&quot; usually mean copper
                  lines from the phone company.
                </p>
                <p>If you can&apos;t tell, we can read the bill for you.</p>

                {/* 02 */}
                <h2 data-reveal="lines" id="compare">
                  <span className="n">02</span>Traditional Landline vs VoIP Landline
                </h2>
                <p>Neither one is better for every business.</p>
                <p>Here is how they actually differ day to day:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">What differs</th>
                        <th scope="col">Traditional copper landline</th>
                        <th scope="col">VoIP landline</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compare.map((r) => (
                        <tr key={r.what}>
                          <th scope="row">{r.what}</th>
                          <td data-l="Traditional copper landline">{r.copper}</td>
                          <td data-l="VoIP landline">{r.voip}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  The FCC&apos;s own <Ext href={src.fccVoip}>guide to VoIP</Ext> points out the same trade-offs: some VoIP services don&apos;t work during
                  power outages, and 911 calls over VoIP are handled differently.
                </p>
                <p>Both can be planned for, and we cover how below.</p>

                {/* 03 */}
                <h2 data-reveal="lines" id="whats-changing">
                  <span className="n">03</span>What Is Changing in 2026 and 2027?
                </h2>
                <p>
                  At Atlantis, we describe copper line retirement as the phone companies shutting down the old copper network, area by area, and moving
                  customers to fiber, wireless or internet-based service.
                </p>
                <p>Two different things are happening, and they&apos;re easy to mix up.</p>
                <p>A network change is the carrier retiring the copper equipment itself.</p>
                <p>A service discontinuance is the carrier ending the phone service you buy.</p>
                <p>The second one is what ends your line, and it is the one you will get a notice about.</p>

                <h3>The federal rules changed in March 2026</h3>
                <p>
                  On March 26, 2026, the FCC adopted its Network and Services Modernization Order (FCC 26-19), which makes it faster for carriers to stop legacy
                  services and move off copper (<Ext href={src.fccOrder}>FCC</Ext>; <Ext href={src.fedReg}>Federal Register</Ext>).
                </p>
                <p>In practical terms for a business:</p>
                <ul className="ul">
                  <li>Carriers can get approval to stop an old service faster, through a shorter, mostly automatic review.</li>
                  <li>
                    Carriers can &quot;grandfather&quot; old voice services. Existing customers keep them for now, but new lines can&apos;t be ordered. If your
                    line is grandfathered, you may not be able to add one, move it to a new suite or get it back once you cancel it.
                  </li>
                  <li>Where the FCC has approved stopping a service, state or local rules can&apos;t force the carrier to keep offering it.</li>
                </ul>
                <p>There is still no single national shutdown date.</p>
                <p>Each carrier applies area by area, and the dates differ.</p>

                <h3>Four dates that get mixed up</h3>
                <p>News stories often blur these together.</p>
                <p>Only the last one tells you when your line actually ends:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">The date</th>
                        <th scope="col">What it means</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dates.map((d) => (
                        <tr key={d.date}>
                          <th scope="row">{d.date}</th>
                          <td data-l="What it means">{d.means}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3>What it means in California</h3>
                <p>Because we are based in Ventura, many of our customers ask about this first.</p>
                <p>
                  <strong>AT&amp;T.</strong>
                </p>
                <p>
                  AT&amp;T California has FCC approval to stop its legacy copper business line service in portions of 360 California wire centers, with
                  discontinuance authorized on or after June 1, 2027 (<Ext href={src.fccAttCa}>FCC public notice DA 26-539</Ext>).
                </p>
                <p>That is the earliest date, in parts of those areas, not a statewide cutoff.</p>
                <p>
                  AT&amp;T says the plan covers about{" "}
                  <Ext href={src.cpucWireCenters}>15,000 business customers and 184,000 residential customers</Ext>.
                </p>
                <p>
                  The California Public Utilities Commission posts AT&amp;T&apos;s list and a map of the affected areas (<Ext href={src.cpucWireCenters}>CPUC</Ext>).
                </p>
                <p>
                  On November 20, 2026, the FCC released an order that overrides parts of California&apos;s carrier of last resort rules to the extent they
                  block that approved discontinuance.
                </p>
                <p>
                  On November 25, the California Public Utilities Commission asked the Ninth Circuit Court of Appeals to review it (
                  <Ext href={src.cpucPetition}>CPUC petition</Ext>).
                </p>
                <p>The case is ongoing, so plan from the date in your carrier&apos;s notice, not from how the case might end.</p>
                <p>
                  <strong>Verizon (Frontier).</strong>
                </p>
                <p>
                  In September 2026, Verizon applied to stop legacy voice service, including business lines, PBX trunks and key system lines, in portions of
                  346 wire centers in its Frontier territory in California.
                </p>
                <p>
                  The FCC set December 20, 2026 as the date the applications would be granted automatically unless it said otherwise (
                  <Ext href={src.cpucVerizon}>CPUC</Ext>).
                </p>
                <p>
                  You can follow the current status in the FCC&apos;s public docket (<Ext href={src.fccDocket}>FCC</Ext>).
                </p>

                <h3>How to find out whether your line is affected</h3>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <p>Look for any letter or email from your carrier that mentions &quot;discontinuance&quot;, &quot;modernization&quot; or &quot;technology transition&quot;.</p>
                      <p>Federal rules require carriers to notify affected customers.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        In California, check the CPUC&apos;s pages for <Ext href={src.cpucWireCenters}>AT&amp;T</Ext> and{" "}
                        <Ext href={src.cpucVerizon}>Verizon (Frontier)</Ext>, which link to maps of the affected areas.
                      </p>
                      <p>A map shows wire centers, and only portions of them are affected, so a notice is the real confirmation.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>Call your carrier and ask whether each of your lines, by number, is scheduled for discontinuance.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <p>
                        Outside California, the FCC&apos;s <Ext href={src.fccTechTransitions}>tech transitions page</Ext> explains what carriers must tell you.
                      </p>
                    </div>
                  </li>
                </ol>

                {/* 04 */}
                <h2 data-reveal="lines" id="now-or-later">
                  <span className="n">04</span>Should You Switch Now or Plan First?
                </h2>
                <p>Carriers are retiring copper, so the real question is timing.</p>
                <p>Some businesses should act right away.</p>
                <p>Others are better off planning carefully and switching in stages.</p>

                <h3>Switch promptly if</h3>
                <Tick
                  items={[
                    "You have a discontinuance notice that covers your lines",
                    "Your landline has outages, static or slow repairs",
                    "You need to add or move a line and the carrier can't do it",
                    "You are moving offices or expanding soon",
                    "Your team has outgrown the system, for example calls ring at one desk or nobody can answer away from the office",
                  ]}
                />

                <h3>Plan first if</h3>
                <Tick
                  items={[
                    "You aren't sure your internet connection can carry your calls",
                    "You have a fire alarm, security alarm or elevator phone that needs approval from another company",
                    "You have a phone system on site that may be worth keeping",
                    "You have several locations and want to move one at a time",
                    "You have no notice yet and your current service works well",
                  ]}
                />
                <p>Planning first doesn&apos;t mean waiting.</p>
                <p>Start the inventory now, because finding every line and getting sign-off for alarms and elevators is the part that takes longest.</p>
                <p>Then switch on a date that suits you, not the carrier.</p>
                <p>
                  If you&apos;d like a second pair of eyes, send us a recent phone bill and we&apos;ll tell you which lines look like copper and what each one is
                  likely connected to.
                </p>
                <p>
                  <Link href="/contact-us">Contact our team</Link> or call {business.phone.display}.
                </p>

                {/* 05 */}
                <h2 data-reveal="lines" id="each-line">
                  <span className="n">05</span>What Happens to Each Line You Have Now?
                </h2>
                <p>This is where most of the mistakes happen.</p>
                <p>Every line needs its own answer, and some answers aren&apos;t yours or ours to make alone:</p>
                <Figure src="/images/blog/voip-landline-every-line-counts.jpg" alt="A hand holding labeled cables in a network rack">
                  Every line on your bill needs its own answer.
                  <br />
                  Some need another company to sign off.
                </Figure>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">The line today</th>
                        <th scope="col">Possible replacement</th>
                        <th scope="col">What to test</th>
                        <th scope="col">Who signs off</th>
                      </tr>
                    </thead>
                    <tbody>
                      {lines.map((l) => (
                        <tr key={l.line}>
                          <th scope="row">{l.line}</th>
                          <td data-l="Possible replacement">{l.replace}</td>
                          <td data-l="What to test">{l.test}</td>
                          <td data-l="Who signs off">{l.who}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>Never assume a generic adapter will work with a fire alarm, elevator phone or other life-safety system just because it plugs in.</p>
                <p>These have their own requirements for backup power and how signals are sent, and the company that services them confirms the replacement.</p>
                <p>
                  Our <Link href="/pots-line-replacement">copper line replacement service</Link> is built around that: we find the line, then confirm the
                  replacement with the alarm company or elevator contractor before anything is canceled.
                </p>
                <p>
                  Our guide to <Link href="/blog/copper-line-retirement">copper line retirement</Link> covers how to find every line on your bill.
                </p>

                <h3>What this looks like in real businesses</h3>
                <p>These are typical situations, not specific customers:</p>
                <ul className="ul">
                  <li>
                    <strong>A medical office</strong> has its main number printed on appointment cards and its website. Keeping that number is the priority, so
                    the switch is scheduled around clinic hours and the old line stays live until the number rings on the new phones.
                  </li>
                  <li>
                    <strong>A restaurant</strong> has one phone by the host stand, and calls go unanswered during the dinner rush. Moving to VoIP lets the same
                    number ring at the host stand and the manager&apos;s cell, with a short message for callers who wait. Our guide to{" "}
                    <Link href="/blog/multi-line-phone-systems-small-business">multi line phone systems for small business</Link> covers that kind of setup.
                  </li>
                  <li>
                    <strong>A law firm</strong> has an on-site phone system that still works well. If it supports SIP trunks, only the lines change and the
                    staff keep the phones they know.
                  </li>
                  <li>
                    <strong>A property management company</strong> has a gate intercom on a copper line that nobody remembered. It is found on the phone bill,
                    moved to an adapter or cellular unit and tested from the gate before copper is canceled.
                  </li>
                  <li>
                    <strong>An office building</strong> has an elevator phone and a fire alarm line. Those are planned first with the elevator contractor and
                    alarm company, because their approval sets the timeline for the whole switch.
                  </li>
                </ul>

                {/* 06 */}
                <h2 data-reveal="lines" id="keep">
                  <span className="n">06</span>What Happens to Your Number, Phones and Phone System?
                </h2>

                <h3>Your numbers</h3>
                <p>Moving a number to a new provider is called porting.</p>
                <p>Whether a number can move depends on the number and your current carrier.</p>
                <p>
                  We check each main, direct, toll-free and fax number for eligibility before you switch. Timing also depends on your current carrier.
                </p>
                <p>The FCC advises against canceling your existing service before your new service is set up.</p>
                <p>
                  It also says your old company can&apos;t refuse to port your number because you owe them money, although you may still owe it (
                  <Ext href={src.fccPorting}>FCC</Ext>).
                </p>
                <p>With Atlantis, number transfer is included on every plan.</p>
                <p>
                  You&apos;ll need a recent bill, your account number, the name and service address exactly as your carrier has them, a transfer PIN if your
                  carrier uses one, and a list of every number, including fax and spare lines.
                </p>
                <p>We fill in the authorization from your bill and give you an expected date once the request is submitted.</p>
                <p>
                  See our <Link href="/number-porting">number porting page</Link> to check your numbers, or <Link href="/contact-us">contact us</Link>.
                  Our guide to <Link href="/blog/voip-number">VoIP numbers</Link> has more.
                </p>

                <h3>Your phones</h3>
                <p>
                  Basic analog phones and fax machines can usually stay, on an {/* TODO link /blog/analog-telephone-adapter when live */}adapter.
                </p>
                <p>
                  We use Grandstream adapters sized by how many devices they connect: the <Link href="/products/grandstream-ht801-v2">HT801 V2</Link> for one,
                  the <Link href="/products/grandstream-ht802-v2">HT802 V2</Link> for two, and the HT814 and HT818 for four or eight.
                </p>
                <p>
                  They support T.38, the standard for sending faxes over the internet (<Ext href={src.grandstreamHt802}>Grandstream</Ext>), though fax also
                  depends on the phone service and is worth testing with real documents.
                </p>
                <p>The digital phones that came with older office systems are different.</p>
                <p>They usually only work with their own system, so they either stay with that system on SIP trunks or are replaced.</p>

                <h3>Your phone system</h3>
                <p>If your on-site system is supported, reliable and can connect to SIP trunks, you may not need to replace it.</p>
                <p>
                  <Link href="/sip-trunking">SIP trunking</Link> replaces the copper or PRI lines between your system and the phone network, and the system
                  stays where it is.
                </p>
                <p>
                  If it is near the end of its life, a <Link href="/hosted-voip-pbx">hosted phone system</Link> removes the box from your closet.
                </p>
                <p>
                  Our guide to <Link href="/blog/pbx-phone-system">PBX phone systems</Link> helps you decide.
                </p>

                <h3>Switch day</h3>
                <p>A careful switch keeps disruption small, but nobody can honestly promise zero interruption for every number.</p>
                <p>
                  For the full picture, see{" "}
                  <Link href="/blog/what-to-expect-when-switching-phone-systems">what to expect when you switch business phone systems</Link>.
                </p>
                <p>On the day your numbers move:</p>
                <Tick
                  items={[
                    "Call each number from an outside phone, including any that just moved",
                    "Make outgoing calls and check that your business number shows",
                    "Test your phone menu, ring groups and after-hours routing",
                    "Send and receive a fax, and test each alarm, gate and elevator line with the company that services it",
                    "Confirm the 911 address for every phone, without calling 911",
                    "Cancel copper only after all of the above work",
                  ]}
                />

                {/* 07 */}
                <h2 data-reveal="lines" id="outages">
                  <span className="n">07</span>What Happens When the Power or Internet Fails?
                </h2>
                <p>This is the biggest real difference from copper.</p>
                <p>
                  The FCC and FEMA note that traditional phone service may keep working in a power outage, though you may need a corded phone, because many
                  cordless phones need electric power (<Ext href={src.fccFema}>FCC</Ext>).
                </p>
                <p>A VoIP landline needs power and a working connection, so the outage plan becomes yours to set up.</p>
                <p>Different failures need different answers:</p>
                <Figure src="/images/blog/voip-landline-plan-for-the-outage.jpg" alt="A wireless router on a wooden office desk">
                  Battery backup, a backup connection and call forwarding, set up and tested before you need them.
                </Figure>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">What fails</th>
                        <th scope="col">What stops</th>
                        <th scope="col">What helps</th>
                        <th scope="col">The limit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {outages.map((o) => (
                        <tr key={o.fails}>
                          <th scope="row">{o.fails}</th>
                          <td data-l="What stops">{o.stops}</td>
                          <td data-l="What helps">{o.helps}</td>
                          <td data-l="The limit">{o.limit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {/* TODO link /blog/voip-routers when live (backup connection / router guidance in this section) */}
                <p>With Atlantis, you choose where calls go when your phones are offline, and you can change it in the online portal or by asking our team.</p>
                <p>Every plan includes the mobile app, so staff can keep using the business number on a phone with cell data.</p>
                <p>
                  Set all of this up and test it before you need it: unplug the router after hours and call your main number to hear exactly what a customer
                  would hear.
                </p>
                <p>Alarms and emergency phones need their own backup plan, agreed with the alarm company or elevator contractor.</p>
                <p>And everyone on site should know to use a charged cell phone to call 911 if the office phones are down.</p>

                <div data-reveal="fade" className="quotes" role="note">
                  <span className="tag">When the internet went out on Christmas Eve</span>
                  <p>One of our customers lost their internet on December 24, 2025.</p>
                  <p>In their own words on Google: &quot;the guys from Atlantis send a person and put a temporary hot spot.&quot;</p>
                  <p>The business kept working while the connection was fixed.</p>
                </div>

                {/* 08 */}
                <h2 data-reveal="lines" id="emergency-911">
                  <span className="n">08</span>911 on a VoIP Landline
                </h2>
                <p>
                  The FCC requires interconnected VoIP providers, the kind that make and take calls with regular phone numbers, to provide 911 service to all
                  their customers.
                </p>
                <p>
                  Because a VoIP phone can move, 911 relies on the address registered with your provider, so it must be correct and kept up to date (
                  <Ext href={src.fccVoip911}>FCC</Ext>).
                </p>
                <p>If several phones share one system, federal rules also apply.</p>
                <p>
                  Under Kari&apos;s Law, anyone must be able to dial 911 directly, without a prefix like 9, and where the system can do it, a central point such as the front desk must be notified when a 911 call
                  is made.
                </p>
                <p>
                  Rules under the RAY BAUM&apos;S Act add a dispatchable location, the street address plus details such as the floor or suite (
                  <Ext href={src.fccMlts}>FCC</Ext>).
                </p>
                <p>
                  When you switch, confirm the registered address for every phone and location, including anyone working from home, and update it whenever a
                  phone moves.
                </p>
                {/* TODO link /blog/voip-911 when live */}
                <p>Never test 911 without arranging it first.</p>

                {/* 09 */}
                <h2 data-reveal="lines" id="how-we-switch">
                  <span className="n">09</span>What Does the Switch Involve With Atlantis?
                </h2>
                <p>Our roots go back to 1984, when Affordable Telephone Systems started out in business phone systems.</p>
                <p>
                  Today we set up and support <Link href="/business-voip">business VoIP</Link> for businesses across California and the rest of the US.
                </p>
                <p>Many switches can be done without a site visit, and our team works on site when a job needs it.</p>
                {/* TODO link /blog/business-phone-system-installation when live */}
                <p>Here is what each stage looks like:</p>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <b>Find every line.</b>
                      <p>You send a recent phone bill and any carrier notice.</p>
                      <p>We match each number to what it is connected to and flag the lines that need another company&apos;s approval.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Choose the replacement for each line.</b>
                      <p>Everyday phones move to our hosted system, or your existing system moves to SIP trunks.</p>
                      <p>Fax, gate and analog devices get an adapter or fax to email.</p>
                      <p>Alarms and elevator phones are confirmed with the company that services them.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Check the network.</b>
                      <p>
                        We plan for about 100 Kbps each way for every call happening at the same time, and check where each phone will connect.
                      </p>
                      <p>
                        A phone switch often doesn&apos;t need new cabling, but when it does, we run and label it through our{" "}
                        <Link href="/network-cabling">network cabling service</Link>.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Configure and ship.</b>
                      <p>Phones and adapters are set up to your specifications and tested before they ship, ready to plug in.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Move your numbers.</b>
                      <p>We submit the transfer for the numbers that can move and keep you updated until each one has moved.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Test, then cancel copper.</b>
                      <p>Each line and device is tested, with your alarm company or elevator contractor where needed.</p>
                      <p>Copper is canceled only once everything works.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Stay supported.</b>
                      <p>Our team is available Monday to Friday, 8am to 5pm, at {business.phone.display}.</p>
                    </div>
                  </li>
                </ol>
                <p>If you have several locations, we can move them all at once or one site at a time, with one list of every line and one account.</p>

                <div data-reveal="fade" className="quotes" role="note">
                  <span className="tag">What customers say about us on Google</span>
                  <p>One customer&apos;s phone service went down without warning, and our team had the lines working again within about 10 minutes.</p>
                  <p>
                    Another wrote that our VoIP phones are &quot;sophisticated and user-friendly&quot;, and that the do not disturb feature &quot;forwards all
                    your calls to your cell phone.&quot;
                  </p>
                  <Link className="more" href="/reviews">
                    Read more reviews &rarr;
                  </Link>
                </div>

                {/* 10 */}
                <h2 data-reveal="lines" id="questions">
                  <span className="n">10</span>What to Ask Any Provider Before You Switch
                </h2>
                <p>Whether you choose us or someone else, these questions separate a careful switch from a rushed one:</p>
                <ol className="steps">
                  {providerQuestions.map((q) => (
                    <li key={q} className="step">
                      <div>
                        <p>{q}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* 11 */}
                <h2 data-reveal="lines" id="checklist">
                  <span className="n">11</span>Free Printable: The Copper-to-VoIP Business Migration Checklist
                </h2>
                <p>A one-page worksheet to plan your move line by line.</p>
                <p>
                  It has space for your carrier, notice date and deadline, and a row for every number: what it is connected to, how important it is, the
                  replacement, who must approve it, porting status, backup plan, test result, who is responsible and the go-ahead to cancel copper.
                </p>
                <p>It is free, needs no email and works with any provider.</p>
                <Figure src="/images/blog/voip-landline-migration-checklist.jpg" alt="A person filling in a form on a clipboard with a pen">
                  One row for every number on your bill, through to the go-ahead to cancel copper.
                </Figure>
                <div data-reveal="fade" className="dl" id="checklist-download">
                  <div>
                    <b>
                      <Icon>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                        <rect x="6" y="14" width="12" height="8" rx="1" />
                      </Icon>
                      Copper-to-VoIP Business Migration Checklist
                    </b>
                    <span>One printable page, letter size, landscape. Free, with no email required.</span>
                  </div>
                  <a className="btn btn-grad" href={checklistPdf} download>
                    <Icon>
                      <path d="M12 15V3" />
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <path d="m7 10 5 5 5-5" />
                    </Icon>
                    Download the free checklist (PDF)
                  </a>
                </div>

                {/* FAQ */}
                <h2 data-reveal="lines" id="faq">
                  <span className="n">12</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />

                {/* 13 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">13</span>Not Sure Which of Your Lines Still Depend on Copper?
                  </h2>
                  <p>You don&apos;t need to know which phones, adapters or plan to choose before you talk to us.</p>
                  <p>Send us a recent phone bill, with payment details covered, and any carrier notice you have received.</p>
                  <p>
                    We&apos;ll help you review your current setup, work out the right replacement for each line, including your alarms and other connected
                    equipment, and plan a switch that fits your business.
                  </p>
                  <p>Atlantis Utility is based in Ventura, California, and supports businesses across the US.</p>
                  <p>Call {business.phone.display}, Monday to Friday, 8am to 5pm Pacific.</p>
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
        <section className="rel-sec" aria-labelledby="vl-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="vl-rel">More guides for moving off copper</h2>
              </div>
              <Link className="btn btn-ink" href="/blog" style={{ minHeight: 46, fontSize: 15 }}>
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
                  <Ext href={src.fccOrder}>FCC: Network and Services Modernization Order, FCC 26-19, adopted March 26, 2026</Ext>
                </li>
                <li>
                  <Ext href={src.fedReg}>Federal Register: Reducing Barriers to Network Improvements and Service Changes, final rule, April 20, 2026</Ext>
                </li>
                <li>
                  <Ext href={src.fccAttCa}>FCC Public Notice DA 26-539: AT&amp;T California discontinuance applications, May 29, 2026</Ext>
                </li>
                <li>
                  <Ext href={src.cpucWireCenters}>
                    California Public Utilities Commission: AT&amp;T&apos;s federal applications to discontinue landline voice service
                  </Ext>
                </li>
                <li>
                  <Ext href={src.cpucVerizon}>
                    California Public Utilities Commission: Verizon (Frontier) federal applications to discontinue landline voice service
                  </Ext>
                </li>
                <li>
                  <Ext href={src.cpucPetition}>
                    California Public Utilities Commission: Petition for review of FCC 26-78, Ninth Circuit, November 25, 2026
                  </Ext>
                </li>
                <li>
                  <Ext href={src.fccDocket}>FCC Electronic Comment Filing System: WC Docket 26-252</Ext>
                </li>
                <li>
                  <Ext href={src.fccTechTransitions}>FCC: Tech transitions</Ext>
                </li>
                <li>
                  <Ext href={src.fccFema}>FCC and FEMA: Tips for communicating during an emergency</Ext>
                </li>
                <li>
                  <Ext href={src.fccVoip}>FCC: Voice over Internet Protocol (VoIP)</Ext>
                </li>
                <li>
                  <Ext href={src.fccVoip911}>FCC: VoIP and 911 service</Ext>
                </li>
                <li>
                  <Ext href={src.fccMlts}>FCC: Multi-line telephone systems, Kari&apos;s Law and RAY BAUM&apos;S Act 911 requirements</Ext>
                </li>
                <li>
                  <Ext href={src.fccPorting}>FCC: Porting, keeping your phone number when you change providers</Ext>
                </li>
                <li>
                  <Ext href={src.grandstreamHt802}>Grandstream: HT802 V2 analog telephone adapter</Ext>
                </li>
              </ol>
              <p className="disc">
                Published {publishedLabel}. Copper retirement dates, FCC rules and California proceedings change, so check the linked sources and your
                carrier&apos;s notice for the latest. The business situations are typical examples, not customer stories. Review quotes come from our Google
                reviews. Nothing here is legal or safety advice; your alarm company, elevator contractor and local authorities confirm replacements for
                life-safety lines. Spotted an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="vl-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="vl-final">
                  Bring your phone bill. <b>We&apos;ll help you plan every line.</b>
                </h2>
                <p>
                  Fill in the free checklist, then talk to us about what you found.
                  <br />
                  We&apos;ll work out the right replacement for each line and test everything before copper is canceled.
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
