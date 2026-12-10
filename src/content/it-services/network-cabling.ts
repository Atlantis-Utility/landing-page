import type { ItServiceBase } from "./types";

type PlaceIcon = "desk" | "wifi" | "camera" | "closet";

export const networkCabling = {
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
  banner: { src: "/images/network-cabling-technician-organizing-rack-wide.jpg", alt: "Technician organizing network cables in a server rack", position: "object-[75%_40%]" },

  // The physical route of one connection, so it's a real sequence.
  route: {
    eyebrow: "From Desk to Closet",
    lead: "How one cable gets",
    bold: "from your desk to the network.",
    body: "Every connection in the office follows the same path. Each part of it is planned, so the run works when it goes in and you can still trace it years later.",
    items: [
      {
        title: "The wall jack",
        body: "A labeled jack where the phone or computer plugs in, placed where your team actually sits.",
      },
      {
        title: "Through walls and ceilings",
        body: "The cable runs out of sight, kept clear of power lines and lighting that can interfere with data.",
      },
      {
        title: "The patch panel",
        body: "Each run ends at a numbered port in the closet that matches the label on the wall jack.",
      },
      {
        title: "The switch",
        body: "A short patch cable connects the port to your network, and the desk is online.",
      },
    ],
  },

  places: {
    eyebrow: "Where It Runs",
    lead: "Where the cable runs,",
    bold: "and what it connects.",
    body: "Tell us how your space is laid out, and we’ll plan a run for everything that needs one.",
    items: [
      { icon: "desk", place: "At each desk", body: "Data runs for desk phones and computers, where your team actually sits." },
      { icon: "wifi", place: "In the ceiling", body: "Cable to each Wi-Fi access point, placed where coverage is needed." },
      { icon: "camera", place: "At doors and outside", body: "Runs for security cameras covering entrances, parking and storage." },
      { icon: "closet", place: "In the closet", body: "Runs brought back to one rack, organized and labeled." },
    ] satisfies { icon: PlaceIcon; place: string; body: string }[],
  },

  signs: {
    eyebrow: "Signs It Needs Work",
    lead: "Signs your cabling",
    bold: "is holding you back.",
    body: "Cabling rarely fails all at once. It shows up as small problems your team learns to work around.",
    items: [
      "No one can tell which cable in the closet goes where",
      "New desks rely on long patch cables or small extra switches",
      "Cables run across floors or along the walls",
      "Some rooms have weak Wi-Fi or none at all",
      "A connection drops when someone bumps a cable",
      "Old cable from past tenants is still in the ceiling",
    ],
    close: "Any of these sound familiar? We can tidy what’s there, add connections where you need them and replace what’s causing problems.",
  },

  move: {
    eyebrow: "Moving Offices",
    lead: "Planning a move?",
    bold: "Bring us in early.",
    body: "Cabling is easiest before the walls and ceilings are finished. The earlier we see the space, the less you pay for work around finished rooms.",
    items: [
      {
        when: "When you have a floor plan",
        body: "Send it over with where desks, printers, access points and cameras will go. We plan the runs and the closet from there.",
      },
      {
        when: "Before ceilings and walls close",
        body: "Cable goes in while the walls are open, so runs stay hidden and you avoid opening finished walls later.",
      },
      {
        when: "Before move-in day",
        body: "We coordinate phones, network and cabling so your team can plug in and start work on move-in day.",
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
    leaves: {
      title: "Every job leaves you with",
      items: [
        "Runs labeled at both ends",
        "Runs brought back to one organized rack",
        "Room to add connections later",
        "Cabling planned around your phones, Wi-Fi and cameras",
      ],
    },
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
} satisfies ItServiceBase & Record<string, unknown>;
