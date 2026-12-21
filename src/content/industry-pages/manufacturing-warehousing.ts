import { planNote, planPhrase } from "../plan-availability";
import type { IndustryPage } from "./types";

export const manufacturingWarehousing: IndustryPage = {
  slug: "manufacturing-warehousing",
  name: "Manufacturing & Warehousing",
  title: "Manufacturing and Warehouse Phone Systems | Atlantis",
  description:
    "Phone systems for plants and warehouses. Reach staff on the floor with cordless phones, and paging on higher plans, and route orders, shipping and purchasing calls.",
  service: { name: "Manufacturing and Warehouse Phone Systems", serviceType: "Business phone systems for manufacturers and warehouses" },
  summary: "Reach people on the floor and at the dock, not only at a desk.",
  hero: {
    lead: "Manufacturing and Warehouse Phone Systems",
    bold: "That Reach People Away From a Desk",
    body: "Your people are on the floor, at the dock and in the yard, not sitting by a phone. Atlantis connects cordless phones, paging and the front office, so a call can find the right person across the building.",
  },
  photo: {
    src: "/images/warehouse-supervisor-on-phone-with-checklist.jpg",
    alt: "Warehouse supervisor in a hard hat on a phone call, holding a checklist",
  },
  banner: { src: "/images/warehouse-manager-scanning-inventory-wide.jpg", alt: "Warehouse manager scanning inventory on the shelves", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Caller Questions",
    lead: "Send each caller",
    bold: "to the right team.",
    caption: "Common manufacturing and warehouse calls and how each can be handled",
    items: [
      { caller: "“I’d like to place an order.”", handled: "Send order calls to sales or customer service." },
      { caller: "“Where’s my shipment?”", handled: "Route tracking questions to shipping." },
      { caller: "“I’m a driver at the dock.”", handled: "Ring receiving or a cordless phone on the floor." },
      { caller: "“I need to talk to purchasing.”", handled: "Give purchasing its own menu option or extension." },
      { caller: "“I’m calling about an invoice.”", handled: "Send billing questions to accounting." },
    ],
  },
  problems: {
    lead: "The phone problems plants and warehouses know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "The person a caller needs is on the floor",
        fix: "Cordless phones move with your staff, and call parking lets them pick up a held call from any phone in the building.",
        plan: `Cordless phones available, call parking ${planPhrase("Call parking")}`,
        icon: "Warehouse",
      },
      {
        problem: "Announcements can’t reach the whole building",
        fix: "Phone paging sends announcements to a group of desk phones, and overhead paging connects your phone system to speakers.",
        plan: planNote("Phone paging", "Overhead paging"),
        icon: "SpeakerHigh",
      },
      {
        problem: "Every call goes through reception",
        fix: "An auto attendant sends orders, shipping and purchasing calls straight to the right team.",
        plan: planNote("Auto attendant"),
        icon: "Signpost",
      },
      {
        problem: "Shifts change but the phones don’t",
        fix: "Business hours routing changes where calls go by time of day, and hot desking lets each shift log in to a shared phone.",
        plan: planNote("Business hours routing", "Hot desking"),
        icon: "Hourglass",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your operation runs.",
    items: [
      {
        title: "Manufacturers",
        body: `Connect the front office, production floor and shipping, and page supervisors when a call is waiting, with phone paging ${planPhrase("Phone paging")}.`,
        icon: "Factory",
      },
      {
        title: "Warehouses and distribution",
        body: "Give receiving and shipping their own menu options, and keep cordless phones with the people on the dock.",
        icon: "Warehouse",
      },
      {
        title: "Logistics and freight",
        body: "Route drivers, customers and dispatch separately, and keep dispatchers reachable on the mobile app.",
        icon: "Truck",
      },
      {
        title: "Multi-site operations",
        body: `Dial extensions and transfer calls between plants and warehouses. Multi-site management is ${planPhrase("Multi-site management")}.`,
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the phones on the floor.",
    intro: "These are the services that keep calls moving across your building.",
    items: [
      { title: "Business Phones", body: "Desk and cordless phones for the office, the floor and the dock.", href: "/products" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment to keep on site.", href: "/hosted-voip-pbx" },
      { title: "POTS Line Replacement", body: "Plan ahead for copper lines still running alarms, gate phones and fax machines.", href: "/pots-line-replacement" },
      { title: "SIP Trunking", body: `Keep the phone system you own and connect it over the internet, ${planPhrase("SIP trunking")}.`, href: "/sip-trunking" },
    ],
  },
  note: {
    lead: "A straight answer",
    bold: "on overhead paging.",
    body: `Overhead paging is available ${planPhrase("Overhead paging")}. It connects your phone system to overhead speakers. Whether your current speakers can connect depends on the equipment, so tell us what you have and we’ll check it with you before you switch.`,
    cta: "Ask About Paging",
    topicsTitle: "Worth telling us",
    topics: [
      "The paging speakers or amplifier you use now",
      "How many paging zones you need",
      "Where staff need cordless phones",
      "Copper lines for alarms or gate phones",
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your operation.",
    intro: `Need intercom and paging? They’re ${planPhrase("Phone paging")}. Need hot desking and call queues? They’re ${planPhrase("Hot desking")}. Managing several sites from one portal? Multi-site management is ${planPhrase("Multi-site management")}. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Manufacturing and warehouse phone", bold: "questions." },
  faqs: [
    {
      question: "Can we page across the building?",
      answer:
        `Yes. Phone paging ${planPhrase("Phone paging")} sends announcements to a group of desk phones. Overhead paging, available ${planPhrase("Overhead paging")}, connects your phone system to overhead speakers.`,
    },
    {
      question: "Do you offer cordless phones?",
      answer: "Yes. We offer Yealink cordless phones for staff who move around the building.",
      link: { href: "/products", label: "See our phones" },
    },
    {
      question: "Can we keep using our overhead speakers?",
      answer:
        "Often, through the overhead paging add-on. It depends on the equipment, so we’ll check what you have before you switch.",
    },
    {
      question: "Can calls go to different people by shift?",
      answer:
        `Yes. Business hours routing sends calls differently by time of day, and ${planPhrase("Hot desking")}, hot desking lets each shift log in to a shared phone.`,
    },
    {
      question: "What about copper lines for alarms and gate phones?",
      answer:
        "It depends on your alarm panel, the gate equipment and your local fire authority. Before any copper line is cancelled, we help identify what’s connected to it so you can confirm the right replacement with your alarm company or gate vendor.",
      link: { href: "/pots-line-replacement", label: "Learn about POTS line replacement" },
    },
  ],
};
