import type { IndustryPage } from "./types";

export const franchises: IndustryPage = {
  slug: "franchises",
  name: "Franchises",
  title: "Franchise Phone Systems for Every Location | Atlantis",
  description:
    "Phone systems for franchisors and franchisees. Give every location the same greeting, transfer calls between them and see call activity in one place.",
  service: { name: "Franchise Phone Systems", serviceType: "Business phone systems for franchises" },
  summary: "Give every location the same greeting and connect them on one system.",
  hero: {
    lead: "Franchise Phone Systems",
    bold: "That Give Every Location the Same Experience",
    body: "Each location needs its own phones, and every customer should hear the same greeting and get the same service. Atlantis puts your locations on one system, so they share a standard setup and can pass calls between them.",
  },
  photo: {
    src: "/images/studio-manager-on-phone-at-front-desk.jpg",
    alt: "Fitness studio manager on the phone at the front desk",
  },
  banner: { src: "/images/fitness-studio-group-class-wide.jpg" },
  calls: {
    eyebrow: "Common Customer Calls",
    lead: "Send each customer",
    bold: "to the right location.",
    caption: "Common franchise calls and how each can be handled",
    items: [
      { caller: "“Which location should I call?”", handled: "Let callers choose a location from the menu." },
      { caller: "“Are you open today?”", handled: "Each location plays its own hours." },
      { caller: "“I’d like to book an appointment.”", handled: "Send bookings to that location’s front desk." },
      { caller: "“I have a complaint.”", handled: "Route customer care calls to a central team." },
      { caller: "“I’m interested in a franchise.”", handled: "Send franchise enquiries to head office." },
    ],
  },
  problems: {
    lead: "The phone problems franchise owners know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Every location sets up its phones differently",
        fix: "Use the same greeting, menu and hold music at every location, and manage them all from one portal on Enterprise.",
        plan: "Greetings and menus on every plan, multi-site management on Enterprise",
        icon: "Storefront",
      },
      {
        problem: "Calls can’t move between locations",
        fix: "Staff dial an extension to reach another location and transfer callers there directly.",
        plan: "Included on every plan",
        icon: "Signpost",
      },
      {
        problem: "Head office can’t see what’s happening",
        fix: "Call detail records show every call’s time and length, and call center reporting shows volume and team performance.",
        plan: "Call detail records on every plan, reporting on Premium and up",
        icon: "ChartBar",
      },
      {
        problem: "Opening a new location takes too long",
        fix: "Phones are configured and shipped ready to plug in, and they set themselves up when connected.",
        plan: "Included on every plan",
        icon: "Plugs",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your system grows.",
    items: [
      {
        title: "Franchisors",
        body: "Set the standard greeting and menu once, and route franchise enquiries and customer care to head office.",
        icon: "Buildings",
      },
      {
        title: "Multi-unit franchisees",
        body: "Run several locations on one system, and transfer calls between them with an extension.",
        icon: "Storefront",
      },
      {
        title: "Service franchises",
        body: "Keep technicians reachable on the mobile app, and text arrival times from the business number on Pro and up.",
        icon: "Wrench",
      },
      {
        title: "Food and retail franchises",
        body: "Answer hours and order questions in the greeting, so staff stay with customers.",
        icon: "ForkKnife",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "every location’s phone.",
    intro: "These are the services that keep calls consistent across your locations.",
    items: [
      { title: "Hosted VoIP PBX", body: "One phone system in the cloud for every location, with no PBX equipment at any of them.", href: "/hosted-voip-pbx" },
      { title: "Business Phones", body: "Desk and cordless phones, configured and shipped to each location.", href: "/products" },
      { title: "AI Receptionist", body: "An add-on that greets callers the same way at every location.", href: "/ai-voice-agents/ai-receptionist" },
      { title: "Number Porting", body: "Keep the numbers each location already has.", href: "/number-porting" },
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your system.",
    intro: "Single locations often start with Basic or Pro. Owners of several locations usually choose Premium, and franchise systems that want multi-site management can ask about Enterprise.",
  },
  faqTitle: { lead: "Franchise phone", bold: "questions." },
  faqs: [
    {
      question: "Can every location use the same greeting and menu?",
      answer:
        "Yes. Set up one standard greeting and menu, and give each location its own hours. Enterprise adds multi-site management.",
    },
    {
      question: "Can staff transfer calls between locations?",
      answer: "Yes. Locations on one system can dial each other’s extensions and transfer calls directly.",
    },
    {
      question: "Can each location keep its own number?",
      answer: "Yes. Each location can keep its own number, and we’ll look into moving the ones you have before you switch.",
      link: { href: "/number-porting", label: "Learn about number porting" },
    },
    {
      question: "How do we add a new location?",
      answer:
        "Tell us what the location needs. We configure and ship the phones, and Enterprise adds bulk user import for adding many people at once.",
    },
    {
      question: "Can head office see call activity across locations?",
      answer:
        "Yes. Call detail records come with every plan, and call center reporting on Premium and up shows volume and team performance.",
    },
  ],
};
