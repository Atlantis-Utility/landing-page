import { planNote, planPhrase } from "../plan-availability";
import { fireAlarmFaq } from "./shared";
import type { IndustryPage } from "./types";

export const education: IndustryPage = {
  slug: "education",
  name: "Education",
  title: "School Phone Systems for K–12 and Colleges | Atlantis",
  description:
    "Phone systems for schools and colleges. Route attendance, enrollment and teacher calls, announce closures from any desk phone, and page classrooms on higher plans.",
  service: { name: "School Phone Systems", serviceType: "Business phone systems for schools and colleges" },
  summary: "Route attendance, enrollment and teacher calls, and page classrooms.",
  hero: {
    lead: "Phone Systems for Schools",
    bold: "That Get Families to the Right Office",
    body: `Parents call about attendance, enrollment and pickups while the front office is managing a building full of students. Atlantis routes those calls by department and, ${planPhrase("Phone paging")}, lets you page classroom desk phones with one announcement.`,
  },
  photo: {
    src: "/images/school-secretary-on-phone-at-front-office.jpg",
    alt: "School secretary on the phone at the front office",
  },
  banner: { src: "/images/students-walking-school-hallway-wide.jpg", alt: "Students walking down a school hallway", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Family Calls",
    lead: "Send each family",
    bold: "to the right office.",
    caption: "Common school calls and how each can be handled",
    items: [
      { caller: "“My child will be absent today.”", handled: "Send attendance calls to the voicemail of the staff member who handles them." },
      { caller: "“I’d like to enroll my child.”", handled: "Route enrollment calls to the registrar." },
      { caller: "“I need to talk to a teacher.”", handled: "Reach them by extension, directory or voicemail." },
      { caller: "“Is school closed today?”", handled: "Play closure and late-start notices in the greeting." },
      { caller: "“I have a question about the bus.”", handled: "Give transportation its own menu option." },
    ],
  },
  problems: {
    lead: "The phone problems schools know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The front office answers every call",
        fix: "An auto attendant sends attendance, enrollment and transportation calls to the staff who handle them, and to their voicemail.",
        plan: planNote("Auto attendant"),
        icon: "Signpost",
      },
      {
        problem: "Teachers can’t take calls during class",
        fix: "Each teacher gets an extension and voicemail, with messages sent to email so they can reply between classes.",
        plan: planNote("Voicemail to email"),
        icon: "Voicemail",
      },
      {
        problem: "Announcements need to reach every room",
        fix: "Phone paging announces to a group of desk phones, and overhead paging connects your phone system to speakers.",
        plan: planNote("Phone paging", "Overhead paging"),
        icon: "SpeakerHigh",
      },
      {
        problem: "Closures need to reach callers fast",
        fix: "Change the greeting from any desk phone or online, so callers hear the new message as soon as you change it.",
        plan: planNote("Change greetings by phone"),
        icon: "CalendarCheck",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your school runs.",
    items: [
      {
        title: "Elementary and middle schools",
        body: `Give attendance its own menu option, and page classrooms from the front office with phone paging ${planPhrase("Phone paging")}.`,
        icon: "Student",
      },
      {
        title: "High schools",
        body: "Route calls to counseling, athletics and the attendance office, and reach teachers by extension.",
        icon: "Books",
      },
      {
        title: "Colleges and training centers",
        body: `Queue admissions and financial aid calls on busy days, with call queues ${planPhrase("Call queues")}.`,
        icon: "GraduationCap",
      },
      {
        title: "Districts and multi-campus schools",
        body: `Dial extensions and transfer calls between campuses. Multi-site management is ${planPhrase("Multi-site management")}.`,
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the front office phone.",
    intro: "These are the services that keep calls moving across your campus.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment to keep on site.", href: "/hosted-voip-pbx" },
      { title: "Business Phones", body: "Desk and cordless phones for the front office, classrooms and staff on the move.", href: "/products" },
      { title: "POTS Line Replacement", body: "Plan ahead for copper lines still running fire alarms, elevators and fax machines.", href: "/pots-line-replacement" },
      { title: "Number Porting", body: "Check whether your current numbers can move to Atlantis.", href: "/number-porting" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your school.",
    intro: `Need intercom and paging? They’re ${planPhrase("Intercom")}. Need call queues for a busy admissions line? They’re ${planPhrase("Call queues")}. Running several campuses from one portal? Multi-site management is ${planPhrase("Multi-site management")}. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "School phone", bold: "questions." },
  faqs: [
    {
      question: "Can we page classrooms?",
      answer:
        `Yes. Phone paging ${planPhrase("Phone paging")} announces to a group of desk phones, and overhead paging, available ${planPhrase("Overhead paging")}, connects to speakers.`,
    },
    {
      question: "Can parents leave an attendance message?",
      answer:
        "Yes. Give attendance its own menu option that goes to the voicemail of the staff member who handles attendance, and send those messages to email.",
    },
    {
      question: "Can we change the greeting for a closure?",
      answer:
        "Yes. Record or switch greetings from any desk phone or online, so callers hear the new message as soon as you change it.",
    },
    {
      question: "Can several campuses share one system?",
      answer:
        `Yes. Staff can dial extensions and transfer calls between campuses, and multi-site management is ${planPhrase("Multi-site management")}. Like any internet phone service, 911 calls depend on power, internet and a registered address for each location. We help you register an emergency address for each location during setup.`,
    },
    fireAlarmFaq,
  ],
};
