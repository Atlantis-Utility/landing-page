import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogServices } from "@/components/sections/BlogServices";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { Faq, PhoneCheck, Toc } from "./interactive";
import "./sip-phone.css";

// "How a SIP Phone Simplifies Your Office Calls". A long-form guide with its
// own layout (hero, contents, tables, "Will My Phones Work?" checker, printable
// Switch-Day Phone Inventory, FAQ), so it has its own page rather than the
// plain PostPage. Its card on /blog and in the sitemap still comes from
// src/content/posts.ts. Styles: sip-phone.css, all scoped to .avp.

const slug = "sip-phone";
export const metadata = postMetadata(slug);

// Publish date, shown on the page and in the structured data.
const published = "2026-12-24";
const publishedLabel = "December 24, 2026";
const heroImage = "/images/blog/sip-phone-office-desk.jpg";

const tel = `tel:${business.phone.tel}`;
const inventoryPdf = "/images/blog/sip-phone-switch-day-phone-inventory.pdf";

const src = {
  grp2612: "https://www.grandstream.com/products/ip-voice-telephony/carrier-grade-ip-phones/grp-series-professional-ip-phones/product/grp2612-p-w-g",
  grpGuide: "https://documentation.grandstream.com/knowledge-base/grp261x-grp262x-grp263x-series-user-guide/",
  gdmsFaq: "https://documentation.grandstream.com/knowledge-base/gdms-uc-faq/",
  yealinkEos: "https://www.yealink.com/en/product-detail/microsoft-skype-t41s",
  ht801: "https://www.grandstream.com/products/gateways-and-atas/analog-telephone-adaptors/product/ht801v2",
  w70b: "https://www.yealink.com/en/product-detail/dect-phone-w70b",
  cisa: "https://www.cisa.gov/resources-tools/resources/secure-design-alert-how-manufacturers-can-protect-customers-eliminating-default-passwords",
  nist: "https://csrc.nist.gov/pubs/sp/800/58/final",
  fccMlts: "https://www.fcc.gov/mlts-911-requirements",
  cfr916: "https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-9/subpart-F/section-9.16",
  fccVoip911: "https://www.fcc.gov/consumers/guides/voip-and-911-service",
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

function Figure({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  return (
    <figure data-reveal="fade">
      <Image src={src} alt={alt} width={1600} height={900} unoptimized />
      <figcaption>{children}</figcaption>
    </figure>
  );
}

function Tick({ items }: { items: ReactNode[] }) {
  return (
    <ul className="tick">
      {items.map((t, i) => (
        <li key={i}>
          <CheckCircle />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

// A numbered step: a bold title, then one or more short paragraphs.
function Steps({ items }: { items: { title: string; body: string[] }[] }) {
  return (
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title} className="step">
          <div>
            <b>{s.title}</b>
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}

const toc = [
  { id: "what-is", label: "What is a SIP phone?" },
  { id: "how-it-works", label: "How it works" },
  { id: "terms", label: "The terms people mix up" },
  { id: "simpler", label: "What it makes simpler" },
  { id: "will-they-work", label: "Will your phones work?" },
  { id: "identify", label: "Identify your phones" },
  { id: "choose", label: "Choosing by person" },
  { id: "before-you-buy", label: "Before you buy" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "security", label: "Keeping phones secure" },
  { id: "emergency-911", label: "911 on SIP phones" },
  { id: "how-we-set-up", label: "How Atlantis sets up phones" },
  { id: "faq", label: "FAQ" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
];

const kinds: { term: string; means: string }[] = [
  { term: "IP phone", means: "Any phone that connects to a data network instead of a phone line" },
  {
    term: "VoIP phone",
    means:
      "A phone or app that carries voice over a data network. VoIP stands for Voice over Internet Protocol, and the network can be the internet or your own office network",
  },
  { term: "SIP phone", means: "A VoIP phone or app that uses SIP to sign in and set up calls. The desk phones Atlantis sells are SIP phones" },
  { term: "Analog phone", means: "A traditional phone that sends a simple electrical signal down a phone line. It can join a SIP system through an adapter" },
  {
    term: "Digital system phone",
    means: "A phone made for one maker's older office system. It speaks that system's own language, not SIP, so it usually can't join a SIP system directly",
  },
];

const terms: { term: string; means: string; matters: string }[] = [
  { term: "SIP phone", means: "The phone or app someone uses to make calls", matters: "When you choose or reuse phones" },
  {
    term: "SIP account",
    means: "The sign-in on the phone: its extension and password. One phone can hold several. A Grandstream GRP2612 holds up to 4 and a Yealink SIP-T54W up to 16",
    matters: "When one phone needs to answer for more than one line or person",
  },
  {
    term: "Line key",
    means: "A button on the phone. It can be an account, a colleague's extension that lights up when they're busy, or a speed dial",
    matters: "When someone needs to see and transfer calls quickly",
  },
  {
    term: "SIP phone number",
    means: "A regular phone number your callers dial. Your extensions are the short internal numbers behind it",
    matters: "When you move your numbers to a new provider",
  },
  {
    term: "SIP phone system",
    means: "The system your phones sign in to. It can be hosted in the cloud by your provider or sit in your office",
    matters: "Always. It decides your features",
  },
  {
    term: "SIP phone line",
    means: "A loose term. It can mean an account on a phone, a line key, a call path or a SIP trunk, the connection between a phone system and the phone network",
    matters: "Ask which one someone means before you compare quotes",
  },
];

const howItWorks = [
  { title: "It connects to your network.", body: ["Usually with a network cable, sometimes over Wi-Fi."] },
  {
    title: "It signs in to your phone system.",
    body: ["The phone holds an account, like a username and password, and checks in with your phone system.", "This is called registering."],
  },
  { title: "It gets its settings.", body: ["Your name, extension, line keys and ring settings load onto the phone, often automatically."] },
  {
    title: "It makes and takes calls.",
    body: [
      "When you dial, SIP asks the phone system to set up the call.",
      "Once someone answers, your voice travels as audio data over your network and internet.",
      "When you hang up, SIP ends the call.",
    ],
  },
];

const standing: { have: string; work: string; todo: string }[] = [
  {
    have: "A SIP desk phone you own outright",
    work: "Often, if the exact model is supported and its software is current",
    todo: "Send your new provider the full model of each phone",
  },
  {
    have: "A phone rented or supplied by your old provider",
    work: "Sometimes not. It may be locked, rented or still registered to them",
    todo: "Ask the old provider to unlock and release it, or plan to replace it",
  },
  { have: "A phone sold by a phone carrier", work: "Maybe. It may run the carrier's own software", todo: "Have it checked before you count on it" },
  {
    have: "A phone bought used online",
    work: "Maybe. It can still be registered to its previous owner",
    todo: "Check the model is supported and get the release confirmed first",
  },
  { have: "An analog phone or fax machine", work: "Yes, through an analog telephone adapter", todo: "Plan one adapter port per phone or fax" },
  {
    have: "A digital phone from an older office system",
    work: "Usually not. It only talks to its own system",
    todo: "Keep the system on SIP trunks, or replace the phones",
  },
  { have: "A phone past its end of support", work: "It may work, but without security updates", todo: "Replace it, ideally as part of the switch" },
];

const switchDay = [
  "List every phone: make, full model and the MAC address from the label",
  "Mark each phone as owned, rented or supplied by your old provider",
  "Ask your new provider to confirm which models it supports",
  "Ask your old provider, in writing, to unlock and release the phones you own",
  "List fax machines, door phones and anything else plugged into a phone line",
  "Check there's a network port and power, from the switch or an adapter, at every desk",
  "Write down each person's extension and the buttons they use every day",
  "Test one phone of each model on the new system",
  "Confirm the date your numbers move and who to call if something goes wrong",
  "Confirm the 911 address for every location",
  "Keep the old service running until every number rings on the new system",
];

const people: { who: string; need: string; fit: ReactNode }[] = [
  {
    who: "Front desk or reception",
    need: "Plenty of keys to see who is busy and transfer quickly, plus a headset",
    fit: "Grandstream GXP-2160 with 24 keys for colleagues, or Yealink SIP-T54W with up to three EXP50 expansion modules",
  },
  {
    who: "Managers and professionals",
    need: "A clear screen, good audio, a few lines and Bluetooth or USB headsets",
    fit: "Yealink SIP-T54W, which we describe as a mid-level phone for a moderate call load",
  },
  {
    who: "Everyday staff",
    need: "Simple, reliable calling with a few lines",
    fit: "Grandstream GRP2612 family. Pick a P, W or G for Power over Ethernet, and the G if a computer plugs in through the phone",
  },
  {
    who: "Warehouse, shop floor or clinic hallways",
    need: "A phone that moves with them, with coverage where they actually walk",
    fit: (
      <>
        {/* TODO link /blog/wifi-voip-phone when live */}
        Yealink cordless: the W70B base supports up to 10 handsets (<Ext href={src.w70b}>Yealink</Ext>)
      </>
    ),
  },
  { who: "People on the road or at home", need: "The business number without a desk", fit: "The mobile app (every plan) or desktop app (Pro and above)" },
];

const beforeYouBuy: ReactNode[] = [
  <>
    <strong>Compatibility:</strong> does your provider support this exact model and hardware version?
  </>,
  <>
    <strong>Ownership:</strong> are you buying the phone outright, and is it free of any other provider&apos;s setup?
  </>,
  <>
    <strong>Power:</strong> does your network switch supply Power over Ethernet, and does its total power budget cover every phone? If not, each phone
    needs its own power adapter
  </>,
  <>
    <strong>Network ports:</strong> is there a port at every desk? If not, a Wi-Fi model or new cabling may be needed
  </>,
  <>
    <strong>Computer speed:</strong> if computers plug in through the phones, are the phones&apos; ports Gigabit?
  </>,
  <>
    <strong>Line keys:</strong> does the person need to see other people&apos;s lines, or just make and take calls?
  </>,
  <>
    <strong>Headsets:</strong> does the phone support the headset that person will wear all day?
  </>,
  <>
    <strong>Updates:</strong> does the manufacturer still release software and security updates for the model?
  </>,
  <>
    <strong>911:</strong> will each phone send the right location for emergency calls?
  </>,
  <>
    <strong>Setup:</strong> who configures and tests the phones before they reach your desks?
  </>,
];

const trouble: { notice: string; check: string }[] = [
  { notice: "The phone won't turn on", check: "The power adapter, the cable, and whether the network switch supplies Power over Ethernet with enough power left" },
  { notice: 'It says "unregistered" or "no service"', check: "The account details on the phone, the network connection and the provider's settings" },
  { notice: "Calls connect but one side can't hear", check: "Your router or firewall settings for SIP calls (see below)" },
  { notice: "Calls break up or drop", check: "Your internet connection, network traffic or Wi-Fi coverage" },
  { notice: "The old provider's settings keep coming back", check: "Whether the old provider has released the phone from its device management" },
  { notice: "Headset buttons don't answer calls", check: "Whether that phone and headset work together" },
  { notice: "The phone works but a feature doesn't", check: "Your plan, the phone's software and how it was set up" },
];

const setupSteps = [
  { title: "Tell us how your team works.", body: ["Who answers first, who needs to see other lines, and who works away from a desk."] },
  { title: "We check what you have.", body: ["Send us the make and model of your current phones, and we'll tell you which ones can stay."] },
  { title: "We recommend a phone for each person.", body: ["From our Grandstream and Yealink range, on one itemized quote."] },
  { title: "We configure and test before shipping.", body: ["Each phone arrives set up to your specifications, ready to plug in, before your numbers move."] },
  {
    title: "Plug in and go.",
    body: [
      "With phone auto setup, phones load their settings when connected, and we can restart phones remotely if needed.",
      "Your old service stays on until every number rings on the new system.",
    ],
  },
];

const faqs: { q: string; a: string[] }[] = [
  {
    q: "What is a SIP phone?",
    a: [
      "A desk phone, cordless phone, app or adapter that uses SIP, an open standard, to sign in to a phone system and set up calls over your network instead of a copper phone line.",
    ],
  },
  {
    q: "Is a SIP phone the same as a VoIP phone?",
    a: [
      "Not exactly.",
      "VoIP is any voice call over a data network.",
      "SIP is the standard most business VoIP phones use to set up those calls, so most business VoIP phones are SIP phones, but not all.",
    ],
  },
  {
    q: "What is a SIP phone system?",
    a: [
      "The phone system your SIP phones sign in to.",
      "It handles your extensions, phone menu and call routing, and can be hosted in the cloud or kept in your office.",
    ],
  },
  {
    q: "What is a SIP phone line?",
    a: [
      "It's a loose term.",
      "It can mean an account on a phone, a line key, a call path or a SIP trunk, the connection between a phone system and the phone network.",
      "Ask which one a provider means.",
    ],
  },
  {
    q: "What is a SIP phone number?",
    a: ["A regular phone number that rings on SIP phones.", "Callers dial it like any other number, and you can usually move your existing numbers over when you switch."],
  },
  {
    q: "Can I keep my phones if I switch providers?",
    a: [
      "Often, if the new provider supports the exact model, you own the phones, your old provider releases them and they still get updates.",
      "Check all four before you switch.",
    ],
  },
  {
    q: "Does a factory reset unlock a SIP phone?",
    a: [
      "No.",
      "A reset wipes the settings on the phone, but if the old provider still has it registered with the manufacturer's setup service, the phone goes back to that provider.",
      "The provider has to release it.",
    ],
  },
  {
    q: "Can I buy any SIP phone online and use it?",
    a: [
      "Not always.",
      "Check that your provider supports the exact model, and for a used phone, that it has been released by its previous owner before you buy.",
    ],
  },
  {
    q: "Can I use a SIP phone at home?",
    a: ["Yes, if your phone system allows it.", "Plug it into your home network and it signs in like it does at the office.", "Update its 911 address when you move it."],
  },
];

const related = [
  {
    href: "/blog/voip-phone",
    k: "VoIP Phones",
    title: "How a VoIP Phone Keeps Your Business Reachable Anywhere",
    body: "How VoIP phones keep your team on the business number, at the desk or away from it.",
  },
  {
    href: "/blog/pbx-phone-system",
    k: "Phone Systems",
    title: "How a PBX Phone System Works and Which Type Fits Your Business",
    body: "What a PBX does, the four ways to run one, and whether to keep or replace yours.",
  },
  {
    href: "/blog/voip-landline",
    k: "VoIP Landline",
    title: "Should Your Business Switch to a VoIP Landline Before Copper Lines Are Retired?",
    body: "What happens to every line you have now, including fax, alarm and elevator lines.",
  },
  {
    href: "/blog/what-to-expect-when-switching-phone-systems",
    k: "Switching",
    title: "What to Expect When You Switch Business Phone Systems",
    body: "How a switch works, step by step, so nothing gets missed.",
  },
];

export default function SipPhonePost() {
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
          image: { "@type": "ImageObject", url: absoluteUrl(post.image), width: 3200, height: 1800 },
          datePublished: published,
          dateModified: published,
          inLanguage: "en-US",
          articleSection: post.category,
          wordCount: 4913,
          keywords: [
            "sip phone",
            "what is a sip phone",
            "sip phone system",
            "sip phone service",
            "sip ip phone",
            "sip telephone",
            "sip phone line",
            "sip phone number",
            "sip phone vs voip phone",
            "sip phone compatibility",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "Session Initiation Protocol" },
            { "@type": "Thing", name: "VoIP phone" },
            { "@type": "Thing", name: "IP phone" },
            { "@type": "Thing", name: "Zero-touch provisioning" },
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
      <div className="avp" id="sip-phone">
        {/* Hero */}
        <section className="hero" aria-labelledby="sp-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">SIP Phone</span>
                </nav>
                <h1 id="sp-title">
                  How a SIP Phone <b>Simplifies Your Office Calls</b>
                </h1>
                <p className="hero-lede">
                  What a SIP phone is, whether the phones on your desks will move with you to a new provider, and how to choose the right one for each
                  person, with a free phone inventory sheet.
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
                  src={heroImage}
                  alt="A modern IP desk phone with a display screen and keypad next to network equipment"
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
                <p className="lead">If you are switching phone providers and they ask you, &quot;Are your phones SIP?&quot;</p>
                <p>What will you say?</p>
                <p>You probably don&apos;t know, and neither does anyone else in your office.</p>
                <p>The phones came with the old system, or someone bought them online a few years ago.</p>
                <p>Nobody wants to pay for a new set of phones if the ones on the desks will work.</p>
                <p>Nobody wants to find out on switch day that they won&apos;t, either.</p>
                <p>
                  <strong>
                    A SIP phone is a desk phone, cordless phone or app that uses SIP, the open standard most business phone systems use to sign phones in
                    and set up calls.
                  </strong>
                </p>
                <p>Because SIP is shared, a SIP phone you own can often move to a new provider.</p>
                <p>Often, not always: the new provider has to support that exact model, and the old provider has to let it go.</p>
                <p>
                  This guide explains what a SIP phone is in plain terms, how to tell whether your current phones will make the move, what to do before
                  switch day, and how to choose the right phone for each person in your office.
                </p>

                <div data-reveal="fade" className="quick" role="note">
                  <span className="tag">The short version</span>
                  <p>A SIP phone signs in to a phone system over your network.</p>
                  <p>SIP sets up the call, and your voice travels separately as audio data.</p>
                  <p>
                    Many SIP phones can stay when you switch providers, but check four things first: the exact model is supported, you own it, the old
                    provider has released it, and it still gets updates.
                  </p>
                  <p>A factory reset doesn&apos;t release a phone from its old provider.</p>
                  <p>Ask the provider to release it before you switch.</p>
                  <p>Analog phones can join a SIP system through an adapter.</p>
                  <p>Digital phones from older office systems usually can&apos;t.</p>
                  <p>Choose phones by what each person does all day, not by how many people you have.</p>
                </div>

                {/* 01 */}
                <h2 data-reveal="lines" id="what-is">
                  <span className="n">01</span>What Is a SIP Phone?
                </h2>
                <p>SIP stands for Session Initiation Protocol.</p>
                <p>It is the set of rules a phone uses to sign in to a phone system, ring another phone, connect the call and hang up.</p>
                <p>Think of it as the language business phones and phone systems agree to speak.</p>
                <p>SIP handles the setting up.</p>
                <p>Once a call connects, your voice travels as a separate stream of audio data.</p>
                <p>You usually won&apos;t notice it, but it explains one of the strangest phone problems, which we cover further down.</p>
                <p>
                  At Atlantis Utility, we define a SIP phone as any business phone, app or adapter that signs in to a phone system using SIP and makes calls
                  over your network instead of a copper phone line.
                </p>
                <p>A SIP phone can take a few forms:</p>
                <ul className="ul">
                  <li>
                    <strong>Desk phones.</strong> The familiar phone on a desk, with a handset, a screen and line keys. These are sometimes called hard
                    phones.
                  </li>
                  <li>
                    <strong>Cordless phones.</strong> A base station on your network with handsets that move around the building, often called DECT
                    phones.
                  </li>
                  <li>
                    {/* TODO link /blog/soft-phone-systems when live */}
                    <strong>Apps.</strong> A phone app on a cell phone or computer that signs in like a desk phone, often called a softphone.
                  </li>
                  <li>
                    <strong>Analog phones on an adapter.</strong> A regular phone or fax machine plugged into a small adapter. The adapter is the SIP
                    device. The phone itself stays analog.
                  </li>
                </ul>

                <Figure src="/images/blog/sip-phone-one-standard.webp" alt="A hand lifting the handset of an IP desk phone with a display screen">
                  SIP is a shared standard, but phones are not all the same.
                  <br />
                  Check the exact model before you count on it.
                </Figure>

                <h3>SIP phone, VoIP phone and IP phone: what&apos;s the difference?</h3>
                <p>People use these terms as if they mean the same thing.</p>
                <p>They overlap, but they aren&apos;t identical:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Term</th>
                        <th scope="col">What it means</th>
                      </tr>
                    </thead>
                    <tbody>
                      {kinds.map((r) => (
                        <tr key={r.term}>
                          <th scope="row">{r.term}</th>
                          <td data-l="What it means">{r.means}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>So a SIP phone is a type of VoIP phone, but not every VoIP phone is built on open SIP.</p>
                <p>Some are made for one platform, and some run software a provider has locked down.</p>
                <p>That difference doesn&apos;t matter on a normal day.</p>
                <p>It matters the day you switch.</p>
                <p>
                  For how VoIP phones keep your team reachable wherever they work, see{" "}
                  <Link href="/blog/voip-phone">how a VoIP phone keeps your business reachable anywhere</Link>.
                </p>

                {/* 02 */}
                <h2 data-reveal="lines" id="how-it-works">
                  <span className="n">02</span>How a SIP Phone Works
                </h2>
                <p>You don&apos;t need the technical side to use one, but the basics help when you set up or troubleshoot:</p>
                <Steps items={howItWorks} />
                <p>Your team doesn&apos;t see any of this.</p>
                <p>They pick up the handset, dial, put callers on hold and transfer calls the way they always have.</p>
                <p>
                  If a SIP phone shows &quot;no service&quot; or &quot;registration failed&quot;, the usual causes are the network cable, the internet
                  connection or the account details on the phone.
                </p>

                {/* 03 */}
                <h2 data-reveal="lines" id="terms">
                  <span className="n">03</span>The SIP Terms People Mix Up
                </h2>
                <p>Six phrases come up whenever you shop for business phones, and they get used loosely.</p>
                <p>Here is what each one means:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">The term</th>
                        <th scope="col">What it means</th>
                        <th scope="col">When it matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      {terms.map((r) => (
                        <tr key={r.term}>
                          <th scope="row">{r.term}</th>
                          <td data-l="What it means">{r.means}</td>
                          <td data-l="When it matters">{r.matters}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>One point catches a lot of buyers.</p>
                <p>A phone with six line keys doesn&apos;t give you six phone numbers or six calls at once.</p>
                <p>
                  Numbers, accounts, buttons and how many calls you can take at the same time are separate things, set by your plan and your phone system.
                </p>
                <p>
                  Our guide to <Link href="/blog/multi-line-phone-system">multi line phone systems</Link> explains how calls at the same time really work.
                </p>
                <p>
                  If you have a phone system in your office that still works, <Link href="/sip-trunking">SIP trunking</Link> replaces the copper or PRI
                  lines feeding it while the system stays.
                </p>
                <p>
                  If you&apos;d rather not keep a system in the closet, a <Link href="/hosted-voip-pbx">hosted phone system</Link> runs it in the cloud, and
                  your SIP phones sign in to it directly.
                </p>
                <p>
                  Our guide to <Link href="/blog/pbx-phone-system">PBX phone systems</Link> helps you decide between the two.
                </p>

                {/* 04 */}
                <h2 data-reveal="lines" id="simpler">
                  <span className="n">04</span>What a SIP Phone Makes Simpler
                </h2>
                <p>The benefit isn&apos;t the protocol.</p>
                <p>It is what changes in the office once your phones run on it:</p>
                <ul className="ul">
                  <li>
                    <strong>One cable to each desk.</strong> Many SIP phones take power and network over one cable, called Power over Ethernet (PoE),
                    when your network switch supplies it. The computer can plug into the phone.
                  </li>
                  <li>
                    <strong>Phones that set themselves up.</strong> With auto setup, a phone loads its settings when it is plugged in. Every Atlantis plan
                    includes phone auto setup and remote phone restart, so most fixes don&apos;t need a visit to every desk.
                  </li>
                  <li>
                    <strong>Moving desks without rewiring.</strong> Plug the phone into a network port at the new desk and the extension comes with it.
                  </li>
                  <li>
                    <strong>Seeing who is busy.</strong> Line keys can light up when a colleague is on a call, so the front desk knows before it transfers.
                    This is called busy lamp field, included on Atlantis Pro, Premium and Enterprise plans.
                  </li>
                  <li>
                    <strong>The same number on more than one device.</strong> A desk phone, the mobile app and the desktop app can all ring for the same
                    person, so a manager away from the desk doesn&apos;t need to give out a personal cell number. The mobile app is on every Atlantis plan. The
                    desktop app is on Pro and above.
                  </li>
                </ul>
                <p>
                  Our guide to <Link href="/blog/multi-line-phone-systems-small-business">multi line phone systems for small business</Link> shows how these
                  features work together when several calls come in at once.
                </p>

                {/* 05 */}
                <h2 data-reveal="lines" id="will-they-work">
                  <span className="n">05</span>Will the Phones You Already Have Work?
                </h2>
                <p>This is the question that saves the most money, and one that&apos;s easy to skip.</p>
                <p>Moving a SIP desk phone to a new system usually means changing its server, extension and password.</p>
                <p>Whether it can actually make the move comes down to four checks.</p>

                <Figure src="/images/blog/sip-phone-check-before-you-switch.webp" alt="A hand dialing on an IP desk phone on a wooden office desk">
                  Four checks decide whether a phone moves with you.
                  <br />
                  Do them before switch day, not on it.
                </Figure>

                <h3>1. Does your new provider support that exact model?</h3>
                <p>Two phones with the same name on the front can be different inside.</p>
                <p>Take the Grandstream GRP2612.</p>
                <p>The standard GRP2612 has no Power over Ethernet.</p>
                <p>
                  The GRP2612P and GRP2612W do, the GRP2612W adds Wi-Fi, and only the GRP2612G has Gigabit network ports (
                  <Ext href={src.grp2612}>Grandstream</Ext>).
                </p>
                <p>Hardware versions matter too.</p>
                <p>
                  Grandstream&apos;s own user guide treats GRP phones whose hardware version starts with 1 as legacy hardware that can&apos;t run its newest
                  firmware line (<Ext href={src.grpGuide}>Grandstream</Ext>).
                </p>
                <p>Two phones with the same model name can be at very different points in their life.</p>
                <p>So when a provider asks what you have, send the full model from the label on the back, letters and all, not just the brand.</p>

                <h3>2. Do you own it, and is it locked?</h3>
                <p>Some businesses bought their phones outright.</p>
                <p>Others rent them, or received them as part of a deal with their old provider.</p>
                <p>Check your agreement before you move, reset or sell any phone.</p>
                <p>Some providers also lock the phones they supply, so the settings are hidden behind a password only they hold.</p>
                <p>Phones sold by a phone carrier can run the carrier&apos;s own version of the phone software.</p>
                <p>Some can go back to the manufacturer&apos;s standard software and some can&apos;t, so don&apos;t count on them until someone has checked.</p>
                <p>
                  Two signs a phone may be locked: the old provider&apos;s logo appears when it starts up, or its settings page asks for a password nobody in
                  your office has.
                </p>
                <p>Keep the invoices for phones you bought.</p>
                <p>If you ever need the manufacturer&apos;s help, you may be asked to show you own them.</p>

                <h3>3. Has your old provider released it?</h3>
                <p>This is the one that catches businesses on switch day.</p>
                <p>Grandstream and Yealink both run services that let a provider set up phones before they leave the box.</p>
                <p>The provider registers each phone&apos;s MAC address, a unique ID printed on its label.</p>
                <p>When the phone starts, it checks in and gets sent to that provider&apos;s settings.</p>
                <p>Grandstream&apos;s device management system lets a phone belong to only one account at a time.</p>
                <p>
                  It has to be removed from the current account before another one can add it, and after a factory reset the phone simply fetches its
                  settings from that system again (<Ext href={src.gdmsFaq}>Grandstream</Ext>).
                </p>
                <p>Yealink&apos;s redirection service works on the same idea.</p>
                <p>That is why a factory reset doesn&apos;t free a phone.</p>
                <p>It wipes the working setup, and if the old provider still has the phone registered, the phone goes straight back to them.</p>
                <p>So don&apos;t reset phones to &quot;get them ready&quot;.</p>
                <p>Ask your old provider to release each phone by MAC address, in writing, before you switch.</p>
                <p>If the old provider has closed or won&apos;t help, the manufacturer can usually handle a removal request from the owner.</p>
                <p>
                  Phones bought used or refurbished online can carry the same problem from their previous owner, so ask the seller to confirm the phones
                  have been released before you pay.
                </p>

                <h3>4. Is it still supported, and does it pass a test?</h3>
                <p>Phones have an end of sale date and, later, an end of life.</p>
                <p>
                  Yealink, for example, gives full support including new security fixes for the first year after a phone&apos;s end of sale, then only tries
                  to provide bug fixes for up to five years (<Ext href={src.yealinkEos}>Yealink</Ext>).
                </p>
                <p>Grandstream publishes a minimum support date for each model.</p>
                <p>A phone that no longer gets security updates is a risk on your network, even if it still makes calls.</p>
                <p>Then test before you move everyone.</p>
                <p>
                  Set up one phone of each model on the new system and check incoming and outgoing calls, transfers, voicemail, the line keys your staff
                  use and any headsets.
                </p>
                <p>One afternoon of testing beats a morning of missed calls.</p>

                <h3 id="phone-check-h">Check a phone in under a minute</h3>
                <p>Pick the answers that fit one of your phones.</p>
                <p>Repeat it for each model you have.</p>
                <PhoneCheck />

                <h3>Where your phones probably stand</h3>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">The phone you have</th>
                        <th scope="col">Will it work on a SIP system?</th>
                        <th scope="col">What to do</th>
                      </tr>
                    </thead>
                    <tbody>
                      {standing.map((r) => (
                        <tr key={r.have}>
                          <th scope="row">{r.have}</th>
                          <td data-l="Will it work on a SIP system?">{r.work}</td>
                          <td data-l="What to do">{r.todo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3>Before switch day</h3>
                <Tick items={switchDay} />

                <div data-reveal="fade" className="dl" id="inventory-download">
                  <div>
                    <b>
                      <Icon>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                        <rect x="6" y="14" width="12" height="8" rx="1" />
                      </Icon>
                      Switch-Day Phone Inventory
                    </b>
                    <span>One printable page, letter size, landscape. One row per phone, with the four checks built in. Free, with no email required.</span>
                  </div>
                  <a className="btn btn-grad" href={inventoryPdf} download>
                    <Icon>
                      <path d="M12 15V3" />
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <path d="m7 10 5 5 5-5" />
                    </Icon>
                    Download the free inventory (PDF)
                  </a>
                </div>

                <p>With Atlantis, you don&apos;t always need new phones.</p>
                <p>Send us the make and model of your current phones and we&apos;ll check whether they work with our system before you buy anything.</p>
                <p>
                  If your numbers are moving to us as well, we configure, test and ship your phones before the transfer date, and your current service
                  stays active until every number has moved.
                </p>
                <p>
                  Our <Link href="/number-porting">number porting</Link> page walks through each step.
                </p>
                <p>
                  {/* TODO link /blog/analog-telephone-adapter when live */}
                  For analog phones and fax machines, we use Grandstream adapters: the <Link href="/products/grandstream-ht801-v2">HT801 V2</Link> for one
                  phone, the <Link href="/products/grandstream-ht802-v2">HT802 V2</Link> for two, and larger models for four or eight.
                </p>
                <p>We set each adapter up before it ships and manage it remotely.</p>
                <p>
                  Grandstream&apos;s adapters support T.38, the standard for sending faxes over a data network (<Ext href={src.ht801}>Grandstream</Ext>), but
                  send a real test fax to your most important contacts before you rely on it.
                </p>
                <p>
                  If you are moving off copper lines at the same time, our guide on{" "}
                  <Link href="/blog/voip-landline">whether to switch to a VoIP landline</Link> covers what happens to fax, alarm and elevator lines.
                </p>

                {/* 06 */}
                <h2 data-reveal="lines" id="identify">
                  <span className="n">06</span>How to Identify the Phones You Already Have
                </h2>
                <p>You don&apos;t need to be technical to find out what&apos;s on your desks.</p>
                <p>Three things tell you most of the story:</p>
                <ul className="ul">
                  <li>
                    <strong>The label on the back.</strong> It shows the maker, the full model, often a hardware version, and the MAC address. Write all of
                    it down, including any letters after the model number.
                  </li>
                  <li>
                    <strong>The ports.</strong> A phone with network ports, often marked LAN or Internet and PC, is an IP phone. A phone that plugs into a
                    small telephone jack is either analog or a digital system phone, and only the label or your old system tells you which.
                  </li>
                  <li>
                    <strong>The startup screen.</strong> A provider&apos;s logo when the phone starts is a hint that the phone was supplied or set up by
                    that provider.
                  </li>
                </ul>

                <Figure
                  src="/images/blog/sip-phone-label-guide.webp"
                  alt="Diagram of the back of a desk phone showing the network ports and a label with the model, hardware version and MAC address"
                >
                  An example label.
                  <br />
                  The model, hardware version and MAC address are usually printed on the back of the phone.
                </Figure>

                <p>Can&apos;t tell?</p>
                <p>Take a photo of the front of the phone and the label on the back and send both to your provider.</p>
                <p>That usually settles it in one reply.</p>

                {/* 07 */}
                <h2 data-reveal="lines" id="choose">
                  <span className="n">07</span>How to Choose the Right SIP Phone for Each Person
                </h2>
                <p>The most common mistake is buying the same phone for everyone.</p>
                <p>Someone who answers and transfers calls all day needs something very different from a manager who is rarely at a desk.</p>
                <p>Match the phone to the job:</p>

                <Figure
                  src="/images/blog/sip-phone-for-each-person.webp"
                  alt="Grandstream GXP-2160, Yealink SIP-T54W, Grandstream GRP2612 and Yealink W73P cordless phones matched to front desk, managers, everyday staff and warehouse roles"
                >
                  Match the phone to the job.
                  <br />
                  Every model shown is in our range.
                </Figure>

                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Who uses it</th>
                        <th scope="col">What they need</th>
                        <th scope="col">Phones that fit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {people.map((r) => (
                        <tr key={r.who}>
                          <th scope="row">{r.who}</th>
                          <td data-l="What they need">{r.need}</td>
                          <td data-l="Phones that fit">{r.fit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>Two details people miss.</p>
                <p>
                  If a computer plugs into the network through the phone, the phone&apos;s port sets the computer&apos;s speed, so a phone with Gigabit ports
                  keeps the computer fast.
                </p>
                <p>
                  And anyone who wants to answer calls from a wireless headset needs a phone that supports it, through Bluetooth, USB or an electronic hook
                  switch adapter.
                </p>
                <p>
                  See every model on our <Link href="/products">products page</Link>, including the{" "}
                  <Link href="/products/yealink-t54w">Yealink SIP-T54W</Link> and <Link href="/products/grandstream-grp2612">Grandstream GRP2612</Link>.
                </p>

                {/* 08 */}
                <h2 data-reveal="lines" id="before-you-buy">
                  <span className="n">08</span>What to Check Before You Buy SIP Phones
                </h2>
                <Tick items={beforeYouBuy} />
                <p>The phone is only one part of the decision.</p>
                <p>What your phone system supports, what your network can carry and what each person does all day matter just as much.</p>
                <p>Many offices can use the network they already have.</p>
                <p>
                  When yours needs new runs, our <Link href="/network-cabling">network cabling service</Link> plans them around the phones and devices that
                  will use them.
                </p>

                {/* 09 */}
                <h2 data-reveal="lines" id="troubleshooting">
                  <span className="n">09</span>Why a SIP Phone Can Be Connected but Not Working Right
                </h2>
                <p>Most problems with SIP phones show up in the first week, and most of them aren&apos;t the phone&apos;s fault.</p>
                <p>Here is where to look:</p>
                <div data-reveal="fade" className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">What you notice</th>
                        <th scope="col">What to check first</th>
                      </tr>
                    </thead>
                    <tbody>
                      {trouble.map((r) => (
                        <tr key={r.notice}>
                          <th scope="row">{r.notice}</th>
                          <td data-l="What to check first">{r.check}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>The one-way audio problem is where the split between SIP and your voice shows up.</p>
                <p>SIP can set up the call perfectly while the audio gets lost on the way through your router.</p>
                <p>
                  Many routers have a setting for SIP calls, often called SIP ALG, that rewrites call information and can cause one-way audio or dropped
                  calls.
                </p>
                <p>Don&apos;t start switching settings off on your own, though.</p>
                <p>Some firewall makers recommend keeping their SIP handling on, so the right fix depends on your equipment.</p>
                <p>Have whoever manages your network check it with your provider before anyone replaces a phone.</p>

                {/* 10 */}
                <h2 data-reveal="lines" id="security">
                  <span className="n">10</span>Keeping SIP Phones Secure
                </h2>
                <p>A SIP phone is a small computer on your network, so treat it like one.</p>
                <p>
                  The Cybersecurity and Infrastructure Security Agency has urged manufacturers to get rid of default passwords because attackers exploit
                  them (<Ext href={src.cisa}>CISA</Ext>).
                </p>
                <p>
                  The National Institute of Standards and Technology recommends keeping voice and data on logically separate networks where you can (
                  <Ext href={src.nist}>NIST</Ext>).
                </p>
                <p>In practice, for a small office:</p>
                <ul className="ul">
                  <li>Never leave a phone&apos;s admin password at its factory default</li>
                  <li>Keep phone software up to date, and retire models that no longer get security updates</li>
                  <li>Ask your provider to keep phones on their own part of your network where possible</li>
                  <li>Don&apos;t put phone settings pages on the open internet</li>
                  <li>Factory reset phones before you sell, donate or recycle them, once the provider has released them</li>
                </ul>
                <p>When Atlantis supplies a phone, we configure it to your specifications and test it before it ships, so it is ready when you plug it in.</p>

                {/* 11 */}
                <h2 data-reveal="lines" id="emergency-911">
                  <span className="n">11</span>911 on SIP Phones
                </h2>
                {/* TODO link /blog/voip-911 when live */}
                <p>Phones on a business system need to be able to reach 911 and send a location responders can use.</p>
                <p>
                  Under Kari&apos;s Law, anyone in your office must be able to dial 911 directly, without a prefix like 9, and where your system can do it,
                  a central point, such as the front desk or security, must be notified when a 911 call is made.
                </p>
                <p>
                  Rules under the RAY BAUM&apos;S Act add a dispatchable location, such as the street address plus the floor or suite, so responders can find
                  the caller (<Ext href={src.fccMlts}>FCC</Ext>).
                </p>
                <p>
                  The rules themselves are in <Ext href={src.cfr916}>47 CFR 9.16</Ext>.
                </p>
                <p>
                  Because a SIP phone can be moved to a new desk or taken home, its location has to be kept up to date (<Ext href={src.fccVoip911}>FCC</Ext>
                  ).
                </p>
                <p>Confirm the 911 address for every phone when you set up, and update it whenever a phone moves to a new building or home office.</p>
                <p>Buying a SIP phone doesn&apos;t make your setup meet these rules by itself.</p>
                <p>How the whole system is set up does.</p>

                {/* 12 */}
                <h2 data-reveal="lines" id="how-we-set-up">
                  <span className="n">12</span>How Atlantis Sets Up SIP Phones
                </h2>
                <p>
                  Our roots go back to 1984, when Affordable Telephone Systems started out in business phone systems, and today we set up{" "}
                  <Link href="/business-voip">business VoIP</Link> for teams across California and the rest of the US.
                </p>
                <p>Here is how getting SIP phones works with us:</p>
                <Steps items={setupSteps} />

                <Figure src="/images/blog/sip-phone-configured-tested.webp" alt="Network cables plugged into an office network switch">
                  Phones we supply are configured to your specifications and tested before they ship.
                </Figure>

                <div className="quotes" role="note">
                  <span className="tag">What customers say about us on Google</span>
                  <p>A winery that had us replace its phone systems called the install &quot;extremely time efficient&quot;.</p>
                  <p>
                    One customer called our phones &quot;sophisticated and user-friendly VOIP phones&quot;, and liked that a phone can be taken on vacation
                    and plugged in to answer office calls.
                  </p>
                  <p>Another said we &quot;managed the data/phone cabling portion of our office move.&quot;</p>
                  <Link className="more" href="/reviews">
                    Read more reviews &rarr;
                  </Link>
                </div>

                {/* 13 */}
                <h2 data-reveal="lines" id="faq">
                  <span className="n">13</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />

                {/* 14 */}
                <div data-reveal="fade" className="help">
                  <h2 data-reveal="lines" id="how-atlantis-helps">
                    <span className="n">14</span>Not Sure Whether Your Phones Will Work?
                  </h2>
                  <p>You don&apos;t have to replace every phone in the office just because you&apos;re changing providers.</p>
                  <p>Send us the make and model of the phones on your desks, and tell us how your team handles calls.</p>
                  <p>We&apos;ll tell you which phones can stay, which ones to replace and what fits each person, on one itemized quote.</p>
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
        <section className="rel-sec" aria-labelledby="sp-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 data-reveal="lines" id="sp-rel">More guides for your phone system</h2>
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
                  <Ext href={src.fccMlts}>FCC: Multi-line telephone systems, Kari&apos;s Law and RAY BAUM&apos;S Act 911 requirements</Ext>
                </li>
                <li>
                  <Ext href={src.cfr916}>eCFR: 47 CFR 9.16, 911 obligations for multi-line telephone systems</Ext>
                </li>
                <li>
                  <Ext href={src.fccVoip911}>FCC: VoIP and 911 service</Ext>
                </li>
                <li>
                  <Ext href={src.nist}>NIST SP 800-58: Security Considerations for Voice Over IP Systems</Ext>
                </li>
                <li>
                  <Ext href={src.cisa}>CISA: Secure by Design Alert, eliminating default passwords</Ext>
                </li>
                <li>
                  <Ext href={src.gdmsFaq}>Grandstream: GDMS frequently asked questions (moving devices between accounts)</Ext>
                </li>
                <li>
                  <Ext href={src.grp2612}>Grandstream: GRP2612, GRP2612P, GRP2612W and GRP2612G</Ext>
                </li>
                <li>
                  <Ext href={src.grpGuide}>Grandstream: GRP series user guide (legacy hardware versions)</Ext>
                </li>
                <li>
                  <Ext href={src.ht801}>Grandstream: HT801 V2 analog telephone adapter</Ext>
                </li>
                <li>
                  <Ext href={src.yealinkEos}>Yealink: End-of-Sale announcement and support policy, SIP-T41S</Ext>
                </li>
                <li>
                  <Ext href={src.w70b}>Yealink: W70B DECT base station</Ext>
                </li>
                <li>
                  <Link href="/products">Atlantis Utility: Products</Link>
                </li>
                <li>
                  <Link href="/pricing">Atlantis Utility: Pricing</Link>
                </li>
                <li>
                  <Link href="/number-porting">Atlantis Utility: Number Porting</Link>
                </li>
                <li>
                  <Link href="/sip-trunking">Atlantis Utility: SIP Trunking</Link>
                </li>
                <li>
                  <Link href="/hosted-voip-pbx">Atlantis Utility: Hosted VoIP PBX</Link>
                </li>
                <li>
                  <Link href="/business-voip">Atlantis Utility: Business VoIP</Link>
                </li>
                <li>
                  <Link href="/network-cabling">Atlantis Utility: Network Cabling</Link>
                </li>
                <li>
                  <Link href="/reviews">Atlantis Utility: Reviews</Link>
                </li>
              </ol>
              <p className="disc">
                Published {publishedLabel}. Manufacturer support policies, product details and FCC rules change, so check the linked sources for the
                latest. Whether a phone model works always depends on the provider; we confirm yours before you buy. The phone label shown is an example.
                Review quotes come from our Google reviews. Nothing here is legal advice. Spotted an error? Tell us at{" "}
                <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="sp-final">
          <div className="wrap">
            <div data-reveal="fade" className="final-in">
              <div>
                <h2 data-reveal="lines" id="sp-final">
                  Tell us what&apos;s on your desks. <b>We&apos;ll tell you what can stay.</b>
                </h2>
                <p>
                  Fill in the free phone inventory, then send it to us.
                  <br />
                  We&apos;ll check which phones work with our system and what fits each person, on one itemized quote.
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
