import { planNote, planPhrase } from "../plan-availability";
import type { IndustryPage } from "./types";

export const techCompanies: IndustryPage = {
  slug: "tech-companies",
  name: "Tech Companies",
  title: "Cloud Phone Systems for Tech Companies | Atlantis",
  description:
    "Cloud phone systems for software and tech teams. Answer from your phone or computer, and on higher plans queue sales and support calls and connect calls to your CRM.",
  service: { name: "Phone Systems for Tech Companies", serviceType: "Cloud business phone systems for technology companies" },
  summary: "Run your phones in the cloud, with mobile, desktop and web apps and your CRM connected.",
  hero: {
    lead: "Phone Systems for Tech Companies",
    bold: "That Work Wherever Your Team Does",
    body: "Your team works from the office, from home or both, and new hires need a number on day one. Atlantis runs your phones in the cloud, with mobile, desktop and web apps and an admin portal for adding people as you grow.",
  },
  photo: {
    src: "/images/developer-on-headset-call-at-desk.jpg",
    alt: "Developer on a headset call at his desk",
  },
  banner: { src: "/images/tech-team-open-office-wide.jpg", alt: "Tech team working in an open office" },
  calls: {
    eyebrow: "Common Caller Needs",
    lead: "Send each caller",
    bold: "to the right team.",
    caption: "Common tech company calls and how each can be handled",
    items: [
      { caller: "“I’d like a demo.”", handled: `Send sales calls to the sales team, or to its queue ${planPhrase("Call queues")}.` },
      { caller: "“Something isn’t working.”", handled: `Route support calls to a queue for the next free engineer, ${planPhrase("Call queues")}.` },
      { caller: "“I have a billing question.”", handled: "Send billing questions to finance." },
      { caller: "“I’m a partner.”", handled: "Give partners and resellers their own menu option." },
      { caller: "“I’m calling outside your hours.”", handled: "Send late calls to voicemail or an on-call number." },
    ],
  },
  problems: {
    lead: "The phone problems tech teams know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The team is remote, hybrid or both",
        fix: "Answer from the mobile app, the desktop app or the web phone, with the company number showing on outgoing calls.",
        plan: planNote("Mobile app", ["Desktop app", "Desktop app and web phone"]),
        icon: "Globe",
      },
      {
        problem: "Sales and support share one line",
        fix: "An auto attendant splits the calls, and call queues send each one to the next free person on the right team.",
        plan: planNote("Auto attendant", "Call queues"),
        icon: "Signpost",
      },
      {
        problem: "Call data lives outside your CRM",
        fix: "CRM integrations and screen pops can bring caller details into your CRM (ask about yours), and webhooks send call data to your own apps.",
        plan: planNote(["CRM integrations", "CRM and screen pops"], ["Web hooks", "Webhooks"]),
        icon: "Database",
      },
      {
        problem: "Adding people takes too long",
        fix: `Add users and change settings in the admin portal, and import many users at once ${planPhrase("Bulk user import")}.`,
        plan: planNote("Admin portal", "Bulk user import"),
        icon: "UsersThree",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your team builds.",
    items: [
      {
        title: "Software companies",
        body: `Queue sales and support calls, and see caller details from your CRM before you answer, ${planPhrase("Call queues")}.`,
        icon: "Cloud",
      },
      {
        title: "IT and managed service providers",
        body: `Route support calls by skill ${planPhrase("Skill-based routing")}, and give urgent calls an after-hours menu option that forwards to an on-call engineer.`,
        icon: "Desktop",
      },
      {
        title: "Hardware and device makers",
        body: `Separate orders, support and partners, and track queue activity in call center reporting ${planPhrase("Call center reporting")}.`,
        icon: "Cpu",
      },
      {
        title: "Distributed teams",
        body: `Give everyone the company number on their phone, and on their laptop ${planPhrase("Desktop app")}, at home or in the office.`,
        icon: "Globe",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your company’s number.",
    intro: "These are the services that keep calls moving across a team that works anywhere.",
    items: [
      { title: "UCaaS", body: `Calls, video, chat and texting from one provider, under one business identity. Video and texting are ${planPhrase("Videoconferencing")}, team chat ${planPhrase("Team chat")}.`, href: "/ucaas" },
      { title: "Integrations", body: `Connect calls to your CRM ${planPhrase("CRM integrations")}, Microsoft Teams on Enterprise, and email.`, href: "/integrations" },
      { title: "AI Support Agent", body: "Add-ons that answer common questions (AI support agent) and create support tickets from calls (AI ticket creation).", href: "/ai-voice-agents/support-agent" },
      { title: "Business SMS", body: `Text customers from your business number, ${planPhrase("Business texting (SMS/MMS)")}. Only text customers who’ve agreed to receive texts.`, href: "/business-sms" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your team.",
    intro: `Need the desktop app, web phone and video? They’re ${planPhrase("Desktop app")}. Need sales or support queues and CRM integrations? They’re ${planPhrase("Call queues")}. Need webhooks, Teams integration or a custom setup? Ask about Enterprise. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Tech company phone", bold: "questions." },
  faqs: [
    {
      question: "Can we connect the phone system to our CRM?",
      answer: `Yes, ${planPhrase("CRM integrations")}. CRM integrations and screen pops show caller details as the call comes in. Ask about your CRM.`,
      link: { href: "/integrations", label: "See integrations" },
    },
    {
      question: "Can we send call data to our own tools?",
      answer: `Yes. Webhooks ${planPhrase("Web hooks")} send call data to your other apps.`,
    },
    {
      question: "Does it work with Microsoft Teams?",
      answer: "Yes. Enterprise includes Teams integrations, including Teams Direct Routing.",
    },
    {
      question: "How do we add a new hire?",
      answer:
        `Add them in the admin portal, and they can start on the mobile app, or on the desktop or web app ${planPhrase("Desktop app")}. Bulk user import is ${planPhrase("Bulk user import")}.`,
    },
    {
      question: "Can the team work without desk phones?",
      answer:
        `Yes. The mobile app comes ${planPhrase("Mobile app")}, and the desktop app and web phone are ${planPhrase("Desktop app")}. Desk phones are there if you want them.`,
      link: { href: "/products", label: "See our phones" },
    },
  ],
};
