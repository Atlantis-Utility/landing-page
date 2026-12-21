import type { Item, ItServiceBase } from "./types";

type ScopeIcon = "internet" | "firewall" | "switches" | "wifi" | "phones" | "cabling";

export const managedIt = {
  path: "/it-services/managed-it-services",
  title: "Managed IT Services for Small Businesses | Atlantis",
  description:
    "Managed IT from the team behind your phones. Atlantis looks after your routers, switches, Wi-Fi and cabling, or works alongside the IT provider you have.",
  service: { name: "Managed IT Services", serviceType: "Managed IT and network services for businesses" },
  summary: "Your network looked after by the team that runs your phones.",
  hero: {
    lead: "Managed IT Services",
    bold: "From the Team Behind Your Phones",
    body: "Your phones, computers and Wi-Fi all depend on the same network. Atlantis looks after it day to day, so when something stops working you make one call to a team that has your setup documented.",
  },
  photo: {
    src: "/images/managed-it-technician-walking-owner-through-network.jpg",
    alt: "IT technician walking a business owner through the equipment in their network rack",
  },
  banner: { src: "/images/managed-it-team-reviewing-network-on-laptop-wide.jpg", alt: "IT team reviewing a network diagram on a laptop", position: "object-[70%_40%]" },

  scope: {
    eyebrow: "What We Look After",
    lead: "Everything your network runs on,",
    bold: "with one number to call.",
    body: "Your phones, computers and Wi-Fi depend on the same few pieces of equipment. We look after each of them, so there’s one team to call when something isn’t right.",
    center: "One call to Atlantis",
    items: [
      {
        icon: "internet",
        title: "Internet and router",
        body: "The connection into your office and the router that shares it. We set it up, keep it updated and help work out whether a problem is the line or your equipment.",
      },
      {
        icon: "firewall",
        title: "Firewall",
        body: "Set up for your business and for your phone calls, then kept up to date as your setup changes.",
      },
      {
        icon: "switches",
        title: "Switches",
        body: "The boxes that connect every wired device. We keep them labeled, updated and set up to give phone calls priority.",
      },
      {
        icon: "wifi",
        title: "Wi-Fi",
        body: "Access points placed where your team works, with guest Wi-Fi kept apart from your business devices.",
      },
      {
        icon: "phones",
        title: "Phone system",
        body: "Your Atlantis phones and the network they run on, looked after by the same team.",
      },
      {
        icon: "cabling",
        title: "Cabling",
        body: "The runs to every desk, access point and camera, and the network closet they all come back to.",
      },
    ] satisfies (Item & { icon: ScopeIcon })[],
  },

  dayToDay: {
    eyebrow: "Day to Day",
    lead: "What looking after it",
    bold: "actually means.",
    items: [
      {
        title: "When something stops working",
        body: "Call us, Mon to Fri, 8am to 5pm PT. Once we’ve documented your network, we start from where the problem is instead of asking how everything is connected. Ask us about options for after-hours issues.",
      },
      {
        title: "When your business changes",
        body: "New staff, new devices, an extra room or a second office. We add them to the network and keep your records up to date.",
      },
      {
        title: "Over time",
        body: "Equipment gets its updates, and we let you know when equipment is getting old or stops receiving updates, so replacements can be planned and budgeted.",
      },
    ] satisfies Item[],
    record: {
      title: "Your network, written down.",
      body: "We keep a secure record of your network setup and admin access, so the next person who needs it can find it.",
    },
  },

  fixes: {
    eyebrow: "Common Problems",
    lead: "The IT problems small offices know,",
    bold: "and how we help solve them.",
    items: [
      {
        topic: "Nobody owns the network",
        before: "The router, Wi-Fi and switches were set up years ago, and no one is sure how.",
        after: "We find out what you have, write it down and look after it from then on.",
      },
      {
        topic: "Calls break up when the office is busy",
        before: "Video calls, downloads and backups share the connection with your phones.",
        after: "We set up your network to give phone calls priority over other traffic.",
      },
      {
        topic: "Problems bounce between providers",
        before: "The phone company blames the network, and the IT company blames the phones.",
        after: "One team handles both your phones and your network, so problems don’t get passed between providers.",
      },
      {
        topic: "Equipment fails without warning",
        before: "Older routers and switches stop getting updates, then stop working.",
        after: "We let you know when equipment is getting old or stops receiving updates, and plan replacements with you.",
      },
      {
        topic: "Wi-Fi drops in parts of the office",
        before: "One router tries to cover the whole space, and the far rooms lose signal.",
        after: "We place access points where your team works and run cable to each one.",
      },
    ],
  },

  fit: {
    eyebrow: "Who It’s For",
    lead: "A good fit",
    bold: "if this sounds like you.",
    body: "Managed IT from Atlantis suits small and growing offices where the network has to work, but nobody’s job is to look after it.",
    items: [
      "You don’t have an IT person, or your office manager has quietly become one",
      "Your phones and internet come from providers that blame each other",
      "You’re adding staff, rooms or a second location",
      "Your IT company handles computers, but not the network your phones use",
      "No one is sure how the network was set up or where the logins are",
      "You want one contact for phones, network and cabling",
    ],
  },

  steps: {
    eyebrow: "How It Starts",
    lead: "Getting started takes",
    bold: "one conversation.",
    body: "You don’t need to know how your network was set up. Tell us what you can, and we’ll work out the rest with you.",
    items: [
      { title: "Tell us what you have", body: "Your internet provider, router, Wi-Fi, phones and anything else on the network." },
      { title: "We go through it with you", body: "We look at how it’s set up today and what’s been causing problems." },
      { title: "We suggest what comes first", body: "You get a plain list of what to look after first, with a quote." },
      { title: "We look after it from then on", body: "Day to day for you, or alongside the IT provider you already have." },
    ] satisfies Item[],
  },

  team: {
    lead: "Two ways",
    bold: "to work with us.",
    body: "Some businesses want one team for everything. Others already have an IT provider they like. Either way, your phones and the network they run on are looked after together.",
    panels: [
      {
        title: "We run it for you",
        body: "Atlantis looks after your network day to day, from routers and Wi-Fi to the cabling behind them, along with your phone system.",
      },
      {
        title: "Alongside your IT provider",
        body: "Already have an IT company? We work with them on the network your phones depend on, so everyone knows who handles what.",
      },
    ] satisfies Item[],
  },

  faqTitle: { lead: "Managed IT", bold: "questions, answered." },
  faqs: [
    {
      question: "Do you replace our current IT company?",
      answer:
        "Not unless you want us to. We can look after your network for you, or work alongside the IT provider you already have.",
    },
    {
      question: "What do you look after?",
      answer:
        "Your network: internet and router, firewall, switches, Wi-Fi and the cabling behind them, along with the phone system that runs on it. Ask us about anything else on your list and we’ll tell you what we can take on.",
    },
    {
      question: "Why have one team for phones and the network?",
      answer:
        "Call quality depends on the network. When one team looks after both, you have one team to call instead of problems being passed between providers.",
    },
    {
      question: "How do we get started?",
      answer:
        "Tell us what you have today, such as your internet provider, router, Wi-Fi and phones. We’ll go through it with you and suggest what to look after first.",
    },
    {
      question: "How is managed IT priced?",
      answer:
        "It depends on your setup and what you want us to look after. Contact us and we’ll put together a quote for your business.",
    },
  ],
  faqCta: "Talk to Us About Your IT",
} satisfies ItServiceBase & Record<string, unknown>;
