import { planPhrase } from "@/content/plan-availability";
import type { Faq } from "@/content/faq";

// Grounded in what Atlantis already offers: custom AI agents "set up for other
// tasks based on the info you give it", CRM integrations, web hooks that send
// call data to other apps, and the Share, Build, Test, Go live process from the
// AI Voice Agents page. No languages, platforms, timelines or past clients.
export const customSoftware = {
  path: "/it-services/custom-software-development",
  title: "Custom Software & AI Development | Atlantis",
  description:
    "Custom AI agents, phone system integrations and software built around how your business works, by the team behind your phones. Tell us what you need built.",
  summary: "AI agents, integrations and software built for your business.",
  heroBody:
    "Your team has better things to do than retype invoices, chase paperwork and call down a waitlist. Tell us which jobs eat up the day, and we can build AI automation and software to take them on.",
  photo: {
    src: "/images/custom-software-team-planning-app-at-whiteboard.jpg",
    alt: "Software team planning an app at a whiteboard beside a screen of code",
  },
  banner: { src: "/images/custom-software-developers-reviewing-build-wide.jpg", alt: "Developers reviewing a software build together", position: "object-[35%_35%]" },
  builds: [
    {
      title: "AI agents for the work you repeat",
      body: "The same requests land on your team’s desk every day. We set up an AI agent to handle them your way, based on the information you give it.",
      example: "Service requests logged with the details filled in, ready for your team to act on.",
    },
    {
      title: "Your phone system, connected",
      body: "Your team finishes a call, then types it all into the CRM. We connect the two, so call details go to the apps your team already uses.",
      example: "Whoever helps the customer next can see what the last call was about.",
    },
    {
      title: "Call data, sent where you need it",
      body: "On a busy day, a missed call is easy to forget. We send call data to your other apps as calls happen, so following up doesn’t depend on someone’s memory.",
      example: "A missed call from a new number shows up in your sales tool as someone to call back.",
    },
    {
      title: "Software made for your business",
      body: "The spreadsheet worked when you were smaller. Now there are three versions and nobody’s sure which one is right. We build one tool for the job.",
      example: "Bookings, jobs or stock in one place your whole team can check.",
    },
  ],
  // Starting points by team, drawn from what the AI agents, SMS and
  // integrations pages already offer. Ideas, not past projects.
  ideas: [
    {
      team: "Front desk",
      items: [
        "Answer common questions after hours",
        "Book, move and confirm appointments",
        "Text callers directions or a form after the call",
      ],
    },
    {
      team: "Sales",
      items: [
        "Log every new lead from a call in your CRM",
        "Flag missed calls from new numbers for follow-up",
        "Ask callers a few questions before they reach your team",
      ],
    },
    {
      team: "Support",
      items: [
        "Open a ticket from a call with the details filled in",
        "Send the caller a text when their request is logged",
        "Route urgent calls to the right person",
      ],
    },
    {
      team: "Operations",
      items: [
        "Replace a shared spreadsheet with a simple app",
        "Track jobs, bookings or stock in one place",
        "Get call details into the tools you already use",
      ],
    },
  ],
  steps: [
    { title: "Share", body: "Walk us through the job that’s slowing you down, the tools you use today and the information it needs." },
    { title: "Build", body: "We build it around how you already work, and check it with you along the way." },
    { title: "Test", body: "You try it on your own examples, tell us what’s off, and we adjust it." },
    { title: "Go live", body: "Your team starts using it. When your business changes, we can change it too." },
  ],
  faqs: [
    {
      question: "What can you build?",
      answer:
        "AI agents for tasks your team repeats, connections between your phone system and your other apps, and software made for how your business works. Tell us what you need and we’ll tell you what we can build.",
    },
    {
      question: "Can you connect our phone system to our CRM?",
      answer: `Ask about yours. CRM integrations come ${planPhrase("CRM integrations")} and web hooks ${planPhrase("Web hooks")}. For a CRM or app that isn’t covered, we can look at building the connection.`,
    },
    {
      question: "How is this different from your AI voice agents?",
      answer:
        "Our AI voice agents answer calls: greeting callers, answering questions, booking appointments and creating tickets. Custom AI work covers other tasks, set up from the information you give it.",
      link: { href: "/ai-voice-agents", label: "See our AI voice agents" },
    },
    {
      question: "Do we need to use Atlantis phones?",
      answer:
        "Builds often start from an Atlantis phone system, but not all of them. Tell us what you use today and we’ll tell you what’s possible.",
    },
    {
      question: "How is a custom build priced?",
      answer: "It depends on what you need built. Tell us about it and we’ll put together a quote for your business.",
    },
  ] satisfies Faq[],
};
