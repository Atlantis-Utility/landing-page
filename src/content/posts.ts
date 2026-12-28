// Blog & Guides articles. Drafts written from what the rest of the site
// says about Atlantis — review each one before publishing. Each post also
// needs a route file at src/app/blog/<slug>/page.tsx.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string; // ISO yyyy-mm-dd
  image: string;
  alt: string;
  /** Search result title, when the headline runs past about 60 characters. */
  seoTitle?: string;
  /** Meta description for search and AI answers (about 150 characters). */
  metaDescription?: string;
  /** object-position for the card crop */
  position: string;
  body: Block[];
};

const posts: Post[] = [
  {
    slug: "real-cost-of-missed-business-calls",
    metaDescription: "What missed calls really cost a small business, why calls go unanswered, and simple phone system fixes that help your team answer every customer call.",
    title: "The Real Cost of Missed Business Calls",
    summary: "What unanswered calls cost a small business, and simple ways to fix it.",
    category: "Customer Experience",
    date: "2026-10-14",
    image: "/images/guide-missed-business-calls.png",
    alt: "Small business owner missing an incoming phone call",
    position: "object-[0%_51%]",
    body: [
      {
        type: "p",
        text: "Every unanswered call is a customer deciding whether to try again or try someone else. For a small business, many of those callers never leave a voicemail. They simply move on to the next result in their search.",
      },
      { type: "h2", text: "Why calls go unanswered" },
      {
        type: "p",
        text: "Most missed calls aren’t caused by a lack of effort. They come from how the phone system is set up:",
      },
      {
        type: "ul",
        items: [
          "Every call rings one desk, so a busy receptionist means a busy signal.",
          "Staff away from their desks can’t answer the business line on their cell phones.",
          "After-hours calls go to a generic voicemail that nobody checks until morning.",
          "Callers can’t reach the right department without being transferred, and drop off along the way.",
        ],
      },
      { type: "h2", text: "What a missed call really costs" },
      {
        type: "p",
        text: "Start with the value of a typical new customer, then think about how many calls a week go unanswered. Even a handful of lost callers adds up quickly, and that’s before counting existing customers who get frustrated and quietly take their business elsewhere.",
      },
      { type: "h2", text: "Simple fixes that make a difference" },
      {
        type: "ul",
        items: [
          "Ring groups and call queues that send each call to the next available person.",
          "An auto attendant that greets callers and routes them by department.",
          "Mobile apps so your team can answer the business number from anywhere.",
          "After-hours rules that forward urgent calls or take a detailed message.",
          "Voicemail to email, so messages reach the right person straight away.",
        ],
      },
      {
        type: "p",
        text: "None of these need new staff. They need a phone system planned around how calls actually move through your business. If you’d like to see where your calls are being lost, our team can review your current setup with you.",
      },
    ],
  },
  {
    slug: "copper-line-retirement",
    seoTitle: "Copper Line Retirement: Protect Your Business",
    metaDescription: "Carriers are retiring copper phone lines. See which business lines are affected, what replaces copper, and how to plan the switch before the deadline.",
    title: "Copper Line Retirement: Protect Your Business Before the Deadline",
    summary: "Which lines are affected, what replaces them, and how to plan the switch.",
    category: "Copper Lines",
    date: "2026-09-23",
    image: "/images/guide-copper-line-retirement.jpg",
    alt: "Copper telephone cables being retired",
    position: "object-[100%_71%]",
    body: [
      {
        type: "p",
        text: "Carriers are retiring the copper phone network that businesses have relied on for decades. As copper lines are phased out, service on them can become more expensive, harder to repair or discontinued altogether, often on the carrier’s timeline rather than yours.",
      },
      { type: "h2", text: "Which lines are affected" },
      {
        type: "p",
        text: "It’s not just your main phone numbers. Many businesses have copper lines they’ve forgotten about:",
      },
      {
        type: "ul",
        items: [
          "Main business lines and direct numbers",
          "Fax lines",
          "Alarm and fire panel lines",
          "Elevator emergency phones",
          "Credit card terminals and gate or door entry systems",
        ],
      },
      { type: "h2", text: "What replaces copper" },
      {
        type: "p",
        text: "Most voice lines move to a cloud phone system or SIP trunks over your internet connection. Specialty lines like alarms and elevators need equipment designed to replace them reliably, so each one should be planned individually rather than switched in a rush.",
      },
      { type: "h2", text: "How to plan the switch" },
      {
        type: "ul",
        items: [
          "Audit every line on your bill and find out what each one is connected to.",
          "Check that your internet and network can carry voice traffic clearly.",
          "Decide which numbers to keep. They can be transferred to the new service.",
          "Schedule the changeover so old lines stay live until every new one is tested.",
        ],
      },
      {
        type: "p",
        text: "Planning early means you choose the timing, the equipment and the price. Atlantis offers a free copper line audit to show you exactly which lines you have and what each one should become.",
      },
    ],
  },
  {
    slug: "signs-your-phone-system-is-costing-you-customers",
    metaDescription: "Five warning signs your business phone system is costing you customers, from busy signals to desk-only answering, and what a modern system does instead.",
    title: "5 Signs Your Phone System Is Costing You Customers",
    summary: "Warning signs your current setup is turning callers away.",
    category: "Phone Systems",
    date: "2026-09-02",
    image: "/images/guide-phone-system-signs.jpg",
    alt: "Office desk phone with an outdated phone system",
    position: "object-[0%_69%]",
    body: [
      {
        type: "p",
        text: "An aging phone system rarely fails all at once. It costs you customers a few calls at a time, in ways that are easy to miss. Here are five signs it’s time to take a closer look.",
      },
      { type: "h2", text: "1. Callers hear busy signals or endless ringing" },
      {
        type: "p",
        text: "If callers can’t get through at busy times, they won’t wait. Modern systems queue calls and ring the next available person instead.",
      },
      { type: "h2", text: "2. Your team can only answer at their desks" },
      {
        type: "p",
        text: "When staff are on site, on the road or working from home, calls to the office go unanswered. Your business line should ring wherever your team is working.",
      },
      { type: "h2", text: "3. Transfers between locations are a struggle" },
      {
        type: "p",
        text: "If moving a caller to another office means giving them a different number, you lose callers in the gap. Every location should share one system with simple extension dialing.",
      },
      { type: "h2", text: "4. Nobody knows how the system works" },
      {
        type: "p",
        text: "Greetings that are years out of date and settings no one can change are a sign the system is running your business, not the other way around.",
      },
      { type: "h2", text: "5. Repairs are slow and costs keep rising" },
      {
        type: "p",
        text: "Older equipment gets harder to support. Replacement parts become scarce, service calls take longer and maintenance contracts grow. Meanwhile your monthly bill pays for lines and features you may not use.",
      },
      { type: "h2", text: "What to do next" },
      {
        type: "p",
        text: "If two or more of these sound familiar, it’s worth reviewing your setup. A good starting point is a list of what callers experience today and what you’d like them to experience instead. Our team can help you map that out.",
      },
    ],
  },
  {
    slug: "what-to-expect-when-switching-phone-systems",
    metaDescription: "What to expect when you switch business phone systems: a step-by-step look at a planned changeover, from proposal to go-live, with your phones working throughout.",
    title: "What to Expect When You Switch Business Phone Systems",
    summary: "A step-by-step look at a planned changeover, from proposal to go-live.",
    category: "Switching",
    date: "2026-08-12",
    image: "/images/network-cabling-technician-organizing-rack-wide.jpg",
    alt: "A technician organizing a network rack during a business phone system changeover",
    position: "object-center",
    body: [
      {
        type: "p",
        text: "The biggest worry about changing phone systems is downtime. With the right plan, your phones keep working the whole way through. Here’s what a well-run changeover looks like.",
      },
      { type: "h2", text: "Proposal" },
      {
        type: "p",
        text: "It starts with one itemized quote in plain language: the monthly service, the one-time equipment cost and everything included in your plan.",
      },
      { type: "h2", text: "Configuration" },
      {
        type: "p",
        text: "Once you place your order, we configure your phones, greetings, menus and ring order to your specifications.",
      },
      { type: "h2", text: "Shipping and setup" },
      {
        type: "p",
        text: "Your phones are tested and shipped directly to you. When they arrive, simply plug them in and they’re ready to use.",
      },
      { type: "h2", text: "Number transfer" },
      {
        type: "p",
        text: "We check which of your existing numbers can move, then coordinate the transfer date with you. We recommend keeping your current service active until the transfer is complete.",
      },
      { type: "h2", text: "Testing and training" },
      {
        type: "p",
        text: "Every phone and call route is tested before shipping, and our team can show your staff how to answer, transfer and forward calls.",
      },
      { type: "h2", text: "A checklist before you start" },
      {
        type: "ul",
        items: [
          "Gather a recent phone bill and a list of every number you use.",
          "Note any special lines, such as fax, alarm or elevator phones.",
          "Decide who should answer first, and what happens when they can’t.",
          "Pick a go-live date that avoids your busiest days.",
        ],
      },
    ],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/voip-phone/page.tsx.
    // The fields here drive its card on /blog, related links and the sitemap.
    slug: "voip-phone",
    title: "How a VoIP Phone Keeps Your Business Reachable Anywhere",
    seoTitle: "VoIP Phone for Business: How It Works",
    metaDescription:
      "What is a VoIP phone and how does it work? See the phones, numbers and setup that keep your business reachable at the desk, at home or on the road.",
    summary: "What a VoIP phone is, how it works, which kind your team needs, and what to check before you switch.",
    category: "Business VoIP",
    date: "2026-12-07",
    image: "/images/blog/voip-phone-receptionist-answering-desk-call.jpg",
    alt: "Receptionist answering a VoIP phone at a busy front desk",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/multi-line-phone-system/page.tsx.
    slug: "multi-line-phone-system",
    title: "How a Multi Line Phone System Helps Your Team Handle More Calls",
    seoTitle: "Multi Line Phone System: How It Works & What You Need",
    metaDescription:
      "Learn how a multi line phone system handles several calls at once, what callers hear when your team is busy, and how to test your own phone system.",
    summary: "How a multi line phone system handles several calls at once, what callers hear when you're busy, and how to test yours.",
    category: "Phone Systems",
    date: "2026-12-21",
    image: "/images/blog/multi-line-phone-system-next-caller.jpg",
    alt: "A team member on a call at his desk while line 2 rings, asking who answers the next caller",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/pbx-phone-system/page.tsx.
    slug: "pbx-phone-system",
    title: "How a PBX Phone System Works and Which Type Fits Your Business",
    seoTitle: "PBX Phone System: How It Works and Which Type Fits",
    metaDescription:
      "Learn how a PBX phone system works, compare your options, and find out whether to keep, upgrade or replace the business phone system you have now.",
    summary: "How a PBX phone system works, the four types compared, and whether to keep, upgrade or replace the one you have.",
    category: "Phone Systems",
    date: "2026-12-21",
    image: "/images/blog/pbx-phone-system-keep-or-replace.jpg",
    alt: "A technician working on a business phone system rack, weighing whether to keep or replace it",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/multi-line-phone-systems-small-business/page.tsx.
    slug: "multi-line-phone-systems-small-business",
    title: "The Multi Line Phone Systems Small Business Teams Actually Need",
    seoTitle: "Multi Line Phone Systems for Small Business: What to Buy",
    metaDescription:
      "Find the multi line phone system your small business actually needs: the right phone for each person, the features to start with and how to read a quote.",
    summary: "Plan your phone system around the people who answer: the right phone for each person, the features to start with, and a free planner.",
    category: "Phone Systems",
    date: "2026-12-23",
    image: "/images/blog/small-business-multi-line-phone-system-who-answers.jpg",
    alt: "A smiling front desk employee answering a call on a desk phone",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/sip-phone/page.tsx.
    slug: "sip-phone",
    title: "How a SIP Phone Simplifies Your Office Calls",
    seoTitle: "SIP Phone: What It Is and How to Choose One for Your Office",
    metaDescription:
      "What a SIP phone is, whether the phones on your desks will work with a new provider, and how to choose the right one for each person.",
    summary: "What a SIP phone is, whether your current phones will move with you to a new provider, and how to choose the right one for each person.",
    category: "Phone Systems",
    date: "2026-12-24",
    image: "/images/blog/sip-phone-office-desk.jpg",
    alt: "A modern IP desk phone with a display screen and keypad next to network equipment",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/voip-landline/page.tsx.
    slug: "voip-landline",
    title: "Should Your Business Switch to a VoIP Landline Before Copper Lines Are Retired?",
    seoTitle: "VoIP Landline vs Copper: When Should Your Business Switch?",
    metaDescription:
      "Copper phone lines are being retired. See what a VoIP landline really is, what happens to your alarm, fax and elevator lines, and when to switch.",
    summary: "What a VoIP landline really is, what happens to every line you have now, and how to switch off copper on your own schedule.",
    category: "Phone Systems",
    date: "2026-12-23",
    image: "/images/blog/voip-landline-switch-before-copper-retired.jpg",
    alt: "A hand holding a corded phone handset in front of a network rack with fiber cables",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/voip-caller/page.tsx.
    slug: "voip-caller",
    title: "What Is a VoIP Caller? What It Means and How to Get Customers to Pick Up",
    seoTitle: "What Is a VoIP Caller? Meaning, Safety & Caller ID",
    metaDescription:
      "What does \"VoIP Caller\" mean? Learn whether to answer, why the label appears, and how businesses can improve their caller ID and get more calls answered.",
    summary: "What \"VoIP caller\" on your screen means, whether to answer, and how to get your own business calls picked up.",
    category: "Business VoIP",
    date: "2026-12-21",
    image: "/images/blog/voip-caller-incoming-call.jpg",
    alt: "A hand holding a phone with an incoming call labeled VoIP Caller",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/report-voip-calls/page.tsx.
    slug: "report-voip-calls",
    title: "How to Report VoIP Scam Calls That Target Your Business",
    seoTitle: "How to Report VoIP Calls and Scams: A Guide for Businesses",
    metaDescription:
      "Getting suspicious calls? Here's how to report VoIP calls and scams, what to save first, how to block them and how to keep your own number trusted.",
    summary: "Where to report VoIP scam calls, what to save first, how to block them, and how to keep your own business number trusted.",
    category: "Business VoIP",
    date: "2026-12-16",
    image: "/images/blog/report-voip-calls-where-to-report.jpg",
    alt: "Where a business should report each kind of suspicious VoIP call",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/voip-services/page.tsx.
    slug: "voip-services",
    title: "How to Pick VoIP Services That Fit Your Business",
    seoTitle: "VoIP Services for Business: How to Choose",
    metaDescription:
      "Comparing VoIP services for your business? See what's included, the main types, the questions to ask providers and how to compare quotes fairly.",
    summary: "What VoIP services include, the main types, what to check, the questions to ask every provider and how to compare quotes fairly.",
    category: "Business VoIP",
    date: "2026-12-14",
    image: "/images/blog/voip-services-business-owner-comparing-providers.jpg",
    alt: "Business owner on a call comparing what each VoIP service plan includes",
    position: "object-center",
    body: [],
  },
  {
    // Long-form guide with its own page layout: src/app/blog/voip-number/page.tsx.
    slug: "voip-number",
    title: "What Is a VoIP Number? How It Works and Why Businesses Use One",
    seoTitle: "What Is a VoIP Number? Uses, Examples and Costs",
    metaDescription:
      "What is a VoIP number? How it works, what businesses use one for, texting, costs, and and how to check whether your number can move when you switch providers.",
    summary: "How VoIP numbers work, what businesses use them for, texting, costs, and how number porting works when you switch.",
    category: "Business VoIP",
    date: "2026-12-14",
    image: "/images/blog/voip-number-one-number-rings-every-device.jpg",
    alt: "One VoIP number ringing on a desk phone, a cell phone app and a laptop at the same time",
    position: "object-center",
    body: [],
  },
];

// Newest first.
export const allPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const postPath = (post: Post) => `/blog/${post.slug}`;

// "October 14, 2026"
export const formatPostDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

// Minutes at ~200 words a minute, rounded up.
export const readingTime = (post: Post) => {
  const words = post.body
    .flatMap((b) => (b.type === "ul" ? b.items : [b.text]))
    .join(" ")
    .split(/\s+/).length;
  return Math.ceil(words / 200);
};
