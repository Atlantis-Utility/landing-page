import type { ItServicePage } from "./types";

// No compliance claims here (HIPAA, PCI and the like): those depend on how a
// business runs, so the page points people to ask instead.
export const networkSecurity: ItServicePage = {
  path: "/it-services/network-security",
  title: "Business Network Security Services | Atlantis",
  description:
    "Protect the network your business runs on. Atlantis sets up firewalls, secure Wi-Fi, guest networks and remote access, and keeps your equipment up to date.",
  service: { name: "Network Security", serviceType: "Business network security services" },
  summary: "Firewalls, secure Wi-Fi and safe remote access, set up and kept current.",
  hero: {
    lead: "Network Security",
    bold: "For the Network Your Business Runs On",
    body: "Your phones, computers, cameras and card readers all share one network. Atlantis helps keep it locked down, so a default password or an old router doesn’t become a way in.",
  },
  photo: {
    src: "/images/network-security-lead-on-call-checking-network.jpg",
    alt: "IT lead on a phone call while checking network equipment on a laptop",
  },
  banner: { src: "/images/network-security-engineer-inspecting-rack-wide.jpg", position: "object-[30%_30%]" },
  overview: {
    eyebrow: "What We Handle",
    lead: "Security built into",
    bold: "the network you already use.",
    body: [
      "Most break-ins don’t need anything clever. They find a default password, an out-of-date router or a Wi-Fi network everyone has used. We close those gaps first.",
      "Then we keep them closed, because equipment needs updates and staff come and go.",
    ],
    items: [
      "Firewalls set up and kept up to date",
      "Guest Wi-Fi kept separate from your business devices",
      "Secure remote access for staff working away from the office",
      "Strong passwords on routers, switches and Wi-Fi",
      "Security updates on your network equipment",
      "Phones, cameras and computers kept on their own networks where it helps",
    ],
  },
  fixes: {
    eyebrow: "Common Gaps",
    lead: "The network gaps we find most,",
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
  team: {
    lead: "Security that keeps",
    bold: "your calls clear.",
    body: "A firewall that isn’t set up for voice can drop calls or cut off audio. Because we look after your phones too, security and call quality are set up together.",
    panels: [
      {
        title: "Set up with your phones in mind",
        body: "We set up your firewall and network so calls come through clearly, without opening more than your phones need.",
      },
      {
        title: "One team to call",
        body: "If calls drop after a security change, you don’t have to work out whether it’s the phones or the network. We look after both.",
      },
    ],
  },
  feature: {
    kind: "checklist",
    eyebrow: "Quick Check",
    lead: "Check your network",
    bold: "against the basics.",
    body: "Tick what’s already in place. Nothing you tick leaves this page.",
    items: [
      "Router and Wi-Fi passwords have been changed from the ones they came with",
      "Guests use a separate Wi-Fi network from your business devices",
      "Network equipment still receives security updates",
      "Staff working from home connect through secure remote access",
      "Your firewall is set up for your phone calls",
      "Someone keeps a record of your network logins and equipment",
    ],
    allDone: "All six are in place. We can still check how your setup handles calls.",
    someLeft: "Ask us about the rest and we’ll help close the gaps.",
  },
  photoSide: "right",
  faqTitle: { lead: "Network security", bold: "questions, answered." },
  faqs: [
    {
      question: "Is network security a one-time setup?",
      answer:
        "No. Equipment needs updates, passwords change and staff come and go. We set things up properly first, then keep them current.",
    },
    {
      question: "Can guests use our Wi-Fi safely?",
      answer:
        "Yes. We give guests their own Wi-Fi network, kept separate from your computers, phones and card readers.",
    },
    {
      question: "Will a firewall affect our phone calls?",
      answer:
        "It can if it isn’t set up for voice. Because we look after your phones too, we set up your firewall so calls stay clear.",
    },
    {
      question: "Can staff connect to the office from home?",
      answer:
        "Yes. We can set up secure remote access, so staff reach office files and systems without leaving your network exposed.",
    },
    {
      question: "Can you help us meet industry rules like HIPAA?",
      answer:
        "Rules like these depend on how your business runs, not only on your network, so no network setup can settle them alone. Bring your compliance requirements and we’ll go through what the network can do to support them.",
    },
  ],
  faqCta: "Talk to Us About Security",
};
