import type { IndustryPage } from "./types";

export const hospitality: IndustryPage = {
  slug: "hospitality",
  name: "Hospitality",
  title: "Hospitality Phone Systems for Hotels and Inns | Atlantis",
  description:
    "Phone systems for hotels, inns and venues. Send reservations, housekeeping and event calls to the right desk, and keep staff in touch across the property.",
  service: { name: "Hospitality Phone Systems", serviceType: "Business phone systems for hotels and hospitality businesses" },
  summary: "Send guests to the right desk and keep staff in touch across the property.",
  hero: {
    lead: "Hospitality Phone Systems",
    bold: "That Get Guests the Right Answer",
    body: "Guests call about reservations, directions and requests at every hour, and your team is already busy with the guests in front of them. Atlantis sends each call to the right desk and keeps staff connected across the property.",
  },
  photo: {
    src: "/images/hotel-receptionist-answering-guest-call.jpg",
    alt: "Hotel receptionist answering a guest call at the front desk",
  },
  banner: { src: "/images/hotel-front-desk-guest-wide.jpg", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Guest Calls",
    lead: "Send each guest",
    bold: "to the right desk.",
    caption: "Common guest calls and how each can be handled",
    items: [
      { caller: "“I’d like to make a reservation.”", handled: "Send booking calls to reservations or the front desk." },
      { caller: "“What time is check-in?”", handled: "Answer it in the auto attendant greeting." },
      { caller: "“Could we get more towels?”", handled: "Ring housekeeping on its own extension." },
      { caller: "“I’m planning an event.”", handled: "Give events and catering their own menu option." },
      { caller: "“I’m arriving late tonight.”", handled: "Overnight calls ring the night desk or an on-duty phone." },
    ],
  },
  problems: {
    lead: "The phone problems properties know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The front desk is on the phone while guests wait",
        fix: "An auto attendant answers common questions and sends reservation, housekeeping and event calls to their own team.",
        plan: "Included on every plan",
        icon: "Bed",
      },
      {
        problem: "Staff are spread across the property",
        fix: "Intercom and phone paging reach housekeeping, maintenance and the kitchen, and cordless phones move with your staff.",
        plan: "Intercom and paging on Pro and up",
        icon: "SpeakerHigh",
      },
      {
        problem: "Busy periods leave callers ringing",
        fix: "Ring groups ring several phones at once, and call queues hold callers in line for the next free person.",
        plan: "Ring groups on Pro and up, call queues on Premium and up",
        icon: "Hourglass",
      },
      {
        problem: "Overnight calls have nowhere to go",
        fix: "Business hours routing sends late calls to the night desk or an on-call phone.",
        plan: "Included on every plan",
        icon: "MoonStars",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your property runs.",
    items: [
      {
        title: "Hotels and motels",
        body: "Separate reservations, the front desk and housekeeping, and queue calls when the lines are busy.",
        icon: "Bed",
      },
      {
        title: "Inns and bed and breakfasts",
        body: "Answer from the front desk or the mobile app, so a small team doesn’t have to stay by one phone.",
        icon: "HouseLine",
      },
      {
        title: "Event venues",
        body: "Give events and catering their own line and voicemail, and text planners from your business number on Pro and up.",
        icon: "CalendarCheck",
      },
      {
        title: "Groups of properties",
        body: "Dial extensions and transfer calls between properties on one system. Enterprise adds multi-site management.",
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the front desk phone.",
    intro: "These are the services that keep guest calls moving across your property.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the back office.", href: "/hosted-voip-pbx" },
      { title: "Business Phones", body: "Desk and cordless phones for the front desk, the office and staff on the move.", href: "/products" },
      { title: "AI Receptionist", body: "An add-on that greets callers at busy times and sends them to the right desk.", href: "/ai-voice-agents/ai-receptionist" },
      { title: "Business SMS", body: "Text guests confirmations and directions from your business number, on Pro and up.", href: "/business-sms" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your property.",
    intro: "Small properties often start with Basic or Pro. Pro adds intercom and paging, Premium adds call queues for busy reservation lines, and groups of properties can ask about Enterprise.",
  },
  faqTitle: { lead: "Hospitality phone", bold: "questions." },
  faqs: [
    {
      question: "Can guests reach the right department without the front desk?",
      answer:
        "Yes. An auto attendant on every plan lets callers choose reservations, housekeeping, events or another department from a menu.",
    },
    {
      question: "Can staff page each other across the property?",
      answer:
        "Yes. Intercom and phone paging come with Pro and up, and overhead paging is available as an add-on.",
    },
    {
      question: "Can you connect guest room phones?",
      answer:
        "Ask us. Guest room phones and links to property management systems depend on your setup, so we’ll go through what you have before you switch.",
    },
    {
      question: "What happens to calls overnight?",
      answer:
        "You decide. Business hours routing can ring the night desk, forward to an on-duty phone or send calls to voicemail.",
    },
    {
      question: "Can we text guests?",
      answer: "Yes, on Pro and up. Send and receive texts, photos and files from your business number.",
      link: { href: "/business-sms", label: "Learn about business texting" },
    },
  ],
};
