import type { ItServicePage } from "./types";

export const networkCabling: ItServicePage = {
  path: "/network-cabling",
  title: "Network Cabling for Business Offices | Atlantis",
  description:
    "Network cabling for offices and growing teams. Atlantis plans and runs data cabling for phones, computers, Wi-Fi and cameras, and tidies the closet behind it.",
  service: { name: "Network Cabling", serviceType: "Structured data cabling for businesses" },
  summary: "The cabling behind your phones, computers, Wi-Fi and cameras.",
  hero: {
    lead: "Network Cabling",
    bold: "For Offices That Rely on Every Connection",
    body: "Every desk phone, computer, Wi-Fi access point and camera needs a solid connection. Atlantis plans and runs the cabling behind them, so your network has room to grow.",
  },
  photo: {
    src: "/images/network-cabling-technician-testing-cables.jpg",
    alt: "Technician testing network cables at a rack with a handheld cable analyzer",
  },
  banner: { src: "/images/network-cabling-technician-organizing-rack-wide.jpg", position: "object-[75%_40%]" },
  overview: {
    eyebrow: "What We Handle",
    lead: "The cabling behind",
    bold: "your phones and network.",
    body: [
      "Good cabling is easy to ignore until it fails. We run cable to where your team actually works, and bring it back to a network closet you can find your way around.",
      "Because we look after phones and networks too, the cabling is planned around everything that will plug into it.",
    ],
    items: [
      "Data cabling for desk phones and computers",
      "Cable runs for Wi-Fi access points and security cameras",
      "Network closets and racks organized and labeled",
      "New cabling for office moves and buildouts",
      "Old and unused cable cleaned up",
      "Cabling planned with your phones and network",
    ],
  },
  fixes: {
    eyebrow: "Common Problems",
    lead: "Cabling problems that slow offices down,",
    bold: "and how we help fix them.",
    items: [
      {
        topic: "A tangle in the closet",
        before: "Years of added cables make it hard to trace anything.",
        after: "We organize and label the closet, so every cable leads somewhere you can find.",
      },
      {
        topic: "Not enough connections",
        before: "New desks end up on long patch cables and small extra switches.",
        after: "We add runs where your team works now and leave room to grow.",
      },
      {
        topic: "Weak Wi-Fi in parts of the office",
        before: "Access points sit wherever a cable happened to reach, not where coverage is needed.",
        after: "We run cable to where your access points should be.",
      },
      {
        topic: "Moving offices",
        before: "The new space has no cabling, or cabling that doesn’t match your layout.",
        after: "We plan the cabling with your phones and network, so it’s ready when you move in.",
      },
    ],
  },
  team: {
    lead: "Planned with",
    bold: "your phones and network.",
    body: "Cabling is the part of the network that stays in the walls the longest. We plan it around the phones, Wi-Fi and equipment that will rely on it.",
    panels: [
      {
        title: "A new space or an office move",
        body: "Tell us about the space and your layout, and we’ll plan where phones, computers, Wi-Fi and cameras connect.",
      },
      {
        title: "The office you have now",
        body: "We can tidy what’s there, add connections where you need them and replace cabling that’s causing problems.",
      },
    ],
  },
  feature: {
    kind: "places",
    eyebrow: "Where It Runs",
    lead: "Where the cable runs,",
    bold: "and what it connects.",
    body: "Tell us how your space is laid out, and we’ll plan a run for everything that needs one.",
    items: [
      { icon: "desk", place: "At each desk", body: "Data runs for desk phones and computers, where your team actually sits." },
      { icon: "wifi", place: "In the ceiling", body: "Cable to each Wi-Fi access point, placed where coverage is needed." },
      { icon: "camera", place: "At doors and outside", body: "Runs for security cameras covering entrances, parking and storage." },
      { icon: "closet", place: "In the closet", body: "Every run brought back to one rack, organized and labeled." },
    ],
  },
  faqTitle: { lead: "Network cabling", bold: "questions, answered." },
  faqs: [
    {
      question: "Can you run cabling for an office move?",
      answer:
        "Yes. Tell us about the new space and your layout, and we’ll plan the cabling along with your phones and network.",
    },
    {
      question: "Do you run cable for Wi-Fi access points and cameras?",
      answer: "Yes. We run cable for desk phones, computers, Wi-Fi access points and security cameras.",
    },
    {
      question: "Can you clean up our network closet?",
      answer: "Yes. We can organize and label what’s there, and take out cable that’s no longer in use.",
    },
    {
      question: "Do we need new cabling to switch phone systems?",
      answer:
        "Often not. Many offices use the network they already have. Ask us and we’ll look at your setup before you switch.",
    },
    {
      question: "How is cabling priced?",
      answer:
        "It depends on the size of the space and how many connections you need. Contact us and we’ll put together a quote.",
    },
  ],
  faqCta: "Talk to Us About Cabling",
};
