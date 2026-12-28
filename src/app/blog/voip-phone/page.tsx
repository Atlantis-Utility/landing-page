import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Faq, PhonePlanner, Toc } from "./interactive";
import "./voip-phone.css";

// "How a VoIP Phone Keeps Your Business Reachable Anywhere". A long-form
// guide with its own layout (hero, contents, diagrams, planner, FAQ), so it
// has its own page rather than the plain PostPage. Its card on /blog and in
// the sitemap still comes from src/content/posts.ts. Styles: voip-phone.css,
// all scoped to .avp.

const slug = "voip-phone";
export const metadata = postMetadata(slug);

const tel = `tel:${business.phone.tel}`;
const fcc = {
  voip: "https://www.fcc.gov/sites/default/files/voice_over_internet_protocol_voip.pdf",
  porting: "https://www.fcc.gov/sites/default/files/porting_-_keeping_your_phone_number_when_you_change_providers.pdf",
  stir: "https://www.fcc.gov/call-authentication",
  mlts: "https://www.fcc.gov/mlts-911-requirements",
  location: "https://www.fcc.gov/911-dispatchable-location",
};
const gallup = "https://www.gallup.com/401384/indicator-hybrid-work.aspx";
const cpuc =
  "https://www.cpuc.ca.gov/industries-and-topics/internet-and-phone/att-colr-etc-proceedings/federal-applications-to-discontinue-landline-voice-service";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function Icon({ children, width = 2 }: { children: ReactNode; width?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

const PhoneIcon = () => (
  <Icon>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </Icon>
);

const CheckCircle = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </Icon>
);

const toc = [
  { id: "what-is-a-voip-phone", label: "What is a VoIP phone?" },
  { id: "how-does-a-voip-phone-work", label: "How does a VoIP phone work?" },
  { id: "types-of-voip-phones", label: "Kinds of VoIP phones" },
  { id: "does-voip-require-a-special-phone", label: "Does VoIP need a special phone?" },
  { id: "use-existing-phone-with-voip", label: "Can you use your existing phone?" },
  { id: "reachable-anywhere", label: "Reachable anywhere" },
  { id: "keep-your-phone-number", label: "Keeping your number" },
  { id: "what-voip-needs", label: "What a VoIP phone needs" },
  { id: "voip-911", label: "VoIP phones and 911" },
  { id: "ready-for-voip", label: "Is your business ready?" },
  { id: "switch-to-voip", label: "How to switch" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
  { id: "faq", label: "FAQ" },
];

const faqs = [
  { q: "What is the meaning of a VoIP phone?", a: "It's a phone that makes calls over the internet instead of a traditional copper line. VoIP stands for Voice over Internet Protocol. It can be a desk phone, an app on your computer or cell, or a regular phone connected through an adapter." },
  { q: "How does a VoIP phone work?", a: "It turns your voice into digital data and sends it over your internet connection to your phone service. The service connects the call, and the other end turns the data back into sound almost instantly." },
  { q: "Does VoIP require a special phone?", a: "No. You can use a desk IP phone, an app on a device you already own, or a basic phone with an adapter. Most businesses use a mix, depending on how each person works." },
  { q: "Can I use my existing phone with VoIP?", a: "Basic analog phones and fax machines usually can, through an adapter. Digital phones from older office systems usually can't, because they only work with their own system." },
  { q: "Can I keep my business phone number with VoIP?", a: "It depends on the number and your current carrier. If it's eligible, your number can be ported to your new provider. Just keep your old service running until the number has moved and your new phones are tested." },
  { q: "Do VoIP phones work during a power outage?", a: "Not without power. A battery backup on your network equipment keeps desk phones running through short outages, and calls can forward to cell phones during longer ones." },
  { q: "Can I use my VoIP phone at home?", a: "Yes. Plug your desk IP phone in at home, or use the app on your laptop or cell. Calls still come in on your business number. Just make sure your 911 location is updated to your home address." },
];

const related = [
  { href: "/blog/real-cost-of-missed-business-calls", k: "Customer Experience", title: "The Real Cost of Missed Business Calls", body: "What unanswered calls cost a small business, and simple ways to fix it." },
  { href: "/blog/copper-line-retirement", k: "Copper Lines", title: "Copper Line Retirement: Protect Your Business Before the Deadline", body: "Which business lines are affected, what replaces copper, and how to plan the switch before the deadline." },
  { href: "/blog/signs-your-phone-system-is-costing-you-customers", k: "Phone Systems", title: "5 Signs Your Phone System Is Costing You Customers", body: "From busy signals to desk-only answering, and what a modern system does instead." },
  { href: "/blog/what-to-expect-when-switching-phone-systems", k: "Switching", title: "What to Expect When You Switch Business Phone Systems", body: "A planned changeover from proposal to go-live, with your phones working throughout." },
];

export default function VoipPhonePost() {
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
          keywords: ["voip phone", "what is voip phone", "voip telephone", "ip phone", "voice over ip phone", "voip ip phone", "voip phone device", "voip device", "voice over ip telephone"],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "VoIP phone" },
            { "@type": "Thing", name: "Business VoIP" },
            { "@type": "Thing", name: "Number porting" },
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
      <div className="avp" id="voip-phone">
        {/* Hero */}
        <section className="hero" aria-labelledby="avp-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">VoIP Phone</span>
                </nav>
                <h1 id="avp-title">
                  How a VoIP Phone Keeps <b>Your Business Reachable Anywhere</b>
                </h1>
                <p className="hero-lede">
                  What a VoIP phone is, how it works, which kind your team needs, and the few things you really should check before you switch.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={post.date}>December 7, 2026</time>
                  </span>
                  <span>11 min read</span>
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
                  src="/images/blog/voip-phone-receptionist-answering-desk-call.webp"
                  alt="Receptionist answering a VoIP phone at a busy front desk"
                  width={1600}
                  height={900}
                  priority
                  unoptimized
                />
                <div className="hero-badge" aria-hidden="true">
                  <span className="dot" />
                  <span>
                    <b>Same number, any device</b>
                    <small>Desk, laptop or cell, your callers reach a person.</small>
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
                <p className="lead">What happens to your business calls when nobody&apos;s sitting at the front desk?</p>
                <p>
                  If you&apos;re still on an old office phone system, you probably know the answer already. The phone rings. And rings. Then it goes to a
                  voicemail box that someone will check tomorrow. Maybe.
                </p>
                <p>Meanwhile, the person who called has gone back to Google and called the next business on the list.</p>
                <p>
                  That&apos;s the problem a <strong>VoIP phone</strong> fixes. Not by making your team work harder, but by changing where your phone number
                  lives. With VoIP, your number isn&apos;t stuck to one desk anymore. It goes where your people go.
                </p>
                <p>
                  So let&apos;s walk through what a VoIP phone actually is, how it works, which kind your team needs, and the few things you really should check
                  before you switch.
                </p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">The short version</span>
                  <p>
                    <strong>A VoIP phone is a phone that makes calls over the internet instead of an old copper phone line.</strong>
                  </p>
                  <p>
                    It signs in to a phone service, a bit like you sign in to your email, so it doesn&apos;t care where it is.{" "}
                    <strong>Your number follows your people instead of sitting on a desk.</strong>
                  </p>
                  <p>Whether your number can move depends on the number and your carrier. If it can, keep the old service running until it has moved.</p>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="what-is-a-voip-phone">
                  <span className="n">01</span>What Is a VoIP Phone?
                </h2>
                <p className="answer">
                  <strong>A VoIP phone is a phone that makes calls over the internet instead of an old copper phone line.</strong> That&apos;s really it.
                </p>
                <p>
                  VoIP stands for Voice over Internet Protocol. You&apos;ll also hear people call it an IP phone, a voice over IP phone or a VoIP telephone. Same
                  thing, different names.
                </p>
                <p>
                  The <Ext href={fcc.voip}>FCC describes it this way</Ext>: VoIP &ldquo;converts the voice signal from your telephone into a digital signal that
                  can travel over the Internet.&rdquo; When you call someone on a regular landline or cell phone, the call is converted back on their end. They
                  don&apos;t need anything special. They just pick up.
                </p>
                <p>And for your staff? It&apos;s still a phone. They lift the handset, dial and talk. Nobody needs a tech degree to use one.</p>

                {/* 02 */}
                <h2 data-reveal="lines" id="how-does-a-voip-phone-work">
                  <span className="n">02</span>How Does a VoIP Phone Work?
                </h2>
                <p className="answer">
                  <strong>Short version: the phone signs in to a phone service, a bit like you sign in to your email, then sends your voice over the internet as data.</strong>
                </p>
                <p>Here&apos;s what happens in the second or so after you dial:</p>

                <figure data-reveal="fade" className="flow" aria-labelledby="avp-flow-t">
                  <div className="flow-h">
                    <b id="avp-flow-t">One VoIP call, start to finish</b>
                    <span>It all happens in about a second.</span>
                  </div>
                  <ol>
                    <li>
                      <div className="ic">
                        <Icon>
                          <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                          <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" />
                        </Icon>
                      </div>
                      <b>Voice becomes data</b>
                      <p>The phone turns your voice into digital data.</p>
                    </li>
                    <li>
                      <div className="ic">
                        <Icon>
                          <circle cx="12" cy="12" r="10" />
                          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </Icon>
                      </div>
                      <b>Over your internet</b>
                      <p>That data travels over your internet connection to your phone service, which usually runs in the cloud.</p>
                    </li>
                    <li className="hot">
                      <div className="ic">
                        <Icon>
                          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                        </Icon>
                      </div>
                      <b>The service routes it</b>
                      <p>The service sends the call where it needs to go: a landline, a cell phone or another VoIP phone.</p>
                    </li>
                    <li>
                      <div className="ic">
                        <Icon>
                          <path d="M11 5 6 9H2v6h4l5 4V5z" />
                          <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
                        </Icon>
                      </div>
                      <b>Sound again</b>
                      <p>On the other end, the data becomes sound again.</p>
                    </li>
                  </ol>
                </figure>

                <p>Now, here&apos;s why that matters for a business.</p>
                <p>
                  Because a VoIP phone signs in instead of being wired to one line, it doesn&apos;t care where it is. Take the desk phone home and plug it in?
                  Same number, same extension. Open the app on your laptop at a hotel? Same thing. Just update the phone&apos;s 911 location when it moves, or an
                  emergency call may show your office address.
                </p>
                <p>
                  Once that clicks, it&apos;s easy to see why so many businesses have made the move. If you&apos;d like the more technical side, our Business VoIP
                  page explains <Link href="/business-voip#how-voip-works">how VoIP works, step by step</Link>.
                </p>

                {/* 03 */}
                <h2 data-reveal="lines" id="types-of-voip-phones">
                  <span className="n">03</span>What Kinds of VoIP Phones Are There?
                </h2>
                <p className="answer">There are three main types of VoIP phone device. Most businesses end up using a mix of them, and that&apos;s completely normal.</p>

                <div className="types">
                  <div className="type">
                    <div className="ic">
                      <Icon width={1.8}>
                        <rect x="3" y="9" width="18" height="12" rx="2" />
                        <path d="M7 9V5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v4" />
                        <rect x="13" y="11" width="6" height="3" rx=".5" />
                        <path d="M14 17h.01M17 17h.01M14 19h.01M17 19h.01" />
                      </Icon>
                    </div>
                    <h3>Desk IP phone</h3>
                    <p>A physical phone with a handset, screen and buttons, built for VoIP.</p>
                    <div className="best">
                      <b>Best for</b> reception, front desks, anyone on the phone all day
                    </div>
                  </div>
                  <div className="type">
                    <div className="ic">
                      <Icon width={1.8}>
                        <rect x="7" y="2" width="10" height="20" rx="2" />
                        <path d="M11 18h2" />
                        <path d="M2 8h3M2 12h3M2 16h3" opacity=".5" />
                      </Icon>
                    </div>
                    <h3>Softphone app</h3>
                    <p>A phone app on a computer, tablet or cell phone that uses your business number.</p>
                    <div className="best">
                      <b>Best for</b> remote staff, managers, field teams
                    </div>
                  </div>
                  <div className="type">
                    <div className="ic">
                      <Icon width={1.8}>
                        <rect x="2" y="14" width="9" height="7" rx="1.5" />
                        <path d="M4 14v-2a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2" />
                        <rect x="15" y="15" width="7" height="5" rx="1" />
                        <path d="M11 17.5h4M18.5 15v-3" />
                      </Icon>
                    </div>
                    <h3>Regular phone with an adapter</h3>
                    <p>A basic phone or fax machine connected through a small box called an ATA (analog telephone adapter).</p>
                    <div className="best">
                      <b>Best for</b> fax lines, door phones, break rooms
                    </div>
                  </div>
                </div>

                <h3>Desk IP phones</h3>
                <p>This is the one most people picture. It sits on the desk, it has a handset and a screen, and it&apos;s made for people who live on the phone.</p>
                <p>
                  A lot of these phones get their power straight from the network cable, using something called PoE (Power over Ethernet). So it&apos;s one cable
                  per desk instead of two. Your office manager will thank you.
                </p>
                <p>
                  The better models add extra line keys, a light that shows when a coworker is already on a call, and HD voice for clearer sound on calls where
                  both ends support it, like calls between your own team. You can see the phones we carry on our <Link href="/products">products page</Link>.
                </p>

                <h3>Softphone apps</h3>
                <p>A softphone is just a phone app. Put it on a laptop or a cell phone and it becomes a full business extension.</p>
                <p>
                  The best part? When your sales rep calls a customer from their personal cell, the customer sees your business number, not theirs. And if that
                  rep ever leaves, you switch off their login. The number, and every customer who calls it, stays with your business.
                </p>
                <p>
                  If you want calls, video meetings and team chat in one place, <Link href="/ucaas">UCaaS (unified communications as a service)</Link> takes the
                  same idea a step further.
                </p>

                <h3>Regular phones with an adapter</h3>
                <p>Got a fax machine that still gets used? A door phone? A basic phone in the break room?</p>
                <p>
                  You don&apos;t have to throw those out. A small box called an analog telephone adapter, or ATA, lets them run on VoIP. It&apos;s the easy way to
                  keep the odd device working without keeping a whole old phone system alive just for it.
                </p>

                {/* 04 */}
                <h2 data-reveal="lines" id="does-voip-require-a-special-phone">
                  <span className="n">04</span>Does VoIP Require a Special Phone?
                </h2>
                <p className="answer">
                  <strong>No, not always.</strong> This one surprises a lot of business owners.
                </p>
                <p>
                  You can use VoIP on a desk IP phone, through an app on devices you already own, or on a basic phone plugged into an adapter. The{" "}
                  <Ext href={fcc.voip}>FCC&apos;s VoIP guide</Ext> describes the same range: depending on the service, you might use a computer, a VoIP phone or a
                  regular phone with an adapter.
                </p>
                <p>So which do you need? That depends on how your team works.</p>
                <p>
                  Your receptionist probably needs a real desk phone with buttons. Your operations manager who&apos;s out at job sites three days a week? The app
                  might be all they need.
                </p>
                <p>
                  The mistake we see most often is buying the same expensive phone for everyone. Some people will never touch half the buttons. A better
                  approach is to list everyone who uses a phone today and what they actually do on it, then match the phone to the person.
                </p>

                <PhonePlanner />

                {/* 05 */}
                <h2 data-reveal="lines" id="use-existing-phone-with-voip">
                  <span className="n">05</span>Can I Use My Existing Phone With VoIP?
                </h2>
                <p className="answer">
                  <strong>Maybe. It depends on what&apos;s sitting on your desks right now.</strong>
                </p>

                <div className="types two">
                  <div className="type">
                    <div className="ic yes">
                      <Icon width={2.2}>
                        <path d="M20 6 9 17l-5-5" />
                      </Icon>
                    </div>
                    <h3>Usually yes</h3>
                    <p>Basic analog phones and fax machines? Usually yes, with an adapter.</p>
                  </div>
                  <div className="type">
                    <div className="ic no">
                      <Icon width={2.2}>
                        <path d="M18 6 6 18M6 6l12 12" />
                      </Icon>
                    </div>
                    <h3>Usually no</h3>
                    <p>
                      The digital handsets that came with an older office system? Usually no. Those phones were built to talk to one thing: their own system box
                      in the back closet. They don&apos;t speak VoIP, even when the same brand also makes IP phones.
                    </p>
                  </div>
                </div>

                <p>
                  That&apos;s often the real turning point for a business. The old system starts acting up, parts get harder to find, or the phone company sends
                  a letter about retiring copper lines. Suddenly the question isn&apos;t &ldquo;should we upgrade?&rdquo; It&apos;s &ldquo;how fast can we do this
                  without losing calls?&rdquo;
                </p>
                <p>
                  If that sounds familiar, our <Link href="/business-phone-systems">business phone systems</Link> page lays out your options, and our post on the{" "}
                  <Link href="/blog/signs-your-phone-system-is-costing-you-customers">signs your phone system is costing you customers</Link> might hit a little
                  close to home.
                </p>
                <p>
                  One more thing. A good provider should look at what you have before telling you what to buy. Some of your equipment may still be useful, and
                  you deserve to know which.
                </p>

                {/* 06 */}
                <h2 data-reveal="lines" id="reachable-anywhere">
                  <span className="n">06</span>How a VoIP Phone Keeps Your Business Reachable Anywhere
                </h2>
                <p>This is where VoIP really earns its keep.</p>
                <p className="answer">
                  <strong>With a VoIP phone, your number follows your people instead of sitting on a desk.</strong> One call can ring at the front desk, on a
                  manager&apos;s cell and on a laptop at home, all at the same time. Whoever&apos;s free picks up.
                </p>
                <p>
                  Think about how your team works today. <Ext href={gallup}>Gallup&apos;s August 2026 numbers</Ext> show that 54% of remote-capable US employees
                  work hybrid, and another 25% are fully remote. That&apos;s a lot of people who aren&apos;t sitting next to a desk phone.
                </p>

                <div className="stats">
                  <div className="stat">
                    <b>54%</b>
                    <span>of remote-capable US employees work hybrid</span>
                  </div>
                  <div className="stat">
                    <b>25%</b>
                    <span>are fully remote</span>
                  </div>
                </div>
                <p className="stat-src">Source: Gallup, August 2026.</p>

                <figure data-reveal="fade">
                  <Image
                    src="/images/blog/voip-phone-app-manager-taking-call-at-home.webp"
                    alt="Manager taking a business call on a VoIP phone app at home"
                    width={1600}
                    height={900}
                    unoptimized
                  />
                  <figcaption>
                    Working from the kitchen table, still on the business number. A softphone app turns a laptop or cell into a full extension.
                  </figcaption>
                </figure>

                <p>If your phones are stuck in the office, your customers are calling an empty room.</p>
                <p>These are the features that close those gaps:</p>

                <ul className="feats">
                  <li className="feat">
                    <span className="ic">
                      <Icon>
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
                      </Icon>
                    </span>
                    <div>
                      <b>Ring groups</b>
                      <p>A call rings the whole team at once. The first person who&apos;s free grabs it.</p>
                    </div>
                  </li>
                  <li className="feat">
                    <span className="ic">
                      <Icon>
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </Icon>
                    </span>
                    <div>
                      <b>Find me, follow me</b>
                      <p>No answer at the desk? The call moves to your cell, then to voicemail.</p>
                    </div>
                  </li>
                  <li className="feat">
                    <span className="ic">
                      <Icon>
                        <path d="M4 6h16M4 12h10M4 18h6" />
                      </Icon>
                    </span>
                    <div>
                      <b>Auto attendant</b>
                      <p>A short greeting like &ldquo;Press 1 for sales, 2 for service&rdquo; gets callers to the right person, even with no receptionist.</p>
                    </div>
                  </li>
                  <li className="feat">
                    <span className="ic">
                      <Icon>
                        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                      </Icon>
                    </span>
                    <div>
                      <b>After-hours routing</b>
                      <p>At closing time, calls go to an on-call cell or voicemail on their own. Nobody has to remember to switch anything.</p>
                    </div>
                  </li>
                  <li className="feat">
                    <span className="ic">
                      <Icon>
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-10 6L2 7" />
                      </Icon>
                    </span>
                    <div>
                      <b>Voicemail to email</b>
                      <p>Messages land in your inbox, so nobody has to dial in to listen.</p>
                    </div>
                  </li>
                  <li className="feat">
                    <span className="ic">
                      <Icon>
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </Icon>
                    </span>
                    <div>
                      <b>Business caller ID</b>
                      <p>Calls from your team show the company number, so customers know who&apos;s calling.</p>
                    </div>
                  </li>
                </ul>

                <p>
                  You&apos;ll find the full list on our <Link href="/features">features page</Link>. And if your team gets more calls than it can handle, an{" "}
                  <Link href="/ai-voice-agents/ai-receptionist">AI receptionist</Link> can pick up the overflow, day or night.
                </p>
                <p>
                  Speaking of people actually answering: a lot of folks ignore calls they don&apos;t recognize these days. Phone networks now use a system called{" "}
                  <Ext href={fcc.stir}>STIR/SHAKEN</Ext>, which carriers use to help confirm that caller ID is real. A business number that&apos;s set up properly
                  helps your calls look like what they are: a real business calling.
                </p>

                <div className="icta">
                  <div>
                    <h3>Want to see what missed calls are really costing you?</h3>
                    <p>We break it down in The Real Cost of Missed Business Calls.</p>
                  </div>
                  <Link className="btn btn-ink" href="/blog/real-cost-of-missed-business-calls">
                    Read the breakdown
                  </Link>
                </div>

                {/* 07 */}
                <h2 data-reveal="lines" id="keep-your-phone-number">
                  <span className="n">07</span>Can I Keep My Phone Number With VoIP?
                </h2>
                <p className="answer">
                  <strong>It depends on the number and your current carrier.</strong> It&apos;s usually the first thing business owners ask us.
                </p>
                <p>
                  Moving your number from one provider to another is called porting. The <Ext href={fcc.porting}>FCC is clear about it</Ext>: if you&apos;re
                  &ldquo;switching service providers and remaining in the same geographic area, you can keep your existing phone number.&rdquo; That&apos;s true
                  whether you&apos;re moving between landline, internet or wireless providers.
                </p>
                <p>Each number still has to be checked first. If yours is eligible, the number on your trucks, your website, your Google Business Profile and business cards stays put.</p>
                <p>
                  Your VoIP phone number can also grow with you. Add a local number for a new city you&apos;re moving into, a toll-free line, or direct numbers
                  for your key people. They all ring into the same system. Our <Link href="/number-porting">number porting</Link> page explains how the move
                  works, or you can <Link href="/contact-us">contact us</Link> to check your numbers.
                </p>

                <div className="warn" role="note">
                  <span className="lbl">
                    <Icon>
                      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                      <path d="M12 9v4M12 17h.01" />
                    </Icon>
                    Please don&apos;t cancel your old service first
                  </span>
                  <p>
                    The <Ext href={fcc.porting}>FCC&apos;s advice</Ext> is simple: start service with your new provider before you end service with your old
                    one.
                  </p>
                  <p>
                    Cancel too early and you can lose the number. It&apos;s one of the most painful mistakes a business can make during a switch, and it&apos;s
                    completely avoidable. Keep the old lines running until your number has moved and every phone has been tested.
                  </p>
                </div>

                {/* 08 */}
                <h2 data-reveal="lines" id="what-voip-needs">
                  <span className="n">08</span>What Does a VoIP Phone Need to Work Well?
                </h2>
                <p className="answer">
                  <strong>Three things.</strong> Get these right and your calls will sound clear and stay connected.
                </p>

                <div className="needs">
                  <div className="need">
                    <span className="k">01</span>
                    <h3>A steady internet connection</h3>
                    <p>
                      VoIP doesn&apos;t need a crazy-fast connection, but it does need a steady one. When calls sound choppy, the phones usually aren&apos;t the
                      problem. It&apos;s the connection, or a network that&apos;s overloaded with everything else going on.
                    </p>
                  </div>
                  <div className="need">
                    <span className="k">02</span>
                    <h3>A network that puts voice first</h3>
                    <p>
                      Your router can be set to give phone calls priority over big downloads and video streaming. That setting is called QoS (quality of
                      service). Ask whoever looks after your network to check it. It makes a real difference.
                    </p>
                  </div>
                  <div className="need">
                    <span className="k">03</span>
                    <h3>A plan for power outages</h3>
                    <p>
                      This one gets skipped a lot. The <Ext href={fcc.voip}>FCC warns</Ext> that &ldquo;some VoIP services don&apos;t work during power
                      outages.&rdquo; A battery backup (UPS) on your router and network switch keeps desk phones going through a short outage. For longer ones,
                      calls can forward to cell phones.
                    </p>
                  </div>
                </div>

                <p>
                  Because the service runs in the cloud and not in your building, your number stays online even if the office loses power, so calls can forward
                  to cell phones until the lights come back.
                </p>

                {/* 09 */}
                <h2 data-reveal="lines" id="voip-911">
                  <span className="n">09</span>VoIP Phones and 911: Please Don&apos;t Skip This
                </h2>
                <p>Nobody enjoys reading about laws. But this one is about your team&apos;s safety, so it&apos;s worth two minutes.</p>
                <p className="answer">Two federal laws cover 911 on business phone systems, and they can apply to VoIP phones too.</p>

                <div className="laws">
                  <div className="law">
                    <span className="k">Systems installed after Feb 16, 2020</span>
                    <h3>Kari&apos;s Law</h3>
                    <p>
                      Multi-line phone systems installed after February 16, 2020 must let people dial 911 directly, with no &ldquo;9&rdquo; or other prefix.
                      Where the system can be set up to do so, it must also notify someone, on site or elsewhere, when a 911 call is made. Older systems may not
                      be covered by the federal law, though upgrades or state rules can change that. (<Ext href={fcc.mlts}>FCC</Ext>)
                    </p>
                  </div>
                  <div className="law">
                    <span className="k">Since Jan 6, 2021 and 2022</span>
                    <h3>RAY BAUM&apos;S Act</h3>
                    <p>
                      A 911 call should carry a &ldquo;dispatchable location&rdquo;: the street address plus details like the floor or room. Fixed phones have
                      had to send it automatically since January 6, 2021. Phones that move, like softphone apps, have had to since January 6, 2022 where
                      it&apos;s technically feasible; otherwise a manually entered or best-available location can be used. (<Ext href={fcc.location}>FCC</Ext>)
                    </p>
                  </div>
                </div>

                <div className="asks">
                  <b>Before you sign up with any VoIP provider, ask them three questions:</b>
                  <ul>
                    <li>
                      <span className="q">1</span>Can my team dial 911 without a prefix?
                    </li>
                    <li>
                      <span className="q">2</span>Who gets alerted when someone dials 911?
                    </li>
                    <li>
                      <span className="q">3</span>How do you keep each phone&apos;s location correct when people work from home?
                    </li>
                  </ul>
                </div>

                <p>
                  Get the answers in writing, so you know which parts your provider handles and which parts are up to you. This is a general overview, not legal
                  advice. What applies to you depends on your system and how it&apos;s set up.
                </p>

                {/* 10 */}
                <h2 data-reveal="lines" id="ready-for-voip">
                  <span className="n">10</span>Is Your Business Ready for VoIP Phones?
                </h2>
                <p className="answer">A few signs it might be time:</p>

                <ul className="signs">
                  {[
                    "Calls go to voicemail whenever the front desk is busy.",
                    "Your phone system is old, and getting it fixed keeps getting harder.",
                    "Your team uses personal cell phones for business calls.",
                    "Some of your people work from home, out in the field or at a second location.",
                    "You're paying for phone lines, but nobody's quite sure which ones are still used.",
                    "Your phone company has sent you a notice about retiring copper lines.",
                  ].map((s) => (
                    <li key={s} className="sign">
                      <CheckCircle />
                      {s}
                    </li>
                  ))}
                </ul>

                <p>
                  That last one is a big deal right now. In California, for example, the CPUC keeps a page on{" "}
                  <Ext href={cpuc}>AT&amp;T&apos;s federal applications to stop traditional landline service</Ext> in parts of 360 wire centers, affecting about
                  15,000 business customers, on or after June 1, 2027. We explain what it means for businesses in{" "}
                  <Link href="/blog/copper-line-retirement">Copper Line Retirement: Protect Your Business Before the Deadline</Link>. If you&apos;ve got alarms,
                  elevators or fax machines still on copper, our <Link href="/pots-line-replacement">copper line replacement</Link> page covers those too.
                </p>

                {/* 11 */}
                <h2 data-reveal="lines" id="switch-to-voip">
                  <span className="n">11</span>How to Switch to VoIP Phones Without Missing a Call
                </h2>
                <p className="answer">Switching sounds stressful. It doesn&apos;t have to be. Do it in the right order and your customers won&apos;t even notice.</p>

                <ol className="steps">
                  {[
                    ["Look at what you have.", "Every line, number, phone, fax and alarm line, and what's actually bugging you about it."],
                    ["Match phones to people.", "Desk phones for the busy seats, apps for people on the move, adapters for the odd devices."],
                    ["Plan where calls go.", "Who rings first? What do callers hear? Where do calls go at night?"],
                    ["Move your numbers.", "Your new provider sends the porting request to your old carrier."],
                    [
                      "Test everything.",
                      "Every phone, every greeting and voicemail. Confirm your 911 setup and locations with your provider, and don't place a live 911 test call without arranging it with your local 911 center first.",
                    ],
                    ["Show your team the basics.", "Ten minutes on transfers, voicemail and the app saves a lot of “how do I...?” later."],
                    ["Cancel the old service last.", "Only after your numbers have moved and everything works."],
                  ].map(([title, body]) => (
                    <li key={title} className="step">
                      <div>
                        <b>{title}</b>
                        <p>{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <figure data-reveal="fade">
                  <Image
                    src="/images/blog/voip-phone-desk-phone-poe-one-cable.webp"
                    alt="Yealink IP desk phone connected to a PoE network switch by a single cable"
                    width={1600}
                    height={900}
                    unoptimized
                  />
                  <figcaption>One network cable per desk. With PoE, the same cable that carries calls also powers the IP phone.</figcaption>
                </figure>

                <p>
                  Running a bigger operation? You may also want to look at <Link href="/hosted-voip-pbx">hosted PBX</Link>, or{" "}
                  <Link href="/sip-trunking">SIP trunking</Link> if you&apos;d like to connect VoIP to a phone system you already own.
                </p>

                {/* 12 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">12</span>How Atlantis Utility Can Help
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
                    We don&apos;t start with a sales pitch. We start by asking what&apos;s working and what isn&apos;t. Then we help you choose the VoIP phones and
                    features that fit how your team actually works, not a one-size-fits-all bundle.
                  </p>
                  <p>
                    When it&apos;s time to switch, we review everything with you before anything changes on your current service, and we help coordinate your
                    number porting so customers can keep reaching you the whole way through.
                  </p>
                  <p>
                    Curious what other businesses say about us? Read our <Link href="/reviews">customer reviews</Link>, or see the{" "}
                    <Link href="/industries">industries we serve</Link> and our <Link href="/business-voip">Business VoIP</Link> service.
                  </p>
                  <p>
                    Ready to talk it through? <Link href="/contact-us">Request a free consultation</Link> or give us a call at{" "}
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
                  <span className="n">13</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />
              </article>
            </div>
          </div>
        </section>

        {/* Related + sources */}
        <BlogServices slug={slug} />
        <section className="rel-sec" aria-labelledby="avp-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="avp-rel">More guides for your phones</h2>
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
                  Federal Communications Commission. <em>Voice Over Internet Protocol (VoIP)</em>. <Ext href={fcc.voip}>fcc.gov</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Porting: Keeping Your Phone Number When You Change Providers</em>.{" "}
                  <Ext href={fcc.porting}>fcc.gov</Ext>
                </li>
                <li>
                  Gallup. <em>Indicator: Hybrid Work</em>. <Ext href={gallup}>gallup.com</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Call Authentication (STIR/SHAKEN)</em>. <Ext href={fcc.stir}>fcc.gov</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Multi-line Telephone Systems: Kari&apos;s Law and RAY BAUM&apos;S Act 911 Requirements</em>.{" "}
                  <Ext href={fcc.mlts}>fcc.gov</Ext>
                </li>
                <li>
                  Federal Communications Commission. <em>Dispatchable Location for 911 Calls</em>. <Ext href={fcc.location}>fcc.gov</Ext>
                </li>
                <li>
                  California Public Utilities Commission. <em>Federal Applications to Discontinue Landline Voice Service</em>.{" "}
                  <Ext href={cpuc}>cpuc.ca.gov</Ext>
                </li>
              </ol>
              <p className="disc">
                Published December 7, 2026. Rules, dates and figures change, so check the linked sources for the latest. Nothing here is legal advice. Spotted
                an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="avp-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="avp-final">
                  Ready to talk it through? <b>Let&apos;s keep your business reachable.</b>
                </h2>
                <p>Tell us what&apos;s working and what isn&apos;t. We&apos;ll help you pick the VoIP phones and features that fit how your team actually works.</p>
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
