import { planNote, planPhrase } from "../plan-availability";
import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const professionalServices: IndustryPage = {
  slug: "professional-services",
  name: "Professional Services",
  title: "Phone Systems for Professional Services Firms | Atlantis",
  description:
    "Phone systems for law, accounting and consulting firms. Give clients a direct line to their person, answer from anywhere and, on higher plans, track calls by client.",
  service: { name: "Professional Services Phone Systems", serviceType: "Business phone systems for professional services firms" },
  summary: "Give clients a direct line to the person handling their work.",
  hero: {
    lead: "Phone Systems for Professional Services",
    bold: "That Put Clients Through to Their Person",
    body: `Clients call to reach the person handling their work, not a general line. Atlantis gives each person a direct extension, rings their desk and cell phone together ${planPhrase("Simultaneous ring")} and shows your firm’s number on outgoing calls.`,
  },
  photo: {
    src: "/images/accountant-on-desk-phone-reviewing-documents.jpg",
    alt: "Accountant on a desk phone while reviewing documents",
  },
  banner: { src: "/images/professional-team-meeting-wide.jpg", alt: "Professional team in a meeting" },
  calls: {
    eyebrow: "Common Client Calls",
    lead: "Send each client",
    bold: "to the right person.",
    caption: "Common client calls and how each can be handled",
    items: [
      { caller: "“I need to speak with my accountant.”", handled: "Reach them by direct extension or the company directory." },
      { caller: "“I’m a new client.”", handled: "Give new enquiries their own menu option and team." },
      { caller: "“I’m returning a call.”", handled: "Calls from the mobile app show your firm’s number, so clients know who called." },
      { caller: "“I need to send over documents.”", handled: "Fax to email, an add-on, delivers faxed paperwork to an inbox." },
      { caller: "“I’m calling after hours.”", handled: "Play your after-hours message and send the call to voicemail." },
    ],
  },
  problems: {
    lead: "The phone problems firms know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Clients can’t reach the person on their file",
        fix: "Each person gets a direct extension, and simultaneous ring rings their desk phone and cell phone together.",
        plan: planNote(["Direct extension per user", "Direct extensions"], "Simultaneous ring"),
        icon: "Signpost",
      },
      {
        problem: "Time on the phone is hard to bill",
        fix: "Account codes tag calls by client or matter, and call detail records show the time and length of each call.",
        plan: planNote("Call detail records", ["Account code tracking", "Account codes"]),
        icon: "Calculator",
      },
      {
        problem: "Your team works from the office, home and meetings",
        fix: `Answer from the mobile app or, ${planPhrase("Desktop app")}, the desktop app and web phone, with your firm’s number showing on outgoing calls.`,
        plan: planNote("Mobile app", ["Desktop app", "Desktop app and web phone"]),
        icon: "DeviceMobile",
      },
      {
        problem: "Messages wait until someone is back at a desk",
        fix: "Voicemail to email sends each message to the inbox, and voicemail transcription lets you read it between meetings.",
        plan: planNote("Voicemail to email", ["Voicemail transcription", "Transcription"]),
        icon: "Voicemail",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your firm works.",
    items: [
      {
        title: "Law firms",
        body: "Route calls by attorney or practice area, and let each attorney answer from the office or the mobile app.",
        icon: "Scales",
      },
      {
        title: "Accounting firms",
        body: `Handle busy season with ring groups ${planPhrase("Ring groups and hunt groups")} and call queues ${planPhrase("Call queues")}, and tag client calls with account codes ${planPhrase("Account code tracking")}.`,
        icon: "Calculator",
      },
      {
        title: "Consultancies",
        body: `Keep consultants reachable on client sites with the mobile app, and meet over video ${planPhrase("Videoconferencing")}.`,
        icon: "Briefcase",
      },
      {
        title: "Multi-office firms",
        body: `Dial extensions and transfer calls between offices on one system. Multi-site management is ${planPhrase("Multi-site management")}.`,
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your firm’s phone.",
    intro: "These are the services that keep client calls moving across your firm.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the office.", href: "/hosted-voip-pbx" },
      { title: "Business VoIP", body: `Answer the firm’s number from a desk phone or cell phone, or from a computer ${planPhrase("Desktop app")}.`, href: "/business-voip" },
      { title: "Integrations", body: `Connect calls to your CRM ${planPhrase("CRM integrations")}, Microsoft Teams on Enterprise, and email.`, href: "/integrations" },
      { title: "Number Porting", body: "In most cases, keep the numbers your clients already know.", href: "/number-porting" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your firm.",
    intro: `Need simultaneous ring, call recording or video? They’re ${planPhrase("Simultaneous ring")}. Billing by the call? Account codes are ${planPhrase("Account code tracking")}. Managing several offices from one portal? Multi-site management is ${planPhrase("Multi-site management")}. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Professional services phone", bold: "questions." },
  faqs: [
    {
      question: "Can each person at the firm have their own line?",
      answer:
        `Yes. Every user gets a direct extension ${planPhrase("Direct extension per user")}, and extra phone numbers are available ${planPhrase("Extra phone numbers")}, so clients can dial a person without going through the menu.`,
    },
    {
      question: "Can we track calls by client or matter?",
      answer:
        `Yes, ${planPhrase("Account code tracking")}. Account code tracking tags calls by client or project, and call detail records ${planPhrase("Call detail records")} show the time and length of each call.`,
    },
    {
      question: "Can we record client calls?",
      answer:
        `Call recording is included ${planPhrase("Call recording")}. Consent rules for recording differ from state to state, so check them with your counsel before you turn it on. California and some other states require everyone on the call to agree to recording. We can add a recording notice to your greeting.`,
    },
    {
      question: "Can staff take calls from home?",
      answer:
        `Yes. Every plan includes the mobile app, and the desktop app and web phone are ${planPhrase("Desktop app")}. Calls show your firm’s number.`,
    },
    keepNumbersFaq(),
  ],
};
