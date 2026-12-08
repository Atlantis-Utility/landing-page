import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const churches: IndustryPage = {
  slug: "churches",
  name: "Churches",
  title: "Church Phone Systems for Church Offices | Atlantis",
  description:
    "Phone systems for churches and ministries. Share service times automatically, route calls by ministry and forward urgent pastoral calls after hours.",
  service: { name: "Church Phone Systems", serviceType: "Business phone systems for churches" },
  summary: "Share service times automatically and reach a pastor when it matters.",
  hero: {
    lead: "Church Phone Systems",
    bold: "That Help Your Office Care for Your Congregation",
    body: "A small office answers questions about services, events and pastoral care, often with part-time staff and volunteers. Atlantis shares the details callers ask for most and gets the rest to the right person, even when the office is closed.",
  },
  photo: {
    src: "/images/church-administrator-answering-office-phone.jpg",
    alt: "Church administrator answering the office phone",
  },
  banner: { src: "/images/church-sanctuary-pews-wide.jpg" },
  calls: {
    eyebrow: "Common Caller Questions",
    lead: "Send each caller",
    bold: "to the right person.",
    caption: "Common church calls and how each can be handled",
    items: [
      { caller: "“What time are services?”", handled: "Share service times in the greeting." },
      { caller: "“I need to talk to the pastor.”", handled: "Ring the pastor’s extension or cell phone." },
      { caller: "“We’d like to plan a wedding.”", handled: "Send weddings, baptisms and memorials to the church office." },
      { caller: "“How do I sign up for youth group?”", handled: "Give each ministry its own menu option." },
      { caller: "“It’s urgent and the office is closed.”", handled: "Forward urgent calls to an on-call pastor." },
    ],
  },
  problems: {
    lead: "The phone problems church offices know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The same questions fill the office’s day",
        fix: "An auto attendant shares service times and directions, so only the calls that need a person ring through.",
        plan: "Included on every plan",
        icon: "Church",
      },
      {
        problem: "Pastors and staff aren’t always in the office",
        fix: "The mobile app puts staff on the church’s number from their cell phones, and simultaneous ring rings the desk and cell together.",
        plan: "Mobile app on every plan, simultaneous ring on Pro and up",
        icon: "DeviceMobile",
      },
      {
        problem: "Urgent calls come after hours",
        fix: "Business hours routing forwards urgent calls to an on-call pastor and sends the rest to voicemail.",
        plan: "Included on every plan",
        icon: "MoonStars",
      },
      {
        problem: "Every ministry shares one number",
        fix: "Give each ministry its own menu option and voicemail box, with messages sent to the leader’s email.",
        plan: "Included on every plan",
        icon: "UsersThree",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your church serves.",
    items: [
      {
        title: "Congregations",
        body: "Share service times, route calls by ministry and keep the pastor reachable on the mobile app.",
        icon: "Church",
      },
      {
        title: "Multi-campus churches",
        body: "Dial extensions and transfer calls between campuses. Enterprise adds multi-site management.",
        icon: "Buildings",
      },
      {
        title: "Church schools and preschools",
        body: "Give the school its own menu option and attendance voicemail, and page classrooms on Pro and up.",
        icon: "Student",
      },
      {
        title: "Ministries and missions",
        body: "Keep staff and volunteers reachable in the community on the church’s number.",
        icon: "HandHeart",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the church office phone.",
    intro: "These are the services that keep calls moving across your church.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the office.", href: "/hosted-voip-pbx" },
      { title: "Business VoIP", body: "Answer the church’s number from a desk phone, cell phone or computer.", href: "/business-voip" },
      { title: "Business SMS", body: "Text volunteers reminders and event updates from your business number, on Pro and up.", href: "/business-sms" },
      { title: "POTS Line Replacement", body: "Plan ahead for copper lines still running fire alarms and elevators.", href: "/pots-line-replacement" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your church.",
    intro: "Most church offices start with Basic or Pro. Pro adds simultaneous ring, texting and paging, and multi-campus churches can ask about Enterprise.",
  },
  faqTitle: { lead: "Church phone", bold: "questions." },
  faqs: [
    {
      question: "Can the phone system tell callers our service times?",
      answer:
        "Yes. The auto attendant greeting can share service times and directions, and you can change it from a desk phone for special services.",
    },
    {
      question: "Can urgent calls reach a pastor after hours?",
      answer:
        "Yes. Business hours routing can forward calls to an on-call pastor’s phone at night and on weekends, or send them to voicemail.",
    },
    {
      question: "Can volunteers answer the phones?",
      answer:
        "Yes. Anyone set up as a user can answer from a desk phone or the mobile app, and calls show the church’s number.",
    },
    {
      question: "Can several campuses share one system?",
      answer:
        "Yes. Staff can dial extensions and transfer calls between campuses, and Enterprise adds multi-site management.",
    },
    keepNumbersFaq("Can we keep our church’s phone number?"),
  ],
};
