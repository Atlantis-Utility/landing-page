import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { postMetadata } from "@/components/layout/PostPage";
import { getPost, postPath } from "@/content/posts";
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { business, site } from "@/lib/site";
import { CopyButton, Faq, Fixer, NameChecker, Toc, type FixerItem } from "./interactive";
import "./voip-caller.css";

// "What Is a VoIP Caller? What It Means and How to Get Customers to Pick Up".
// A long-form guide with its own layout (hero, contents, tables, caller ID
// name checker, caller ID helper, scripts, printable worksheet, FAQ), so it
// has its own page rather than the plain PostPage. Its card on /blog and in
// the sitemap still comes from src/content/posts.ts. Styles: voip-caller.css,
// all scoped to .avp.

const slug = "voip-caller";
export const metadata = postMetadata(slug);

// Publish date, shown on the page and in the structured data.
const published = "2026-12-21";
const publishedLabel = "December 21, 2026";

const tel = `tel:${business.phone.tel}`;
const worksheetPdf = "/images/blog/voip-caller-business-caller-id-testing-worksheet.pdf";

const src = {
  fccBranding: "https://docs.fcc.gov/public/attachments/FCC-25-76A1.pdf",
  fccSpoofingGuide: "https://www.fcc.gov/consumers/guides/spoofing-and-caller-id",
  ftcSmallBiz: "https://www.ftc.gov/business-guidance/resources/scams-your-small-business-guide-business",
  hiya: "https://blog.hiya.com/eroding-trust-is-crippling-the-voice-channel",
  apple: "https://support.apple.com/111106",
  google: "https://support.google.com/phoneapp/answer/3459196?hl=en",
  ftcReport: "https://reportfraud.ftc.gov/",
  fccComplaints: "https://consumercomplaints.fcc.gov/",
  stir: "https://www.fcc.gov/node/228852",
  freeCallerRegistry: "https://freecallerregistry.com/",
  hiyaRegistration: "https://hiya.com/products/registration",
  callTransparency: "https://calltransparency.com/",
  fedReg: "https://www.federalregister.gov/documents/2025/12/05/2025-22063/advanced-methods-to-target-and-eliminate-robocalls",
  attCallerName: "https://www.att.com/support/article/wireless/KM1002271",
  attActiveArmor: "https://www.att.com/wireless/what-is-activearmor-security/",
  attActiveArmorAdvanced: "https://www.att.com/support/article/wireless/KM1252916",
  tmobileScamShield: "https://www.t-mobile.com/scamshield",
  tmobileRedress: "https://www.t-mobile.com/responsibility/consumer-info/additional-info/call-blocking-redress",
  verizonCallFilter: "https://www.verizon.com/support/call-filter-faqs/",
  twilioCnam: "https://www.twilio.com/docs/api/errors/11009",
  attBranded: "https://newsroom.transunion.com/att-and-transunion-launch-the-industrys-first-in-network-branded-call-display-with-logos/",
  tmobileBcid: "https://transnexus.com/blog/2025/branded-calling-new-business-opportunity/",
  verizonBcid:
    "https://www.accessnewswire.com/newsroom/en/telecommunications/numeracle-expands-branded-calling-reach-as-verizon-goes-live-in-the-bcid-ecosyst-1097700",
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

const CheckCircle = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <path d="m16 9-5.5 5.5L8 12" />
  </Icon>
);

const MobileIcon = () => (
  <Icon>
    <rect x="6" y="2" width="12" height="20" rx="2" ry="2" />
    <path d="M12 18h.01" />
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

// "How to check" line under each of the ten steps.
function HowToCheck({ children }: { children: ReactNode }) {
  return (
    <p className="hc">
      <CheckCircle />
      <span>
        <strong>How to check:</strong> {children}
      </span>
    </p>
  );
}

// A copyable script (the text and the voicemail). The lines show on separate
// rows and are copied as one paragraph.
function Script({ label, icon, lines, id }: { label: string; icon: ReactNode; lines: string[]; id: string }) {
  return (
    <div className="say" role="note">
      <div className="say-top">
        <span className="lbl">
          {icon}
          {label}
        </span>
        <CopyButton text={lines.join(" ")} />
      </div>
      <p id={id}>
        {lines.map((line, i) => (
          <span key={line}>
            {i > 0 && <br />}
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}

const toc = [
  { id: "what-is-a-voip-caller", label: "What is a VoIP caller?" },
  { id: "why-phone-says-voip-caller", label: "Why your phone says it" },
  { id: "is-a-voip-caller-a-scammer", label: "Is it a scammer?" },
  { id: "should-you-answer", label: "Should you answer?" },
  { id: "check-block-or-report", label: "Check, block or report" },
  { id: "business-shows-as-voip-caller", label: "When it's your business" },
  { id: "how-caller-id-works", label: "How caller ID works" },
  { id: "what-customers-see", label: "What customers see" },
  { id: "get-customers-to-pick-up", label: "10 steps to get answered" },
  { id: "fix-your-caller-id", label: "Fix your caller ID" },
  { id: "measure-answer-rate", label: "Measure your answer rate" },
  { id: "testing-worksheet", label: "Free testing worksheet" },
  { id: "faq", label: "FAQ" },
  { id: "how-atlantis-helps", label: "How Atlantis can help" },
];

const labels: { see: string; means: ReactNode; todo: string }[] = [
  { see: '"VoIP Caller"', means: "An internet-based number with no name available to your phone", todo: "If you're not expecting a call, let it go to voicemail" },
  {
    see: '"Wireless Caller"',
    means: (
      <>
        A mobile number with no name available. AT&amp;T says its prepaid lines <Ext href={src.attCallerName}>always show &quot;Wireless Caller&quot;</Ext>
      </>
    ),
    todo: "Same as above",
  },
  { see: "A city and state", means: "Where the number was first assigned, not where the caller is", todo: "Don't treat the location as proof of anything" },
  { see: "Just the number", means: "Your carrier or phone doesn't show names, or couldn't find one", todo: "Normal on many cell phones" },
  {
    see: '"Unknown" or "No Caller ID"',
    means: "The caller hid their number, or the number didn't come through",
    todo: "Be careful with any request for money or details",
  },
  { see: '"Spam Likely" or "Scam Likely"', means: "A call screening service flagged the number", todo: "Don't answer unless you're expecting the call" },
  {
    see: "A name with a checkmark or logo",
    means: "The number or business identity was checked by the network",
    todo: "Helpful, but still never share codes or pay on an unexpected call",
  },
];

const parts: { part: string; does: string; doesnt: string }[] = [
  { part: "Your phone number", does: "Shows which number is calling", doesnt: "Prove who is actually calling" },
  {
    part: "Caller name (CNAM)",
    does: "Links a short name to your number in caller name databases",
    doesnt: "Show on every phone. Many cell phones only show it if the customer has caller name turned on",
  },
  {
    part: "Call authentication (STIR/SHAKEN)",
    does: "Lets the network check that the call really comes from the number shown",
    doesnt: "Prove the caller is honest, or put your name on screen",
  },
  {
    part: "Spam labels (reputation)",
    does: 'Call screening companies score numbers and may label them "Spam Likely"',
    doesnt: "Get it right every time. Honest businesses get flagged too",
  },
  {
    part: "Branded calling",
    does: "Shows a verified business name, and sometimes a logo and reason for the call, on supported phones",
    doesnt: "Work on every carrier, phone or landline yet",
  },
];

const carriers: { has: string; feature: ReactNode; means: string }[] = [
  {
    has: "A T-Mobile phone",
    feature: (
      <>
        <Ext href={src.tmobileScamShield}>Caller ID is free for T-Mobile customers</Ext> with a compatible phone, but it may need to be turned on, for
        example in the T-Life app
      </>
    ),
    means: "Your name can show if it's on file and the customer has caller ID on",
  },
  {
    has: "A Verizon phone",
    feature: (
      <>
        Caller ID is <Ext href={src.verizonCallFilter}>part of Call Filter Plus</Ext>, a paid upgrade. The free Call Filter focuses on spam
      </>
    ),
    means: "Many customers may see only your number",
  },
  {
    has: "An AT&T phone",
    feature: (
      <>
        Caller ID by name is <Ext href={src.attActiveArmorAdvanced}>part of ActiveArmor Advanced</Ext>, a paid upgrade
      </>
    ),
    means: "Many customers may see only your number",
  },
  {
    has: "An Android phone with Google's Phone app",
    feature: (
      <>
        Google&apos;s caller ID <Ext href={src.google}>can show names of businesses with a Google Business Profile</Ext>
      </>
    ),
    means: "A consistent Business Profile may help your name show",
  },
  {
    has: "An iPhone with call screening on",
    feature: (
      <>
        <Ext href={src.apple}>Screen Unknown Callers</Ext> can ask unknown callers who they are, or send them to voicemail
      </>
    ),
    means: "Your call may not ring until you answer the screening question",
  },
  { has: "An office landline or desk phone", feature: "Caller name is usually on by default", means: "Your name will often show if it's on file" },
];

const names: { biz: string; cid: string; why: string }[] = [
  { biz: "Harbor View Property Management", cid: "HARBOR VIEW PM", why: "Keeps the part customers recognize" },
  { biz: "Oak Street Law Group, LLP", cid: "OAK STREET LAW", why: "Drops the legal ending" },
  { biz: "Westside Pediatrics", cid: "WESTSIDE PEDS", why: "A short form parents already use" },
  { biz: "Main St. Auto Repair", cid: "MAIN ST AUTO", why: "Still clear without the period" },
  { biz: "Sunrise Family Dental", cid: "SUNRISE DENTAL", why: "Fits, and says what you do" },
];

const reportingGuide = <Link href="/blog/report-voip-calls">reporting guide</Link>;

// The seven caller ID problems: shown as the "What's wrong with your caller
// ID?" helper (with JavaScript) and always as the table under it. `check` is
// the helper's wording, `checkRow` the table's.
const problems: (FixerItem & { checkRow: ReactNode })[] = [
  {
    problem: 'Our number shows as "VoIP Caller"',
    icon: (
      <Icon>
        <path d="M16 2v6h6" />
        <path d="m22 2-6 6" />
        <path d={handset} />
      </Icon>
    ),
    check: "Whether a caller name is set on that number, and whether it's had time to update",
    checkRow: "Whether a caller name is set on that number, and whether it's had time to update",
    who: "Your phone provider",
  },
  {
    problem: "It shows the wrong or an old name",
    icon: (
      <Icon>
        <path d="M14 4a1 1 0 0 1 1-1" />
        <path d="M15 10a1 1 0 0 1-1-1" />
        <path d="M21 4a1 1 0 0 0-1-1" />
        <path d="M21 9a1 1 0 0 1-1 1" />
        <path d="m3 7 3 3 3-3" />
        <path d="M6 10V5a2 2 0 0 1 2-2h2" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </Icon>
    ),
    check: (
      <>
        The name on file with your provider.
        <br />
        Some phones also keep an old name until they refresh
      </>
    ),
    checkRow: "The name on file with your provider. Some phones also keep an old name until they refresh",
    who: "Your phone provider",
  },
  {
    problem: 'It shows "Spam Likely"',
    icon: (
      <Icon>
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </Icon>
    ),
    check: (
      <>
        Registration with the screening companies and your calling habits.
        <br />
        See our {reportingGuide}
      </>
    ),
    checkRow: <>Registration with the screening companies and your calling habits. See our {reportingGuide}</>,
    who: "You, with your provider's help",
  },
  {
    problem: "Different phones show different things",
    icon: (
      <Icon>
        <path d="M8 3 4 7l4 4" />
        <path d="M4 7h16" />
        <path d="m16 21 4-4-4-4" />
        <path d="M20 17H4" />
      </Icon>
    ),
    check: (
      <>
        Test each carrier and phone type before changing anything.
        <br />
        This is often normal
      </>
    ),
    checkRow: "Test each carrier and phone type before changing anything. This is often normal",
    who: "You",
  },
  {
    problem: "Customers rarely answer",
    icon: (
      <Icon>
        <path d="m16 2 6 6" />
        <path d="m22 2-6 6" />
        <path d={handset} />
      </Icon>
    ),
    check: "Which number staff call from, whether customers expect the call, call times and voicemails",
    checkRow: "Which number staff call from, whether customers expect the call, call times and voicemails",
    who: "You",
  },
  {
    problem: "Our logo doesn't show",
    icon: (
      <Icon>
        <line x1="2" x2="22" y1="2" y2="22" />
        <path d="M10.41 10.41a2 2 0 1 1-2.83-2.83" />
        <line x1="13.5" x2="6" y1="13.5" y2="21" />
        <line x1="18" x2="21" y1="12" y2="15" />
        <path d="M3.59 3.59A2 2 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59" />
        <path d="M21 15V5a2 2 0 0 0-2-2H9" />
      </Icon>
    ),
    check: "Whether you have branded calling, and whether the customer's carrier and phone support it",
    checkRow: "Whether you have branded calling, and whether the customer's carrier and phone support it",
    who: "Your branded calling provider",
  },
  {
    problem: "Caller ID changed after switching providers",
    icon: (
      <Icon>
        <path d="m18 14 4 4-4 4" />
        <path d="m18 2 4 4-4 4" />
        <path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" />
        <path d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
        <path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
      </Icon>
    ),
    check: "Whether the number transfer finished, and whether the caller name was set up again with the new provider",
    checkRow: "Whether the number transfer finished, and whether the caller name was set up again with the new provider",
    who: "Your new phone provider",
  },
];

const worksheet = [
  "Date and time of the test",
  "Which of your business numbers you called from, and the name you expect to see",
  "The phone's carrier, model and software version",
  "Whether your number is saved in that phone's contacts",
  "Any caller ID or call screening settings that are turned on",
  "Exactly what showed: name, number and any label",
  "Any spam or scam warning",
  "Whether the call rang, was screened or went to voicemail",
  "What you changed to fix a problem, and the result when you tested again",
];

const phoneTypes = ["AT&T mobile", "Verizon mobile", "T-Mobile mobile", "iPhone (any carrier)", "Android with Google's Phone app"];

const textScript = [
  "Hi Maria, it's Dana from Harbor View Property Management.",
  "I'll give you a quick call in about five minutes from (805) 555-0142.",
  "Just wanted you to know who's calling.",
];

const voicemailScript = [
  "Hi Maria, this is Dana from Harbor View Property Management, returning your call.",
  "When you have a moment, please call our office at (805) 555-0142.",
  "Again, that's (805) 555-0142.",
  "Thank you.",
];

// `a` is what the page shows; `ld` is the same answer as plain text for the
// FAQPage structured data.
const faqs: { q: string; a: ReactNode[]; ld: string }[] = [
  {
    q: "Can I call back a VoIP caller?",
    a: ["Yes.", "VoIP numbers can be called back like any other number.", "If the call might be a scam, though, call the company back on a number you already trust instead."],
    ld: "Yes. VoIP numbers can be called back like any other number. If the call might be a scam, though, call the company back on a number you already trust instead.",
  },
  {
    q: 'Why does "VoIP Caller" show up on my iPhone?',
    a: [
      "iPhones show whatever your carrier sends, plus anything from your contacts and call screening settings.",
      "If your carrier has no name for an internet-based number, you may see a generic label or just the number.",
    ],
    ld: "iPhones show whatever your carrier sends, plus anything from your contacts and call screening settings. If your carrier has no name for an internet-based number, you may see a generic label or just the number.",
  },
  {
    q: "Can a VoIP caller be traced?",
    a: [
      "Phone companies and law enforcement can trace calls back through each network, but that isn't something you can do yourself.",
      <>
        Our guide on <Link href="/blog/report-voip-calls">how to report VoIP calls</Link> explains how traceback works.
      </>,
    ],
    ld: "Phone companies and law enforcement can trace calls back through each network, but that isn't something you can do yourself. Our guide on how to report VoIP calls explains how traceback works.",
  },
  {
    q: "Can I block all VoIP calls?",
    a: [
      "Not really, and you wouldn't want to.",
      "Doctors, schools and many businesses call from VoIP numbers.",
      "It's better to use call screening and spam filtering, and block specific numbers that bother you.",
    ],
    ld: "Not really, and you wouldn't want to. Doctors, schools and many businesses call from VoIP numbers. It's better to use call screening and spam filtering, and block specific numbers that bother you.",
  },
  {
    q: "How do I change my business caller ID name?",
    a: [
      "Ask your phone provider to update the caller name on each number.",
      "In the US, it can be up to 15 characters, including spaces, and it can take a few days to update across carriers.",
    ],
    ld: "Ask your phone provider to update the caller name on each number. In the US, it can be up to 15 characters, including spaces, and it can take a few days to update across carriers.",
  },
  {
    q: "Why does my business name show on some phones but not others?",
    a: [
      "Each carrier and phone handles caller names differently.",
      "T-Mobile offers caller ID for free, while Verizon and AT&T include caller names in paid upgrades.",
      "Android phones may use Google's caller ID, and a saved contact shows on any phone.",
    ],
    ld: "Each carrier and phone handles caller names differently. T-Mobile offers caller ID for free, while Verizon and AT&T include caller names in paid upgrades. Android phones may use Google's caller ID, and a saved contact shows on any phone.",
  },
  {
    q: "Does using VoIP make my business look like spam?",
    a: [
      "No.",
      "Most business phone systems today run on VoIP.",
      "What matters is how your numbers are set up and how you call: a clear caller name, consistent numbers, registered numbers and sensible calling habits.",
    ],
    ld: "No. Most business phone systems today run on VoIP. What matters is how your numbers are set up and how you call: a clear caller name, consistent numbers, registered numbers and sensible calling habits.",
  },
];

const related = [
  { href: "/blog/report-voip-calls", k: "Business VoIP", title: "How to Report VoIP Scam Calls That Target Your Business", body: "Where each report goes, what to save first and how to keep your number trusted." },
  { href: "/blog/voip-number", k: "Business VoIP", title: "What Is a VoIP Number? How It Works and Why Businesses Use One", body: "How VoIP numbers work, texting, and keeping your number when you switch." },
  { href: "/blog/real-cost-of-missed-business-calls", k: "Customer Experience", title: "The Real Cost of Missed Business Calls", body: "What unanswered calls cost a small business, and simple ways to fix it." },
  { href: "/blog/voip-services", k: "Business VoIP", title: "How to Pick VoIP Services That Fit Your Business", body: "What's included, what to check and how to compare providers fairly." },
];

export default function VoipCallerPost() {
  const post = getPost(slug)!;
  const path = postPath(post);
  const url = absoluteUrl(path);
  const description = post.metaDescription ?? post.summary;
  const reviewer = `${site.url}/about-us#ceo`;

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
          wordCount: 5047,
          keywords: [
            "what is a voip caller",
            "voip caller meaning",
            "what does voip caller mean",
            "voip caller id",
            "is a voip caller a scammer",
            "should I answer a voip caller",
            "voip caller on iphone",
            "why does my business number show up as voip caller",
            "how to change business caller id name",
            "cnam",
            "branded caller id",
            "how to get customers to answer business calls",
          ],
          author: { "@id": `${site.url}/#organization` },
          publisher: { "@id": `${site.url}/#organization` },
          about: [
            { "@type": "Thing", name: "Caller ID" },
            { "@type": "Thing", name: "Voice over IP" },
            { "@type": "Thing", name: "CNAM" },
            { "@type": "Thing", name: "Branded calling" },
          ],
        },
        {
          ...webPageSchema("WebPage", path, post.title, description),
          breadcrumb: { "@id": `${url}#breadcrumb` },
          reviewedBy: { "@id": reviewer },
          lastReviewed: published,
        },
        {
          "@type": "Person",
          "@id": reviewer,
          name: "Baljinder Singh",
          jobTitle: "CEO",
          description: "Nearly thirty years of technology experience, with a background in developing large systems and solving complex business challenges.",
          url: absoluteUrl("/about-us#leadership"),
          worksFor: { "@id": `${site.url}/#organization` },
        },
        breadcrumbSchema("/blog", { name: post.title, path }),
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.ld } })),
        },
      ]}
    >
      <div className="avp" id="voip-caller">
        {/* Hero */}
        <section className="hero" aria-labelledby="vc-title">
          <div className="wrap">
            <div className="hero-in">
              <div>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <span aria-hidden="true">/</span>
                  <Link href="/blog">Blog &amp; Guides</Link>
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">VoIP Caller</span>
                </nav>
                <h1 id="vc-title">
                  What Is a VoIP Caller? <b>What It Means and How to Get Customers to Pick Up</b>
                </h1>
                <p className="hero-lede">
                  What the label on your screen means, whether to answer, and how to help customers know it&apos;s you when your business calls.
                </p>
                <div className="meta">
                  <span className="cat">{post.category}</span>
                  <span>
                    <time dateTime={published}>{publishedLabel}</time>
                  </span>
                  <span>20 min read</span>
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
                  src="/images/blog/voip-caller-incoming-call.jpg"
                  alt='A hand holding a phone with an incoming call labeled "VoIP Caller"'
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
                <p className="lead">If your phone just rang and the screen said &quot;VoIP Caller,&quot; it doesn&apos;t necessarily mean someone is trying to scam you.</p>
                <p>It could be your doctor&apos;s office, a delivery company, your child&apos;s school or a business returning your call.</p>
                <p>
                  <strong>So, what is a VoIP caller?</strong>
                </p>
                <p>
                  <strong>It&apos;s someone making a phone call over the internet instead of a traditional phone line.</strong>
                </p>
                <p>
                  Some phones and caller ID services show the words &quot;VoIP Caller&quot; for these numbers, usually when they can&apos;t find a business or
                  person&apos;s name to show instead.
                </p>
                <p>Other phones just show the number.</p>
                <p>The label tells you how the call was made.</p>
                <p>It doesn&apos;t tell you who&apos;s calling or whether the call is safe.</p>
                <p>
                  <strong>Should you answer?</strong>
                </p>
                <p>If you don&apos;t recognize the number, it&apos;s fine to let it go to voicemail.</p>
                <p>
                  If the caller says they&apos;re from your bank or another company and asks for money, codes or account details, hang up and call that company
                  back on a number you already trust.
                </p>
                <p>There&apos;s another side to this that matters if you run a business.</p>
                <p>What if your customers see &quot;VoIP Caller&quot; when you call them?</p>
                <p>
                  You might be confirming an appointment or following up on a quote, while the person on the other end thinks you&apos;re just another unwanted
                  call.
                </p>
                <p>Below, we&apos;ll explain why that happens, what different phones actually show, and how to make your business calls easier to recognize.</p>

                <div className="quick" role="note">
                  <span className="tag">The short version</span>
                  <ol className="qsteps">
                    <li>&quot;VoIP Caller&quot; describes the type of number, not the person calling.</li>
                    <li>If you&apos;re not expecting the call, let it go to voicemail and call back on a number you trust.</li>
                    <li>If your business shows up that way, caller ID is made of several separate parts, and each one needs its own fix.</li>
                    <li>Test what your customers see, fix one thing at a time, and measure your answer rate before and after.</li>
                  </ol>
                </div>

                {/* 01 */}
                <h2 id="what-is-a-voip-caller">
                  <span className="n">01</span>What Is a VoIP Caller?
                </h2>
                <p className="answer">
                  <strong>
                    A VoIP caller is a person, business or automated system placing a call with Voice over Internet Protocol, which carries the call over an
                    internet connection.
                  </strong>
                </p>
                <p>That covers a lot of everyday calls.</p>
                <p>A receptionist on a cloud phone system is a VoIP caller.</p>
                <p>So is a contractor calling from a business app on their cell phone, or a sales rep calling from a laptop.</p>
                <p>If you&apos;ve made a FaceTime audio or WhatsApp call, you&apos;ve been a VoIP caller too.</p>
                <p>
                  Most business phone systems now work this way, including <Link href="/hosted-voip-pbx">hosted business phone systems</Link> like the ones
                  Atlantis runs.
                </p>
                <p>
                  Our guide to {/* TODO link /blog/what-is-voip when live */}what VoIP is explains the technology, and our guide to{" "}
                  <Link href="/blog/voip-number">VoIP numbers</Link> covers how these numbers work.
                </p>
                <p>
                  If you&apos;re choosing a system for your office, our guide to <Link href="/blog/pbx-phone-system">PBX phone systems</Link> explains the main
                  options.
                </p>
                <p>Scammers use VoIP as well, because it&apos;s cheap and works from anywhere.</p>
                <p>But so do hospitals, schools, banks and many small businesses.</p>

                {/* 02 */}
                <h2 id="why-phone-says-voip-caller">
                  <span className="n">02</span>Why Does My Phone Say &quot;VoIP Caller&quot;?
                </h2>
                <p className="answer">
                  <strong>Usually because your phone or carrier knows the number is internet-based but couldn&apos;t find a name to show for it.</strong>
                </p>
                <p>Here&apos;s what happens on most US calls.</p>
                <p>The calling number travels with the call.</p>
                <p>The name usually doesn&apos;t.</p>
                <p>Your phone company takes the number and looks for a name in a caller name database, known as CNAM.</p>
                <p>If it finds one, you see a name.</p>
                <p>If it doesn&apos;t, your phone shows a fallback label or just the number.</p>
                <p>Those databases aren&apos;t perfect.</p>
                <p>
                  The FCC itself says they&apos;re <Ext href={src.fccBranding}>not reliably accurate</Ext>, and different carriers check different databases.
                </p>
                <p>On top of that, apps and phone settings can add their own labels.</p>
                <p>That&apos;s why the same call can show a business name on one phone and &quot;VoIP Caller&quot; on another.</p>
                <p>Here&apos;s what the most common labels usually mean:</p>
                <div className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">What you see</th>
                        <th scope="col">What it usually means</th>
                        <th scope="col">What to do</th>
                      </tr>
                    </thead>
                    <tbody>
                      {labels.map((l) => (
                        <tr key={l.see}>
                          <th scope="row">{l.see}</th>
                          <td data-l="What it usually means">{l.means}</td>
                          <td data-l="What to do">{l.todo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 03 */}
                <h2 id="is-a-voip-caller-a-scammer">
                  <span className="n">03</span>Is a VoIP Caller a Scammer?
                </h2>
                <p className="answer">
                  <strong>Not by itself.</strong>
                  <br />
                  <strong>But scammers do use VoIP, and they can fake the number you see.</strong>
                </p>
                <p>Faking caller ID is called spoofing.</p>
                <p>
                  The FCC explains that scammers <Ext href={src.fccSpoofingGuide}>can make a call look like it comes from any number</Ext>, including a local
                  number or one that belongs to a real company.
                </p>
                <p>
                  The FTC&apos;s advice is simple: <Ext href={src.ftcSmallBiz}>don&apos;t trust caller ID</Ext> on its own.
                </p>
                <p>These are the warning signs that matter more than the label:</p>
                <ul className="ul">
                  <li>They want payment by gift card, wire transfer, payment app or crypto.</li>
                  <li>They ask for a login code, password or full card number.</li>
                  <li>They rush you, threaten you, or say something bad will happen today if you don&apos;t act.</li>
                  <li>They say they&apos;re from your bank, the IRS or a utility, and the call came out of the blue.</li>
                </ul>
                <p>
                  If any of that happens, hang up and call the company back on a number you already have, like the one on a real bill or the back of your
                  card.
                </p>
                <p>Even a call with a verified checkmark can be a scam, because the check confirms the number, not the person&apos;s intentions.</p>

                {/* 04 */}
                <h2 id="should-you-answer">
                  <span className="n">04</span>Should You Answer a VoIP Call?
                </h2>
                <p className="answer">
                  <strong>If you&apos;re expecting a call, it&apos;s reasonable to answer.</strong>
                  <br />
                  <strong>If you&apos;re not, let it go to voicemail and decide afterward.</strong>
                </p>
                <p>That&apos;s what most people already do.</p>
                <p>
                  In Hiya&apos;s State of the Call 2026 survey of more than 12,000 consumers in six countries, including the US,{" "}
                  <Ext href={src.hiya}>only 14% said they answer an unidentified call right away</Ext>.
                </p>
                <p>41% said they let it ring and check whether the caller leaves a voicemail.</p>
                <p>Keep in mind that some real callers don&apos;t leave messages, and some scammers do.</p>
                <p>So a voicemail isn&apos;t proof either way.</p>
                <p>If the message asks you to call back, use a number you already trust rather than the one in the message.</p>
                <p>Even when you answer an expected call, check any unusual request before acting on it.</p>
                <p>A real company shouldn&apos;t mind if you hang up and call them back.</p>

                {/* 05 */}
                <h2 id="check-block-or-report">
                  <span className="n">05</span>How to Check, Block or Report a VoIP Number
                </h2>
                <p className="answer">
                  <strong>A free carrier lookup can show whether a number is VoIP, mobile or landline.</strong>
                  <br />
                  <strong>Your phone&apos;s spam settings can block repeat callers.</strong>
                  <br />
                  <strong>Scams should be reported.</strong>
                </p>
                <p>A carrier lookup tool shows which phone company a number belongs to and its line type.</p>
                <p>It won&apos;t tell you who&apos;s actually calling.</p>
                <p>A spoofed call can show a number that belongs to someone else, and many VoIP numbers are resold through smaller providers.</p>
                <p>If a VoIP caller keeps calling you, use a few layers, because many unwanted callers switch numbers often:</p>
                <ul className="ul">
                  <li>
                    <strong>On an iPhone:</strong> go to Settings, then Apps, then Phone, and find <Ext href={src.apple}>Screen Unknown Callers</Ext>.
                    <br />
                    &quot;Ask Reason for Calling&quot; makes callers who aren&apos;t in your contacts say who they are before your phone rings.
                    <br />
                    &quot;Silence&quot; sends them straight to voicemail.
                  </li>
                  <li>
                    <strong>On Android with Google&apos;s Phone app:</strong> open the Phone app&apos;s settings, then <Ext href={src.google}>Caller ID and spam</Ext>,
                    and turn on spam filtering.
                  </li>
                  <li>
                    <strong>Your carrier&apos;s free tools:</strong> <Ext href={src.tmobileScamShield}>T-Mobile</Ext>,{" "}
                    <Ext href={src.verizonCallFilter}>Verizon</Ext> and <Ext href={src.attActiveArmor}>AT&amp;T</Ext> each offer free spam call blocking
                    for their wireless customers, managed through their own apps.
                  </li>
                  <li>
                    <strong>Report scams and robocalls:</strong> scams go to the FTC at <Ext href={src.ftcReport}>ReportFraud.ftc.gov</Ext>, and robocalls or
                    faked numbers go to the FCC at <Ext href={src.fccComplaints}>consumercomplaints.fcc.gov</Ext>.
                  </li>
                </ul>
                <p>
                  If the calls are hitting your business lines, every <Link href="/pricing">Atlantis plan</Link> includes call blocking, and enhanced call blocking
                  on Premium and Enterprise adds more protection.
                </p>
                <p>
                  For what to save and where to report, see our guide on <Link href="/blog/report-voip-calls">how to report VoIP scam calls</Link>.
                </p>

                {/* 06 */}
                <h2 id="business-shows-as-voip-caller">
                  <span className="n">06</span>Why Your Business Might Show Up as &quot;VoIP Caller&quot;
                </h2>
                <p className="answer">
                  <strong>
                    Usually because no caller name is set on your number, the name hasn&apos;t reached the database the other carrier checks, or your
                    customer&apos;s phone doesn&apos;t show names at all.
                  </strong>
                </p>
                <p>Think about it from your customer&apos;s side.</p>
                <p>Their phone rings with a number they don&apos;t know, maybe labeled &quot;VoIP Caller.&quot;</p>
                <p>They&apos;ve had a handful of spam calls this week.</p>
                <p>So they ignore it.</p>
                <p>They aren&apos;t against you.</p>
                <p>
                  In the same Hiya survey, <Ext href={src.hiya}>73% of consumers said businesses should identify themselves with caller ID</Ext>.
                </p>
                <p>People want to know it&apos;s you.</p>
                <p>The work is making sure your name actually reaches their screen.</p>
                <p>Unanswered calls add up, too.</p>
                <p>A missed callback can mean a lost appointment, a late payment or a job that goes to someone else.</p>
                <p>
                  Our guide to <Link href="/blog/real-cost-of-missed-business-calls">the real cost of missed business calls</Link> looks at that side.
                </p>

                {/* 07 */}
                <h2 id="how-caller-id-works">
                  <span className="n">07</span>How Caller ID Really Works: Five Separate Parts
                </h2>
                <p className="answer">
                  <strong>What your customer sees comes from five different systems.</strong>
                  <br />
                  <strong>Each one does something different, and fixing one doesn&apos;t fix the others.</strong>
                </p>
                <p>This is where many business owners get stuck.</p>
                <p>They set a caller ID name, nothing changes on some phones, and they assume it didn&apos;t work.</p>
                <p>Usually, a different part is the problem.</p>
                <div className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Part</th>
                        <th scope="col">What it does</th>
                        <th scope="col">What it doesn&apos;t do</th>
                      </tr>
                    </thead>
                    <tbody>
                      {parts.map((p) => (
                        <tr key={p.part}>
                          <th scope="row">{p.part}</th>
                          <td data-l="What it does">{p.does}</td>
                          <td data-l="What it doesn't do">{p.doesnt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Figure
                  src="/images/blog/voip-caller-five-parts-of-caller-id.webp"
                  alt="A business owner on a phone call, with the five parts of caller ID listed: phone number, caller name, verified call, spam label, and brand and logo"
                >
                  Five parts, five separate fixes.
                  <br />
                  Setting one doesn&apos;t change the others.
                </Figure>
                <p>A few details worth knowing:</p>
                <ul className="ul">
                  <li>
                    <strong>Caller name on cell phones is often an opt-in.</strong>
                    <br />
                    Caller name display depends on the receiving carrier. Mobile customers often have to turn it on with their carrier, while landlines usually
                    have it on by default.
                  </li>
                  <li>
                    <strong>STIR/SHAKEN has levels.</strong>
                    <br />
                    The <Ext href={src.stir}>FCC&apos;s caller ID authentication rules</Ext> let the first phone company rate how sure it is that the caller has
                    the right to use the number.
                    <br />
                    The highest level means the company knows the customer and the number.
                    <br />A lower level can mean it doesn&apos;t.
                    <br />
                    Some phones show the highest level as a checkmark or &quot;Verified.&quot;
                  </li>
                  <li>
                    <strong>Spam labels are separate from your name.</strong>
                    <br />
                    You can have a perfect caller ID name and still get flagged.
                    <br />
                    Fixing labels is covered in our guide to <Link href="/blog/report-voip-calls">reporting VoIP calls</Link>.
                  </li>
                </ul>

                {/* 08 */}
                <h2 id="what-customers-see">
                  <span className="n">08</span>What Your Customers See on Each Carrier and Phone
                </h2>
                <p className="answer">
                  <strong>Your business name may show on some phones and not others, even when everything is set up correctly.</strong>
                  <br />
                  <strong>It depends on your customer&apos;s carrier, phone and settings.</strong>
                </p>
                <p>Here&apos;s what each of the big US carriers and phone makers offers, based on their own documentation:</p>
                <div className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Your customer has</th>
                        <th scope="col">Caller name feature</th>
                        <th scope="col">What it means for your calls</th>
                      </tr>
                    </thead>
                    <tbody>
                      {carriers.map((c) => (
                        <tr key={c.has}>
                          <th scope="row">{c.has}</th>
                          <td data-l="Caller name feature">{c.feature}</td>
                          <td data-l="What it means for your calls">{c.means}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Figure
                  src="/images/blog/voip-caller-what-customers-see.webp"
                  alt="The same business call on three phones: one shows the business name, one shows only the number, and one screens the call first"
                >
                  Same call, three different screens.
                  <br />
                  It depends on the carrier, the phone and its settings.
                </Figure>
                <p>This is documentation, not a guarantee.</p>
                <p>Phone models, apps and settings all change what shows.</p>
                <p>The only way to know what your customers see is to test it, which the worksheet below makes simple.</p>
                <p>Two takeaways.</p>
                <p>A caller ID name helps, but on its own it won&apos;t reach many cell phones.</p>
                <p>
                  And because Google&apos;s free caller ID leans on business listings, the number on your Google Business Profile matters more than many owners
                  realize.
                </p>

                {/* 09 */}
                <h2 id="get-customers-to-pick-up">
                  <span className="n">09</span>How to Get Customers to Pick Up: 10 Steps
                </h2>
                <p className="answer">
                  <strong>
                    Call from a number customers already know, get your name on as many screens as possible, and give people a reason to expect your call.
                  </strong>
                </p>
                <p>No single step fixes everything.</p>
                <p>Each one helps on some phones and with some customers.</p>
                <p>For each step, we&apos;ve included a quick way to check whether it&apos;s working.</p>
                <Figure
                  src="/images/blog/voip-caller-get-calls-answered.webp"
                  alt="A smiling customer answering a call from a business whose name shows on screen"
                >
                  The goal: customers who know it&apos;s you and pick up.
                  <br />
                  Each step is explained below, with a way to check it.
                </Figure>

                <h3 className="sh" id="step-1">
                  <span>1</span>Call from the number customers already know
                </h3>
                <p>If your team calls customers from personal cell phones, customers see a random number.</p>
                <p>Calling from your business number means the same number shows every time.</p>
                <p>With a business phone app, staff can call from their cell phone or laptop and still show the main business number.</p>
                <p>
                  The <Link href="/features">Atlantis mobile app</Link> is included on every plan, and our guide to{" "}
                  {/* TODO link /blog/soft-phone-systems when live */}soft phone systems explains calling from a laptop.
                </p>
                <p>Need different numbers for different teams?</p>
                <p>Dynamic caller ID, on Atlantis Pro plans and up, lets you choose which number shows for each department or location.</p>
                <HowToCheck>look at your call logs and make sure outbound calls to customers show your business numbers, not personal ones.</HowToCheck>

                <h3 className="sh" id="step-2">
                  <span>2</span>Set your caller ID name
                </h3>
                <p>Ask your phone provider to set a caller name (CNAM) on every number your team calls from.</p>
                <p>You usually can&apos;t do this from your own phone.</p>
                <p>In the US, the rules are strict:</p>
                <ul className="ul">
                  <li>
                    It can be <Ext href={src.twilioCnam}>no more than 15 characters</Ext>, including spaces, and should start with a letter.
                  </li>
                  <li>It usually shows in capital letters.</li>
                  <li>
                    Letters, numbers and spaces are safest.
                    <br />
                    Some providers allow periods and commas.
                    <br />
                    Symbols like &amp; or apostrophes often get rejected.
                  </li>
                  <li>
                    Updates take time.
                    <br />
                    AT&amp;T, for example, says an updated name <Ext href={src.attCallerName}>can take up to 72 hours to show</Ext> for its own lines.
                    <br />
                    Some phones keep showing an old name until they refresh.
                  </li>
                </ul>
                <p>Here&apos;s how a few made-up business names fit the limit:</p>
                <div className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Business name</th>
                        <th scope="col">Caller ID name (15 max)</th>
                        <th scope="col">Why it works</th>
                      </tr>
                    </thead>
                    <tbody>
                      {names.map((n) => (
                        <tr key={n.biz}>
                          <th scope="row">{n.biz}</th>
                          <td data-l="Caller ID name (15 max)">{n.cid}</td>
                          <td data-l="Why it works">{n.why}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>Pick a name customers will recognize, not a slogan.</p>
                <p>Avoid generic names like &quot;CUSTOMER SERVICE&quot; or anything that could look like another company.</p>
                <NameChecker />
                <HowToCheck>after the update, call a landline or a T-Mobile phone with caller ID turned on, and see whether your name appears.</HowToCheck>

                <h3 className="sh" id="step-3">
                  <span>3</span>Keep your Google Business Profile number consistent
                </h3>
                <p>Google&apos;s caller ID on Android can show business names for numbers it matches to a Google Business Profile.</p>
                <p>If you call from a number that isn&apos;t on your profile, Google may not connect it to you.</p>
                <p>Put the number you call from on your Business Profile, and keep it the same on your website, invoices and emails.</p>
                <p>It may help, though Google doesn&apos;t promise a name will show.</p>
                <HowToCheck>call an Android phone that uses Google&apos;s Phone app and doesn&apos;t have your number saved.</HowToCheck>

                <h3 className="sh" id="step-4">
                  <span>4</span>Register your numbers with the spam screening companies
                </h3>
                <p>This is different from your caller name.</p>
                <p>Carriers rely on call analytics companies to decide which calls get labeled spam.</p>
                <p>Registering tells them your numbers belong to a real business.</p>
                <p>It&apos;s free:</p>
                <ul className="ul">
                  <li>
                    <Ext href={src.freeCallerRegistry}>Free Caller Registry</Ext> sends your numbers to several of the major analytics companies through one
                    form.
                  </li>
                  <li>
                    <Ext href={src.hiyaRegistration}>Hiya</Ext> offers free registration for business numbers.
                  </li>
                  <li>
                    <Ext href={src.callTransparency}>Call Transparency</Ext> is the free registry{" "}
                    <Ext href={src.tmobileRedress}>T-Mobile points businesses to</Ext>.
                  </li>
                </ul>
                <p>Registration helps, but it doesn&apos;t guarantee a label disappears.</p>
                <p>
                  If you&apos;re already labeled, our guide to <Link href="/blog/report-voip-calls">reporting VoIP calls</Link> covers getting spam labels fixed.
                </p>
                <HowToCheck>test your numbers on all three carriers and look for &quot;Spam Likely&quot; or &quot;Scam Likely.&quot;</HowToCheck>

                <h3 className="sh" id="step-5">
                  <span>5</span>Look into branded calling
                </h3>
                <p>Branded calling is a third, separate service.</p>
                <p>
                  It can show a verified business name, a logo and sometimes the reason for the call on supported cell phones, and it&apos;s harder to fake than
                  a plain caller name.
                </p>
                <p>It&apos;s still growing.</p>
                <p>Each carrier has rolled it out at a different time, and not always through the same program.</p>
                <p>
                  AT&amp;T and TransUnion <Ext href={src.attBranded}>launched branded call display with logos in January 2024</Ext>.
                </p>
                <p>
                  T-Mobile has displayed calls from the industry&apos;s Branded Calling ID program{" "}
                  <Ext href={src.tmobileBcid}>since October 2024</Ext>, and Verizon{" "}
                  <Ext href={src.verizonBcid}>joined that program in November 2025</Ext>.
                </p>
                <p>
                  So a branded call that shows on one carrier may not show on another, depending on which service your business uses.
                </p>
                <p>Branded calling only works on cell phones, not landlines, and on iPhones some parts, like the call reason, may not show yet.</p>
                <p>It usually costs extra and takes some setup, including verifying your business.</p>
                <p>
                  It&apos;s worth looking at if you make lots of outbound calls, like clinics, property managers, collections teams and{" "}
                  {/* TODO link /blog/voip-call-center when live */}call centers.
                </p>
                <p>Rules may push this further.</p>
                <p>
                  In October 2025, the FCC proposed requiring phone companies to <Ext href={src.fedReg}>show a verified caller name</Ext> on calls that pass
                  the strongest authentication check.
                </p>
                <p>A proposal isn&apos;t a final rule, so check the FCC&apos;s latest action before planning around it.</p>
                <HowToCheck>call a supported cell phone on each carrier your branded calling service covers, and see whether your logo or verified name shows.</HowToCheck>

                <h3 className="sh" id="step-6">
                  <span>6</span>Let customers know you&apos;re calling
                </h3>
                <p>A short text from your business number tells the customer a call is coming, and which number it&apos;s from.</p>
                <p>Keep it simple and don&apos;t include private details:</p>
                <Script
                  label="Text to send first"
                  id="vc-say1"
                  lines={textScript}
                  icon={
                    <Icon>
                      <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
                      <path d="M7 11h10" />
                      <path d="M7 15h6" />
                      <path d="M7 7h8" />
                    </Icon>
                  }
                />
                <p>Only text people who gave you their number and expect to hear from you, honor every opt-out right away, and follow the rules for business texting.</p>
                <p>Having someone&apos;s number doesn&apos;t mean you can send them marketing texts.</p>
                <p>
                  Our guide to <Link href="/blog/voip-number">VoIP numbers</Link> explains what a business number needs before it can text, and{" "}
                  <Link href="/business-sms">business texting</Link> is included on Atlantis Pro plans and up.
                </p>
                <HowToCheck>compare answer rates for calls with and without a text first.</HowToCheck>

                <h3 className="sh" id="step-7">
                  <span>7</span>Ask customers to save your number
                </h3>
                <p>A saved contact usually beats everything else.</p>
                <p>
                  When your number is in their phone, they see your name on any carrier, and screening features like Screen Unknown Callers don&apos;t apply to
                  contacts.
                </p>
                <p>
                  AT&amp;T notes that a caller ID name <Ext href={src.attCallerName}>doesn&apos;t override a name saved in the phone</Ext>.
                </p>
                <p>Make it easy.</p>
                <p>Add a line like &quot;Save our number: (805) 555-0142&quot; to your email signature, invoices, appointment reminders and welcome emails.</p>
                <p>Many businesses also attach a contact card file that customers can save with one tap.</p>
                <HowToCheck>ask a few regular customers what they see when you call.</HowToCheck>

                <h3 className="sh" id="step-8">
                  <span>8</span>Leave a short, useful voicemail
                </h3>
                <p>Remember, 41% of people in Hiya&apos;s survey wait to see if you leave a voicemail.</p>
                <p>Say who you are and how to reach you, and say your number twice.</p>
                <p>Keep private details out of it, since you can&apos;t be sure who&apos;ll hear it.</p>
                <Script
                  label="Voicemail to leave"
                  id="vc-say2"
                  lines={voicemailScript}
                  icon={
                    <Icon>
                      <circle cx="6" cy="12" r="4" />
                      <circle cx="18" cy="12" r="4" />
                      <line x1="6" x2="18" y1="16" y2="16" />
                    </Icon>
                  }
                />
                <HowToCheck>track how many callbacks you get from voicemails.</HowToCheck>

                <h3 className="sh" id="step-9">
                  <span>9</span>Call like a business, not a robocall
                </h3>
                <p>The systems that label spam watch how a number behaves.</p>
                <p>Lots of very short calls, low answer rates and repeated calls to the same people can get an honest business flagged.</p>
                <p>Spread out large batches of calls, don&apos;t redial the same person over and over in one day, and stop calling anyone who asks you to.</p>
                <p>If you make marketing calls, get the right consent first.</p>
                <HowToCheck>watch for new spam labels when you test, and review how many very short calls go out from each number.</HowToCheck>

                <h3 className="sh" id="step-10">
                  <span>10</span>Make callbacks easy
                </h3>
                <p>
                  When a customer calls back, they should reach a person or a clear menu, like an {/* TODO link /blog/auto-attendant when live */}auto
                  attendant, not a dead end.
                </p>
                <p>Ring groups and simultaneous ring, on Atlantis Pro plans and up, can send callbacks to several people at once.</p>
                <p>
                  An <Link href="/ai-voice-agents/ai-receptionist">AI receptionist</Link>, available as an add-on, can answer when your team can&apos;t.
                </p>
                <HowToCheck>call your own main number after hours and at a busy time, and see what a customer would get.</HowToCheck>

                {/* 10 */}
                <h2 id="fix-your-caller-id">
                  <span className="n">10</span>Fix Your Caller ID: Common Problems and What to Check
                </h2>
                <p className="answer">
                  <strong>Find your problem below, then check the things listed, in order.</strong>
                </p>

                <Fixer
                  items={problems}
                  more={
                    <>
                      Still stuck?
                      <br />
                      <Link href="/contact-us">Talk to our team</Link> and we&apos;ll look at your setup with you.
                    </>
                  }
                />

                <p className="tbl-note">Here are all seven problems side by side:</p>
                <div className="tbl">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">The problem</th>
                        <th scope="col">What to check first</th>
                        <th scope="col">Who can fix it</th>
                      </tr>
                    </thead>
                    <tbody>
                      {problems.map((p) => (
                        <tr key={p.problem}>
                          <th scope="row">{p.problem}</th>
                          <td data-l="What to check first">{p.checkRow}</td>
                          <td data-l="Who can fix it">{p.who}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>Not sure where your problem starts?</p>
                <p>The worksheet below helps you find out, and our team is happy to look at your setup with you.</p>

                {/* 11 */}
                <h2 id="measure-answer-rate">
                  <span className="n">11</span>How to Tell If It&apos;s Working: Measure Your Answer Rate
                </h2>
                <p className="answer">
                  <strong>Count how many of your outbound calls a real person answers, before and after you make changes.</strong>
                </p>
                <p>The math is simple: answer rate equals calls answered by a person, divided by calls made, times 100.</p>
                <p>Don&apos;t count voicemails or automated systems as answered.</p>
                <p>For example, a business that makes 500 calls a month and reaches a person on 125 of them has a 25% answer rate.</p>
                <p>If that becomes 175 after a few changes, the answer rate is 35%, and the team talked to 50 more people that month.</p>
                <p>These numbers are made up to show the math, not a promise of results.</p>
                <p>A few tips to keep the comparison fair:</p>
                <ul className="ul">
                  <li>Compare the same kind of calls, like appointment reminders or quote follow-ups.</li>
                  <li>Compare similar times of day and similar groups of customers.</li>
                  <li>Change one or two things at a time, so you know what made the difference.</li>
                  <li>
                    Call logs show whether a call connected, but not always whether a person or voicemail picked up.
                    <br />
                    Ask your team to mark the result, or use call notes and dispositions if your system has them.
                    <br />
                    On Atlantis, those come with Premium plans and up.
                  </li>
                </ul>

                {/* 12 */}
                <h2 id="testing-worksheet">
                  <span className="n">12</span>Free Printable: Business Caller ID Testing Worksheet
                </h2>
                <p className="answer">
                  <strong>Use this worksheet to see exactly what your customers see when you call, and to track fixes over time.</strong>
                </p>
                <Figure
                  src="/images/blog/voip-caller-business-caller-id-testing-worksheet.webp"
                  alt="The printable Business Caller ID Testing Worksheet on a desk"
                >
                  A one-page form to test what customers see.
                  <br />
                  Free to download, no email needed.
                </Figure>
                <p>Call a few phones from your business number, ideally ones that don&apos;t have your number saved.</p>
                <p>Then write down what appeared.</p>
                <p>For each test, record:</p>
                <ul className="tick">
                  {worksheet.map((w) => (
                    <li key={w}>
                      <CheckCircle />
                      <span>{w}</span>
                    </li>
                  ))}
                </ul>
                <p>Try to cover these phone types:</p>
                <ul className="phones">
                  {phoneTypes.map((p) => (
                    <li key={p}>
                      <MobileIcon />
                      <span>{p}</span>
                    </li>
                  ))}
                  <li>
                    <PhoneIcon />
                    <span>Office landline or desk phone</span>
                  </li>
                </ul>
                <p>Test again every few months, and after any change to your numbers, provider or phone system.</p>
                <div className="dl">
                  <div>
                    <b>
                      <Icon>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
                        <rect x="6" y="14" width="12" height="8" rx="1" />
                      </Icon>
                      Business Caller ID Testing Worksheet
                    </b>
                    <span>One landscape page with a row for each phone type, plus a log for fixes and retests.</span>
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

                {/* FAQ */}
                <h2 id="faq">
                  <span className="n">13</span>Frequently Asked Questions
                </h2>
                <Faq items={faqs} />

                {/* 14 */}
                <div className="help">
                  <h2 id="how-atlantis-helps">
                    <span className="n">14</span>Want Customers to Recognize You When You Call?
                  </h2>
                  <div className="proof">
                    <div>
                      <b>1984</b>
                      <span>Our business phone roots go back to</span>
                    </div>
                    <div>
                      <b>1,000+</b>
                      <span>Satisfied customers</span>
                    </div>
                  </div>
                  <p>Knowing what a VoIP caller is helps you decide which calls to answer.</p>
                  <p>Your own customers deserve the same clarity: they should be able to tell it&apos;s you when your business calls.</p>
                  <p>If they can&apos;t, it&apos;s worth looking at how your phone system and numbers are set up.</p>
                  <p>Atlantis Utility is a business phone company based in Ventura, California, serving businesses across the United States.</p>
                  <p>
                    Every Atlantis plan includes caller ID with name, call blocking, fraud detection, call logs, call detail records and the mobile app, so your
                    team can call from your business number wherever they work.
                  </p>
                  <p>Pro plans and up add dynamic caller ID, business texting, ring groups and call recording.</p>
                  <p>
                    And with <Link href="/number-porting">number porting</Link>, you can usually keep the numbers your customers already know when you switch.
                  </p>
                  <p>Not sure what your customers see?</p>
                  <p>Start with the worksheet above.</p>
                  <p>
                    If you find something odd, or want help reviewing your setup, <Link href="/contact-us">talk to our team</Link> or call{" "}
                    {business.phone.display}, Monday to Friday, 8am to 5pm Pacific.
                  </p>
                  <p>
                    You can also read more about <Link href="/business-voip">Atlantis business VoIP</Link>,{" "}
                    <Link href="/blog/voip-phone">how VoIP phones work</Link> and <Link href="/blog/voip-services">how to pick VoIP services</Link> that fit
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
        <section className="rel-sec" aria-labelledby="vc-rel">
          <div className="wrap">
            <div className="rel-h">
              <div>
                <span className="eyebrow">Keep reading</span>
                <h2 id="vc-rel">More guides for your phones</h2>
              </div>
              <Link className="btn btn-ink" href="/blog" style={{ minHeight: 46, fontSize: 15 }}>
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
                  Hiya, <Ext href={src.hiya}>Eroding trust is crippling the voice channel</Ext> (State of the Call 2026: 12,000+ consumers in six countries
                  including the US, December 2025 to January 2026)
                </li>
                <li>
                  FCC, <Ext href={src.fccBranding}>Call Branding Further Notice of Proposed Rulemaking, FCC 25-76</Ext>; Federal Register,{" "}
                  <Ext href={src.fedReg}>Advanced Methods To Target and Eliminate Robocalls</Ext> (December 5, 2025)
                </li>
                <li>
                  FCC, <Ext href={src.stir}>Caller ID authentication</Ext>; FCC, <Ext href={src.fccSpoofingGuide}>Caller ID spoofing</Ext>
                </li>
                <li>
                  FTC, <Ext href={src.ftcSmallBiz}>Scams and your small business</Ext>
                </li>
                <li>
                  Apple, <Ext href={src.apple}>Manage unknown callers on iPhone</Ext>
                </li>
                <li>
                  Google Phone app Help, <Ext href={src.google}>Use caller ID and spam protection</Ext>
                </li>
                <li>
                  <Ext href={src.freeCallerRegistry}>Free Caller Registry</Ext>; Hiya, <Ext href={src.hiyaRegistration}>Number registration</Ext>;{" "}
                  <Ext href={src.callTransparency}>Call Transparency</Ext>
                </li>
                <li>
                  AT&amp;T, <Ext href={src.attCallerName}>Change your display name for Caller ID</Ext>; AT&amp;T,{" "}
                  <Ext href={src.attActiveArmor}>What is AT&amp;T ActiveArmor</Ext>; AT&amp;T,{" "}
                  <Ext href={src.attActiveArmorAdvanced}>Learn about ActiveArmor Advanced</Ext>
                </li>
                <li>
                  T-Mobile, <Ext href={src.tmobileScamShield}>Scam Shield</Ext>; T-Mobile,{" "}
                  <Ext href={src.tmobileRedress}>Call blocking redress</Ext>
                </li>
                <li>
                  Verizon, <Ext href={src.verizonCallFilter}>Call Filter FAQs</Ext>
                </li>
                <li>
                  Twilio, <Ext href={src.twilioCnam}>CNAM display name requirements (error 11009)</Ext>
                </li>
                <li>
                  TransUnion, <Ext href={src.attBranded}>AT&amp;T and TransUnion launch in-network branded call display with logos</Ext> (January 30,
                  2024); TransNexus, <Ext href={src.tmobileBcid}>Branded calling: a new business opportunity</Ext> (2025); Numeracle,{" "}
                  <Ext href={src.verizonBcid}>Verizon goes live in the BCID ecosystem</Ext> (November 6, 2025)
                </li>
              </ol>
              <p className="disc">
                Published {publishedLabel}. Carrier features, phone settings and industry rules change often, so check the linked sources for the latest.
                Nothing here is legal advice. Spotted an error? Tell us at <a href={`mailto:${business.email}`}>{business.email}</a> and we&apos;ll fix it.
              </p>
            </div>
          </div>
        </section>

        {/* Final call to action */}
        <section className="final" aria-labelledby="vc-final">
          <div className="wrap">
            <div className="final-in">
              <div>
                <h2 id="vc-final">
                  When you call, <b>let customers know it&apos;s you.</b>
                </h2>
                <p>
                  Tell us what your customers see when you call today.
                  <br />
                  {/* Softened from "and keep your numbers trusted": spam labels come from third parties we don't control. */}
                  We&apos;ll help you improve your caller ID and work to keep your numbers trusted.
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
