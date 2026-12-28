import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Faq, FitFinder, Toc } from "./interactive";
import "./pbx-phone-system.css";

// "How a PBX Phone System Works and Which Type Fits Your Business". A
// long-form guide with its own layout (hero, contents, tables, PBX Fit Finder,
// printable worksheet, FAQ), so it has its own page rather than the plain
// PostPage. Its card on /blog and in the sitemap still comes from
// src/content/posts.ts. Styles: pbx-phone-system.css, all scoped to .avp.

const slug = "pbx-phone-system";
export const metadata = postMetadata(slug);

// Publish date, shown in the hero and under Sources and used in the JSON-LD.
// Keep it in step with the post's date in src/content/posts.ts.
const published = "2026-12-21";
const publishedLabel = "December 21, 2026";

const tel = `tel:${business.phone.tel}`;
const worksheetPdf = "/images/blog/pbx-phone-system-inventory-worksheet.pdf";
const heroJpg = "/images/blog/pbx-phone-system-keep-or-replace.jpg";

const src = {
  fccMlts: "https://www.fcc.gov/node/235531",
  fccMltsFaq: "https://www.fcc.gov/file/18441/download",
  forerunner:
    "https://www.prnewswire.com/news-releases/forerunner-technologies-completes-acquisition-of-necs-on-premise-unified-communications-business-in-the-americas-302388064.html",
  necExit: "https://nojitter.com/ucaas/nec-exits-premises-based-uc",
  intermedia: "https://www.intermedia.com/press-release/intermedia-signs-definitive-agreement-to-assume-nec-univerge-blue-business",
  avayaIpOffice: "https://www.avaya.com/en/products/ip-office/",
  avayaFocus: "https://www.nojitter.com/customer-experience/big-news-from-avaya-with-some-bigger-questions",
  avayaEos: "https://support.avaya.com/css/public/documents/101090703",
  nortelBankruptcy: "https://www.industryweek.com/finance/software-systems/article/21952836/nortel-files-for-bankruptcy-in-us-canada",
  avayaNortel:
    "https://www.globenewswire.com/news-release/2009/12/18/1448742/0/en/Avaya-Completes-Acquisition-of-Nortel-Enterprise-Solutions.html",
  csac: "https://www.counties.org/?p=11954",
  fccAttCa: "https://docs.fcc.gov/public/attachments/DA-26-539A1.pdf",
  cpucReview:
    "https://www.cpuc.ca.gov/-/media/cpuc-website/divisions/communications-division/documents/att-ruling-2026/wc-26120-26121application-for-review-of-the-california-public-utilities-commission.pdf",
  cpucWireCenters: "https://www.cpuc.ca.gov/fccfiling",
  fierce: "https://www.fierce-network.com/broadband/att-now-making-headway-its-copper-retirement-plan",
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

function Tick({ items }: { items: string[] }) {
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
  { id: "what-is-a-pbx-phone-system", label: "What is a PBX?" },
  { id: "how-a-pbx-works", label: "How it works" },
  { id: "types-of-pbx", label: "The four types" },
  { id: "pbx-features", label: "Features that matter" },
  { id: "which-pbx-fits", label: "Keep it or replace it?" },
  { id: "three-changes", label: "Three changes to know" },
  { id: "find-every-line", label: "Find every line" },
  { id: "how-to-switch", label: "How to switch" },
  { id: "security-and-admin", label: "Security and admin" },
  { id: "questions-to-ask", label: "Questions to ask" },
  { id: "inventory-worksheet", label: "Free worksheet" },
  { id: "faq", label: "FAQ" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
];

const types = [
  {
    name: "Traditional PBX (analog or digital)",
    where: "A cabinet at your office, with phones wired to it and analog lines, digital lines or a PRI from the phone company",
    fit: "The system still works well and parts and support are still available",
    watch:
      "Parts and technicians for some brands are getting scarce, and the copper lines many of these systems use are being retired in some areas",
  },
  {
    name: "IP PBX at your office",
    where: "A server or appliance at your office that runs calls over your network, usually with SIP trunks",
    fit: "You have IT support and a reason to keep call control on site",
    watch: "You or your contractor look after the hardware, software updates, security and backups",
  },
  {
    name: "Hosted PBX",
    where: "The provider runs call control in its data center. You provide phones or apps, a network and an internet connection",
    fit: "Teams work from more than one place, you're adding locations, or you don't want to maintain a system",
    watch: "Calls depend on your internet connection, so plan for outages",
  },
  {
    name: "Existing PBX connected to SIP trunks",
    where: "Your current PBX stays, but its outside lines move to SIP trunks, either directly or through a compatible gateway",
    fit: "Your PBX is in good shape and your team knows it, but its lines are changing",
    watch: "Compatibility has to be checked, and you still maintain the PBX itself",
  },
];

const features = [
  { name: "Extensions and transfers", solves: "Callers reach the right person without hanging up and calling a different number" },
  { name: "Auto attendant (phone menu)", solves: "Callers sort themselves to sales, service or billing, so the front desk isn't a bottleneck" },
  { name: "Business hours routing", solves: "After-hours calls go to voicemail, an answering service or the on-call phone automatically" },
  { name: "Ring groups and simultaneous ring", solves: "Several phones ring at once, so the first free person can pick up" },
  { name: "Call queues", solves: "During busy periods, callers can wait in line instead of hearing a busy signal, up to the limits you set" },
  { name: "Voicemail to email", solves: "Messages land in the inbox, so nobody has to remember to check a light on the phone" },
  { name: "Mobile and desktop apps", solves: "Your business number works on a cell phone or laptop, away from the desk" },
  { name: "Multi-site extension dialing", solves: "Two or more locations work like one office, with short extensions between them" },
];

const fits = [
  {
    situation: "Parts or support for our system are getting hard to find",
    look: "Hosted PBX",
    why: "You stop depending on aging hardware and a shrinking pool of technicians",
  },
  {
    situation: "Our PBX works well, but our phone lines are being retired",
    look: "SIP trunks (keep the PBX)",
    why: "You keep the phones and system your team knows and change only the lines, if your PBX is compatible",
  },
  { situation: "We have people working from home or on the road", look: "Hosted PBX", why: "Everyone can use the business number from an app" },
  { situation: "We're opening another location", look: "Hosted PBX", why: "Both sites can share one system, with extension dialing between them" },
  {
    situation: "We have our own IT team and reasons to keep call control on site",
    look: "IP PBX at your office",
    why: "You control the hardware and the data",
  },
  { situation: "Our internet is slow or unreliable", look: "Fix the internet first", why: "Hosted PBX and SIP trunks both depend on a solid connection" },
  { situation: "We're not sure what we have", look: "An inventory first", why: "Start with the checklist and worksheet below" },
];

const keepIt = [
  "The hardware works reliably",
  "Parts and qualified support are still available for your model",
  "The software is supported and can be kept secure",
  "It does what your team needs, including remote work if you need it",
  "It can connect to suitable lines, such as SIP trunks, if your current lines are changing",
  "It can meet the 911 requirements that apply to it",
];

const replaceIt = [
  "It regularly causes call problems or outages",
  "Support, parts or software updates are drying up",
  "Your team can't work properly away from the office",
  "Adding people or locations has become hard",
  "911 or security requirements can't easily be met",
  "Its lines are being retired and it can't be adapted to new ones",
];

const everyLine = [
  "Main business number and any extra lines",
  "Fire alarm panel communications",
  "Security or burglar alarm",
  "Elevator emergency phone",
  "Gate, door entry or call box",
  "Fax machine or a fax line on a printer",
  "Older card payment terminals that dial out",
  "Equipment alarms, such as a freezer, boiler or water sensor",
  "Building system or meter modems",
  "Paging or overhead speakers tied to the phone system",
  "Lines nobody can explain",
];

const securityChecks = [
  "Who can log in to the admin portal, and is each login protected?",
  "How are software updates handled, and by whom?",
  "What happens to a phone, voicemail and app login when someone leaves?",
  "Who watches for unusual calling activity, such as calls to unexpected countries?",
  "Can international calling be restricted to the people who need it?",
  "Are voicemail boxes protected with PINs that aren't left at the default?",
  "Who is responsible for backups and getting things running again after a failure?",
];

const providerQuestions = [
  "Can we keep all our current phone numbers, and who handles the transfer?",
  "Will you help us find every line, including alarms, elevators and fax?",
  "Can our existing PBX or phones be reused, and how will you check?",
  "What exactly will you manage, and what stays our responsibility?",
  "Who builds our phone menus and call routing, and do we approve them before go-live?",
  "What happens to calls if our internet, our power or your service has a problem?",
  "How do you handle 911 direct dialing, notification and our address details?",
  "What happens on switch day, and who do we call if something isn't right?",
  "Who supports us after go-live, and how do we reach them?",
  "Can we add users, numbers or another location later without starting over?",
];

const worksheet = [
  { section: "Current system", record: "Make, model, rough age, software version and who maintains it" },
  { section: "Phones", record: "Make, model, how many and where they are" },
  { section: "Phone numbers", record: "Each number, what it's for and which provider bills it" },
  { section: "Extensions", record: "Who or what each extension belongs to" },
  { section: "Connection type", record: "Analog, digital, PRI, SIP, other or unknown" },
  { section: "Simultaneous calls", record: "How many outside calls you can have at once, if known" },
  { section: "Emergency and building equipment", record: "Each device, the line or service it uses, and the contractor responsible" },
  { section: "Alarm monitoring", record: "Monitoring company and any requirements they have" },
  { section: "Network", record: "Internet provider, connection type, equipment and any backup connection" },
  { section: "Call routing", record: "Business hours, lunch, holidays and what happens when nobody answers" },
  { section: "Support", record: "Who to call, and who decides" },
];

const faqs = [
  {
    q: "Is a PBX phone system still used today?",
    a: [
      "Yes.",
      "Many businesses with more than a couple of phones use a PBX of some kind.",
      "What's changed is where it lives.",
      "Many now use a hosted PBX instead of a cabinet on site.",
    ],
  },
  {
    q: "What is the difference between a PBX and VoIP?",
    a: [
      "A PBX is the system that routes your business calls.",
      "VoIP is a way of carrying calls over the internet.",
      "A modern PBX usually uses VoIP, while many older PBX systems use copper or digital phone lines.",
    ],
  },
  {
    q: "Does a small business need a PBX?",
    a: [
      "If more than one person answers calls, you'll likely benefit from what a PBX does: one main number, extensions, transfers, menus and shared voicemail.",
      "A hosted PBX gives a small business all of that without buying and maintaining an on-site system.",
    ],
  },
  {
    q: "Can I convert my old PBX to VoIP?",
    a: [
      "Often, yes.",
      "Many PBX systems can connect to SIP trunks directly, and some older ones can connect through a compatible gateway.",
      "Whether it's worth doing depends on the system's condition and support.",
    ],
  },
  {
    q: "Can I keep my phone numbers when I replace my PBX?",
    a: [
      "It depends on the number and your current carrier.",
      "Moving a number to a new provider is called porting, and not every number is eligible.",
      "A good provider checks eligibility before the switch and moves the numbers on an agreed date.",
    ],
  },
  {
    q: "Can I keep my existing phones?",
    a: [
      "Sometimes.",
      "Many IP phones can be set up on a new system.",
      "Older digital phones made for one brand of PBX usually can't move to a different system.",
      "If your PBX stays and you add SIP trunks, your phones stay too.",
    ],
  },
  {
    q: "What happens if the internet or power goes down?",
    a: [
      "It depends on what fails and how your system is set up.",
      "With a hosted PBX, incoming calls can usually forward to another number, such as a cell phone, and staff may keep calling from the mobile app over cellular data.",
      "An on-site PBX may keep internal calls working if it has power, but outside calls depend on its lines.",
    ],
  },
  {
    q: "Does my old PBX stop working when the manufacturer ends support?",
    a: [
      "Not immediately.",
      "It keeps working until something fails, its lines change, or a license or software issue gets in the way.",
      "Over time there are fewer parts, updates and technicians, so it's best to plan ahead rather than wait for a failure.",
    ],
  },
];

const related = [
  {
    href: "/blog/copper-line-retirement",
    k: "Copper Lines",
    title: "Copper Line Retirement: Protect Your Business Before the Deadline",
    body: "Which lines are affected, what replaces them, and how to plan the switch.",
  },
  {
    href: "/blog/what-to-expect-when-switching-phone-systems",
    k: "Switching",
    title: "What to Expect When You Switch Business Phone Systems",
    body: "A step-by-step look at a planned changeover, from proposal to go-live.",
  },
  {
    href: "/blog/signs-your-phone-system-is-costing-you-customers",
    k: "Phone Systems",
    title: "5 Signs Your Phone System Is Costing You Customers",
    body: "Warning signs that your current setup is turning callers away.",
  },
  {
    href: "/blog/voip-services",
    k: "Business VoIP",
    title: "How to Pick VoIP Services That Fit Your Business",
    body: "What's included, what to check and how to compare providers fairly.",
  },
];

export default function PbxPhoneSystemPost() {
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
          mainEntityOfPage: { "@id": `${url}#webpage` },
          image: { "@type": "ImageObject", url: absoluteUrl(heroJpg), width: 3200, height: 1800 },
          datePublished: published,
          dateModified: published,
          inLanguage: "en-US",
          articleSection: post.category,
          wordCount: 4840,
          keywords: [
            "pbx phone system",
            "what is a pbx phone system",
            "pbx business phone systems",
            "pbx system",
            "pbx telephone system",
            "private branch exchange",
            "ip pbx phone system",
            "how does a pbx phone system work",
            "pbx phone system for small business",
            "pbx vs voip",
            "pbx and sip trunking",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "Private branch exchange" },
            { "@type": "Thing", name: "Business telephone system" },
            { "@type": "Thing", name: "SIP trunking" },
            { "@type": "Thing", name: "Kari's Law" },
          ],
        },
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: post.title,
          isPartOf: { "@id": `${site.url}/#website` },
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
      <div className="avp" id="pbx-phone-system">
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
                  <span aria-current="page">PBX Phone System</span>
                </nav>
                <h1 id="pbx-title">
                  How a PBX Phone System Works <b>and Which Type Fits Your Business</b>
                </h1>
                <p className="hero-lede">
                  What a PBX does, the four ways to run one, and how to decide whether to keep, upgrade or replace the system you have now.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={published}>{publishedLabel}</time>
                  </span>
                  <span>21 min read</span>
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
                  src="/images/blog/pbx-phone-system-keep-or-replace.jpg"
                  alt="A technician working on a business phone system rack, with two choices: keep it if it is supported and reliable, or replace it if it is holding you back"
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
                <p className="lead">
                  If your business has used the same phone system for years, there&apos;s probably a cabinet somewhere in the office that nobody pays much
                  attention to.
                </p>
                <p>As long as customers can call and your team can answer, there&apos;s little reason to think about it.</p>
                <p>Then a part fails, the person who installed it has retired, or the phone company sends a letter about the lines it runs on.</p>
                <p>That cabinet is often a PBX.</p>
                <p>
                  <strong>A PBX phone system (short for private branch exchange) manages your business calls.</strong>
                </p>
                <p>
                  <strong>
                    It connects your team through extensions, routes incoming calls to the right person, and lets everyone share a set number of outside
                    calls.
                  </strong>
                </p>
                <p>Today a PBX can still be a box in the closet, or it can run in the cloud.</p>
                <p>The job is the same.</p>
                <p>What changes is where it lives, who looks after it, and what happens when something breaks.</p>
                <p>If you already have one, the real question isn&apos;t always &quot;do we need a new phone system?&quot;</p>
                <p>It&apos;s &quot;can the one we have still do what we need?&quot;</p>
                <p>This guide will help you answer that.</p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">The short version</span>
                  <ol className="qsteps">
                    <li>A PBX gives your team extensions, menus, transfers and voicemail on shared outside lines.</li>
                    <li>It can be on site, hosted in the cloud, or your existing system connected to the internet with SIP trunks.</li>
                    <li>Age alone doesn&apos;t mean replace it. Support, parts, the lines it depends on and what your team needs matter more.</li>
                    <li>Before changing anything, find every line in the building, not just the desk phones.</li>
                    <li>Phone systems with multiple lines must let staff dial 911 directly.</li>
                  </ol>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="what-is-a-pbx-phone-system">
                  <span className="n">01</span>What Is a PBX Phone System?
                </h2>
                <p className="answer">
                  <strong>A PBX phone system is the switchboard for your business.</strong>
                </p>
                <p>It connects calls between people inside the company and connects your team to the outside world through shared calling capacity.</p>
                <p>At Atlantis Utility, we define a PBX as the system that runs your business calls.</p>
                <p>
                  It gives each person or department an extension, follows your greetings, menus and routing rules to get every call to the right place, and
                  lets your whole team share a set number of outside lines.
                </p>
                <p>A PBX can give extensions to people, departments, or devices like a conference phone or a door phone.</p>
                <p>
                  The name goes back to the days when a &quot;branch exchange&quot; was a small version of the phone company&apos;s own exchange, run
                  privately inside a business.
                </p>
                <p>Early switchboards needed an operator to connect calls by hand.</p>
                <p>Later systems did it automatically, which is why you&apos;ll sometimes see the term PABX.</p>
                <p>Today people mostly say PBX, phone system or business phone system.</p>
                <p>If you&apos;ve called a company, heard &quot;press 2 for service,&quot; and been put through to someone&apos;s desk, you&apos;ve used their PBX.</p>

                {/* 02 */}
                <h2 data-reveal="lines" id="how-a-pbx-works">
                  <span className="n">02</span>How a PBX Phone System Works
                </h2>
                <p className="answer">
                  <strong>
                    A PBX receives calls from outside, decides where they go based on rules you set, connects people inside the business, and sends calls
                    out.
                  </strong>
                </p>
                <p>Here&apos;s what can happen when a customer calls your main number.</p>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <b>The call arrives.</b>
                      <p>It comes in over a phone line or an internet connection, called a trunk.</p>
                      <p>Older systems may use analog lines, digital lines or a PRI.</p>
                      <p>
                        Newer ones often use <Link href="/sip-trunking">SIP trunks</Link> over the internet.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>The PBX follows your routing rules.</b>
                      <p>Depending on how it&apos;s set up, it may check the time of day and the number dialed.</p>
                      <p>During business hours it might play a greeting.</p>
                      <p>After hours it might send the call to voicemail or an answering service.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>The caller may pick an option.</b>
                      <p>
                        If you use an {/* TODO link /blog/auto-attendant when live */}auto attendant (&quot;press 1 for sales&quot;), callers can send
                        themselves to the right place without a receptionist.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>The PBX rings the right people.</b>
                      <p>That could be one extension, a group of phones at once, a queue, or a cell phone through an app.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Someone answers, or the call moves on.</b>
                      <p>If nobody picks up, the PBX can send it to the next person, a shared voicemail box, or an email with the message attached.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Calls between extensions don&apos;t need an outside line.</b>
                      <p>
                        Dialing extension 204 to reach the warehouse goes through your office equipment or your hosted system, not a separate public phone
                        line.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Outgoing calls use the shared capacity.</b>
                      <p>When someone dials out, the PBX uses an available outside call.</p>
                      <p>Depending on how it&apos;s set up, the customer sees your main number or that person&apos;s direct number.</p>
                    </div>
                  </li>
                </ol>
                <Figure
                  src="/images/blog/pbx-phone-system-how-a-call-moves.webp"
                  alt="A woman answering a call at her office desk, with the five steps a PBX follows: call comes in, hours checked, caller picks an option, the right phones ring, answered or voicemail"
                >
                  The same steps happen whether the PBX is in your closet or in the cloud.
                </Figure>
                <p>An on-site PBX does all of this in equipment at your office.</p>
                <p>A hosted PBX does it in the provider&apos;s data center, and your phones connect over the internet.</p>
                <p>From the caller&apos;s side, it can sound exactly the same.</p>

                <h3 id="lines-vs-extensions">Do you need a separate phone line for every employee?</h3>
                <p>Not necessarily.</p>
                <p>Three things often get mixed up:</p>
                <ul className="ul">
                  <li>
                    <strong>Phone numbers</strong> are what customers dial. You might have one main number, or a direct number for some people.
                  </li>
                  <li>
                    <strong>Extensions</strong> are internal. Every person or desk can have one, and they don&apos;t use up outside lines.
                  </li>
                  <li>
                    <strong>Simultaneous calls</strong> (sometimes called lines, channels or call paths) are how many outside calls can happen at the same
                    time.
                  </li>
                </ul>
                <p>Here&apos;s an example.</p>
                <p>A business could have twelve staff, one main number and twelve extensions.</p>
                <p>
                  If its service allows four outside calls at once, four people can be on the phone with customers while everyone else can still call each
                  other internally.
                </p>
                <p>So the right capacity depends on how many people are usually on outside calls at the same time, not on how many people work there.</p>
                <p>
                  Our guides to <Link href="/blog/multi-line-phone-system">multi-line phone systems</Link> and{" "}
                  <Link href="/sip-trunking">SIP trunking</Link> go deeper.
                </p>

                {/* 03 */}
                <h2 data-reveal="lines" id="types-of-pbx">
                  <span className="n">03</span>The Four Types of PBX Phone Systems
                </h2>
                <p className="answer">
                  <strong>
                    You&apos;ll hear four common arrangements: a traditional PBX, an IP PBX at your office, a hosted PBX, and an existing PBX connected to
                    SIP trunks.
                  </strong>
                </p>
                <p>Some of these words describe how calls travel and others describe where the system lives, so here&apos;s how they compare in practice.</p>
                <Figure
                  src="/images/blog/pbx-phone-system-four-types.webp"
                  alt="Four ways to run a PBX: a traditional desk phone system, an IP PBX server, a hosted system on a smartphone, and SIP trunk connections"
                >
                  Four arrangements, one job: getting every call to the right person.
                </Figure>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <caption className="sr">The four types of PBX phone systems compared</caption>
                    <thead>
                      <tr>
                        <th scope="col">Arrangement</th>
                        <th scope="col">Where it runs and what it uses</th>
                        <th scope="col">Often a good fit when</th>
                        <th scope="col">Watch out for</th>
                      </tr>
                    </thead>
                    <tbody>
                      {types.map((t) => (
                        <tr key={t.name}>
                          <th scope="row">{t.name}</th>
                          <td data-l="Where it runs and what it uses">{t.where}</td>
                          <td data-l="Often a good fit when">{t.fit}</td>
                          <td data-l="Watch out for">{t.watch}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>A few more words that come up a lot:</p>
                <ul className="ul">
                  <li>
                    <strong>VoIP</strong> is the technology that carries voice over the internet. A hosted PBX uses VoIP, and so does an IP PBX. Our upcoming guide to{" "}
                    {/* TODO link /blog/what-is-voip when live */}what VoIP is will explain it in plain English.
                  </li>
                  <li>
                    <strong>Hosted PBX:</strong> at Atlantis, we describe a hosted PBX as a complete business phone system that runs in the cloud instead of
                    on equipment in your office. It handles the core jobs of a traditional PBX, including extensions, menus, transfers and call routing.
                    You&apos;ll also hear it called a cloud PBX or virtual PBX.
                  </li>
                  <li>
                    <strong>UCaaS</strong> (unified communications as a service) is a hosted phone system with extras like video meetings and team chat in
                    the same app.
                  </li>
                  <li>
                    <strong>SIP trunking</strong> connects a PBX you own to the phone network over the internet instead of copper lines.
                  </li>
                </ul>
                <p>
                  A deeper comparison of a system you own against a hosted one will be in our upcoming guide to{" "}
                  {/* TODO link /blog/on-premise-pbx when live */}on-site PBX vs cloud.
                </p>

                {/* 04 */}
                <h2 data-reveal="lines" id="pbx-features">
                  <span className="n">04</span>PBX Features That Actually Matter for a Small Business
                </h2>
                <p className="answer">
                  <strong>Many PBX systems list dozens of features.</strong>
                </p>
                <p>
                  <strong>For many small businesses, a handful do the real work, and each one solves a specific problem.</strong>
                </p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <caption className="sr">PBX features and the problem each one solves</caption>
                    <thead>
                      <tr>
                        <th scope="col">Feature</th>
                        <th scope="col">The problem it solves</th>
                      </tr>
                    </thead>
                    <tbody>
                      {features.map((f) => (
                        <tr key={f.name}>
                          <th scope="row">{f.name}</th>
                          <td data-l="The problem it solves">{f.solves}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Atlantis&apos;s <Link href="/hosted-voip-pbx">hosted PBX</Link> includes the auto attendant, business hours routing, voicemail to email and
                  the mobile app on every plan, with ring groups and simultaneous ring from the Pro plan and call queues from Premium.
                </p>
                <p>
                  The full list is on our <Link href="/features">features page</Link>.
                </p>
                <p>A simple test for any feature list: ask what happens to a call at 12:15 on a Tuesday when the receptionist is at lunch.</p>
                <p>If nobody can answer clearly, the features don&apos;t matter yet.</p>

                {/* 05 */}
                <h2 data-reveal="lines" id="which-pbx-fits">
                  <span className="n">05</span>Which Type of PBX Fits Your Business?
                </h2>
                <p className="answer">
                  <strong>There&apos;s no single right answer.</strong>
                </p>
                <p>If your current system is supported, reliable and can connect to suitable lines, keeping it may make sense.</p>
                <p>If it&apos;s struggling, losing support or holding your team back, a hosted PBX is often the simpler next step.</p>
                <p>Start with the situation that sounds most like yours:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <caption className="sr">Which type of PBX fits which situation</caption>
                    <thead>
                      <tr>
                        <th scope="col">If this sounds like you</th>
                        <th scope="col">Worth looking at</th>
                        <th scope="col">Why</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fits.map((f) => (
                        <tr key={f.situation}>
                          <th scope="row">{f.situation}</th>
                          <td data-l="Worth looking at">{f.look}</td>
                          <td data-l="Why">{f.why}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>Want a quicker answer?</p>
                <p>The Fit Finder below asks seven questions and shows which option may fit, and why.</p>

                <FitFinder />

                <h3 id="keep-your-pbx">When keeping your PBX may make sense</h3>
                <Tick items={keepIt} />

                <h3 id="replace-your-pbx">When replacing it may make sense</h3>
                <Tick items={replaceIt} />
                <p>Notice that age isn&apos;t on either list.</p>
                <p>A 15-year-old system can still be the right choice, and a 6-year-old one can be the wrong one.</p>

                <h3 id="who-is-responsible">Who is responsible for what with each type?</h3>
                <p>Cost isn&apos;t just a number on a quote.</p>
                <p>It&apos;s also about what you&apos;ll have to look after.</p>
                <ul className="ul">
                  <li>
                    <strong>PBX at your office (traditional or IP):</strong> someone has to look after the equipment, software, settings, repairs and backups.
                    That&apos;s you, your IT person or a contractor.
                  </li>
                  <li>
                    <strong>Hosted PBX:</strong> the provider runs the central system. You still need working phones or apps, a reliable internet connection,
                    and someone who handles day-to-day changes like adding a new employee.
                  </li>
                  <li>
                    <strong>Existing PBX with SIP trunks:</strong> the provider handles the lines, but the PBX is still yours to maintain.
                  </li>
                </ul>
                <p>Before choosing, ask any provider to spell out exactly what they manage and what stays with you.</p>

                {/* 06 */}
                <h2 data-reveal="lines" id="three-changes">
                  <span className="n">06</span>Three Changes Making Businesses Rethink Their Phone Systems
                </h2>
                <p className="answer">
                  <strong>Older PBX systems don&apos;t stop working on a set date.</strong>
                </p>
                <p>But three changes are making some of them harder to keep, and they&apos;re happening around the same time.</p>

                <h3 id="manufacturer-support">1. Changes to manufacturer support</h3>
                <p>Some of the best-known names in business phone systems have changed how they sell and support on-site systems.</p>
                <ul className="ul">
                  <li>
                    <strong>NEC</strong>{" "}
                    <Ext href={src.necExit}>announced in April 2024 that it was leaving the on-site phone system business outside Japan</Ext>. In February
                    2025, Forerunner Technologies <Ext href={src.forerunner}>completed its purchase of NEC&apos;s on-site business in the Americas</Ext>{" "}
                    and said NEC had committed to software assurance and licensing for those systems through 2030. Separately, Intermedia{" "}
                    <Ext href={src.intermedia}>took over NEC&apos;s UNIVERGE BLUE cloud phone business in North America</Ext> in 2024.
                  </li>
                  <li>
                    <strong>Avaya</strong>&apos;s CEO said in 2024 that the company is{" "}
                    <Ext href={src.avayaFocus}>focused on its large global enterprise customers</Ext>, and Avaya has{" "}
                    <Ext href={src.avayaEos}>ended sales of older IP Office releases</Ext>. But{" "}
                    <Ext href={src.avayaIpOffice}>IP Office is still offered for small and midsize businesses</Ext>, so not every Avaya system is at the end
                    of its life.
                  </li>
                  <li>
                    <strong>Nortel</strong> <Ext href={src.nortelBankruptcy}>filed for bankruptcy protection in January 2009</Ext>, and Avaya{" "}
                    <Ext href={src.avayaNortel}>bought its enterprise business</Ext> later that year. Some offices still run Nortel systems, which usually
                    depend on used or refurbished parts.
                  </li>
                </ul>
                <p>If you have one of these systems, don&apos;t panic and don&apos;t assume.</p>
                <p>Check the support status of your exact model, software version and maintenance agreement.</p>
                <p>
                  Our upcoming guides to {/* TODO link /blog/nec-phone-systems when live */}NEC,{" "}
                  {/* TODO link /blog/nortel-phone-systems when live */}Nortel and {/* TODO link /blog/avaya-business-phone-system when live */}Avaya
                  systems will cover each brand in detail.
                </p>

                <h3 id="copper-retirement">2. Copper phone lines are being retired</h3>
                <p>Many traditional PBX systems were built for copper phone lines, often called POTS (plain old telephone service).</p>
                <p>Phone companies across the US are moving customers off copper, and the timing depends on the carrier and the area.</p>
                <p>California is a good example.</p>
                <p>
                  In May 2026, AT&amp;T applied to stop offering certain copper-based residential and business phone services in parts of the state{" "}
                  <Ext href={src.csac}>on or after June 1, 2027</Ext>.
                </p>
                <p>
                  AT&amp;T estimated about <Ext href={src.cpucWireCenters}>184,000 residential and 15,000 business customers</Ext> could be affected.
                </p>
                <p>
                  The FCC <Ext href={src.fccAttCa}>said the applications would be deemed granted on June 29, 2026</Ext> unless it acted.
                </p>
                <p>
                  The California Public Utilities Commission has <Ext href={src.cpucReview}>asked the FCC to review that decision</Ext> and publishes{" "}
                  <Ext href={src.cpucWireCenters}>the list of affected wire centers</Ext>.
                </p>
                <p>That doesn&apos;t mean every California business loses its lines on the same day.</p>
                <p>Check the notices for your own lines and location before making changes.</p>
                <p>It matters beyond the desk phones, too.</p>
                <p>Fire alarms, elevator phones and fax lines often run on copper.</p>
                <p>
                  AT&amp;T itself says it&apos;s helping business customers <Ext href={src.fierce}>identify what equipment is riding on those lines</Ext>.
                </p>
                <p>
                  Our guide to <Link href="/blog/copper-line-retirement">copper line retirement</Link> explains what to do, and{" "}
                  <Link href="/pots-line-replacement">Atlantis&apos;s POTS line replacement</Link> covers each device.
                </p>

                <h3 id="911-rules">3. Federal 911 rules for multi-line phone systems</h3>
                <p>If someone in your office needs emergency help, they should be able to dial 911 without first dialing 9 or any other number.</p>
                <p>Two federal laws cover this for phone systems with multiple lines, which includes most PBX systems.</p>
                <ul className="ul">
                  <li>
                    <strong>Kari&apos;s Law</strong> requires covered systems to allow <Ext href={src.fccMlts}>direct 911 dialing and send a notification</Ext>{" "}
                    when a 911 call is made. The notification goes to a central point where someone is likely to see or hear it, which can be on site, like
                    a front desk, or off site, like a security company.
                  </li>
                  <li>
                    <strong>RAY BAUM&apos;S Act</strong> rules cover the location sent with a 911 call, such as the street address plus floor or suite. They
                    took effect for fixed office phones on <Ext href={src.fccMlts}>January 6, 2021</Ext>, and for phones that move around the office or are
                    used off site on January 6, 2022.
                  </li>
                </ul>
                <p>The rules apply to systems made, sold, leased or installed after February 16, 2020.</p>
                <p>So if you&apos;re installing or replacing a PBX, 911 setup is part of the job, not an extra.</p>
                <p>Ask your provider which federal, state and local requirements apply to your business.</p>
                <p>
                  The FCC&apos;s <Ext href={src.fccMltsFaq}>frequently asked questions</Ext> explain who is responsible, and our upcoming guide to{" "}
                  {/* TODO link /blog/voip-911 when live */}VoIP 911 will cover the setup.
                </p>
                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    Don&apos;t test 911 on your own
                  </span>
                  <p>Don&apos;t make test calls to 911 without arranging it first.</p>
                  <p>Ask your provider how to test, and follow the process your local emergency communications center uses.</p>
                </div>

                {/* 07 */}
                <h2 data-reveal="lines" id="find-every-line">
                  <span className="n">07</span>Before You Replace a PBX, Find Every Line
                </h2>
                <p className="answer">
                  <strong>A common mistake when replacing a PBX is moving the phones and forgetting the other things that use the phone lines.</strong>
                </p>
                <p>Desk phones are easy to count.</p>
                <p>The devices that quietly dial out once a month are not.</p>
                <Figure
                  src="/images/blog/pbx-phone-system-find-every-line.webp"
                  alt="Devices often connected to business phone lines: a fire alarm, an elevator phone, a gate entry keypad and a card terminal"
                >
                  Desk phones are easy to count.
                  <br />
                  These are easy to forget.
                </Figure>
                <p>Make a list of every phone number and phone line at your premises, including the ones that aren&apos;t connected to the phone system itself.</p>
                <p>Some devices run through the PBX, and some have their own separate lines or services, sometimes on a different bill.</p>
                <p>Here&apos;s what we look for:</p>
                <Tick items={everyLine} />
                <p>Ask your building manager, alarm company and other equipment providers what each line is for.</p>
                <p>And don&apos;t cancel a line until you know what it does.</p>
                <p>At Atlantis, we start with a recent phone bill.</p>
                <p>Every number on it gets matched to a device.</p>
                <p>Phones move to the new system.</p>
                <p>Alarms, elevators, entry systems and fax lines get an adapter or service once any code or monitoring requirements are checked.</p>
                <p>Then each device is tested with the alarm company or elevator contractor, and the copper is cancelled only once everything works.</p>
                <p>
                  For emergency equipment in particular, any replacement has to be checked against that equipment&apos;s requirements, the codes that apply and
                  the monitoring arrangement, and verified by the right contractor before the old service is disconnected.
                </p>
                <p>
                  Our upcoming {/* TODO link /blog/analog-telephone-adapter when live */}analog telephone adapter guide will explain how older devices can keep
                  working on a modern system.
                </p>
                <div className="icta">
                  <div>
                    <h3>Not sure what&apos;s on your lines?</h3>
                    <p>Send us a recent phone bill and we&apos;ll help you match every number to what it does, before anything changes.</p>
                  </div>
                  <Link className="btn btn-grad" href="/contact-us">
                    Get help reviewing your lines
                  </Link>
                </div>

                {/* 08 */}
                <h2 data-reveal="lines" id="how-to-switch">
                  <span className="n">08</span>How to Switch From an Old PBX With Less Disruption
                </h2>
                <p className="answer">
                  <strong>A good switch happens on a planned day, with every phone and route tested before the old service is turned off.</strong>
                </p>
                <p>Here&apos;s the order we recommend.</p>
                <ol className="steps">
                  <li className="step">
                    <div>
                      <b>Take inventory.</b>
                      <p>List every number, phone, user, extension and line, who owns each account, and what each line connects to.</p>
                      <p>The free worksheet below helps.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Map how calls should flow.</b>
                      <p>Write down what should happen during business hours, after hours, at lunch, on holidays and when nobody answers.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Check your numbers can move.</b>
                      <p>Whether a number can move depends on the number and your current carrier.</p>
                      <p>
                        Confirm eligibility and account details before you commit, and see our <Link href="/number-porting">number porting</Link> page for
                        how it works.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Decide: keep the PBX or replace it.</b>
                      <p>Use the criteria above.</p>
                      <p>
                        If your PBX is staying, check the model, software and licenses work with <Link href="/sip-trunking">SIP trunks</Link>, directly or
                        through a gateway.
                      </p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Check the network.</b>
                      <p>VoIP calls need a stable internet connection, a router that handles voice well and, often, network switches that power the phones.</p>
                      <p>Our upcoming guide to {/* TODO link /blog/voip-routers when live */}VoIP routers will cover what to look for.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Plan for outages.</b>
                      <p>
                        Think about three different problems separately: the office internet going down, the power going out, and the provider having an
                        issue.
                      </p>
                      <p>Decide where calls go in each case, and put key equipment on a battery backup.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Set up 911 properly.</b>
                      <p>Direct dialing, notification, and the correct address with floor or suite for every location, tested the way your provider recommends.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Configure and test before go-live.</b>
                      <p>Test incoming and outgoing calls, transfers, menus, ring groups, voicemail and after-hours routes before the switch, not after.</p>
                    </div>
                  </li>
                  <li className="step">
                    <div>
                      <b>Switch on an agreed date, then train the team.</b>
                      <p>Agree what &quot;working&quot; means first, confirm it on the day, and keep training short: transfers, voicemail and the app.</p>
                    </div>
                  </li>
                </ol>
                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    Keep the old service until the new one is proven
                  </span>
                  <p>Don&apos;t cancel your old phone service or numbers until the transfer is coordinated and the new setup is verified.</p>
                </div>
                <p>
                  Atlantis follows four stages on a <Link href="/hosted-voip-pbx">hosted PBX</Link> move: review, configure, ship and go live.
                </p>
                <p>We build the menus, ring groups and hours, test each phone and route before shipping, and the phones arrive set up and ready.</p>
                <p>
                  For what the day itself looks like, see{" "}
                  <Link href="/blog/what-to-expect-when-switching-phone-systems">what to expect when switching phone systems</Link>.
                </p>

                {/* 09 */}
                <h2 data-reveal="lines" id="security-and-admin">
                  <span className="n">09</span>Security and Admin: What Still Needs Looking After
                </h2>
                <p className="answer">
                  <strong>Changing your phone system doesn&apos;t remove security and admin work.</strong>
                </p>
                <p>
                  <strong>It changes who does which part.</strong>
                </p>
                <p>Whatever you choose, make sure someone can answer these:</p>
                <Tick items={securityChecks} />
                <p>
                  For what to do if your business is targeted by scam calls, see our guide to{" "}
                  <Link href="/blog/report-voip-calls">reporting VoIP scam calls</Link>.
                </p>

                {/* 10 */}
                <h2 data-reveal="lines" id="questions-to-ask">
                  <span className="n">10</span>Questions to Ask Any PBX Provider
                </h2>
                <p className="answer">
                  <strong>These questions can quickly show whether a provider has done this before.</strong>
                </p>
                <Tick items={providerQuestions} />
                <p>
                  For a wider look at comparing providers, see <Link href="/blog/voip-services">how to pick VoIP services that fit your business</Link> and our
                  upcoming guide to {/* TODO link /blog/how-to-choose-a-business-phone-system when live */}choosing a business phone system.
                </p>

                {/* 11 */}
                <h2 data-reveal="lines" id="inventory-worksheet">
                  <span className="n">11</span>Free Printable: Phone System Inventory Worksheet
                </h2>
                <p className="answer">
                  <strong>Use this worksheet to record everything connected to your phone system before you change anything.</strong>
                </p>
                <p>It&apos;s the same information we ask for at the start of a switch, so filling it in can also make a quote faster and more accurate.</p>
                <Figure
                  src="/images/blog/pbx-phone-system-inventory-worksheet.webp"
                  alt="The printable Phone System Inventory Worksheet on a desk next to an office phone"
                >
                  Two pages: your system on the first, every line on the second.
                </Figure>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <caption className="sr">What the inventory worksheet covers</caption>
                    <thead>
                      <tr>
                        <th scope="col">Section</th>
                        <th scope="col">What to record</th>
                      </tr>
                    </thead>
                    <tbody>
                      {worksheet.map((w) => (
                        <tr key={w.section}>
                          <th scope="row">{w.section}</th>
                          <td data-l="What to record">{w.record}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  It also has a line-by-line check: each number, what it connects to, who is responsible, and a box to tick once the replacement has been
                  verified.
                </p>
                <div data-reveal="fade" className="dl">
                  <div>
                    <b>
                      <Icon>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                        <rect x="6" y="14" width="12" height="8" rx="1" />
                      </Icon>
                      Phone System Inventory Worksheet
                    </b>
                    <span>Two printable pages. Free, with no email required.</span>
                  </div>
                  <a className="btn btn-grad" href={worksheetPdf} download>
                    <Icon>
                      <path d="M12 15V3" />
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <path d="m7 10 5 5 5-5" />
                    </Icon>
                    Download the free worksheet (PDF)
                  </a>
                </div>
                <p>Please don&apos;t send passwords or full account numbers to anyone by email when you share it.</p>

                {/* FAQ */}
                <h2 data-reveal="lines" id="faq">
                  <span className="n">12</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />

                {/* 13 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">13</span>Thinking About Replacing Your PBX?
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
                  <p>You may not need an entirely new phone system.</p>
                  <p>Depending on what you have, you might keep your PBX, connect it to SIP trunks, or move to a hosted system.</p>
                  <p>Atlantis Utility is a business phone company based in Ventura, California, and our roots in business phone systems go back to 1984.</p>
                  <p>
                    Send us a recent phone bill and a photo of your phone system, and we&apos;ll help you understand what you have, what&apos;s connected to it
                    and what makes sense next.
                  </p>
                  <p>
                    <Link href="/contact-us">Talk to our team</Link> or call {business.phone.display}, Monday to Friday, 8am to 5pm Pacific.
                  </p>
                  <p>
                    You can also read about our <Link href="/hosted-voip-pbx">hosted PBX</Link>, <Link href="/sip-trunking">SIP trunking</Link> and{" "}
                    <Link href="/pots-line-replacement">POTS line replacement</Link>.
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
        <section className="rel-sec" aria-labelledby="pbx-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="pbx-rel">More guides for your phone system</h2>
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
                  FCC, <Ext href={src.fccMlts}>Multi-line telephone systems: Kari&apos;s Law and RAY BAUM&apos;S Act 911 requirements</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.fccMltsFaq}>Frequently asked questions on MLTS 911 direct dialing, notification and dispatchable location</Ext>
                </li>
                <li>
                  PR Newswire,{" "}
                  <Ext href={src.forerunner}>
                    Forerunner Technologies completes acquisition of NEC&apos;s on-premise UC business in the Americas (February 2025)
                  </Ext>
                </li>
                <li>
                  No Jitter, <Ext href={src.necExit}>NEC exits premises-based UC (April 19, 2024)</Ext>
                </li>
                <li>
                  Intermedia, <Ext href={src.intermedia}>Intermedia signs definitive agreement to assume NEC UNIVERGE BLUE business (September 24, 2024)</Ext>
                </li>
                <li>
                  Avaya, <Ext href={src.avayaIpOffice}>IP Office</Ext>; Avaya,{" "}
                  <Ext href={src.avayaEos}>End of sale notice for IP Office R11.1.2 and earlier (effective August 12, 2024)</Ext>
                </li>
                <li>
                  No Jitter, <Ext href={src.avayaFocus}>Big news from Avaya, with some bigger questions (July 16, 2024)</Ext>
                </li>
                <li>
                  IndustryWeek, <Ext href={src.nortelBankruptcy}>Nortel files for bankruptcy in U.S., Canada (January 14, 2009)</Ext>
                </li>
                <li>
                  GlobeNewswire, <Ext href={src.avayaNortel}>Avaya completes acquisition of Nortel Enterprise Solutions (December 18, 2009)</Ext>
                </li>
                <li>
                  California State Association of Counties, <Ext href={src.csac}>Understanding AT&amp;T&apos;s landline disconnection notices</Ext>
                </li>
                <li>
                  FCC, <Ext href={src.fccAttCa}>Public notice DA 26-539 on AT&amp;T&apos;s California discontinuance applications (May 29, 2026)</Ext>
                </li>
                <li>
                  California Public Utilities Commission,{" "}
                  <Ext href={src.cpucReview}>Application for review of the FCC decision on AT&amp;T&apos;s California applications</Ext>
                </li>
                <li>
                  California Public Utilities Commission, <Ext href={src.cpucWireCenters}>AT&amp;T&apos;s federal filings and affected wire centers</Ext>
                </li>
                <li>
                  Fierce Network, <Ext href={src.fierce}>AT&amp;T is making headway on its copper retirement plan</Ext>
                </li>
              </ol>
              <p className="disc">
                Published {publishedLabel}. Manufacturer support, carrier plans and 911 rules change, so check the linked sources and your own provider for
                the latest. Nothing here is legal advice. Spotted an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and
                we&apos;ll look into it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="pbx-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="pbx-final">
                  Not sure what to do with your phone system? <b>Start with what you have.</b>
                </h2>
                <p>
                  Send us a recent phone bill and a photo of your system.
                  <br />
                  We&apos;ll help you decide whether to keep it, connect it or replace it.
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
