import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const autoShops: IndustryPage = {
  slug: "auto-shops",
  name: "Auto Shops",
  title: "Auto Shop Phone Systems for Repair Shops | Atlantis",
  description:
    "Phone systems for auto repair shops and service departments. Separate appointment, status and parts calls, ring the bay and text customers updates.",
  service: { name: "Auto Shop Phone Systems", serviceType: "Business phone systems for auto repair shops" },
  summary: "Separate appointment, status and parts calls, and text updates from the shop.",
  hero: {
    lead: "Auto Shop Phone Systems",
    bold: "That Answer While You’re Under the Hood",
    body: "Customers call about appointments, repair status and parts while your techs are in the bay and your service writer is at the counter. Atlantis separates those calls and lets you text updates from the shop’s number.",
  },
  photo: {
    src: "/images/mechanic-on-phone-at-repair-shop-computer.jpg",
    alt: "Mechanic on the phone at the repair shop computer",
  },
  banner: { src: "/images/auto-repair-shop-service-bays-wide.jpg", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Customer Calls",
    lead: "Send each customer",
    bold: "to the right person.",
    caption: "Common auto shop calls and how each can be handled",
    items: [
      { caller: "“Can I book an appointment?”", handled: "Send scheduling calls to the service desk." },
      { caller: "“Is my car ready?”", handled: "Ring the service writer, or text the customer an update." },
      { caller: "“Do you have this part?”", handled: "Send parts questions to the parts counter." },
      { caller: "“How much will the repair cost?”", handled: "Ring the service writer’s phone or cell phone." },
      { caller: "“I’m calling after you’ve closed.”", handled: "Play your hours and send the call to voicemail." },
    ],
  },
  problems: {
    lead: "The phone problems shops know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The phone rings while everyone is working on cars",
        fix: "An auto attendant separates appointments, repair status and parts, so each call goes to the person who can answer it.",
        plan: "Included on every plan",
        icon: "Wrench",
      },
      {
        problem: "Customers keep calling for an update",
        fix: "Text customers repair updates, photos and pickup times from the shop’s number.",
        plan: "Included on Pro and up",
        icon: "ChatText",
      },
      {
        problem: "Calls ring at the counter and nowhere else",
        fix: "Ring groups ring the counter and a phone in the bay together, and paging reaches techs on the floor.",
        plan: "Included on Pro and up",
        icon: "SpeakerHigh",
      },
      {
        problem: "Customers call after closing",
        fix: "Business hours routing plays your hours and sends the call to a voicemail that arrives by email in the morning.",
        plan: "Included on every plan",
        icon: "MoonStars",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your shop runs.",
    items: [
      {
        title: "Independent repair shops",
        body: "Start with an auto attendant and the mobile app, and add texting and ring groups on Pro.",
        icon: "Wrench",
      },
      {
        title: "Dealership service departments",
        body: "Separate service, parts and sales, and queue service calls on busy mornings with Premium.",
        icon: "Car",
      },
      {
        title: "Tire and quick service shops",
        body: "Share hours and wait times in the greeting, and ring the counter when a caller needs a person.",
        icon: "Gauge",
      },
      {
        title: "Shops with several locations",
        body: "Transfer calls between shops with an extension. Enterprise adds multi-site management.",
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the service desk phone.",
    intro: "These are the services that keep calls moving while your techs work.",
    items: [
      { title: "Business SMS", body: "Text customers repair updates and photos from the shop’s number, on Pro and up.", href: "/business-sms" },
      { title: "AI Scheduling Agent", body: "An add-on that books, moves and cancels appointments by phone.", href: "/ai-voice-agents/scheduling-agent" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the back office.", href: "/hosted-voip-pbx" },
      { title: "Business Phones", body: "Desk and cordless phones for the counter, the office and the bay.", href: "/products" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your shop.",
    intro: "Most shops choose Pro, which adds texting, ring groups and paging. Busy service departments often choose Premium for call queues, and shops with several locations can ask about Enterprise.",
  },
  faqTitle: { lead: "Auto shop phone", bold: "questions." },
  faqs: [
    {
      question: "Can we text customers when their car is ready?",
      answer: "Yes, on Pro and up. Send texts, photos and files from the shop’s number.",
      link: { href: "/business-sms", label: "Learn about business texting" },
    },
    {
      question: "Can the phone ring in the bay?",
      answer:
        "Yes. Ring groups on Pro and up ring the counter and a phone in the bay together, and cordless phones can move with your team.",
    },
    {
      question: "Can an AI agent book appointments?",
      answer:
        "Yes. AI agents are an add-on on every plan, and the AI scheduling agent books, moves and cancels appointments by phone.",
      link: { href: "/ai-voice-agents/scheduling-agent", label: "Learn about the AI scheduling agent" },
    },
    {
      question: "What happens to calls after we close?",
      answer:
        "Business hours routing plays your closed message and sends the call to voicemail, which can arrive in your email.",
    },
    keepNumbersFaq("Can we keep our shop’s phone number?"),
  ],
};
