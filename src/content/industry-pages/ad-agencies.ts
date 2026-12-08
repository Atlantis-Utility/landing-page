import type { IndustryPage } from "./types";

export const adAgencies: IndustryPage = {
  slug: "ad-agencies",
  name: "Ad Agencies",
  title: "Phone Systems for Ad and Marketing Agencies | Atlantis",
  description:
    "Phone systems for ad, media and PR agencies. Give each account team a line, hold client reviews over video and track calls by client for billing.",
  service: { name: "Agency Phone Systems", serviceType: "Business phone systems for advertising agencies" },
  summary: "Keep clients close to their account team, in the office or away from it.",
  hero: {
    lead: "Phone Systems for Ad Agencies",
    bold: "That Keep Clients Close to Their Account Team",
    body: "Clients expect to reach their account team the moment something changes, and your people are in reviews, shoots and meetings. Atlantis gives each team a line, rings them wherever they are and brings video into the same system.",
  },
  photo: {
    src: "/images/agency-director-on-desk-phone-in-studio.jpg",
    alt: "Agency director on a desk phone in a creative studio",
  },
  banner: { src: "/images/ad-agency-team-reviewing-campaign-wide.jpg" },
  calls: {
    eyebrow: "Common Client Calls",
    lead: "Send each client",
    bold: "to the right team.",
    caption: "Common agency calls and how each can be handled",
    items: [
      { caller: "“I need my account manager.”", handled: "Reach them by direct extension or the directory." },
      { caller: "“We’d like to talk about a new project.”", handled: "Send new business calls to your new business lead." },
      { caller: "“Can we move today’s review?”", handled: "Ring the whole account team with a ring group." },
      { caller: "“Who handles media buying?”", handled: "Give each department its own menu option." },
      { caller: "“I’m calling about an invoice.”", handled: "Send billing questions to finance." },
    ],
  },
  problems: {
    lead: "The phone problems agencies know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Clients can’t reach their team",
        fix: "Ring groups ring everyone on an account at once, so a client call never depends on one person being free.",
        plan: "Included on Pro and up",
        icon: "UsersThree",
      },
      {
        problem: "Your team works in the office, at home and on set",
        fix: "Answer from the mobile app, the desktop app or the web phone, with the agency’s number showing on every call.",
        plan: "Mobile app on every plan, desktop app and web phone on Pro and up",
        icon: "DeviceMobile",
      },
      {
        problem: "Client reviews happen across too many tools",
        fix: "Videoconferencing runs client reviews on the same system as your calls, chat and texts.",
        plan: "Included on Pro and up",
        icon: "VideoCamera",
      },
      {
        problem: "Time on client calls doesn’t get billed",
        fix: "Account codes tag calls by client or project, ready for billing and reporting.",
        plan: "Included on Premium and up",
        icon: "Calculator",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your agency works.",
    items: [
      {
        title: "Creative agencies",
        body: "Give each account team a ring group, and run reviews over video on Pro and up.",
        icon: "Palette",
      },
      {
        title: "Media buying agencies",
        body: "Route media, billing and client services separately, and track calls by client on Premium.",
        icon: "ChartBar",
      },
      {
        title: "PR and communications",
        body: "Stay reachable on the agency’s number from anywhere, including after hours when news breaks.",
        icon: "Megaphone",
      },
      {
        title: "Digital and web studios",
        body: "Work from the desktop app and web phone, and connect calls to your CRM on Premium and up.",
        icon: "Desktop",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your client lines.",
    intro: "These are the services that keep client calls and reviews in one place.",
    items: [
      { title: "UCaaS", body: "Calls, video, chat and texting from one provider, under one business identity.", href: "/ucaas" },
      { title: "Integrations", body: "Connect calls to your CRM, Microsoft Teams and email.", href: "/integrations" },
      { title: "Business VoIP", body: "Answer the agency’s number from a cell phone, desk phone or computer.", href: "/business-voip" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the office.", href: "/hosted-voip-pbx" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your agency.",
    intro: "Most agencies start with Pro, which adds video, ring groups and the desktop app. Agencies that bill by the call often choose Premium, and larger agencies can ask about Enterprise.",
  },
  faqTitle: { lead: "Agency phone", bold: "questions." },
  faqs: [
    {
      question: "Can each client have a line for their account team?",
      answer:
        "Yes. Ring groups on Pro and up ring the whole team at once, and extra phone numbers are available as an add-on if a client needs its own number.",
    },
    {
      question: "Can we hold video reviews with clients?",
      answer: "Yes. Videoconferencing is included on Pro and up.",
    },
    {
      question: "Can we track calls by client?",
      answer: "Yes, on Premium and up. Account code tracking tags calls by client or project for billing and reporting.",
    },
    {
      question: "Does it work with Microsoft Teams?",
      answer: "Yes. Enterprise includes Teams integrations, including Teams Direct Routing.",
      link: { href: "/integrations", label: "See integrations" },
    },
    {
      question: "Can staff answer from home?",
      answer:
        "Yes. Every plan includes the mobile app, and Pro and up add the desktop app and web phone. Calls show the agency’s number.",
    },
  ],
};
