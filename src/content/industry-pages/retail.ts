import { keepNumbersFaq } from "./shared";
import type { IndustryPage } from "./types";

export const retail: IndustryPage = {
  slug: "retail",
  name: "Retail",
  title: "Retail Phone Systems for Stores and Shops | Atlantis",
  description:
    "Phone systems for stores and shops. Answer hours and location questions automatically, ring the sales floor and connect every store on one system.",
  service: { name: "Retail Phone Systems", serviceType: "Business phone systems for retail stores" },
  summary: "Answer the simple questions automatically, so staff stay with customers.",
  hero: {
    lead: "Retail Phone Systems",
    bold: "That Let Staff Stay With Customers",
    body: "Most calls ask about hours, stock or an order, and they ring while your staff are helping someone at the counter. Atlantis answers the simple questions and sends the rest to the right person in the store.",
  },
  photo: {
    src: "/images/florist-taking-phone-order-at-counter.jpg",
    alt: "Florist taking a phone order at the shop counter",
  },
  banner: { src: "/images/boutique-owner-with-clothing-rack-wide.jpg", position: "object-[70%_50%]" },
  calls: {
    eyebrow: "Common Shopper Calls",
    lead: "Send each shopper",
    bold: "to the right place.",
    caption: "Common shopper calls and how each can be handled",
    items: [
      { caller: "“What time do you close?”", handled: "Share your hours and address in the greeting." },
      { caller: "“Do you have this in stock?”", handled: "Ring the sales floor." },
      { caller: "“Is my order ready?”", handled: "Send order and pickup questions to customer service." },
      { caller: "“I’d like to return something.”", handled: "Give returns their own menu option." },
      { caller: "“Can I speak to the manager?”", handled: "Ring the manager’s extension or cell phone." },
    ],
  },
  problems: {
    lead: "The phone problems stores know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Staff leave customers to answer the phone",
        fix: "An auto attendant shares your hours and address, so only the calls that need a person ring through.",
        plan: "Included on every plan",
        icon: "Storefront",
      },
      {
        problem: "Calls ring at the register and nowhere else",
        fix: "Ring groups ring several phones across the store, and call pickup lets anyone answer a phone ringing nearby.",
        plan: "Included on Pro and up",
        icon: "Signpost",
      },
      {
        problem: "Holiday hours confuse callers",
        fix: "Change the greeting from a desk phone or online for holidays and early closures, and let business hours routing handle the rest.",
        plan: "Included on every plan",
        icon: "CalendarCheck",
      },
      {
        problem: "Each store answers differently",
        fix: "Put your stores on one system with the same greeting and menu, and dial extensions between them.",
        plan: "Extensions on every plan, multi-site management on Enterprise",
        icon: "Buildings",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your store sells.",
    items: [
      {
        title: "Independent shops",
        body: "Start with an auto attendant and the mobile app, so the owner can answer from the floor or from home.",
        icon: "Storefront",
      },
      {
        title: "Specialty stores",
        body: "Send product questions to the staff who know them, and let callers find people by name in the directory.",
        icon: "Tag",
      },
      {
        title: "Stores that also sell online",
        body: "Give order questions their own menu option, and text pickup notices from your business number on Pro and up.",
        icon: "ShoppingCart",
      },
      {
        title: "Multi-store retailers",
        body: "Use the same greeting at every store and transfer calls between them. Enterprise adds multi-site management.",
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "the store’s phone.",
    intro: "These are the services that keep calls moving while staff help customers.",
    items: [
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment in the back room.", href: "/hosted-voip-pbx" },
      { title: "Business SMS", body: "Text pickup notices and order updates from your business number, on Pro and up.", href: "/business-sms" },
      { title: "AI Receptionist", body: "An add-on that answers common questions and passes callers to your team.", href: "/ai-voice-agents/ai-receptionist" },
      { title: "Business Phones", body: "Desk and cordless phones for the counter, the floor and the office.", href: "/products" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your store.",
    intro: "Single stores often start with Basic or Pro. Pro adds ring groups and texting, and retailers with several stores can ask about Enterprise for multi-site management.",
  },
  faqTitle: { lead: "Retail phone", bold: "questions." },
  faqs: [
    {
      question: "Can the phone system tell callers our hours?",
      answer:
        "Yes. The auto attendant greeting can share your hours and address, so callers get the answer without waiting for staff.",
    },
    {
      question: "Can we change our greeting for holidays?",
      answer:
        "Yes. Record or switch greetings from a desk phone or online, and set holiday hours in business hours routing.",
    },
    {
      question: "Can we text customers when an order is ready?",
      answer: "Yes, on Pro and up. Send texts, photos and files from your business number.",
      link: { href: "/business-sms", label: "Learn about business texting" },
    },
    {
      question: "Can several stores share one phone system?",
      answer:
        "Yes. Stores on one system can dial extensions and transfer calls between them, and Enterprise adds multi-site management.",
    },
    keepNumbersFaq(),
  ],
};
