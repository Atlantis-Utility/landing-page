import { planNote, planPhrase } from "../plan-availability";
import type { IndustryPage } from "./types";

// The compliance wording makes no compliance claim: have Atlantis review it,
// and update it if they can confirm more.
export const financialServices: IndustryPage = {
  slug: "financial-services",
  name: "Financial Services",
  title: "Financial Services Phone Systems for Advisors | Atlantis",
  description:
    "Phone systems for advisory, insurance and lending firms. Give clients a direct line to their advisor, record calls and see client details as calls come in.",
  service: { name: "Financial Services Phone Systems", serviceType: "Business phone systems for financial services firms" },
  summary: "Give clients a direct line to the advisor who knows their account.",
  hero: {
    lead: "Financial Services Phone Systems",
    bold: "That Give Clients a Direct Line to Their Advisor",
    body: "Clients want to reach the person who knows their account, and they want their call handled with care. Atlantis gives advisors direct lines, routes calls to the right team and lets your people answer in the office or away from it.",
  },
  photo: {
    src: "/images/financial-advisor-on-call-reviewing-document.jpg",
    alt: "Financial advisor on a call while reviewing a client document",
  },
  banner: { src: "/images/financial-advisor-meeting-clients-wide.jpg", alt: "Financial advisor meeting with clients", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Client Calls",
    lead: "Send each client",
    bold: "to the right advisor.",
    caption: "Common financial services calls and how each can be handled",
    items: [
      { caller: "“I’d like to speak with my advisor.”", handled: "Reach them by direct extension or the directory." },
      { caller: "“I have a question about my account.”", handled: "Send account questions to client services." },
      { caller: "“I’d like to become a client.”", handled: "Give new clients their own menu option." },
      { caller: "“I need to send you a document.”", handled: "Fax to email, an add-on, delivers it to an inbox." },
      { caller: "“I’m calling after hours.”", handled: "Play your after-hours message and send the call to voicemail." },
    ],
  },
  problems: {
    lead: "The phone problems advisory firms know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Clients can’t reach their advisor",
        fix: "Each advisor gets a direct extension, and simultaneous ring rings their desk phone and cell phone together.",
        plan: planNote(["Direct extension per user", "Direct extensions"], "Simultaneous ring"),
        icon: "Signpost",
      },
      {
        problem: "Calls need to be kept for review",
        fix: "Call recording records calls automatically or on demand, and queue recording covers calls that come through a queue.",
        plan: planNote("Call recording", "Queue recording"),
        icon: "ShieldCheck",
      },
      {
        problem: "Spam calls interrupt the team",
        fix: "Block numbers and anonymous callers, and enhanced call blocking helps screen out spam and robocalls before they ring.",
        plan: planNote("Call blocking", "Enhanced call blocking"),
        icon: "Prohibit",
      },
      {
        problem: "Client details are in another system",
        fix: "Screen pops show caller information as the call rings, and CRM integrations connect calls to client records.",
        plan: planNote("Screen pops", ["CRM integrations", "CRM integrations"]),
        icon: "Database",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your firm serves clients.",
    items: [
      {
        title: "Wealth and advisory firms",
        body: `Give each advisor a direct line, and see client details on screen with screen pops ${planPhrase("Screen pops")}.`,
        icon: "ChartLineUp",
      },
      {
        title: "Insurance agencies",
        body: `Route quotes, claims and service calls separately, and queue them on busy days with call queues ${planPhrase("Call queues")}.`,
        icon: "Umbrella",
      },
      {
        title: "Lenders and credit unions",
        body: "Send loan, account and branch calls to the right team, and transfer between branches by extension.",
        icon: "Bank",
      },
      {
        title: "Accounting and tax firms",
        body: `Handle tax season with ring groups ${planPhrase("Ring groups and hunt groups")} and call queues ${planPhrase("Call queues")}, and track calls by client with account codes ${planPhrase("Account code tracking")}.`,
        icon: "Calculator",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your client lines.",
    intro: "These are the services that keep client calls moving to the right advisor.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the office.", href: "/hosted-voip-pbx" },
      { title: "Integrations", body: `Connect calls to your CRM ${planPhrase("CRM integrations")}, Microsoft Teams on Enterprise, and email.`, href: "/integrations" },
      { title: "Business VoIP", body: `Answer the firm’s number from a desk phone or cell phone, or from a computer ${planPhrase("Desktop app")}.`, href: "/business-voip" },
      { title: "Number Porting", body: "In most cases, keep the numbers your clients already know.", href: "/number-porting" },
    ],
  },
  note: {
    lead: "A straight answer",
    bold: "on compliance.",
    body: "Recordkeeping rules for financial firms depend on your regulators and how you use your phone system, so no phone system can settle them alone. Ask us before you switch, and bring your compliance team’s requirements so we can go through them with you.",
    cta: "Ask About Compliance",
    topicsTitle: "Features worth raising",
    topics: ["Call recording", "Voicemail and voicemail to email", "Business texting", "Fax to email"],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your firm.",
    intro: `Need call recording and simultaneous ring? They’re ${planPhrase("Call recording")}. Want screen pops and CRM integrations? They’re ${planPhrase("Screen pops")}. Managing several branches from one portal? Multi-site management is ${planPhrase("Multi-site management")}. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Financial services phone", bold: "questions." },
  faqs: [
    {
      question: "Is your phone system compliant for financial firms?",
      answer:
        "Recordkeeping rules depend on your regulators and how you use your phone system, so no phone system can settle them alone. Ask us before you switch, and bring your compliance team’s requirements so we can go through them with you.",
    },
    {
      question: "Can we record client calls?",
      answer:
        `Yes. Call recording is included ${planPhrase("Call recording")}. Consent rules for recording differ from state to state, so check them with your compliance team before you turn it on. California and some other states require everyone on the call to agree to recording. We can add a recording notice to your greeting.`,
    },
    {
      question: "Can advisors answer from their cell phones?",
      answer: `Yes. The mobile app is included ${planPhrase("Mobile app")}, and calls made from it show your firm’s number.`,
    },
    {
      question: "Can we block spam calls?",
      answer:
        `Yes. Every plan can block numbers and anonymous callers, and enhanced call blocking ${planPhrase("Enhanced call blocking")} helps screen out spam and robocalls.`,
    },
    {
      question: "Can we connect calls to our CRM?",
      answer: `Yes, ${planPhrase("CRM integrations")}. Ask about your CRM.`,
      link: { href: "/integrations", label: "See integrations" },
    },
  ],
};
