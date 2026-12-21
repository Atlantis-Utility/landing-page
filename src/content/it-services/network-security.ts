import type { ItServiceBase } from "./types";

// No compliance claims here (HIPAA, PCI and the like): those depend on how a
// business runs, so the page points people to ask instead.
export const networkSecurity = {
  path: "/it-services/network-security",
  title: "Business Network Security Services | Atlantis",
  description:
    "Protect the network your business runs on. Atlantis sets up firewalls, secure Wi-Fi, guest networks and remote access, and keeps your equipment up to date.",
  service: { name: "Network Security", serviceType: "Business network security services" },
  summary: "Firewalls, secure Wi-Fi and safe remote access, set up and kept current.",
  hero: {
    lead: "Network Security",
    bold: "For the Network Your Business Runs On",
    body: "Your phones, computers, cameras and card readers all share one network. Atlantis helps lock it down, so a default password or an old router is less likely to become a way in.",
  },
  photo: {
    src: "/images/network-security-lead-on-call-checking-network.jpg",
    alt: "IT lead on a phone call while checking network equipment on a laptop",
  },
  banner: { src: "/images/network-security-engineer-inspecting-rack-wide.jpg", alt: "Network engineer inspecting equipment in a server rack", position: "object-[30%_30%]" },

  // Outside in: each layer sits inside the one before it on the page.
  layers: {
    eyebrow: "How We Protect It",
    lead: "Protection in layers,",
    bold: "from the edge of your network in.",
    body: "Many break-ins start with simple gaps. They find a default password, an out-of-date router or a Wi-Fi network everyone has used. Each layer closes a different kind of gap.",
    items: [
      {
        label: "The edge",
        title: "Where the internet meets your office",
        body: "A firewall decides what’s allowed in and out. We set it up for your business and your phone calls, and keep it up to date.",
        points: [
          "Firewall set up and kept current",
          "Only what your phones and systems need is opened",
          "Router logins changed from the ones it came with",
        ],
      },
      {
        label: "Wi-Fi",
        title: "Separate networks for separate jobs",
        body: "Guests don’t need to share a network with your computers or card readers. We split them up.",
        points: [
          "Guest Wi-Fi kept apart from business devices",
          "Strong Wi-Fi passwords, changed when they need to be",
          "Cameras and phones on their own networks where it helps",
        ],
      },
      {
        label: "Equipment",
        title: "Everything plugged into it",
        body: "Routers, switches and access points need security updates like any computer. We keep them current and tell you when something stops getting updates.",
        points: [
          "Security updates on network equipment",
          "A record of what’s on your network",
          "Old equipment flagged for replacement",
        ],
      },
      {
        label: "People",
        title: "The people who use it",
        body: "Staff come and go, and some work away from the office. We set up access so each person can reach what they need, and take it away when they leave.",
        points: [
          "Secure remote access for staff away from the office",
          "Access removed when you tell us someone has left",
          "Logins kept on record for when you need them",
        ],
      },
    ],
  },

  gaps: {
    eyebrow: "Common Gaps",
    lead: "The network gaps we often find,",
    bold: "and how we help close them.",
    items: [
      {
        topic: "Default passwords",
        before: "Routers and Wi-Fi still use the login they came with.",
        after: "We change them and keep a record your team can find when it’s needed.",
      },
      {
        topic: "One Wi-Fi for everyone",
        before: "Guests, staff laptops and card readers all share the same network.",
        after: "We give guests their own Wi-Fi, kept apart from your business devices.",
      },
      {
        topic: "Outdated equipment",
        before: "Older routers stop receiving security updates and stay in service for years.",
        after: "We keep equipment updated and tell you when something needs replacing.",
      },
      {
        topic: "Remote staff on open connections",
        before: "People reach office files from home or on the road with nothing protecting the connection.",
        after: "We set up secure remote access to your office network.",
      },
    ],
  },

  staff: {
    eyebrow: "Staff Changes",
    lead: "Staff changes are",
    bold: "security changes too.",
    body: "It’s easy to secure the laptops and overlook the network. Tell us when someone joins or leaves, and we’ll take care of the network and phone side.",
    joins: {
      title: "When someone joins",
      items: [
        "Their own access to the network, not a shared login",
        "Secure remote access if they work away from the office",
        "Their phone and extension added to your system",
      ],
    },
    leaves: {
      title: "When someone leaves",
      items: [
        "Remote access removed",
        "Shared Wi-Fi passwords changed",
        "Network logins they knew changed",
        "Their extension reassigned or removed",
      ],
    },
  },

  team: {
    lead: "Security set up",
    bold: "with your calls in mind.",
    body: "A firewall that isn’t set up for voice can drop calls or cut off audio. Because we look after your phones too, security and call quality are set up together.",
    panels: [
      {
        title: "Set up with your phones in mind",
        body: "We set up your firewall and network with voice traffic in mind, without opening more than your phones need.",
      },
      {
        title: "One team to call",
        body: "If calls drop after a security change, you don’t have to work out whether it’s the phones or the network. We look after both.",
      },
    ],
  },


  faqTitle: { lead: "Network security", bold: "questions, answered." },
  faqs: [
    {
      question: "Is network security a one-time setup?",
      answer:
        "No. Equipment needs updates, passwords change and staff come and go. We set things up properly first, then keep them current.",
    },
    {
      question: "Can guests use our Wi-Fi?",
      answer:
        "Yes. We can give guests their own Wi-Fi network, kept separate from your computers, phones and card readers.",
    },
    {
      question: "Will a firewall affect our phone calls?",
      answer:
        "It can if it isn’t set up for voice. Because we look after your phones too, we set up your firewall with voice traffic in mind.",
    },
    {
      question: "Can staff connect to the office from home?",
      answer:
        "Yes. We can set up secure remote access, so staff reach office files and systems through a secure connection instead of open ports.",
    },
    {
      question: "Can you help us meet industry rules like HIPAA?",
      answer:
        "Rules like these depend on how your business runs, not only on your network, so no network setup can settle them alone. Bring your compliance requirements and we’ll go through what the network can do to support them.",
    },
  ],
  faqCta: "Talk to Us About Security",
} satisfies ItServiceBase & Record<string, unknown>;
