import { planNote, planPhrase, startingPrice } from "../plan-availability";
import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const nonProfit: IndustryPage = {
  slug: "non-profit",
  name: "Nonprofit",
  title: "Nonprofit Phone Systems for Teams and Volunteers | Atlantis",
  description:
    "Phone systems for nonprofits. Route donor, volunteer and program calls, keep staff reachable from any location, and start with the features you need.",
  service: { name: "Nonprofit Phone Systems", serviceType: "Business phone systems for nonprofit organizations" },
  summary: "Start with what you need and keep staff and volunteers reachable.",
  hero: {
    lead: "Nonprofit Phone Systems",
    bold: "That Keep Your Team Reachable on a Budget",
    body: "Your staff and volunteers work from the office, from home and out in the community, and every dollar matters. Atlantis gives you a business phone system that starts with what you need and grows with your programs.",
  },
  photo: {
    src: "/images/food-bank-coordinator-on-phone.jpg",
    alt: "Food bank coordinator on a phone call",
  },
  banner: { src: "/images/volunteer-sorting-donations-wide.jpg", alt: "Volunteer sorting donations" },
  calls: {
    eyebrow: "Common Caller Questions",
    lead: "Send each caller",
    bold: "to the right person.",
    caption: "Common nonprofit calls and how each can be handled",
    items: [
      { caller: "“I’d like to make a donation.”", handled: "Send donation calls to your development team." },
      { caller: "“I want to volunteer.”", handled: "Give volunteers their own menu option that rings your volunteer coordinator." },
      { caller: "“I need help from your services.”", handled: "Route clients to the right program team." },
      { caller: "“When are you open?”", handled: "Share your hours in the greeting." },
      { caller: "“I’m calling for the director.”", handled: "Reach them by direct extension or the directory." },
    ],
  },
  problems: {
    lead: "The phone problems nonprofits know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Staff work from different places",
        fix: `The mobile app puts each person on the business number from their cell phone, and the desktop app is ${planPhrase("Desktop app")}.`,
        plan: planNote("Mobile app", "Desktop app"),
        icon: "DeviceMobile",
      },
      {
        problem: "Donor calls get lost in a general voicemail",
        fix: "Give donors their own menu option, and send their voicemails to the development team’s email.",
        plan: planNote("Voicemail to email"),
        icon: "HandHeart",
      },
      {
        problem: "The budget is tight",
        fix: "Plans are priced per user, per month, and Basic includes an auto attendant, voicemail to email and the mobile app.",
        plan: `Basic starts at ${startingPrice} per user, per month`,
        icon: "Calculator",
      },
      {
        problem: "Programs run from several sites",
        fix: "Dial extensions and transfer calls between sites on one system, so callers reach a program wherever it’s based.",
        plan: planNote(["Extension dialing", "Extensions"], "Multi-site management"),
        icon: "Buildings",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your organization works.",
    items: [
      {
        title: "Community organizations",
        body: "Route program, volunteer and donor calls from one number, and answer from anywhere on the mobile app.",
        icon: "HandHeart",
      },
      {
        title: "Advocacy groups",
        body: `Keep staff reachable in the field, and hold video meetings with partners ${planPhrase("Videoconferencing")}.`,
        icon: "Megaphone",
      },
      {
        title: "Foundations",
        body: "Give grant and program staff direct extensions, so applicants can reach the right person.",
        icon: "Bank",
      },
      {
        title: "Multi-site service providers",
        body: `Connect your sites on one system. Multi-site management is ${planPhrase("Multi-site management")}.`,
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your organization’s phone.",
    intro: "These are the services that keep calls moving across your team.",
    items: [
      { title: "Business VoIP", body: `Answer the organization’s number from a cell phone or desk phone, or from a computer ${planPhrase("Desktop app")}.`, href: "/business-voip" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment to keep on site.", href: "/hosted-voip-pbx" },
      { title: "Business SMS", body: `Text volunteers reminders and updates from your business number, ${planPhrase("Business texting (SMS/MMS)")}. Only text people who’ve agreed to receive texts.`, href: "/business-sms" },
      { title: "Number Porting", body: "In most cases, keep the numbers your donors and clients already know.", href: "/number-porting" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your organization.",
    intro: `The auto attendant and the mobile app come ${planPhrase("Auto attendant")}. Need texting and video? They’re ${planPhrase("Videoconferencing")}. Managing several sites from one portal? Multi-site management is ${planPhrase("Multi-site management")}. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Nonprofit phone", bold: "questions." },
  faqs: [
    {
      question: "Can volunteers answer calls from their own phones?",
      answer:
        "Yes. Anyone set up as a user can use the mobile app on their own phone, and calls show your organization’s number.",
    },
    {
      question: "What’s the most affordable way to start?",
      answer:
        `Basic is our lowest-priced plan, starting at ${startingPrice} per user, per month. It includes an auto attendant, business hours routing, voicemail to email and the mobile app.`,
      link: { href: "/pricing", label: "See plans and pricing" },
    },
    {
      question: "Can donors reach the right person?",
      answer:
        "Yes. Give donations their own menu option, and ring your development team or send the call to their voicemail.",
    },
    {
      question: "Can we text volunteers?",
      answer: `Yes, ${planPhrase("Business texting (SMS/MMS)")}. Send and receive texts, photos and files from your business number. Only text people who’ve agreed to receive texts, and honor opt-out requests.`,
      link: { href: "/business-sms", label: "Learn about business texting" },
    },
    keepNumbersFaq(),
  ],
};
