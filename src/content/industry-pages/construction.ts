import type { IndustryPage } from "./types";

export const construction: IndustryPage = {
  slug: "construction",
  name: "Construction",
  title: "Construction Phone Systems for Contractors | Atlantis",
  description:
    "Phone systems for contractors and trades. Reach crews on site from the business number, route estimates and billing, and forward urgent calls after hours.",
  service: { name: "Construction Phone Systems", serviceType: "Business phone systems for construction companies" },
  summary: "Reach crews on the job site, with your business number on every call.",
  hero: {
    lead: "Construction Phone Systems",
    bold: "That Reach Your Crews on the Job Site",
    body: "Your office takes calls from clients, suppliers and inspectors while your team is spread across sites. Atlantis rings the right people wherever they’re working, and keeps your business number on every call.",
  },
  photo: {
    src: "/images/site-foreman-on-phone-at-framing-job.jpg",
    alt: "Site foreman on a cell phone at a house framing job",
  },
  banner: { src: "/images/construction-crew-reviewing-plans-on-site-wide.jpg", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Caller Questions",
    lead: "Send each caller",
    bold: "to the right crew.",
    caption: "Common construction calls and how each can be handled",
    items: [
      { caller: "“I’d like a quote.”", handled: "Send estimate requests to your estimator or sales team." },
      { caller: "“I’m a supplier with a delivery.”", handled: "Ring the site lead’s cell phone through the mobile app." },
      { caller: "“How is my project going?”", handled: "Give each project manager a direct extension clients can dial." },
      { caller: "“I have a question about an invoice.”", handled: "Send billing calls to the office." },
      { caller: "“Something’s wrong and you’re closed.”", handled: "Forward after-hours calls to the on-call number you choose." },
    ],
  },
  problems: {
    lead: "The phone problems contractors know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The office can’t reach the crew",
        fix: "The mobile app puts each foreman on the business system, so the office can transfer a call straight to their cell phone.",
        plan: "Included on every plan",
        icon: "HardHat",
      },
      {
        problem: "Client calls go to someone’s personal cell",
        fix: "Calls made from the mobile app show your business number, so the conversation stays with the company.",
        plan: "Included on every plan",
        icon: "DeviceMobile",
      },
      {
        problem: "One person in the office answers everything",
        fix: "An auto attendant sends estimates, billing and project calls to the right people, and ring groups ring several phones at once.",
        plan: "Auto attendant on every plan, ring groups on Pro and up",
        icon: "Signpost",
      },
      {
        problem: "Urgent calls come in after hours",
        fix: "Business hours routing forwards urgent calls to an on-call phone and sends the rest to voicemail.",
        plan: "Included on every plan",
        icon: "MoonStars",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your company builds.",
    items: [
      {
        title: "General contractors",
        body: "Keep project managers, supers and the office on one system, with calls transferred to whoever is on site.",
        icon: "HardHat",
      },
      {
        title: "Specialty trades",
        body: "Electrical, plumbing and HVAC companies can text photos and arrival times from the business number on Pro and up.",
        icon: "Wrench",
      },
      {
        title: "Builders and remodelers",
        body: "Give homeowners one number to call, and send their calls to the person running their job.",
        icon: "Hammer",
      },
      {
        title: "Multi-office contractors",
        body: "Dial extensions and transfer calls between offices and yards. Enterprise adds multi-site management.",
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the office and the job site.",
    intro: "These are the services that keep calls moving between the office and the field.",
    items: [
      { title: "Business VoIP", body: "Answer the business number from a cell phone on site or a desk phone in the office.", href: "/business-voip" },
      { title: "Business SMS", body: "Text customers photos, schedules and arrival times from your business number, on Pro and up.", href: "/business-sms" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the office.", href: "/hosted-voip-pbx" },
      { title: "POTS Line Replacement", body: "Plan ahead for the copper lines still running alarms and fax machines.", href: "/pots-line-replacement" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your company.",
    intro: "Small contractors often start with Basic, since the mobile app comes with every plan. Companies that need ring groups and texting usually choose Pro, and larger or multi-office companies can ask about Enterprise.",
  },
  faqTitle: { lead: "Construction phone", bold: "questions." },
  faqs: [
    {
      question: "Can field staff use the system from their cell phones?",
      answer:
        "Yes. Every plan includes the mobile app for iPhone and Android, so crews can make and take business calls on site.",
    },
    {
      question: "Will customers see our business number when crews call them?",
      answer: "Yes. Calls made from the mobile app show your business number, not the employee’s personal number.",
    },
    {
      question: "Can after-hours calls go to an on-call person?",
      answer:
        "Yes. Business hours routing can forward calls to the number you choose at night, on weekends and on holidays, or send them to voicemail.",
    },
    {
      question: "Can we text customers photos and updates?",
      answer:
        "Yes, on Pro and up. Send and receive texts, photos and files from your business number.",
      link: { href: "/business-sms", label: "Learn about business texting" },
    },
    {
      question: "Does the office need desk phones?",
      answer:
        "Not necessarily. Staff can use desk phones, the mobile app or, on Pro and up, the desktop app. Many offices mix desk phones and apps.",
      link: { href: "/products", label: "See our phones" },
    },
  ],
};
