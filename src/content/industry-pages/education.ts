import { fireAlarmFaq } from "./shared";
import type { IndustryPage } from "./types";

export const education: IndustryPage = {
  slug: "education",
  name: "Education",
  title: "School Phone Systems for K–12 and Colleges | Atlantis",
  description:
    "Phone systems for schools and colleges. Route attendance, enrollment and teacher calls, page classrooms, and announce closures from any desk phone.",
  service: { name: "School Phone Systems", serviceType: "Business phone systems for schools and colleges" },
  summary: "Route attendance, enrollment and teacher calls, and page every room.",
  hero: {
    lead: "Phone Systems for Schools",
    bold: "That Get Families to the Right Office",
    body: "Parents call about attendance, enrollment and pickups while the front office is managing a building full of students. Atlantis routes those calls by department and lets you reach every room with one announcement.",
  },
  photo: {
    src: "/images/school-secretary-on-phone-at-front-office.jpg",
    alt: "School secretary on the phone at the front office",
  },
  banner: { src: "/images/students-walking-school-hallway-wide.jpg", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Family Calls",
    lead: "Send each family",
    bold: "to the right office.",
    caption: "Common school calls and how each can be handled",
    items: [
      { caller: "“My child will be absent today.”", handled: "Send attendance calls to their own voicemail box." },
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
        fix: "An auto attendant sends attendance, enrollment and transportation calls to their own people and voicemail boxes.",
        plan: "Included on every plan",
        icon: "Signpost",
      },
      {
        problem: "Teachers can’t take calls during class",
        fix: "Each teacher gets an extension and voicemail, with messages sent to email so they can reply between classes.",
        plan: "Included on every plan",
        icon: "Voicemail",
      },
      {
        problem: "Announcements need to reach every room",
        fix: "Phone paging announces to a group of desk phones, and overhead paging connects your phone system to speakers.",
        plan: "Phone paging on Pro and up, overhead paging as an add-on",
        icon: "SpeakerHigh",
      },
      {
        problem: "Closures need to reach callers fast",
        fix: "Change the greeting from any desk phone or online, so callers hear about a closure as soon as it’s decided.",
        plan: "Included on every plan",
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
        body: "Give attendance its own line, and page classrooms from the front office on Pro and up.",
        icon: "Student",
      },
      {
        title: "High schools",
        body: "Route calls to counseling, athletics and the attendance office, and reach teachers by extension.",
        icon: "Books",
      },
      {
        title: "Colleges and training centers",
        body: "Queue admissions and financial aid calls on busy days, with call queues on Premium and up.",
        icon: "GraduationCap",
      },
      {
        title: "Districts and multi-campus schools",
        body: "Dial extensions and transfer calls between campuses. Enterprise adds multi-site management.",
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
      { title: "Number Porting", body: "Keep the numbers families already know.", href: "/number-porting" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your school.",
    intro: "Small schools often start with Pro, which adds intercom and paging. Schools with busy admissions lines usually choose Premium, and districts can ask about Enterprise.",
  },
  faqTitle: { lead: "School phone", bold: "questions." },
  faqs: [
    {
      question: "Can we page classrooms?",
      answer:
        "Yes. Phone paging on Pro and up announces to a group of desk phones, and overhead paging, an add-on, connects to speakers.",
    },
    {
      question: "Can parents leave an attendance message?",
      answer:
        "Yes. Give attendance its own menu option that goes to a voicemail box, and send those messages to the office’s email.",
    },
    {
      question: "Can we change the greeting for a closure?",
      answer:
        "Yes. Record or switch greetings from any desk phone or online, so callers hear about a closure right away.",
    },
    {
      question: "Can several campuses share one system?",
      answer:
        "Yes. Staff can dial extensions and transfer calls between campuses, and Enterprise adds multi-site management.",
    },
    fireAlarmFaq,
  ],
};
