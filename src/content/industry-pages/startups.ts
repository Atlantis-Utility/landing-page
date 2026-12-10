import { planNote, planPhrase, startingPrice } from "../plan-availability";
import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const startups: IndustryPage = {
  slug: "startups",
  name: "Startups",
  title: "Startup Phone Systems That Grow With You | Atlantis",
  description:
    "Phone systems for startups. Get a business number on your cell phone, sound established with an auto attendant and add people and features as you grow.",
  service: { name: "Startup Phone Systems", serviceType: "Business phone systems for startups" },
  summary: "Start with a business number and the mobile app, and grow from there.",
  hero: {
    lead: "Phone Systems for Startups",
    bold: "That Grow From Day One",
    body: "You need to sound established before you have an office, and you don’t want to buy equipment you’ll outgrow. Start with a business number and the mobile app, and add people and features as the company grows.",
  },
  photo: {
    src: "/images/startup-founder-on-phone-with-laptop.jpg",
    alt: "Startup founder on a phone call with a laptop open",
  },
  banner: { src: "/images/startup-team-coworking-space-wide.jpg", alt: "Startup team working in a coworking space" },
  calls: {
    eyebrow: "Common Caller Needs",
    lead: "Send each caller",
    bold: "to the right founder.",
    caption: "Common startup calls and how each can be handled",
    items: [
      { caller: "“I’m interested in your product.”", handled: "Ring the founder’s cell phone or the sales team." },
      { caller: "“I need help with my account.”", handled: "Give support its own menu option." },
      { caller: "“I’d like to talk about a partnership.”", handled: "Send partner calls to the founders." },
      { caller: "“I have a billing question.”", handled: "Send it to whoever handles billing." },
      { caller: "“I’m calling outside your hours.”", handled: "Send the call to voicemail and the message to email." },
    ],
  },
  problems: {
    lead: "The phone problems startups know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Founders hand out their personal cell number",
        fix: "The mobile app puts a business number on your own phone, so you don’t have to hand out your personal one.",
        plan: planNote("Mobile app"),
        icon: "DeviceMobile",
      },
      {
        problem: "There’s no office yet",
        fix: `You don’t need desk phones. Answer from the mobile app, or from the desktop app and web phone ${planPhrase("Desktop app")}.`,
        plan: planNote("Mobile app", ["Desktop app", "Desktop app and web phone"]),
        icon: "Globe",
      },
      {
        problem: "A small team covers every call",
        fix: "An auto attendant gives callers a menu, so a team of three sounds organized, and ring groups share the calls.",
        plan: planNote("Auto attendant", ["Ring groups and hunt groups", "Ring groups"]),
        icon: "Signpost",
      },
      {
        problem: "Today’s setup won’t fit next year",
        fix: "Add users from the admin portal as you hire, and move to a plan with more features when you need them.",
        plan: `Plans start at ${startingPrice} per user, per month`,
        icon: "RocketLaunch",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your startup grows.",
    items: [
      {
        title: "Founders",
        body: `Start with a business number, an auto attendant and the mobile app, included ${planPhrase("Auto attendant")}.`,
        icon: "Lightbulb",
      },
      {
        title: "Early teams",
        body: "Move to Pro for texting, video, ring groups and the desktop app.",
        icon: "RocketLaunch",
      },
      {
        title: "Remote-first companies",
        body: `Give everyone the company number on their phone, and on their laptop ${planPhrase("Desktop app")}, wherever they work in the US.`,
        icon: "Globe",
      },
      {
        title: "Scaling teams",
        body: `Add call queues and CRM integrations, ${planPhrase("Call queues")}, when sales and support take off.`,
        icon: "ChartLineUp",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your first business number.",
    intro: "These are the services that grow with you from the first hire.",
    items: [
      { title: "Business VoIP", body: `Answer your business number from a cell phone or desk phone, or from a laptop ${planPhrase("Desktop app")}.`, href: "/business-voip" },
      { title: "UCaaS", body: `Calls, video, chat and texting from one provider, under one business identity. Video and texting are ${planPhrase("Videoconferencing")}, team chat ${planPhrase("Team chat")}.`, href: "/ucaas" },
      { title: "Business SMS", body: `Text customers from your business number, ${planPhrase("Business texting (SMS/MMS)")}. Only text customers who’ve agreed to receive texts.`, href: "/business-sms" },
      { title: "AI Receptionist", body: "An add-on that greets callers and sends them to the right person.", href: "/ai-voice-agents/ai-receptionist" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your startup.",
    intro: `Need a business number, an auto attendant and the mobile app? They’re ${planPhrase("Auto attendant")}. Need texting and video? They’re ${planPhrase("Videoconferencing")}. Need call queues and CRM integrations as sales and support grow? They’re ${planPhrase("Call queues")}. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Startup phone", bold: "questions." },
  faqs: [
    {
      question: "Do we need desk phones?",
      answer:
        `No. The mobile app comes ${planPhrase("Mobile app")}, and the desktop app and web phone are ${planPhrase("Desktop app")}. Add desk phones whenever you want them.`,
    },
    {
      question: "Can we get a toll-free number?",
      answer: `Yes. Every plan includes one free toll-free number, and more are available ${planPhrase("Toll-free numbers")}.`,
    },
    {
      question: "Will callers see our business number when we call from a cell phone?",
      answer: "Yes. Calls made from the mobile app show your business number.",
    },
    {
      question: "Can we change plans as we grow?",
      answer: "Yes. Talk to us when you need features from another plan, and we’ll help you move.",
      link: { href: "/pricing#compare", label: "Compare plans" },
    },
    keepNumbersFaq("Can we bring a number we already have?"),
  ],
};
