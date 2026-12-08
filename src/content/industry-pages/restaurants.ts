import type { IndustryPage } from "./types";

export const restaurants: IndustryPage = {
  slug: "restaurants",
  name: "Restaurants",
  title: "Restaurant Phone Systems for Busy Dining Rooms | Atlantis",
  description:
    "Phone systems for restaurants and cafés. Answer hours and directions automatically, ring the host stand for reservations and route takeout and catering calls.",
  service: { name: "Restaurant Phone Systems", serviceType: "Business phone systems for restaurants" },
  summary: "Answer the common questions automatically and ring the host stand for the rest.",
  hero: {
    lead: "Restaurant Phone Systems",
    bold: "That Answer While Your Team Serves",
    body: "The phone rings hardest when the dining room is full. Atlantis answers the questions every restaurant gets, from hours to directions, and rings the host stand when a caller needs a person.",
  },
  photo: {
    src: "/images/host-taking-reservation-on-restaurant-phone.jpg",
    alt: "Restaurant host taking a reservation on the phone",
  },
  banner: { src: "/images/restaurant-dining-room-guests-wide.jpg" },
  calls: {
    eyebrow: "Common Diner Calls",
    lead: "Send each caller",
    bold: "to the right station.",
    caption: "Common restaurant calls and how each can be handled",
    items: [
      { caller: "“What time do you open?”", handled: "Share your hours and address in the greeting." },
      { caller: "“Can I book a table?”", handled: "Ring the host stand or a reservations line." },
      { caller: "“I’d like to order takeout.”", handled: "Send order calls to the takeout station." },
      { caller: "“Do you cater events?”", handled: "Give catering its own menu option and voicemail." },
      { caller: "“Can I speak to the manager?”", handled: "Ring the manager’s cell phone through the mobile app." },
    ],
  },
  problems: {
    lead: "The phone problems restaurants know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The phone rings in the middle of the rush",
        fix: "An auto attendant shares your hours, address and parking, so only the calls that need a person ring through.",
        plan: "Included on every plan",
        icon: "ForkKnife",
      },
      {
        problem: "Takeout calls tie up the host",
        fix: "Ring groups ring the takeout station and the host stand together, so whoever is free answers.",
        plan: "Included on Pro and up",
        icon: "Hourglass",
      },
      {
        problem: "Callers don’t know you’re closed",
        fix: "Business hours routing plays a closed message, and you can change the greeting for holidays from a desk phone.",
        plan: "Included on every plan",
        icon: "MoonStars",
      },
      {
        problem: "Catering and event enquiries get lost",
        fix: "A menu option for catering sends those calls to a voicemail box that goes to email, so the right person follows up.",
        plan: "Included on every plan",
        icon: "Voicemail",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your restaurant runs.",
    items: [
      {
        title: "Full-service restaurants",
        body: "Ring the host stand for reservations, and keep the rest of the dining room free of phone calls.",
        icon: "ForkKnife",
      },
      {
        title: "Quick service and takeout",
        body: "Send order calls to the takeout station, and text customers when their order is ready on Pro and up.",
        icon: "Hamburger",
      },
      {
        title: "Cafés and bakeries",
        body: "Start on Basic with an auto attendant and the mobile app, so the owner can answer from anywhere.",
        icon: "Coffee",
      },
      {
        title: "Restaurant groups",
        body: "Put every location on one system and transfer calls between them. Enterprise adds multi-site management.",
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the host stand phone.",
    intro: "These are the services that keep calls moving while your team serves.",
    items: [
      { title: "AI Receptionist", body: "An add-on that answers common questions and passes callers to your team.", href: "/ai-voice-agents/ai-receptionist" },
      { title: "Business SMS", body: "Text guests when a table or order is ready, from your business number on Pro and up.", href: "/business-sms" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the back office.", href: "/hosted-voip-pbx" },
      { title: "Business Phones", body: "Desk and cordless phones for the host stand, the kitchen and the office.", href: "/products" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your restaurant.",
    intro: "Single restaurants often start with Basic or Pro. Pro adds ring groups and texting, and restaurant groups can ask about Enterprise for multi-site management.",
  },
  faqTitle: { lead: "Restaurant phone", bold: "questions." },
  faqs: [
    {
      question: "Can the phone system share our hours and address?",
      answer:
        "Yes. The auto attendant greeting can share your hours, address and anything else callers often ask, before the call rings through.",
    },
    {
      question: "Can calls ring the host stand and the takeout station together?",
      answer: "Yes, on Pro and up. Ring groups ring several phones at once or in order.",
    },
    {
      question: "Can we text guests when their order is ready?",
      answer: "Yes, on Pro and up. Send and receive texts, photos and files from your business number.",
      link: { href: "/business-sms", label: "Learn about business texting" },
    },
    {
      question: "Can we change our hours for holidays?",
      answer:
        "Yes. Set holiday hours in business hours routing, and record or switch greetings from a desk phone or online.",
    },
    {
      question: "Can an AI agent answer calls when we’re busy?",
      answer:
        "Yes. AI agents are an add-on on every plan. An AI receptionist can answer common questions and pass callers to your team.",
      link: { href: "/ai-voice-agents/ai-receptionist", label: "Learn about the AI receptionist" },
    },
  ],
};
