import { planNote, planPhrase } from "../plan-availability";
import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const realEstate: IndustryPage = {
  slug: "real-estate",
  name: "Real Estate",
  title: "Real Estate Phone Systems for Brokerages | Atlantis",
  description:
    `Phone systems for brokerages, agents and property managers. Take calls on your cell with the business number, text ${planPhrase("Business texting (SMS/MMS)")}, and route leads to the right agent.`,
  service: { name: "Real Estate Phone Systems", serviceType: "Business phone systems for real estate brokerages" },
  summary: "Help agents stay reachable at showings, with the business number on their calls.",
  hero: {
    lead: "Real Estate Phone Systems",
    bold: "That Keep Agents Reachable Away From the Desk",
    body: "Agents spend the day at showings, listings and closings, and a buyer may call the next agent if no one picks up. Atlantis puts your business number on your agents’ cell phones, so calls reach them away from the office.",
  },
  photo: {
    src: "/images/realtor-on-phone-outside-listed-home.jpg",
    alt: "Real estate agent on a phone call outside a home for sale",
  },
  banner: { src: "/images/realtor-showing-couple-new-home-wide.jpg", alt: "Real estate agent showing a couple around a new home" },
  calls: {
    eyebrow: "Common Caller Questions",
    lead: "Send each caller",
    bold: "to the right agent.",
    caption: "Common real estate calls and how each can be handled",
    items: [
      { caller: "“I’m calling about a listing.”", handled: `Ring the listing agent, or a ring group of agents ${planPhrase("Ring groups and hunt groups")}.` },
      { caller: "“I want to sell my home.”", handled: "Give sellers their own menu option for your listing team." },
      { caller: "“Is my agent available?”", handled: "Callers can find any agent by name in the company directory." },
      { caller: "“I’m a tenant with a maintenance issue.”", handled: "Send property management calls to the property management team." },
      { caller: "“I’m calling on the weekend.”", handled: "Weekend routing sends the call to the agent on duty." },
    ],
  },
  problems: {
    lead: "The phone problems brokerages know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Agents miss calls while they’re out showing homes",
        fix: "The mobile app rings agents’ cell phones on the business line, and simultaneous ring rings the desk phone and cell phone together.",
        plan: planNote("Mobile app", ["Simultaneous ring", "simultaneous ring"]),
        icon: "DeviceMobile",
      },
      {
        problem: "Clients only have an agent’s personal number",
        fix: `Calls from the app show your business number. Business texting from the app is available ${planPhrase("Business texting (SMS/MMS)")}. Only text clients who’ve agreed to receive texts, and honor opt-out requests.`,
        plan: planNote("Mobile app", ["Business texting (SMS/MMS)", "business texting"]),
        icon: "ChatText",
      },
      {
        problem: "New leads go cold in voicemail",
        fix: "Find me / follow me rings several numbers in order until someone answers, and ring groups share incoming leads across the team.",
        plan: planNote(["Find me / follow me", "Find me / follow me"], ["Ring groups and hunt groups", "ring groups"]),
        icon: "Hourglass",
      },
      {
        problem: "Weekend calls have nowhere to go",
        fix: "Business hours routing handles weekends and holidays its own way, sending calls to the agent on duty or to voicemail.",
        plan: planNote("Business hours routing"),
        icon: "CalendarCheck",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your business sells.",
    items: [
      {
        title: "Residential brokerages",
        body: `Share buyer and seller leads with ring groups ${planPhrase("Ring groups and hunt groups")}, and keep your agents on the brokerage’s number.`,
        icon: "HouseLine",
      },
      {
        title: "Commercial real estate",
        body: `Give brokers direct extensions for the clients and owners they work with, and hold video calls with clients ${planPhrase("Videoconferencing")}.`,
        icon: "Buildings",
      },
      {
        title: "Property management",
        body: "Separate tenants, owners and maintenance in the menu, and send after-hours issues to an on-call phone.",
        icon: "Key",
      },
      {
        title: "Independent agents",
        body: "Start on Basic with the mobile app and a business number, and add texting when you move to Pro.",
        icon: "MapPin",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your agents’ phones.",
    intro: "These are the services that keep leads and clients moving to the right agent.",
    items: [
      { title: "Business VoIP", body: `Answer the business number from a cell phone, a desk phone or, ${planPhrase("Desktop app")}, a computer.`, href: "/business-voip" },
      { title: "Business SMS", body: `Text photos, documents and showing times from your business number, ${planPhrase("Business texting (SMS/MMS)")}. Only text clients who’ve agreed to receive texts.`, href: "/business-sms" },
      { title: "AI Receptionist", body: "An add-on that greets callers and sends them to the right agent.", href: "/ai-voice-agents/ai-receptionist" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud for the whole brokerage.", href: "/hosted-voip-pbx" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your team.",
    intro: "Need texting? Start with Pro. Need more texts, or call queues for a larger team? Look at Premium. Multi-office brokerages can ask about Enterprise for multi-site management.",
  },
  faqTitle: { lead: "Real estate phone", bold: "questions." },
  faqs: [
    {
      question: "Can agents use their own cell phones?",
      answer:
        "Yes. Every plan includes the mobile app for iPhone and Android. Calls made from the app show your business number, not the agent’s personal one.",
    },
    {
      question: "Can agents text clients from the business number?",
      answer:
        "Yes, on Pro and up. Pro includes 250 texts a month and Premium includes 1,000, with photos and files. More texts are available as an add-on. Only text clients who’ve agreed to receive texts, and honor opt-out requests.",
      link: { href: "/business-sms", label: "Learn about business texting" },
    },
    {
      question: "What happens to an agent’s line when they leave?",
      answer:
        "Business numbers stay with your account, not the agent’s personal phone. Ask us to move the extension and its number to someone else.",
    },
    {
      question: "Can weekend calls reach the agent on duty?",
      answer:
        "Yes. Business hours routing can send weekend and holiday calls to a different person or number than weekday calls.",
    },
    keepNumbersFaq(),
  ],
};
