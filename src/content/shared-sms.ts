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
      { title: "One business number, one inbox", body: "Use a new local number or your current business number. The whole team replies from one inbox." },
      { title: "Texts, pictures and files", body: "Photos and attachments (MMS) show inside the conversation." },
      { title: "Named group texts", body: "Give a group text a name, and each message shows which person in the group sent it." },
      { title: "Additional business numbers", body: "Each additional number is registered through a 10DLC campaign before it can send texts. Once approved, it is a one-time $7.99 per number." },
    ],
  },
  {
    title: "Stay organized",
    items: [
      { title: "Tags", body: "Organize conversations with standard tags such as Billing, Support and Follow up, or create custom tags." },
      { title: "Search, filters and unread counts", body: "Find any conversation fast." },
      { title: "Contact import and sync", body: "Import your existing contacts and keep them in sync with your connected apps. Incoming texts display the contact’s name." },
      { title: "Conversation access", body: "Manage which users can access each conversation, or assign it to your team." },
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
  { name: "Microsoft Teams", brand: "microsoft-teams", body: "Make and receive calls, send texts and MMS, and share documents from Microsoft Teams." },
  { name: "Incoming webhook", brand: "webhook", body: "A private address that Zapier, Make, n8n or your CRM can send contacts and events to." },
  { name: "Outgoing webhook", brand: "webhook", body: "Tells your other systems when something happens, such as a scheduled text going out. Every message is signed." },
];

export const integrationsEarly: Integration[] = [
  { name: "WhatsApp Business", brand: "whatsapp", body: "Your own WhatsApp number in the same inbox as your texts." },
  { name: "Zoho CRM", brand: "zoho", body: "Brings in your Zoho contacts and leads." },
];

// Coming soon, in two groups. Logos are each brand's official icon.
export type SoonItem = { name: string; brand?: Brand; logo?: string };
const logo = (file: string) => `/images/shared-sms/logos/${file}`;
export const integrationsSoon: { group: string; items: SoonItem[] }[] = [
  {
    group: "CRM",
    items: [
      { name: "Salesforce", logo: logo("salesforce.svg") },
      { name: "Pipedrive", logo: logo("pipedrive.png") },
      { name: "Microsoft Dynamics 365", logo: logo("dynamics-365.png") },
      { name: "Freshsales", logo: logo("freshsales.png") },
      { name: "ActiveCampaign", logo: logo("activecampaign.png") },
      { name: "Copper", logo: logo("copper.png") },
      { name: "GoHighLevel", logo: logo("gohighlevel.png") },
      { name: "Monday CRM", logo: logo("monday.png") },
    ],
  },
  {
    group: "Business tools",
    items: [
      { name: "Airtable", brand: "airtable" },
      { name: "Calendly", brand: "calendly" },
      { name: "QuickBooks", brand: "quickbooks" },
      { name: "Stripe", brand: "stripe" },
    ],
  },
];

// Portal features that come with an Atlantis phone plan, not the Shared SMS plan.
export const alsoInPortal: Item[] = [
  { title: "Calls and voicemail", body: "Call history and voicemail beside your texts.", badge: "Phone plan" },
  { title: "Fax in the portal", body: "Send and receive faxes, with delivery status for each one.", badge: "Phone plan" },
];

export const sharedSmsFaqs: Faq[] = [
  {
    question: "What is a shared SMS inbox?",
    answer:
      "A shared SMS inbox lets your whole team read and reply to the texts sent to your business number from one place. Customers receive every reply from your company number, and your team can see who handled each conversation.",
  },
  {
    question: "Do we need an Atlantis phone plan to use it?",
    answer:
      "No. The Shared SMS plan gives your team texting in the Atlantis portal on its own. Calls, voicemail and fax are available in the same portal with an Atlantis phone plan, and Shared SMS can be added to a phone plan at the same price.",
    link: { href: "/pricing", label: "See phone plans" },
  },
  {
    question: "What is 10DLC registration?",
    answer:
      "10DLC is the system US carriers use to approve business texting from local 10-digit numbers. Your business and your texting use (the campaign) must be registered before you can text customers. Your initial registration and first campaign review are included, and we manage the process.",
    link: { href: "/blog/voip-number#voip-number-texting", label: "How business texting registration works" },
  },
  {
    question: "Who can we text?",
    answer:
      "Only people who have agreed to receive texts from your business. Opt-out requests such as STOP and UNSUBSCRIBE are applied automatically, and scheduled texts are not sent to anyone who has opted out.",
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
  { item: "Additional number", detail: "One-time, after 10DLC campaign approval", price: "$7.99" },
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
  "Same price when added to an Atlantis phone plan",
];

// Who uses the shared inbox: one line and a sample text per industry or team.
export const useCases: { title: string; body: string; sample: string }[] = [
  { title: "Staffing companies", body: "Coordinate interviews and confirm shift availability.", sample: "Hi Dana, can you cover Saturday’s 7:00 AM shift? Reply YES to confirm." },
  { title: "Marketing teams", body: "Follow up with leads who have agreed to receive texts.", sample: "Thanks for your interest, Chris. Would a 15-minute call on Tuesday work for you?" },
  { title: "Appointment setters", body: "Book appointments, send reminders and handle changes.", sample: "Your consultation is booked for Thursday at 2:00 PM. Reply C to confirm or R to reschedule." },
  { title: "Home services", body: "Confirm visits and send arrival updates.", sample: "Your technician is on the way and should arrive by 10:30 AM." },
  { title: "Property management", body: "Reach tenants about maintenance, notices and payments.", sample: "Maintenance will visit unit 4B tomorrow between 9:00 and 11:00 AM." },
  { title: "Law firms", body: "Confirm consultations and request documents.", sample: "A reminder that your consultation is tomorrow at 11:00 AM. Please bring your signed agreement." },
  { title: "Small businesses", body: "Answer customer questions from one shared number.", sample: "Yes, we’re open until 6:00 PM today, and your order is ready for pickup." },
  { title: "Healthcare", body: "Schedule, confirm and reschedule patient appointments.", sample: "Reminder: your appointment is Monday at 9:15 AM. Reply C to confirm." },
  { title: "Startups", body: "Give customers a direct line to your team as you grow.", sample: "Thanks for signing up. Text us here with any questions during setup." },
  { title: "Education", body: "Send schedule changes and reminders to families.", sample: "Reminder: parent-teacher conferences are Thursday from 3:00 to 6:00 PM." },
  { title: "Support", body: "Resolve customer issues by text, with the full history in view.", sample: "We’ve reset your account. Please try signing in again and let us know." },
  { title: "Operations", body: "Coordinate deliveries, crews and schedule changes.", sample: "Today’s Oak Street delivery has moved to 2:00 PM. Please confirm." },
  { title: "Sales teams", body: "Follow up on quotes and keep deals moving.", sample: "Hi Daniel, the updated quote is in your inbox. Happy to review it whenever suits you." },
  { title: "Franchises", body: "Give each location’s team a shared inbox with consistent messaging.", sample: "Thanks for visiting our Ventura location. Your next service is due in March." },
];
