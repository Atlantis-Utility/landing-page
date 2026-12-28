import { planNote, planPhrase } from "../plan-availability";
import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const government: IndustryPage = {
  slug: "government",
  name: "Government",
  title: "Government Phone Systems for Public Offices | Atlantis",
  description:
    "Phone systems for city, county and district offices. Help residents reach the right department, announce closures and connect offices in several buildings.",
  service: { name: "Government Phone Systems", serviceType: "Business phone systems for government offices" },
  summary: "Help residents reach the right department the first time.",
  hero: {
    lead: "Government Phone Systems",
    bold: "That Help Residents Reach the Right Office",
    body: "Residents often don’t know which department handles their question, so the first person to answer becomes the switchboard. Atlantis routes callers by department and keeps them informed about hours and closures.",
  },
  photo: {
    src: "/images/city-hall-clerk-on-phone-at-service-counter.jpg",
    alt: "City hall clerk on the phone at a public service counter",
  },
  banner: { src: "/images/pasadena-city-hall-wide.jpg", alt: "Pasadena City Hall" },
  calls: {
    eyebrow: "Common Resident Calls",
    lead: "Send each resident",
    bold: "to the right department.",
    caption: "Common resident calls and how each can be handled",
    items: [
      { caller: "“I need to pay a bill.”", handled: "Send payment calls to the finance office." },
      { caller: "“I have a question about a permit.”", handled: "Route permit and planning calls to that department." },
      { caller: "“I don’t know who to ask.”", handled: "Callers can find staff by name in the directory, or press 0." },
      { caller: "“Is the office open today?”", handled: "Play hours and closure notices in the greeting." },
      { caller: "“I need to report a problem.”", handled: "Send service requests to public works or the right team." },
    ],
  },
  problems: {
    lead: "The phone problems public offices know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Every call starts at the front counter",
        fix: "An auto attendant offers a menu of departments, so residents can reach the right office with fewer transfers.",
        plan: planNote("Auto attendant"),
        icon: "Signpost",
      },
      {
        problem: "Closures and changed hours catch residents out",
        fix: "Change the greeting from a desk phone or online, and route calls differently on holidays and during closures.",
        plan: planNote("Business hours routing"),
        icon: "CalendarCheck",
      },
      {
        problem: "Departments are spread across buildings",
        fix: `Dial extensions and transfer calls between buildings on one system, and manage each site from one portal ${planPhrase("Multi-site management")}.`,
        plan: planNote(["Extension dialing", "Extensions"], "Multi-site management"),
        icon: "Buildings",
      },
      {
        problem: "Busy days flood one line",
        fix: "Call queues hold residents in line and play messages while they wait, and call center reporting shows when the busy days are.",
        plan: planNote("Call queues", "Call center reporting"),
        icon: "Hourglass",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your office serves the public.",
    items: [
      {
        title: "City and town offices",
        body: "Route clerks, permits, utilities and public works from one main number.",
        icon: "Bank",
      },
      {
        title: "County departments",
        body: "Give each department its own extension and voicemail, and transfer callers between buildings.",
        icon: "Buildings",
      },
      {
        title: "Utility and special districts",
        body: `Queue billing calls on busy days with call queues ${planPhrase("Call queues")}, and give outages an after-hours menu option that forwards to an on-call phone.`,
        icon: "Lightning",
      },
      {
        title: "Libraries and community centers",
        body: "Share hours and program details in the greeting, and send the rest to the desk.",
        icon: "Books",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your public phone line.",
    intro: "These are the services that keep calls moving between residents and your departments.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment to keep on site.", href: "/hosted-voip-pbx" },
      { title: "SIP Trunking", body: `Keep the phone system you already own and connect it over the internet, ${planPhrase("SIP trunking")}.`, href: "/sip-trunking" },
      { title: "POTS Line Replacement", body: "Plan ahead for copper lines still running alarms, elevators and emergency phones.", href: "/pots-line-replacement" },
      { title: "Number Porting", body: "Check whether your current numbers can move to Atlantis.", href: "/number-porting" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your office.",
    intro: `Need ring groups or call recording? They’re ${planPhrase("Ring groups and hunt groups")}. Need call queues for a busy public line? They’re ${planPhrase("Call queues")}. Managing several buildings from one portal? Multi-site management is ${planPhrase("Multi-site management")}. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Government phone", bold: "questions." },
  faqs: [
    {
      question: "Can residents choose a department from a menu?",
      answer:
        `Yes. The auto attendant ${planPhrase("Auto attendant")} can list your departments, and the company directory lets callers find staff by name.`,
    },
    {
      question: "Can we announce closures and holiday hours?",
      answer:
        "Yes. Record or switch greetings from a desk phone or online, and set different routing for holidays and closures.",
    },
    {
      question: "Can we keep the phone system we already have?",
      answer:
        `Often, yes. SIP trunking connects an existing phone system to our service, and it’s included ${planPhrase("SIP trunking")}.`,
      link: { href: "/sip-trunking", label: "Learn about SIP trunking" },
    },
    {
      question: "Can departments in different buildings share one system?",
      answer:
        `Yes. Staff can dial extensions and transfer calls between buildings, and multi-site management is ${planPhrase("Multi-site management")}. Like any internet phone service, 911 calls depend on power, internet and a registered address for each location. We help you register an emergency address for each location during setup.`,
    },
    keepNumbersFaq(),
  ],
};
