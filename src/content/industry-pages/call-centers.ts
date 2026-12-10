import { planNote, planPhrase } from "../plan-availability";
import { comparePlansLink } from "./shared";
import type { IndustryPage } from "./types";

export const callCenters: IndustryPage = {
  slug: "call-centers",
  name: "Call Centers",
  title: "Call Center Phone Systems With Call Queues | Atlantis",
  description:
    `Phone systems for call centers. Queue callers, route them by skill or language, see call volume in reports and connect calls to your CRM, ${planPhrase("Call queues")}.`,
  service: { name: "Call Center Phone Systems", serviceType: "Business phone systems for call centers" },
  summary: "Queue callers and send each one to the next free agent.",
  hero: {
    lead: "Call Center Phone Systems",
    bold: "That Send Callers to the Next Free Agent",
    body: `When calls are the work, a caller shouldn’t wait without hearing anything, and an agent shouldn’t sit idle while another is swamped. Atlantis queues callers, spreads calls across your team and shows supervisors what’s happening, ${planPhrase("Call queues")}.`,
  },
  photo: {
    src: "/images/call-center-agent-smiling-on-customer-call.jpg",
    alt: "Call center agent smiling while helping a customer on his headset",
  },
  banner: { src: "/images/call-center-agents-headsets-wide.jpg", alt: "Call center agents on headsets at their desks" },
  calls: {
    eyebrow: "Common Caller Needs",
    lead: "Send each caller",
    bold: "to the right agent.",
    caption: "Common call center calls and how each can be handled",
    items: [
      { caller: "“I need help with my account.”", handled: `Send support calls to a queue for the next free agent, ${planPhrase("Call queues")}.` },
      { caller: "“Can I speak to someone in Spanish?”", handled: `Skill-based routing sends the call by language, ${planPhrase("Skill-based routing")}.` },
      { caller: "“I’d like to buy.”", handled: `Route sales calls to their own queue, ${planPhrase("Call queues")}.` },
      { caller: "“I’ve been waiting a while.”", handled: `Queue messages play while callers wait, ${planPhrase("Queue messages")}.` },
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
        plan: planNote("Call queues"),
        icon: "Hourglass",
      },
      {
        problem: "The wrong agent gets the call",
        fix: "Skill-based routing matches callers to agents by skill, language or team.",
        plan: planNote("Skill-based routing"),
        icon: "Signpost",
      },
      {
        problem: "Supervisors can’t see the floor",
        fix: "Call center reporting shows call volume, queue activity and team performance.",
        plan: planNote("Call center reporting"),
        icon: "ChartBar",
      },
      {
        problem: "Agents retype what the caller already said",
        fix: "Screen pops show caller information as the call rings, and CRM integrations can connect calls to your customer records. Ask about your CRM.",
        plan: planNote("Screen pops"),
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
        body: `Queue support calls, tag each one with a reason or outcome, and record queue calls for review, all ${planPhrase("Call queues")}.`,
        icon: "Headset",
      },
      {
        title: "Inbound sales",
        body: `Give sales its own queue, and see caller details on screen before you answer, with screen pops ${planPhrase("Screen pops")}.`,
        icon: "ChartLineUp",
      },
      {
        title: "Remote and hybrid teams",
        body: `Agents answer from the desktop app or web phone at home, in the same queues as the office. Both apps are ${planPhrase("Desktop app")}, and queues ${planPhrase("Call queues")}.`,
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
      { title: "UCaaS", body: `Calls, video, chat and texting for your agents, under one business identity. Video and texting are ${planPhrase("Videoconferencing")}, team chat ${planPhrase("Team chat")}.`, href: "/ucaas" },
      { title: "Integrations", body: `Connect calls to your CRM ${planPhrase("CRM integrations")}, Microsoft Teams on Enterprise, and email.`, href: "/integrations" },
      { title: "AI Support Agent", body: "Add-ons that answer common questions (AI support agent) and create support tickets from calls (AI ticket creation).", href: "/ai-voice-agents/support-agent" },
      { title: "Hosted VoIP PBX", body: "A complete phone system in the cloud, with no PBX equipment to keep on site.", href: "/hosted-voip-pbx" },
    ],
  },
  note: {
    lead: "A straight answer",
    bold: "on call recording.",
    body: `Call recording is included ${planPhrase("Call recording")}, and queue recording ${planPhrase("Queue recording")}. Recording laws differ from state to state, so check the rules with your legal team. California and some other states require everyone on the call to agree to recording. We can add a recording notice to your greeting.`,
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
    intro: `Need call queues, skill-based routing and reporting? They’re ${planPhrase("Call queues")}. Running a larger center or a custom setup? Ask about Enterprise. Not sure which plan fits? We’ll help you pick.`,
  },
  faqTitle: { lead: "Call center phone", bold: "questions." },
  faqs: [
    {
      question: "Which plan includes call queues?",
      answer:
        `Call queues are ${planPhrase("Call queues")}, along with skill-based routing, queue messages, queue recording and call center reporting.`,
      link: comparePlansLink,
    },
    {
      question: "Can we route callers by language?",
      answer: `Yes, ${planPhrase("Skill-based routing")}. Skill-based routing sends callers to agents by skill, language or team.`,
    },
    {
      question: "Can agents work from home?",
      answer:
        `Yes. Agents can answer from the mobile app ${planPhrase("Mobile app")}, or from the desktop app and web phone ${planPhrase("Web phone")}.`,
    },
    {
      question: "Can supervisors see call volume?",
      answer:
        `Yes, ${planPhrase("Call center reporting")}. Call center reporting shows call volume, queue activity and team performance.`,
    },
    {
      question: "Can we record calls?",
      answer:
        `Yes. Call recording is included ${planPhrase("Call recording")}, and queue recording ${planPhrase("Queue recording")}. Check the recording consent rules that apply to you before you turn it on. California and some other states require everyone on the call to agree to recording. We can add a recording notice to your greeting.`,
    },
  ],
};
