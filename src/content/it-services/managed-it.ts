import type { ItServicePage } from "./types";

export const managedIt: ItServicePage = {
  path: "/it-services/managed-it-services",
  title: "Managed IT Services for Small Businesses | Atlantis",
  description:
    "Managed IT from the team behind your phones. Atlantis looks after your routers, switches, Wi-Fi and cabling, or works alongside the IT provider you have.",
  service: { name: "Managed IT Services", serviceType: "Managed IT and network services for businesses" },
  summary: "Your network looked after by the team that runs your phones.",
  hero: {
    lead: "Managed IT Services",
    bold: "From the Team Behind Your Phones",
    body: "Your phones, computers and Wi-Fi all depend on the same network. Atlantis looks after it day to day, so when something stops working you make one call to a team that already knows your setup.",
  },
  photo: {
    src: "/images/managed-it-technician-walking-owner-through-network.jpg",
    alt: "IT technician walking a business owner through the equipment in their network rack",
  },
  banner: { src: "/images/managed-it-team-reviewing-network-on-laptop-wide.jpg", position: "object-[70%_40%]" },
  overview: {
    eyebrow: "What We Handle",
    lead: "One team for",
    bold: "your phones and your network.",
    body: [
      "When calls break up or the Wi-Fi drops, it’s hard to know who to call. With Atlantis looking after both, you make one call and we work out where the problem is.",
      "We can run your network for you, or work alongside the IT provider you already have.",
    ],
    items: [
      "Routers, switches and Wi-Fi, set up and kept up to date",
      "Help for your team when something on the network stops working",
      "A network set up so phone calls stay clear",
      "New staff, devices and offices added as you grow",
      "Older equipment replaced before it fails",
      "One contact for your phones, network and cabling",
    ],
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
        after: "We set up your network so phone calls get through first.",
      },
      {
        topic: "Problems bounce between providers",
        before: "The phone company blames the network, and the IT company blames the phones.",
        after: "One team looks after both, so there’s no one to pass the problem to.",
      },
      {
        topic: "Equipment fails without warning",
        before: "Older routers and switches stop getting updates, then stop working.",
        after: "We tell you what’s getting old and plan replacements before it fails.",
      },
    ],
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
    ],
  },
  feature: {
    kind: "steps",
    eyebrow: "How It Starts",
    lead: "Getting started takes",
    bold: "one conversation.",
    body: "You don’t need to know how your network was set up. Tell us what you can, and we’ll work out the rest with you.",
    items: [
      { title: "Tell us what you have", body: "Your internet provider, router, Wi-Fi, phones and anything else on the network." },
      { title: "We go through it with you", body: "We look at how it’s set up today and what’s been causing problems." },
      { title: "We suggest what comes first", body: "You get a plain list of what to look after first, with a quote." },
      { title: "We look after it from then on", body: "Day to day for you, or alongside the IT provider you already have." },
    ],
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
        "Your network: routers, switches, Wi-Fi and the cabling behind them, along with the phone system that runs on it. Ask us about anything else on your list and we’ll tell you what we can take on.",
    },
    {
      question: "Why have one team for phones and the network?",
      answer:
        "Call quality depends on the network. When one team looks after both, problems get fixed instead of being passed between providers.",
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
};
