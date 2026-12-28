import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Faq, Toc } from "./interactive";
import "./voip-services.css";

// "How to Pick VoIP Services That Fit Your Business". A long-form guide with
// its own layout (hero, contents, comparison table, checks, FAQ), so it has
// its own page rather than the plain PostPage. Its card on /blog and in the
// sitemap still comes from src/content/posts.ts. Styles: voip-services.css,
// all scoped to .avp.

const slug = "voip-services";
export const metadata = postMetadata(slug);

const tel = `tel:${business.phone.tel}`;
const fcc = {
  voip911: "https://www.fcc.gov/consumers/guides/voip-and-911-service",
  rmd: "https://www.fcc.gov/robocall-mitigation-database",
  stir: "https://www.fcc.gov/call-authentication",
  porting: "https://www.fcc.gov/sites/default/files/porting_-_keeping_your_phone_number_when_you_change_providers.pdf",
  mlts: "https://www.fcc.gov/mlts-911-requirements",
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

const toc = [
  { id: "what-are-voip-services", label: "What are VoIP services?" },
  { id: "what-voip-services-include", label: "What's included" },
  { id: "types-of-voip-services", label: "Types of VoIP services" },
  { id: "voip-services-for-small-business", label: "Start with your own needs" },
  { id: "what-to-look-for", label: "9 things to check" },
  { id: "questions-to-ask", label: "Questions to ask any provider" },
  { id: "compare-quotes", label: "How to compare quotes" },
  { id: "not-the-right-fit", label: "Signs it isn't the right fit" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
  { id: "faq", label: "FAQ" },
];

const included: { name: string; icon: ReactNode; does: string; check: string }[] = [
  {
    name: "Phone numbers",
    icon: (
      <>
        <line x1="4" x2="20" y1="9" y2="9" />
        <line x1="4" x2="20" y1="15" y2="15" />
        <line x1="10" x2="8" y1="3" y2="21" />
        <line x1="16" x2="14" y1="3" y2="21" />
      </>
    ),
    does: "Local numbers, toll-free numbers and direct lines for key people",
    check: "Can you keep your current numbers? Is a toll-free number included?",
  },
  {
    name: "Calling",
    icon: (
      <>
        <path d="m16 8 6-6" />
        <path d="M22 8V2h-6" />
        <path d={handset} />
      </>
    ),
    does: "Calls to landlines and cell phones",
    check: "Which countries count as unlimited, and what other calls cost",
  },
  {
    name: "Devices and apps",
    icon: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </>
    ),
    does: "Desk phones, a mobile app, a desktop app or a web phone",
    check: "Which apps come with your plan, and whether desk phones are bought or leased",
  },
  {
    name: "Call handling",
    icon: (
      <>
        <path d="M14 6h8" />
        <path d="m18 2 4 4-4 4" />
        <path d={handset} />
      </>
    ),
    does: "Auto attendant, ring groups, business hours routing, voicemail to email",
    check: "Which of these are in your plan and which need an upgrade",
  },
  {
    name: "Texting",
    icon: <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />,
    does: "Texts sent and received from your business number",
    check: "Whether it's included, and how many texts a month",
  },
  {
    name: "Admin portal",
    icon: (
      <>
        <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    does: "A website where you change greetings, menus and users yourself",
    check: "Whether you can make simple changes without calling support",
  },
  {
    name: "Number porting",
    icon: (
      <>
        <path d="m16 3 4 4-4 4" />
        <path d="M20 7H4" />
        <path d="m8 21-4-4 4-4" />
        <path d="M4 17h16" />
      </>
    ),
    does: "Moving your existing numbers to the new provider",
    check: "Who handles it, and whether there is a charge",
  },
  {
    name: "911",
    icon: (
      <>
        <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    does: "Emergency calling with your location attached",
    check: "How each location is recorded and kept up to date",
  },
  {
    name: "Support",
    icon: (
      <>
        <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z" />
        <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
      </>
    ),
    does: "Help with setup, problems and changes",
    check: "Hours, who answers and how fast",
  },
];

const checks = [
  { id: "check-internet", label: "Call quality and internet drops" },
  { id: "check-features", label: "The features you'll really use" },
  { id: "check-apps", label: "Apps that fit your team" },
  { id: "check-numbers", label: "Moving your phone numbers" },
  { id: "check-911", label: "911 set up properly" },
  { id: "check-caller-id", label: "Caller ID customers trust" },
  { id: "check-support", label: "Support you can reach" },
  { id: "check-quote", label: "A clear quote and fair terms" },
  { id: "check-security", label: "Security" },
];

const needs = [
  "How many people take calls, and where do they work? At a desk, at home, on the road?",
  "What happens right now when nobody answers?",
  "When are your busiest hours, and how many calls come in at once?",
  "Do you need texting, call recording or a phone menu?",
  "Do you have fax machines, alarm lines or door phones that still use a phone line?",
  "Are you opening a new location or hiring in the next year?",
];

const questions = [
  "Which plan covers everything on our list?",
  "What will our first bill look like, with taxes and fees?",
  "Is there a contract? How long, and what does it cost to leave?",
  "Are the desk phones ours, or are they leased?",
  "Who moves our numbers, and when should we cancel the old service?",
  "What happens to our calls if the office internet goes down?",
  "How do you handle 911 for people working from home?",
  "Are our calls carried on a network registered in the FCC's Robocall Mitigation Database?",
  "Who sets up the phones, the menu and the call routing?",
  "When can we reach support, and how?",
  "Can we make simple changes ourselves, like greetings and new users?",
  "If we leave one day, do our numbers come with us?",
];

const flags: [string, string][] = [
  ["Only the starting plan is shown", ", but the features you need are on a higher one."],
  ["The phones are leased", ", so you keep paying for them for as long as you stay."],
  ["Taxes and fees aren't mentioned", " until the first bill arrives."],
  ["A long contract that renews on its own", " unless you cancel in a short window."],
  ["Setup is left to you", ", with a login and a help center instead of a person."],
  ["Vague answers on porting or 911.", ""],
];

const signs = [
  "Calls cut out or sound choppy, and nobody has ever checked your network.",
  "Customers tell you they called and nobody picked up.",
  "Getting help takes days, or you never reach the same person twice.",
  "You're paying for features nobody uses, or missing ones you need.",
  "Your bill keeps creeping up and nobody can explain why.",
  "Your team still hands out personal cell numbers because the app doesn't work well.",
];

const faqs = [
  { q: "What are VoIP services?", a: "They are phone services that run over the internet instead of copper phone lines. A provider supplies your numbers, connects your calls and runs features like an auto attendant, ring groups and voicemail to email." },
  { q: "What do VoIP services for business include?", a: "Usually phone numbers, calling, desk phones or apps, call handling features, an admin portal, number porting, 911 and support. Which features come with each plan varies, so check that before you compare prices." },
  { q: "Are VoIP services good for small business?", a: "For most small businesses, yes. A small team can share one number, answer from anywhere and greet callers with a menu, without buying or looking after a phone system box. A steady internet connection is the main thing you need." },
  { q: "How much do VoIP services cost?", a: "It depends on how many users you have, the phones you choose, your locations and the features you need. Ask for one itemized quote that includes equipment, setup, and taxes and fees, so you can compare providers fairly." },
  { q: "Can I keep my business phone number when I switch VoIP services?", a: "It depends on the number and your current carrier. If it's eligible, your new provider ports it for you. Keep your old service running until the move is finished and your new phones are tested." },
  { q: "What happens to VoIP service if the internet goes down?", a: "Desk phones can't make or take calls until the connection is back. A good service forwards calls to cell phones or another number automatically, and your team can keep working from the mobile app." },
  { q: "Is a VoIP service the same as a VoIP phone?", a: "No. The VoIP phone is the device. The VoIP service is what makes it work: the numbers, calling, features and support. You can even use a VoIP service with no desk phone at all, just the app." },
];

const related = [
  { href: "/blog/voip-phone", k: "Business VoIP", title: "How a VoIP Phone Keeps Your Business Reachable Anywhere", body: "What a VoIP phone is, how it works and which kind your team needs." },
  { href: "/blog/real-cost-of-missed-business-calls", k: "Customer Experience", title: "The Real Cost of Missed Business Calls", body: "What unanswered calls cost a small business, and simple ways to fix it." },
  { href: "/blog/copper-line-retirement", k: "Copper Lines", title: "Copper Line Retirement: Protect Your Business Before the Deadline", body: "Which business lines are affected, what replaces copper, and how to plan the switch before the deadline." },
  { href: "/blog/signs-your-phone-system-is-costing-you-customers", k: "Phone Systems", title: "5 Signs Your Phone System Is Costing You Customers", body: "From busy signals to desk-only answering, and what a modern system does instead." },
];

export default function VoipServicesPost() {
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
          keywords: ["voip services", "voip services for business", "voip services for small business", "voip telephone service", "voice over ip service", "ip phone service", "voip call service", "voip provider services", "service voip"],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "VoIP services" },
            { "@type": "Thing", name: "Business VoIP" },
            { "@type": "Thing", name: "Hosted PBX" },
          ],
        },
        breadcrumbSchema("/blog", { name: post.title, path }),
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        },
      ]}
    >
      <div className="avp" id="voip-services">
        {/* Hero */}
        <section className="hero" aria-labelledby="avs-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">VoIP Services</span>
                </nav>
                <h1 id="avs-title">
                  How to Pick VoIP Services <b>That Fit Your Business</b>
                </h1>
                <p className="hero-lede">
                  What VoIP services include, the main types, what to check, the questions to ask every provider and how to compare quotes fairly.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={post.date}>December 14, 2026</time>
                  </span>
                  <span>12 min read</span>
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
                  src="/images/blog/voip-services-business-owner-comparing-providers.webp"
                  alt="Business owner on a call comparing what each VoIP service plan includes"
                  width={1600}
                  height={900}
                  priority
                  unoptimized
                />
                <div className="hero-badge" aria-hidden="true">
                  <span className="dot" />
                  <span>
                    <b>Compare what&apos;s included</b>
                    <small>Not just the price on the pricing page.</small>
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
                  Most VoIP providers&apos; websites say similar things: unlimited calling, a mobile app, an auto attendant, crystal clear calls.
                </p>
                <p>So how are you supposed to choose?</p>
                <p>
                  As a business owner, you don&apos;t want to find out too late that the real differences between <strong>VoIP services</strong> rarely show
                  up on the pricing page.
                </p>
                <p>They show up three months after you&apos;ve signed.</p>
                <p>When the internet hiccups start on a busy day and nobody knows where the calls went.</p>
                <p>When a support ticket sits for a week.</p>
                <p>When the first bill has fees you were not told upfront. Or when you try to leave and find out how hard it is to take your number with you.</p>
                <p>This guide helps you spot those differences before you sign.</p>
                <p>We&apos;ll cover what VoIP services include, the main types, what to check, the questions to ask every provider and how to compare quotes fairly.</p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">The short version</span>
                  <p>
                    <strong>VoIP services are phone services that run over the internet instead of copper phone lines.</strong>
                  </p>
                  <p>
                    Most business VoIP services include phone numbers, calling, apps and a set of call handling features.{" "}
                    <strong>The real differences are in which features come with your plan and which cost extra.</strong>
                  </p>
                  <p>Put every quote side by side with the same number of users, the same features and the same phones.</p>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="what-are-voip-services">
                  <span className="n">01</span>What Are VoIP Services?
                </h2>
                <p className="answer">
                  <strong>VoIP services are phone services that run over the internet instead of copper phone lines.</strong> A provider gives you phone
                  numbers, connects your calls and runs the features that decide where each call goes.
                </p>
                <p>
                  VoIP stands for Voice over Internet Protocol. You&apos;ll also see it called voice over IP service, VoIP telephone service or IP phone
                  service. They all mean the same thing.
                </p>
                <p>It helps to separate two things people often mix up.</p>
                <p>
                  A VoIP phone is the device your team talks on. The VoIP service is what makes it work: the numbers, the calling, the routing, the apps and
                  the support behind it. You can have great phones and a frustrating service, or the other way around. If you want to know more about the
                  phones themselves, start with our guide on{" "}
                  <Link href="/blog/voip-phone">how a VoIP phone keeps your business reachable anywhere</Link>.
                </p>
                <p>One more thing.</p>
                <p>Plenty of VoIP services are built for homes.</p>
                <p>
                  A business needs more than a dial tone: extensions, call routing, more than one call at a time, business caller ID and someone to call when
                  something breaks. Everything below is about VoIP services for business.
                </p>

                {/* 02 */}
                <h2 data-reveal="lines" id="what-voip-services-include">
                  <span className="n">02</span>What Do VoIP Services for Business Include?
                </h2>
                <p className="answer">
                  <strong>
                    Most business VoIP services include phone numbers, calling, apps and a set of call handling features. The real differences are in which
                    features come with your plan and which cost extra.
                  </strong>
                </p>
                <p>Here&apos;s what you&apos;ll usually see, and what to check on each one:</p>

                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Part of the service</th>
                        <th scope="col">What it does</th>
                        <th scope="col">What to check</th>
                      </tr>
                    </thead>
                    <tbody>
                      {included.map((row) => (
                        <tr key={row.name}>
                          <th scope="row">
                            <span className="ti">
                              <Icon>{row.icon}</Icon>
                            </span>
                            {row.name}
                          </th>
                          <td data-l="What it does">{row.does}</td>
                          <td className="chk" data-l="What to check">
                            {row.check}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="note">
                  <p>
                    <strong>A quick tip:</strong> when you compare plans, don&apos;t count features. Count the ones your team will actually use. A long list
                    looks impressive, but if the one thing you need, say call recording or a call queue, only comes with the top plan, that changes the whole
                    comparison. You can see how features are split across our plans on the <Link href="/pricing">pricing page</Link>.
                  </p>
                </div>

                {/* 03 */}
                <h2 data-reveal="lines" id="types-of-voip-services">
                  <span className="n">03</span>What Types of VoIP Services Are There?
                </h2>
                <p className="answer">
                  <strong>There are four main types, and most small and mid-size businesses only need one.</strong> The right one depends on whether
                  you&apos;re starting fresh, keeping equipment you already own or replacing old copper lines.
                </p>

                <div className="types four">
                  <div className="type">
                    <div className="ic">
                      <Icon>
                        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9" />
                      </Icon>
                    </div>
                    <h3>Hosted VoIP (cloud phone system)</h3>
                    <p>The provider runs your whole phone system in the cloud. You plug in phones or open the app.</p>
                    <div className="best">
                      <b>Best for</b> most small and growing businesses. No phone system box in the back closet.
                    </div>
                  </div>
                  <div className="type">
                    <div className="ic">
                      <Icon>
                        <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                        <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
                      </Icon>
                    </div>
                    <h3>UCaaS</h3>
                    <p>Calls, video meetings and team chat in one app. Short for unified communications as a service.</p>
                    <div className="best">
                      <b>Best for</b> teams spread across locations or working from home
                    </div>
                  </div>
                  <div className="type">
                    <div className="ic">
                      <Icon>
                        <rect x="16" y="16" width="6" height="6" rx="1" />
                        <rect x="2" y="16" width="6" height="6" rx="1" />
                        <rect x="9" y="2" width="6" height="6" rx="1" />
                        <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
                        <path d="M12 12V8" />
                      </Icon>
                    </div>
                    <h3>SIP trunking</h3>
                    <p>Connects a phone system you already own to the internet instead of copper lines</p>
                    <div className="best">
                      <b>Best for</b> businesses with a newer phone system they want to keep
                    </div>
                  </div>
                  <div className="type">
                    <div className="ic">
                      <Icon>
                        <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
                        <path d="M17 21v-2" />
                        <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
                        <path d="M21 21v-2" />
                        <path d="M3 5V3" />
                        <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
                        <path d="M7 5V3" />
                      </Icon>
                    </div>
                    <h3>Copper line replacement</h3>
                    <p>Moves alarms, elevators, fax machines and other single lines off copper</p>
                    <div className="best">
                      <b>Best for</b> buildings with lines that aren&apos;t regular desk phones
                    </div>
                  </div>
                </div>

                <p>
                  Not sure which one fits? If you&apos;re replacing an old system and don&apos;t want to look after hardware,{" "}
                  <Link href="/hosted-voip-pbx">hosted VoIP</Link> is usually the place to start. If your team spends as much time on video calls and chat as
                  on the phone, look at <Link href="/ucaas">UCaaS</Link>. If you bought a phone system in the last few years and it still works well,{" "}
                  <Link href="/sip-trunking">SIP trunking</Link> lets you keep it. And if your phone company has sent a notice about retiring copper lines, our{" "}
                  <Link href="/pots-line-replacement">copper line replacement</Link> service covers the lines people tend to forget.
                </p>

                {/* 04 */}
                <h2 data-reveal="lines" id="voip-services-for-small-business">
                  <span className="n">04</span>VoIP Services for Small Business: Start With Your Own Needs
                </h2>
                <p className="answer">
                  <strong>Before you compare providers, spend 20 minutes writing down how your business handles calls today.</strong> It&apos;s the most
                  useful thing you can do, and most people skip it.
                </p>

                <div className="asks">
                  <b>Answer these questions:</b>
                  <ul>
                    {needs.map((q, i) => (
                      <li key={q}>
                        <span className="q">{i + 1}</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>

                <p>
                  Now you have a list to shop with. Without it, every demo looks great, and it&apos;s easy to pay for things you&apos;ll never use or miss the
                  one thing you really need.
                </p>
                <p>
                  This matters even more for a small business. With five or ten people, every person on the phone counts. A service that rings everyone at
                  once, sends calls to cell phones after hours and greets every caller with a clear menu can make a small team sound a lot bigger than it is.
                </p>

                {/* 05 */}
                <h2 data-reveal="lines" id="what-to-look-for">
                  <span className="n">05</span>What to Look For in VoIP Services: 9 Things to Check
                </h2>
                <p>These are the checks that separate a VoIP service you&apos;ll be happy with from one you&apos;ll be trying to leave in a year.</p>

                <nav className="nine" aria-label="The 9 checks">
                  {checks.map((c, i) => (
                    <a key={c.id} href={`#${c.id}`}>
                      <span>{i + 1}</span>
                      {c.label}
                    </a>
                  ))}
                </nav>

                <h3 id="check-internet">
                  <span className="ckn">1</span>Call quality, and what happens when your internet drops
                </h3>
                <p className="answer">
                  <strong>Ask what happens to incoming calls if your office internet goes down.</strong> Every VoIP service depends on the internet, so this
                  question matters more than any feature.
                </p>
                <p>
                  A good answer sounds like this: calls forward to cell phones or another number automatically, and your team keeps working from the mobile
                  app. A vague answer is a warning sign.
                </p>
                <p>
                  Call quality also depends a lot on your own network. Our <Link href="/business-voip">Business VoIP</Link> page gives a rough guide of about
                  100 Kbps each way for every call happening at the same time. A good provider checks your connection and router settings before you switch,
                  not after the complaints start.
                </p>

                <h3 id="check-features">
                  <span className="ckn">2</span>The features you&apos;ll really use
                </h3>
                <p className="answer">
                  <strong>Check which plan includes the features on your list, not just whether the provider offers them.</strong> Auto attendant, ring
                  groups, voicemail to email, business hours routing, call recording, call queues and texting are the ones that come up most. Some come with
                  every plan. Others only show up higher up.
                </p>
                <p>
                  Ask the provider to point to the plan that covers everything on your list. If they keep pushing a bigger plan, ask which feature on it
                  you&apos;d actually use.
                </p>

                <h3 id="check-apps">
                  <span className="ckn">3</span>Apps that work the way your team works
                </h3>
                <p className="answer">
                  <strong>Make sure the mobile and desktop apps come with your plan and show your business number when someone calls out.</strong> That keeps
                  calls coming to your business even when people aren&apos;t at their desks, and it stops staff from handing out their personal cell numbers.
                </p>
                <p>
                  Ask for a trial login if you can. Have your busiest person make and transfer a few calls on it. Ten minutes will tell you more than any
                  demo.
                </p>

                <figure data-reveal="fade">
                  <Image
                    src="/images/blog/voip-services-calls-forwarded-to-cell.webp"
                    alt="Small business owner answering a business call on her cell while the office internet is down"
                    width={1600}
                    height={900}
                    unoptimized
                  />
                  <figcaption>
                    Office internet down? A good VoIP service sends calls to your team&apos;s cell phones, and customers still see your business number.
                  </figcaption>
                </figure>

                <h3 id="check-numbers">
                  <span className="ckn">4</span>Moving your phone numbers
                </h3>
                <p className="answer">
                  <strong>Ask who moves your numbers, how long it usually takes and whether there&apos;s a charge.</strong> Whether a number can move depends on the number and
                  your current carrier, so ask them to check each one first.
                  The <Ext href={fcc.porting}>FCC confirms</Ext> that you can keep your number when you switch providers and stay in the same area.
                </p>
                <div className="warn" role="note">
                  <span className="lbl">
                    <WarnIcon />
                    The biggest risk is timing
                  </span>
                  <p>
                    Never cancel your old service before your numbers have moved and your new phones are tested. A good provider tells you this up front and
                    coordinates the date with you. Our <Link href="/number-porting">number porting</Link> page explains how it works.
                  </p>
                </div>

                <h3 id="check-911">
                  <span className="ckn">5</span>911 that&apos;s set up properly
                </h3>
                <p className="answer">
                  <strong>Ask how the provider records each phone&apos;s location and how your team updates it.</strong> The{" "}
                  <Ext href={fcc.voip911}>FCC requires</Ext> providers of interconnected VoIP, the kind that calls regular phone numbers, to get your
                  physical location before turning the service on and to give you easy ways to update it. They also have to make sure you understand any
                  limits on 911 with their service.
                </p>
                <p>
                  Business phone systems have <Ext href={fcc.mlts}>extra 911 rules</Ext> too, like letting people dial 911 without pressing 9 first. We
                  explain them in plain English in our <Link href="/blog/voip-phone#voip-911">VoIP phone guide</Link>. If a provider can&apos;t explain how
                  they handle 911 for someone working from home, keep looking.
                </p>

                <h3 id="check-caller-id">
                  <span className="ckn">6</span>Caller ID your customers trust
                </h3>
                <p className="answer">
                  <strong>Ask whether the network that carries your calls is registered in the FCC&apos;s Robocall Mitigation Database.</strong> The{" "}
                  <Ext href={fcc.rmd}>FCC requires</Ext> voice service providers to file in it, and other phone companies may not accept calls from a network
                  that isn&apos;t listed. Many business phone companies, Atlantis included, run their service on a larger carrier&apos;s network, so the name
                  in the database is often the carrier&apos;s, not the company on your bill. What matters is that your provider can confirm your calls run on
                  a registered network.
                </p>
                <p>
                  It ties into something every business cares about: customers picking up. Carriers use a system called{" "}
                  <Ext href={fcc.stir}>STIR/SHAKEN</Ext> to help confirm caller ID is real. Ask the provider how your outgoing calls are verified and what
                  they do if your number starts showing up as spam.
                </p>

                <h3 id="check-support">
                  <span className="ckn">7</span>Support you can actually reach
                </h3>
                <p className="answer">
                  <strong>Find out the support hours, who answers and how you reach them.</strong> Phone, email, chat or a ticket form? A real person, or a
                  long phone menu?
                </p>
                <p>
                  Also ask who sets up your phones and menus. Some providers send a box and a login and leave the rest to you. Others set the phones up before
                  they arrive, so you just plug them in. For a busy small business, that difference is worth a lot.
                </p>

                <h3 id="check-quote">
                  <span className="ckn">8</span>A clear quote and fair terms
                </h3>
                <p className="answer">
                  <strong>Ask for one itemized quote that shows everything.</strong> That means the monthly service, one-time equipment costs, any setup or
                  porting fees, and taxes and regulatory fees. Many providers leave taxes and fees out of the advertised price, so ask roughly what they will
                  add.
                </p>
                <p>
                  Then read the terms. Look for the contract length, what happens at renewal, whether prices can go up during the term and what it costs to
                  leave. Most important of all, make sure your numbers stay yours if you ever decide to move on.
                </p>

                <h3 id="check-security">
                  <span className="ckn">9</span>Security
                </h3>
                <p className="answer">
                  <strong>Ask how your calls and your account are protected.</strong> Are calls encrypted? Does the admin portal use two-step login? Can you
                  block calls to countries you never call?
                </p>
                <p>
                  That last one matters more than people think. Phone accounts are a target for fraud, and blocking international destinations you don&apos;t
                  need is one of the easiest ways to close that door.
                </p>

                {/* 06 */}
                <h2 data-reveal="lines" id="questions-to-ask">
                  <span className="n">06</span>Questions to Ask Any VoIP Provider Before You Sign
                </h2>
                <p>Keep this list open on your next sales call. A provider worth working with will answer every one without hesitating.</p>

                <div className="asks two-col">
                  <ol>
                    {questions.map((q, i) => (
                      <li key={q}>
                        <span className="q">{i + 1}</span>
                        {q}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* 07 */}
                <h2 data-reveal="lines" id="compare-quotes">
                  <span className="n">07</span>How to Compare VoIP Service Quotes Fairly
                </h2>
                <p className="answer">
                  <strong>Put every quote side by side with the same number of users, the same features and the same phones.</strong> It&apos;s the only way
                  to see which one really fits.
                </p>

                <figure data-reveal="fade">
                  <Image
                    src="/images/blog/voip-services-comparing-quotes-side-by-side.webp"
                    alt="Two business owners comparing VoIP service quotes side by side"
                    width={1600}
                    height={900}
                    unoptimized
                  />
                  <figcaption>Same users, same features, same phones. Only then can you see which quote really covers what you need.</figcaption>
                </figure>

                <p>A lot of quotes look better than they are because of what&apos;s left out. Watch for these:</p>

                <ul className="signs flags">
                  {flags.map(([bold, rest]) => (
                    <li key={bold} className="sign">
                      <WarnIcon />
                      <span>
                        <strong>{bold}</strong>
                        {rest}
                      </span>
                    </li>
                  ))}
                </ul>

                <p>
                  The lowest monthly number on the page isn&apos;t always the best deal. What you want is the quote that covers everything on your list, with
                  no surprises later.
                </p>

                {/* 08 */}
                <h2 data-reveal="lines" id="not-the-right-fit">
                  <span className="n">08</span>Signs Your Current VoIP Service Isn&apos;t the Right Fit
                </h2>
                <p>Already on VoIP but not happy with it? You&apos;re not stuck. Here are a few signs it&apos;s time to look around:</p>

                <ul className="signs">
                  {signs.map((s) => (
                    <li key={s} className="sign">
                      <CheckCircle />
                      {s}
                    </li>
                  ))}
                </ul>

                <p>
                  Switching VoIP services is usually simpler than people expect. Check first which of your numbers can come with you. Done in the right order, most customers
                  won&apos;t notice the switch. If missed calls are the main problem,{" "}
                  <Link href="/blog/real-cost-of-missed-business-calls">The Real Cost of Missed Business Calls</Link> shows what they&apos;re really costing
                  you. And if your phone company is retiring copper lines in your area, read{" "}
                  <Link href="/blog/copper-line-retirement">Copper Line Retirement: Protect Your Business Before the Deadline</Link>.
                </p>

                {/* 09 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">09</span>How Atlantis Utility Can Help
                  </h2>
                  <p>
                    We&apos;ve been in business communications <Link href="/about-us">since 1984</Link>, and we&apos;ve worked with more than 1,000 businesses
                    across the US.
                  </p>
                  <div data-reveal="fade" className="proof">
                    <div>
                      <b>1984</b>
                      <span>In business communications since</span>
                    </div>
                    <div>
                      <b>1,000+</b>
                      <span>Businesses worked with across the US</span>
                    </div>
                  </div>
                  <p>
                    We start by asking how your team actually handles calls. Then we recommend the VoIP service and plan that fit, not the biggest bundle we
                    can sell.
                  </p>
                  <p>Here&apos;s what working with us looks like:</p>
                  <ul className="ul">
                    <li>
                      <strong>One itemized quote before you order</strong>, showing the monthly service, one-time equipment and exactly what&apos;s included.
                    </li>
                    <li>
                      <strong>Phones set up before they arrive</strong>, so your team plugs them in and they&apos;re ready to use.
                    </li>
                    <li>
                      <strong>We handle moving your numbers</strong> and agree the date with you, while your current service stays on until the move is done.
                    </li>
                    <li>
                      <strong>Calls can forward to cell phones if your internet drops</strong>, and your team can keep calling from the mobile app.
                    </li>
                    <li>
                      <strong>Calls carried on a network registered in the FCC&apos;s Robocall Mitigation Database</strong>, and help if your number is ever
                      labeled as spam.
                    </li>
                  </ul>
                  <p>
                    See our <Link href="/business-voip">Business VoIP</Link> service and <Link href="/pricing">plans</Link>, read our{" "}
                    <Link href="/reviews">customer reviews</Link> or see the <Link href="/industries">industries we serve</Link>. Still deciding whether your
                    current system is holding you back? Our post on the{" "}
                    <Link href="/blog/signs-your-phone-system-is-costing-you-customers">signs your phone system is costing you customers</Link> is a good
                    place to start.
                  </p>
                  <p>
                    Ready to compare? <Link href="/contact-us">Request a free consultation</Link> or give us a call at{" "}
                    <strong>{business.phone.display}</strong>.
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
                  <span className="n">10</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />
              </article>
            </div>
          </div>
        </section>

        {/* Related + sources */}
        <BlogServices slug={slug} />
        <section className="rel-sec" aria-labelledby="avs-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="avs-rel">More guides for your phones</h2>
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
                  Federal Communications Commission. <em>VoIP and 911 Service</em>. <Ext href={fcc.voip911}>fcc.gov</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Robocall Mitigation Database</em>. <Ext href={fcc.rmd}>fcc.gov</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Call Authentication Trust Anchor (STIR/SHAKEN)</em>. <Ext href={fcc.stir}>fcc.gov</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Porting: Keeping Your Phone Number When You Change Providers</em>.{" "}
                  <Ext href={fcc.porting}>fcc.gov</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Multi-line Telephone Systems: Kari&apos;s Law and RAY BAUM&apos;S Act 911 Requirements</em>.{" "}
                  <Ext href={fcc.mlts}>fcc.gov</Ext>
                </li>
              </ol>
              <p className="disc">
                Published December 14, 2026. Rules, dates and figures change, so check the linked sources for the latest. Nothing here is legal advice. Spotted
                an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="avs-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="avs-final">
                  Ready to compare? <b>Let&apos;s find the VoIP service that fits.</b>
                </h2>
                <p>
                  Tell us how your team handles calls today. We&apos;ll recommend the service and plan that fit, with one itemized quote and no surprises
                  later.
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
