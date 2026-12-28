import type { Faq } from "./faq";
import { pickFaqs } from "./faq-pick";
import { plans } from "./plans";

// Copy for the Hosted VoIP PBX page. Plan facts match src/content/plans.ts.

export const startingPrice = plans[0].price;

export const pbxFacts: { label: string; value: string }[] = [
  { label: "Equipment on site", value: "IP phones only" },
  { label: "How it’s priced", value: "Per user, per month" },
  { label: "Your phone numbers", value: "Checked for porting before you switch" },
  { label: "Where you can answer", value: "Desk phone, cell phone or computer" },
];

export type FlowIcon =
  | "incoming"
  | "attendant"
  | "group"
  | "answered"
  | "hours"
  | "greeting"
  | "inbox"
  | "queue"
  | "ring"
  | "mobile";

type FlowStep = { title: string; body: string; icon: FlowIcon };

// One call in four situations. Availability matches the plan comparison table.
export const callScenarios: { id: string; label: string; plan: string; steps: FlowStep[] }[] = [
  {
    id: "open",
    label: "During business hours",
    plan: "The auto attendant is on every plan, and ring groups are on Pro and up.",
    steps: [
      { title: "A customer calls", body: "Your main, direct and toll-free numbers connect to one system.", icon: "incoming" },
      { title: "The auto attendant answers", body: "A greeting and menu you control offer clear options.", icon: "attendant" },
      { title: "A ring group rings", body: "Several phones ring at once or in the order you set.", icon: "group" },
      { title: "Your team picks up", body: "The caller reaches the right person the first time.", icon: "answered" },
    ],
  },
  {
    id: "closed",
    label: "After hours",
    plan: "Business hours routing and voicemail to email are on every plan.",
    steps: [
      { title: "A customer calls", body: "It’s after closing, and the system already knows.", icon: "incoming" },
      { title: "Your hours decide the route", body: "Business hours routing handles days, nights and set times differently.", icon: "hours" },
      { title: "The caller leaves a message", body: "Your greeting plays and the caller records a voicemail.", icon: "greeting" },
      { title: "It reaches your inbox", body: "The voicemail arrives by email with the audio attached.", icon: "inbox" },
    ],
  },
  {
    id: "busy",
    label: "When everyone’s busy",
    plan: "Call queues are on the Premium and Enterprise plans.",
    steps: [
      { title: "A customer calls", body: "Everyone on the team is already on the phone.", icon: "incoming" },
      { title: "The auto attendant answers", body: "The caller chooses the team they need.", icon: "attendant" },
      { title: "A call queue holds them", body: "Music or messages play while the caller waits in line.", icon: "queue" },
      { title: "The next free person answers", body: "The call goes to whoever becomes available.", icon: "answered" },
    ],
  },
  {
    id: "away",
    label: "When you’re out of the office",
    plan: "Simultaneous ring is on the Pro, Premium and Enterprise plans.",
    steps: [
      { title: "A customer calls", body: "They dial your business number, as they always do.", icon: "incoming" },
      { title: "Simultaneous ring starts", body: "The system rings more than one of your devices.", icon: "ring" },
      { title: "Your phones ring together", body: "Your desk phone and cell phone ring at the same time.", icon: "mobile" },
      { title: "You answer on your cell", body: "The caller reaches you, wherever you’re working.", icon: "answered" },
    ],
  },
];

export const pbxComparison: { topic: string; onSite: string; hosted: string }[] = [
  {
    topic: "Where the system runs",
    onSite: "On equipment in your building",
    hosted: "In the cloud, with IP phones in your office",
  },
  {
    topic: "How you pay",
    onSite: "Mostly a large upfront purchase",
    hosted: "A monthly price per user",
  },
  {
    topic: "Upkeep",
    onSite: "Yours to arrange and budget for",
    hosted: "No PBX equipment to maintain on site",
  },
  {
    topic: "Changing menus and users",
    onSite: "Often needs a technician",
    hosted: "Done online in the admin portal",
  },
  {
    topic: "Working away from the office",
    onSite: "Often limited or an added cost",
    hosted: "Mobile app on every plan, web phone on Pro and up",
  },
  {
    topic: "If your internet goes down",
    onSite: "Internal calls may keep working",
    hosted: "Calls can forward to another number",
  },
];

// How a hosted PBX carries a call, in order.
export const pbxPath: { title: string; body: string }[] = [
  {
    title: "A customer dials your number",
    body: "The call reaches our cloud phone system instead of a box in your office.",
  },
  {
    title: "Your rules decide where it goes",
    body: "Business hours, the auto attendant, ring groups and queues send it to the right person or team.",
  },
  {
    title: "It travels over your internet",
    body: "The call’s audio is sent as data over your internet connection, in real time.",
  },
  {
    title: "Your team answers anywhere",
    body: "It rings on a desk phone, the mobile app or the web phone. Outgoing calls take the same path in reverse.",
  },
];

// Why businesses move to a hosted PBX. Each one matches a plan fact.
export const pbxReasons: { title: string; body: string }[] = [
  {
    title: "No phone closet to look after",
    body: "The system runs in the cloud, so there’s no PBX equipment on site to power, repair or replace.",
  },
  {
    title: "Answer from anywhere",
    body: "Every plan includes the mobile app. The desktop app starts at Pro.",
  },
  {
    title: "Make changes yourself",
    body: "Update menus, hours and users online in the admin portal, without waiting for a technician.",
  },
  {
    title: "Grow one user at a time",
    body: "Add a person by adding a user and a phone. You pay per user each month, not for a bigger system.",
  },
  {
    title: "Connect every location",
    body: "Offices dial each other by extension and transfer calls between sites on one system.",
  },
  {
    title: "Calls keep moving",
    body: "If your office internet goes down, calls can forward to another number, such as a cell phone.",
  },
];

// Who a hosted PBX suits. Each claim matches a plan fact or another page.
export const pbxAudiences: { title: string; body: string; link?: { href: string; label: string } }[] = [
  {
    title: "Offices replacing an aging PBX",
    body: "When your on-site system is hard to repair or nearing the end of its support, move your extensions, menus and call routing to the cloud instead of buying new equipment.",
  },
  {
    title: "Businesses adding a second location",
    body: "Open a new office on the same system. Staff dial each other by extension and transfer calls between sites, and Enterprise adds multi-site management.",
  },
  {
    title: "Teams in the office and at home",
    body: "Staff answer on a desk phone at the office and the mobile app anywhere else, and customers still see your business number.",
  },
  {
    title: "Businesses moving off copper lines",
    body: "If your carrier is retiring its copper phone lines, a hosted PBX moves your calls onto your internet connection.",
    link: { href: "/pots-line-replacement", label: "Plan your copper line replacement" },
  },
  {
    title: "Growing teams",
    body: "Add a user and a phone when you hire. You pay per user each month instead of buying a bigger system up front.",
  },
  {
    title: "Busy front desks",
    body: "An auto attendant, ring groups and call queues keep callers moving to someone who can help.",
  },
];

// Our switching process: configured, tested and shipped, with no install visit.
export const pbxSwitch: { title: string; body: string }[] = [
  {
    title: "Review",
    body: "Tell us how your calls should flow today. We review your numbers, users and current phones, and check which numbers can move.",
  },
  {
    title: "Configure",
    body: "We build your menus, ring groups and hours, and test every phone and call route.",
  },
  {
    title: "Ship",
    body: "Your phones arrive set up and ready. Plug them in and they connect.",
  },
  {
    title: "Go live",
    body: "Numbers that can move go over on a date we agree with you, and we show your team the basics.",
  },
];

export const pbxFaqs: Faq[] = [
  {
    question: "What does PBX stand for?",
    answer:
      "PBX stands for private branch exchange. It’s the system that connects a company’s phones and handles extensions, menus, transfers and call routing.",
  },
  {
    question: "What’s the difference between hosted PBX and on-site PBX?",
    answer:
      "An on-site PBX runs on equipment you buy and keep in your building. A hosted PBX runs in the cloud, so your office only needs internet and phones, and you pay per user each month.",
  },
  {
    question: "How does a hosted PBX work?",
    answer:
      "Your phone system runs in the cloud. When someone calls, the system applies your rules, such as business hours and menus, then sends the call over the internet to your desk phones, the mobile app or the web phone.",
  },
  {
    question: "Is a hosted PBX the same as UCaaS?",
    answer:
      "They’re closely related. A hosted PBX is the phone system. UCaaS adds video meetings, team chat and messaging on the same platform.",
    link: { href: "/ucaas", label: "Learn about UCaaS" },
  },
  {
    question: "What internet connection does a hosted PBX need?",
    answer:
      "A stable business internet connection. Plan for about 100 Kbps each way for every call happening at the same time. We’ll look at your connection before you switch.",
  },
  {
    question: "What equipment do I need for a hosted PBX?",
    answer:
      "We ship IP phones configured for your setup. Your team can also use the mobile app, or the desktop app on Pro and up.",
  },
  {
    question: "How much does a hosted VoIP PBX cost?",
    answer: `Atlantis plans start at ${startingPrice} per user per month, and Enterprise pricing is custom. Taxes and fees are not included.`,
    link: { href: "/pricing#compare", label: "Compare plans" },
  },
  {
    question: "Can my team use it away from the office?",
    answer:
      "Yes. Every plan includes the mobile app for iPhone and Android, and Pro and up add the desktop app and a web phone for Google Chrome. Calls made from the mobile app show your business number.",
  },
  {
    question: "Can a hosted PBX connect more than one location?",
    answer:
      "Yes. Staff can dial extensions and transfer calls between offices on the same system. Enterprise adds multi-site management for businesses with several locations.",
  },
  {
    question: "Can I keep my current phone numbers?",
    answer: "It depends on the number and your current carrier. We check each number before you switch and tell you which ones can move.",
    link: { href: "/number-porting", label: "Learn about number porting" },
  },
  {
    question: "What if we already own a phone system that works well?",
    answer:
      "You may not need to replace it. SIP trunking connects an existing phone system to our service and is available on the Enterprise plan.",
    link: { href: "/sip-trunking", label: "Learn about SIP trunking" },
  },
];

// The five shown on the page; the FAQ page lists them all.
export const pbxPageFaqs = pickFaqs(pbxFaqs, [
  "How does a hosted PBX work?",
  "What’s the difference between hosted PBX and on-site PBX?",
  "What equipment do I need for a hosted PBX?",
  "How much does a hosted VoIP PBX cost?",
  "Can I keep my current phone numbers?",
]);
