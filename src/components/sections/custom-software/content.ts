import { planPhrase } from "@/content/plan-availability";
import type { Faq } from "@/content/faq";
import type { BuildVisual } from "./SoftwareVisuals";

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
    "When off-the-shelf tools don’t fit, Atlantis can build what does: AI agents for tasks your team repeats, connections between your phone system and your other apps, and software made for your business.",
  photo: {
    src: "/images/custom-software-team-planning-app-at-whiteboard.jpg",
    alt: "Software team planning an app at a whiteboard beside a screen of code",
  },
  banner: { src: "/images/custom-software-developers-reviewing-build-wide.jpg", alt: "Developers reviewing a software build together", position: "object-[35%_35%]" },
  builds: [
    {
      title: "AI agents for your own tasks",
      body: "Our AI agents already answer calls. We also set them up for other work your team repeats, based on the information you give them.",
      visual: "agent",
      example: "An agent that takes service requests and logs them for your team.",
    },
    {
      title: "Your phone system, connected",
      body: "We connect your phone system to your CRM and the tools your team already uses, so call details go to the apps you already use.",
      visual: "crm",
      example: "Calls logged against the matching customer record.",
    },
    {
      title: "Call data, sent where you need it",
      body: "We send call data to your other apps as calls happen, so the next step starts without anyone copying it across.",
      visual: "missedCall",
      example: "A missed call from a new number shows up in your sales tool.",
    },
    {
      title: "Software made for your business",
      body: "When spreadsheets and a patchwork of apps are holding your team back, we build a tool for the job.",
      visual: "stock",
      example: "A simple internal app for bookings, jobs or stock.",
    },
  ] satisfies { title: string; body: string; visual: BuildVisual; example: string }[],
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
    { title: "Share", body: "Tell us what you need it to do, the tools you already use and the information it should work from." },
    { title: "Build", body: "We build it from what you tell us, and check it with you along the way." },
    { title: "Test", body: "We test it together and adjust it until it’s right." },
    { title: "Go live", body: "It goes into use, and we change it as your business changes." },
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
