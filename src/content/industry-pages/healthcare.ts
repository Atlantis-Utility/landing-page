import { availability, planNote, planPhrase } from "../plan-availability";
import type { IndustryPage } from "./types";

// The HIPAA wording makes no compliance claim: have Atlantis review it, and
// update it if they can confirm more.
export const healthcare: IndustryPage = {
  slug: "healthcare",
  name: "Healthcare",
  title: "Healthcare Phone Systems for Medical Offices | Atlantis",
  description:
    "Phone systems for medical, dental and specialty practices. Route appointment, billing and refill calls to the right person, from the morning rush to after hours.",
  service: { name: "Healthcare Phone Systems", serviceType: "Business phone systems for healthcare practices" },
  summary: "Route patient calls to the right person, from the morning rush to after hours.",
  hero: {
    lead: "Healthcare Phone Systems",
    bold: "That Help Patients Reach the Right Person",
    body: "Your front desk is checking in patients, answering questions and picking up the phone at the same time. Atlantis helps you send each call where it belongs, so fewer of them depend on one person being free.",
  },
  photo: {
    src: "/images/doctor-greeting-patients-clinic.jpg",
    alt: "Doctor shaking hands with an older couple at a clinic desk",
  },
  banner: { src: "/images/clinic-doctor-and-nurse-in-hallway-wide.jpg", alt: "Doctor and nurse talking in a clinic hallway", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Patient Calls",
    lead: "Send each caller",
    bold: "to the right place.",
    caption: "Common patient calls and how each can be handled",
    items: [
      { caller: "“I need to schedule an appointment.”", handled: "Send it to the front desk or scheduling team." },
      { caller: "“I’m a new patient.”", handled: "Give new patients their own menu option." },
      { caller: "“I have a billing question.”", handled: "Send it to billing with its own extension." },
      { caller: "“I’m calling after hours.”", handled: "Play an after-hours message or send to voicemail." },
      { caller: "“I need a specific department.”", handled: "Use extensions or menu options to reach them." },
    ],
  },
  problems: {
    lead: "The phone problems practices know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Every question lands on the front desk",
        fix: "An auto attendant greets callers and sends scheduling, billing and refill questions straight to the right person or team.",
        plan: planNote("Auto attendant"),
        icon: "Signpost",
      },
      {
        problem: "Patients wait while every line is busy",
        fix: "Ring groups ring several phones at once or in order. Call queues hold callers in line and send them to the next free person.",
        plan: planNote(["Ring groups and hunt groups", "Ring groups"], "Call queues"),
        icon: "Hourglass",
      },
      {
        problem: "Providers are hard to reach between patients",
        fix: "Give each provider a direct extension, ring their desk phone and cell phone together, or park a call so they can pick it up from any phone.",
        plan: planNote(["Direct extension per user", "Direct extensions"], ["Simultaneous ring", "Ringing both phones"], ["Call parking", "call parking"]),
        icon: "Stethoscope",
      },
      {
        problem: "Calls go unanswered when the office is closed",
        fix: "Business hours routing plays your after-hours message, then sends the call to voicemail or forwards it to the number you choose.",
        plan: planNote("Business hours routing"),
        icon: "MoonStars",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your practice runs.",
    items: [
      {
        title: "Medical offices",
        body: "Give new patients, refills and billing their own menu options, so the front desk isn’t the first stop for every question.",
        icon: "Stethoscope",
      },
      {
        title: "Dental offices",
        body: `When one small team handles scheduling and insurance, ring groups ring several phones, so a call doesn’t depend on one person being free. Ring groups come ${planPhrase("Ring groups and hunt groups")}.`,
        icon: "Tooth",
      },
      {
        title: "Specialty practices",
        body: "Route calls by provider or department, and give each person a direct extension so referring offices can reach them.",
        icon: "Heartbeat",
      },
      {
        title: "Multi-location practices",
        body: "Dial extensions and transfer calls between offices on one system. Enterprise adds multi-site management.",
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "What’s behind",
    bold: "the front desk phone.",
    intro: "These are the services that keep calls moving across your practice.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment to keep on site.", href: "/hosted-voip-pbx" },
      { title: "Business VoIP", body: `Answer the practice’s number from a desk phone, cell phone or, ${planPhrase("Desktop app")}, a computer.`, href: "/business-voip" },
      { title: "POTS Line Replacement", body: "Plan ahead for the copper lines still running fax machines, alarms and elevators.", href: "/pots-line-replacement" },
      { title: "Business Phones", body: "Desk and cordless phones for the front desk, exam rooms and back office.", href: "/products" },
    ],
  },
  note: {
    lead: "Phone systems",
    bold: "and HIPAA.",
    body: "HIPAA compliance depends on how a practice sets up and uses its phone system, so no phone system can settle it alone. Features like voicemail to email, call recording and texting can carry patient information, so talk with your compliance lead about how you’ll use them. Ask us before you switch, and bring your compliance lead’s requirements so we can go through them with you.",
    cta: "Ask About HIPAA",
    topicsTitle: "Features worth raising",
    topics: [
      `Call recording (${availability("Call recording")})`,
      `Voicemail and voicemail to email (${availability("Voicemail to email")})`,
      `Business texting (${availability("Business texting (SMS/MMS)")})`,
      `Fax to email (${availability("Fax to email")})`,
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your practice.",
    intro: `Not sure which plan fits? We’ll help you pick. Call queues come ${planPhrase("Call queues")}, and multi-location practices can ask about Enterprise for multi-site management.`,
  },
  faqTitle: { lead: "Healthcare phone", bold: "questions." },
  faqs: [
    {
      question: "Is your phone system HIPAA compliant?",
      answer:
        "HIPAA compliance depends on how a practice sets up and uses its phone system, so no phone system can settle it alone. Ask us before you switch, and bring your compliance lead’s requirements so we can go through them with you.",
    },
    {
      question: "Does a medical office need a special phone system?",
      answer:
        "Not always. Practices usually need calls to reach the right person quickly, which comes down to how the menu, ring groups and hours are set up. Your users, locations and call volume decide what fits.",
    },
    {
      question: "Which plan is right for a practice?",
      answer:
        `Not sure which plan fits? We’ll help you pick. Call queues come ${planPhrase("Call queues")}, and multi-site management comes ${planPhrase("Multi-site management")}.`,
      link: { href: "/pricing#compare", label: "Compare plans" },
    },
    {
      question: "What happens to calls after hours?",
      answer:
        "You decide. Calls can hear a message, go to voicemail or forward to another number, with different rules for nights, weekends and holidays.",
    },
    {
      question: "Can we keep our current phone numbers?",
      answer: "It depends on the number and your current carrier. We check each number before you switch and tell you which ones can move.",
      link: { href: "/number-porting", label: "Learn about number porting" },
    },
    {
      question: "Can we still send and receive faxes?",
      answer: `Yes. Fax to email is available ${planPhrase("Fax to email")} on every plan, so you can send and receive faxes by email.`,
    },
    {
      question: "Can staff answer calls away from the office?",
      answer:
        `Yes. Every plan includes the mobile app for iPhone and Android, and the web phone comes ${planPhrase("Web phone")}. Calls made from the mobile app show your business number.`,
    },
    {
      question: "Do we need new phones?",
      answer:
        `We ship IP phones configured for your setup. Your team can also use the mobile app, or the desktop app ${planPhrase("Desktop app")}.`,
      link: { href: "/products", label: "See our phones" },
    },
  ],
  pageFaqs: [
    "Is your phone system HIPAA compliant?",
    "Which plan is right for a practice?",
    "What happens to calls after hours?",
    "Can we keep our current phone numbers?",
    "Can we still send and receive faxes?",
  ],
};
