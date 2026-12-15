import type { Brand } from "@/components/sections/shared-sms/BrandLogos";
import type { Faq } from "./faq";

// Copy for the Shared SMS page. Every feature here comes from the Atlantis
// Portal feature sheet (December 2026). Items marked early access, on request
// or coming soon must keep that label until the feature ships for everyone.

export type Item = { title: string; body: string; badge?: string };

// The shared inbox, in three groups.
export const inboxGroups: { title: string; items: Item[] }[] = [
  {
    title: "One inbox",
    items: [
      { title: "One business number, one inbox", body: "A new local number or your own, ported in. The whole team replies from one inbox." },
      { title: "Texts, pictures and files", body: "Photos and attachments (MMS) show inside the conversation." },
      { title: "Named group texts", body: "Give a group text a name, and each message shows which person in the group sent it." },
      { title: "More than one business number?", body: "Text from any number registered for business texting (10DLC). Extra numbers priced on request." },
    ],
  },
  {
    title: "Stay organized",
    items: [
      { title: "Tags", body: "Sort conversations with tags like “billing” or “install”." },
      { title: "Search, filters and unread counts", body: "Find any conversation fast." },
      { title: "Contacts built in", body: "Texts show the customer’s name, and new contacts save straight from a conversation." },
      { title: "Who can see what", body: "Limit a conversation to the people who need it." },
    ],
  },
  {
    title: "Work as a team",
    items: [
      { title: "Internal notes", body: "Notes the customer never sees: what was promised and who is handling it." },
      { title: "Tasks from a conversation", body: "Turn a text into a follow-up assigned to a teammate." },
      { title: "Scheduled texts", body: "Schedule a text right from the conversation." },
      { title: "Drafts and voice dictation", body: "Drafts are kept as you switch conversations, and you can dictate instead of typing." },
    ],
  },
];

// Workflows: how often a scheduled text repeats.
export const repeatOptions = ["Once", "Daily", "Weekdays", "Weekly", "Monthly"];

// Built-in safety for scheduled texts.
export const safeguards: Item[] = [
  {
    title: "Opt-outs honored automatically",
    body: "STOP and UNSUBSCRIBE are honored instantly, until the customer texts START.",
  },
  {
    title: "A daily sending limit",
    body: "A safety net against texts going out by mistake.",
  },
  {
    title: "No late texts",
    body: "More than 2 hours late? It isn’t sent. It’s marked “Not sent” so you can follow up.",
  },
];

// The sending history for scheduled texts. Example rows for the page's illustration.
export const runHistory: { name: string; when: string; status: "Sent" | "Partly sent" | "Not sent" | "Stopped"; note: string }[] = [
  { name: "Appointment reminders", when: "Today, 8:00 AM", status: "Sent", note: "24 of 24 delivered" },
  { name: "Payment due today", when: "Today, 9:00 AM", status: "Partly sent", note: "2 numbers opted out" },
  { name: "Weekly check-in", when: "Mon, 10:00 AM", status: "Stopped", note: "End date reached" },
  { name: "Holiday hours", when: "Dec 24, 7:00 AM", status: "Not sent", note: "Over 2 hours late, so it wasn’t sent" },
];

// Over 40 ready-made templates, in six groups. The sample is an illustration.
export const templateGroups: { title: string; items: string[]; sample: string }[] = [
  {
    title: "Appointments",
    items: ["Reminders", "Confirmations", "Technician on the way", "After-visit follow-ups", "Missed appointments"],
    sample: "Hi Maria, a reminder of your appointment tomorrow at 10:00 AM. Reply here if you need to reschedule.",
  },
  {
    title: "Billing",
    items: ["Payment reminders", "Due today", "Overdue notices", "Payment received", "Card expiring", "Statements"],
    sample: "Thanks, James. We’ve received your payment of $148.00. No further action is needed.",
  },
  {
    title: "Service and outages",
    items: ["Planned maintenance", "Outage alerts and resolutions", "Number ports", "Service activation", "Equipment shipped"],
    sample: "Good news: your phones shipped today and should arrive Thursday. We’ll text you when they’re delivered.",
  },
  {
    title: "Customer care",
    items: ["Welcome messages", "Check-ins", "Surveys", "Review requests", "Renewals", "Anniversaries"],
    sample: "Thanks for choosing us, Priya! If we did a good job, would you leave us a quick review?",
  },
  {
    title: "Office and hours",
    items: ["Holiday closures", "Weather closures", "Emergency closures", "Hours changes", "Office moves"],
    sample: "Our office is closed Monday for the holiday. We’re back Tuesday at 8:00 AM.",
  },
  {
    title: "Team and marketing",
    items: ["Stand-up reminders", "Timesheet reminders", "On-call hand-off", "Special offers", "Referral program", "Announcements"],
    sample: "Reminder: timesheets are due by 5:00 PM today. Thanks, team!",
  },
];

// Tasks: follow-ups made from conversations, tracked on a board.
export const taskPoints: Item[] = [
  { title: "Made from a conversation", body: "Turn any text into a task, and it stays linked to the conversation it came from." },
  { title: "Assigned to a person", body: "Every task has an owner, and “Only mine” shows each person their own list." },
  { title: "Tags, priority and due dates", body: "See what’s urgent and what’s overdue at a glance." },
  { title: "Backlog to Done", body: "Move tasks through Backlog, In progress, Review and Done, so nothing sits unattended." },
];

export type Integration = { name: string; brand: Brand; body: string };

export const integrationsNow: Integration[] = [
  { name: "HubSpot", brand: "hubspot", body: "Brings contacts in, so texts from their numbers show who they are." },
  { name: "Google Sheets", brand: "google-sheets", body: "Reads people from a sheet, such as a contact list, billing list or appointment schedule." },
  { name: "Google Contacts", brand: "google-contacts", body: "Syncs each person’s own contacts to their phone." },
  { name: "Microsoft 365", brand: "microsoft-365", body: "Sign in with your work account, and see your Outlook calendar." },
  { name: "Microsoft Teams", brand: "microsoft-teams", body: "Connect your Microsoft work account and use the portal alongside Teams." },
  { name: "Incoming webhook", brand: "webhook", body: "A private address that Zapier, Make, n8n or your CRM can send contacts and events to." },
  { name: "Outgoing webhook", brand: "webhook", body: "Tells your other systems when something happens, such as a scheduled text going out. Every message is signed." },
];

export const integrationsEarly: Integration[] = [
  { name: "WhatsApp Business", brand: "whatsapp", body: "Your own WhatsApp number in the same inbox as your texts." },
  { name: "Zoho CRM", brand: "zoho", body: "Brings in your Zoho contacts and leads." },
];

export const integrationsSoon = [
  "Salesforce",
  "Pipedrive",
  "Microsoft Dynamics 365",
  "Freshsales",
  "ActiveCampaign",
  "Copper",
  "GoHighLevel",
  "Monday CRM",
  "Airtable",
  "Calendly",
  "QuickBooks",
  "Stripe",
];

// Also in the portal.
export const alsoInPortal: Item[] = [
  { title: "One inbox for texts, voicemails and call history", body: "Everything a customer said to you, by text or by phone, in one place." },
  { title: "Fax in the portal", body: "Send and receive faxes, with delivery status and the reason when one fails." },
];

export const sharedSmsFaqs: Faq[] = [
  {
    question: "What is a shared SMS inbox?",
    answer:
      "It’s one place where your whole team reads and answers the texts sent to your business number. Everyone can see where the conversation left off, so customers get one consistent reply instead of three, or none.",
  },
  {
    question: "Do customers see which employee replied?",
    answer:
      "No. Every text goes out from your company number, without the name of the person who sent it. Inside the inbox, your team sees who sent each message, so you can always tell who handled a conversation.",
  },
  {
    question: "How much does the shared SMS inbox cost?",
    answer:
      "$19.99 per user per month, plus $10 per month for each approved texting campaign, plus usage: $0.0199 per SMS segment and $0.0399 per MMS message. Initial business registration and your first campaign review are included. For example, 3 users with 1 campaign and 500 SMS segments comes to $79.92 a month, before MMS and taxes.",
  },
  {
    question: "What does the monthly campaign fee cover?",
    answer:
      "A 10DLC campaign describes how your business uses a local number for texting. Once approved, each active campaign costs $10 per month, even if you send no texts. Your business pays the fee once per campaign, however many users share it.",
  },
  {
    question: "Are incoming texts charged too?",
    answer:
      "Yes. Usage rates apply to incoming and outgoing messages. Long texts and texts with emojis may count as more than one SMS segment.",
  },
  {
    question: "Can we send texts automatically?",
    answer:
      "Yes. Workflows send scheduled texts once, daily, on weekdays, weekly or monthly, to a conversation or a list of numbers. Over 40 ready-made templates cover reminders, billing, closures and more.",
  },
  {
    question: "What happens when someone replies STOP?",
    answer:
      "They’re opted out automatically. Anyone who texts STOP or UNSUBSCRIBE is never texted by a workflow again, until they text START.",
  },
  {
    question: "Does it work with our CRM?",
    answer:
      "HubSpot, Google Sheets, Google Contacts, Microsoft 365 and Microsoft Teams connect today, and Zoho CRM is in early access. Zapier, Make, n8n and most CRMs can connect through the incoming and outgoing webhooks.",
    link: { href: "/integrations", label: "See all integrations" },
  },
  {
    question: "Can we use WhatsApp too?",
    answer:
      "WhatsApp Business is in early access. It uses your own WhatsApp number, and those conversations sit in the same inbox as your texts.",
  },
  {
    question: "Can we keep our current business number?",
    answer:
      "Yes. You can bring your existing number over to Atlantis (number porting), or get a new local number from us. Either way, it’s registered for business texting before you start.",
    link: { href: "/number-porting", label: "About number porting" },
  },
  {
    question: "Do we need to register our numbers to text?",
    answer:
      "Yes. US carriers require businesses to register the numbers they text from. Your initial business registration and first campaign review are included, and we walk you through it.",
  },
];

// Pricing, from the Shared SMS Inbox price sheet (December 2026).
export const planPrice = { value: "$19.99", unit: "per user / month" };

export const planIncludes = [
  "Shared SMS inbox for your whole team",
  "One eligible U.S. business number",
  "10DLC business registration",
  "First campaign review",
];

export const feeRows: { item: string; detail: string; price: string }[] = [
  { item: "10DLC campaign", detail: "Per approved campaign, billed monthly", price: "$10 / mo" },
  { item: "SMS", detail: "Per segment, incoming and outgoing", price: "$0.0199" },
  { item: "MMS", detail: "Per picture or media message", price: "$0.0399" },
  { item: "Registration and first campaign review", detail: "One time", price: "Included" },
  { item: "Additional numbers", detail: "Each registered for texting", price: "On request" },
];

export const sampleBill = {
  title: "Sample monthly bill",
  lines: [
    { item: "3 users × $19.99", amount: "$59.97" },
    { item: "1 campaign", amount: "$10.00" },
    { item: "500 SMS segments", amount: "$9.95" },
  ],
  total: "$79.92",
  note: "Excludes MMS and taxes.",
};

export const pricingNotes = [
  "Campaign fee applies even in months with no texts",
  "One fee per campaign, shared by every user",
  "Long texts and emojis can use extra segments",
];

// How teams use the shared inbox.
export const useCases: Item[] = [
  { title: "Staffing companies", body: "Coordinate interviews and confirm shift availability." },
  { title: "Marketing teams", body: "Follow up with leads who agreed to receive texts." },
  { title: "Appointment setters", body: "Book appointments, send reminders and handle changes." },
  { title: "Hospitals and doctors’ offices", body: "Schedule, confirm and reschedule patient appointments." },
];
