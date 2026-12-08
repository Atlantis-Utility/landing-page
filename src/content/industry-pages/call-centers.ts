import { comparePlansLink } from "./shared";
import type { IndustryPage } from "./types";

export const callCenters: IndustryPage = {
  slug: "call-centers",
  name: "Call Centers",
  title: "Call Center Phone Systems With Call Queues | Atlantis",
  description:
    "Phone systems for call centers. Queue callers, route them by skill or language, see call volume in reports and connect calls to your CRM.",
  service: { name: "Call Center Phone Systems", serviceType: "Business phone systems for call centers" },
  summary: "Queue callers and send each one to the next free agent.",
  hero: {
    lead: "Call Center Phone Systems",
    bold: "That Send Every Caller to the Next Free Agent",
    body: "When calls are the work, a caller shouldn’t wait without hearing anything, and an agent shouldn’t sit idle while another is swamped. Atlantis queues callers, spreads calls across your team and shows supervisors what’s happening.",
  },
  photo: {
    src: "/images/call-center-agent-smiling-on-customer-call.jpg",
    alt: "Call center agent smiling while helping a customer on his headset",
  },
  banner: { src: "/images/call-center-agents-headsets-wide.jpg" },
  calls: {
    eyebrow: "Common Caller Needs",
    lead: "Send each caller",
    bold: "to the right agent.",
    caption: "Common call center calls and how each can be handled",
    items: [
      { caller: "“I need help with my account.”", handled: "Send support calls to a queue for the next free agent." },
      { caller: "“Can I speak to someone in Spanish?”", handled: "Skill-based routing sends the call by language." },
      { caller: "“I’d like to buy.”", handled: "Route sales calls to their own queue." },
      { caller: "“I’ve been waiting a while.”", handled: "Queue messages play while callers wait." },
      { caller: "“I’m calling after hours.”", handled: "Send the call to voicemail or an overflow number." },
    ],
  },
  problems: {
    lead: "The phone problems call centers know,",
    bold: "and how we help solve them.",
    items: [
      {
        problem: "Callers hang up while they wait",
        fix: "Call queues hold callers in line, play messages and send each call to the next free agent.",
        plan: "Included on Premium and up",
        icon: "Hourglass",
      },
      {
        problem: "The wrong agent gets the call",
        fix: "Skill-based routing matches callers to agents by skill, language or team.",
        plan: "Included on Premium and up",
        icon: "Signpost",
      },
      {
        problem: "Supervisors can’t see the floor",
        fix: "Call center reporting shows call volume, queue activity and team performance.",
        plan: "Included on Premium and up",
        icon: "ChartBar",
      },
      {
        problem: "Agents retype what the caller already said",
        fix: "Screen pops show caller information as the call rings, and CRM integrations connect calls to your customer records.",
        plan: "Included on Premium and up",
        icon: "Database",
      },
    ],
  },
  audiences: {
    lead: "Set up for the way",
    bold: "your center works.",
    items: [
      {
        title: "Customer support teams",
        body: "Queue support calls, tag each one with a reason or outcome, and record queue calls for review.",
        icon: "Headset",
      },
      {
        title: "Inbound sales",
        body: "Give sales its own queue, and see caller details on screen before you answer.",
        icon: "ChartLineUp",
      },
      {
        title: "Remote and hybrid teams",
        body: "Agents answer from the desktop app or web phone at home, in the same queues as the office.",
        icon: "Globe",
      },
      {
        title: "Large and custom centers",
        body: "Enterprise adds call center solutions, custom portals and a setup planned around your operation.",
        icon: "Buildings",
      },
    ],
  },
  services: {
    lead: "Everything behind",
    bold: "your queues.",
    intro: "These are the services that keep callers moving to the next free agent.",
    items: [
      { title: "UCaaS", body: "Calls, video, chat and texting for your agents, under one business identity.", href: "/ucaas" },
      { title: "Integrations", body: "Connect calls to your CRM, Microsoft Teams and email.", href: "/integrations" },
      { title: "AI Support Agent", body: "An add-on that answers common questions and writes up support tickets from calls.", href: "/ai-voice-agents/support-agent" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment to keep on site.", href: "/hosted-voip-pbx" },
    ],
  },
  note: {
    lead: "A straight answer",
    bold: "on call recording.",
    body: "Call recording comes with Pro and up, and queue recording with Premium and up. Recording laws differ from state to state, and some require everyone on the call to agree, so check the rules with your legal team and set your greeting to match.",
    cta: "Ask About Call Recording",
    topicsTitle: "Worth raising",
    topics: [
      "A recording notice in your greeting",
      "Who on your team can listen to recordings",
      "How long you need to keep recordings",
      "Agents taking calls from home",
    ],
  },
  plans: {
    lead: "Plans that fit",
    bold: "the size of your center.",
    intro: "Call centers usually choose Premium, which adds call queues, skill-based routing and reporting. Larger centers and custom setups can ask about Enterprise.",
  },
  faqTitle: { lead: "Call center phone", bold: "questions." },
  faqs: [
    {
      question: "Which plan includes call queues?",
      answer:
        "Premium and Enterprise. Both include call queues, skill-based routing, queue messages, queue recording and call center reporting.",
      link: comparePlansLink,
    },
    {
      question: "Can we route callers by language?",
      answer: "Yes, on Premium and up. Skill-based routing sends callers to agents by skill, language or team.",
    },
    {
      question: "Can agents work from home?",
      answer:
        "Yes. Agents can answer from the mobile app on every plan, or from the desktop app and web phone on Pro and up.",
    },
    {
      question: "Can supervisors see call volume?",
      answer:
        "Yes, on Premium and up. Call center reporting shows call volume, queue activity and team performance.",
    },
    {
      question: "Can we record calls?",
      answer:
        "Yes. Call recording comes with Pro and up, and queue recording with Premium and up. Check the recording consent rules that apply to you before you turn it on.",
    },
  ],
};
