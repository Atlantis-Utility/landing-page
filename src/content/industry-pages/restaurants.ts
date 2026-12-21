import { planNote, planPhrase } from "../plan-availability";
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
    body: "The phone rings hardest when the dining room is full. Atlantis answers the questions restaurants often get, from hours to directions, and rings the host stand when a caller needs a person.",
  },
  photo: {
    src: "/images/host-taking-reservation-on-restaurant-phone.jpg",
    alt: "Restaurant host taking a reservation on the phone",
  },
  banner: { src: "/images/restaurant-dining-room-guests-wide.jpg", alt: "Guests dining in a restaurant dining room" },
  calls: {
    eyebrow: "Common Diner Calls",
    lead: "Send each caller",
    bold: "to the right station.",
    caption: "Common restaurant calls and how each can be handled",
    items: [
      { caller: "“What time do you open?”", handled: "Share your hours and address in the greeting." },
      { caller: "“Can I book a table?”", handled: "Ring the host stand or a reservations line." },
      { caller: "“I’d like to order takeout.”", handled: "Send order calls to the takeout station." },
      { caller: "“Do you cater events?”", handled: "Give catering its own menu option that rings your catering manager." },
      { caller: "“Can I speak to the manager?”", handled: "Ring the manager’s cell phone through the mobile app." },
    ],
  },
  problems: {
    lead: "The phone problems restaurants know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The phone rings in the middle of the rush",
        fix: "An auto attendant shares your hours, address and parking, so fewer calls need a person to answer.",
        plan: planNote("Auto attendant"),
        icon: "ForkKnife",
      },
      {
        problem: "Takeout calls tie up the host",
        fix: "Ring groups ring the takeout station and the host stand together, so whoever is free answers.",
        plan: planNote(["Ring groups and hunt groups", "Ring groups"]),
        icon: "Hourglass",
      },
      {
        problem: "Callers don’t know you’re closed",
        fix: "Business hours routing plays a closed message, and you can change the greeting for holidays from a desk phone.",
        plan: planNote("Business hours routing"),
        icon: "MoonStars",
      },
      {
        problem: "Catering and event enquiries get lost",
        fix: "A menu option for catering rings your catering manager, and voicemails go to their email so they can follow up.",
        plan: planNote("Voicemail to email"),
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
        body: `Send order calls to the takeout station, and text customers when their order is ready, ${planPhrase("Business texting (SMS/MMS)")}.`,
        icon: "Hamburger",
      },
      {
        title: "Cafés and bakeries",
        body: `The auto attendant and the mobile app come ${planPhrase("Auto attendant")}, so the owner can answer from anywhere.`,
        icon: "Coffee",
      },
      {
        title: "Restaurant groups",
        body: `Put your locations on one system and transfer calls between them. Multi-site management is ${planPhrase("Multi-site management")}.`,
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the host stand phone.",
    intro: "These are the services that keep calls moving while your team serves.",
    items: [
      { title: "AI Receptionist", body: "An add-on that greets callers and sends them to the right person on your team.", href: "/ai-voice-agents/ai-receptionist" },
      { title: "Business SMS", body: `Text guests when a table or order is ready, from your business number ${planPhrase("Business texting (SMS/MMS)")}. Only text guests who’ve agreed to receive texts.`, href: "/business-sms" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the back office.", href: "/hosted-voip-pbx" },
      { title: "Business Phones", body: "Desk and cordless phones for the host stand, the kitchen and the office.", href: "/products" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your restaurant.",
    intro: `Need ring groups and texting? They’re ${planPhrase("Ring groups and hunt groups")}. Running a restaurant group from one portal? Multi-site management is ${planPhrase("Multi-site management")}. Not sure which plan fits? We’ll help you pick.`,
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
      answer: `Yes, ${planPhrase("Ring groups and hunt groups")}. Ring groups ring several phones at once or in order.`,
    },
    {
      question: "Can we text guests when their order is ready?",
      answer: `Yes, ${planPhrase("Business texting (SMS/MMS)")}. Send and receive texts, photos and files from your business number. Only text customers who’ve agreed to receive texts, and honor opt-out requests.`,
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
        `Yes. AI agents are available ${planPhrase("AI receptionist")} on every plan. An AI receptionist can greet callers and send them to the right person on your team.`,
      link: { href: "/ai-voice-agents/ai-receptionist", label: "Learn about the AI receptionist" },
    },
  ],
};
