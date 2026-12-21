import { industryPages, industryPath, industryPhotoFallback } from "@/content/industry-pages";
import { itServicePages, managedIt } from "@/content/it-services";
import { customSoftware } from "@/components/sections/custom-software/content";
import { securitySystems } from "@/components/sections/security-systems/content";
import type { NavGroup, NavLink, NavPlainLink, PagePath } from "./pages";

export const site = {
  name: "Atlantis",
  // Set NEXT_PUBLIC_SITE_URL in Vercel for every environment; without it,
  // canonical and share URLs fall back to the production domain.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.atlantisutility.com",
  title: "Business Phone Systems for Your Business",
  description:
    "Atlantis configures, ships and supports business phone systems nationwide. Take calls at the desk, on your cell, or route them after hours. Serving businesses since 1984.",
  foundingYear: 1984,
  region: "United States",
};

// Header mega menus, from the approved sitemap, plus plain links with no menu.
// Labels come from src/lib/pages.ts. Every menu image is the placeholder for
// now: give a group's `image.src`, or a page's entry in `menuPreviews`, its real
// photo when it's ready.
export const mainNav: (NavGroup | NavPlainLink)[] = [
  {
    label: "Phone Systems",
    heading: "Phone Systems",
    description: "Cloud and on-site phone systems, planned around how your business takes calls.",
    image: { src: "/images/bps-employee-answering-business-call.jpg", alt: "" },
    links: [
      { path: "/business-phone-systems" },
      { path: "/business-voip" },
      { path: "/hosted-voip-pbx" },
      { path: "/ucaas" },
      { path: "/sip-trunking" },
      { path: "/pots-line-replacement" },
      { path: "/number-porting" },
      { path: "/pricing" },
    ],
  },
  {
    label: "Features & AI",
    description: "Texting, integrations and AI agents that can answer calls, help book appointments and send follow-ups.",
    image: { src: "/images/placeholder-photo.svg", alt: "" },
    links: [
      { path: "/features" },
      { path: "/business-sms" },
      { path: "/shared-sms" },
      { path: "/integrations" },
      { path: "/ai-voice-agents" },
      { path: "/ai-voice-agents/ai-receptionist" },
      { path: "/ai-voice-agents/support-agent" },
      { path: "/ai-voice-agents/sales-agent" },
      { path: "/ai-voice-agents/scheduling-agent" },
    ],
  },
  { label: "Products", path: "/products" },
  {
    label: "Industries",
    columns: 2,
    quickLinks: false,
    description: "Phone systems set up for the way your industry works.",
    image: { src: "/images/industries-workers-from-different-fields-smiling.jpg", alt: "" },
    links: [
      { path: "/industries" },
      { path: "/industries/healthcare" },
      { path: "/industries/professional-services" },
      { path: "/industries/real-estate" },
      { path: "/industries/construction" },
      { path: "/industries/manufacturing-warehousing" },
      { path: "/industries/hospitality" },
      { path: "/industries/retail" },
      { path: "/industries/government" },
      { path: "/industries/education" },
      { path: "/industries/call-centers" },
      { path: "/industries/restaurants" },
      { path: "/industries/non-profit" },
      { path: "/industries/ad-agencies" },
      { path: "/industries/franchises" },
      { path: "/industries/auto-shops" },
      { path: "/industries/tech-companies" },
      { path: "/industries/startups" },
      { path: "/industries/financial-services" },
      { path: "/industries/churches" },
    ],
  },
  {
    label: "IT Services",
    description: "Managed IT, networks, cabling and security from the same Atlantis team.",
    image: { src: managedIt.photo.src, alt: "" },
    links: [
      { path: "/it-services/managed-it-services" },
      { path: "/it-services/network-security" },
      { path: "/network-cabling" },
      { path: "/security-systems" },
      { path: "/it-services/custom-software-development" },
    ],
  },
  {
    label: "Company",
    description: "Serving businesses since 1984.",
    image: { src: "/images/placeholder-photo.svg", alt: "" },
    links: [
      { path: "/about-us" },
      { path: "/reviews" },
      { path: "/faq" },
      { path: "/blog" },
      { path: "/contact-us" },
    ],
  },
];

// Hidden from the header. To hide a group, move it here from `mainNav`.
export const hiddenNav: NavGroup[] = [];

// What the mega menu card shows while a link is hovered or focused: a line
// about the page and its photo (placeholder until real photos are supplied).
export const menuPreviews: Partial<Record<PagePath, { description: string; image: string }>> = {
  "/business-phone-systems": { description: "Phone systems planned around how your business takes calls.", image: "/images/bps-employee-answering-business-call.jpg" },
  "/business-voip": { description: "Business calling over your internet, on desk phones, cell phones and laptops.", image: "/images/business-voip-man-on-desk-phone-office.jpg" },
  "/hosted-voip-pbx": { description: "A complete phone system in the cloud, with no PBX box in your office.", image: "/images/hosted-pbx-woman-on-headset-call-laptop.jpg" },
  "/ucaas": { description: "Calls, video, chat and texting from one provider, under one business identity.", image: "/images/ucaas-woman-on-laptop-call-with-earphones.jpg" },
  "/sip-trunking": { description: "Connect the phone system you already own to the internet and keep your setup.", image: "/images/sip-trunking-team-reviewing-tablet-outside-office.jpg" },
  "/pots-line-replacement": { description: "Move off retiring copper lines and keep alarms, fax and elevator phones working.", image: "/images/pots-business-owner-smiling-in-office.jpg" },
  "/number-porting": { description: "Switch phone systems and keep every business number you already have.", image: "/images/number-porting-woman-on-desk-phone.jpg" },
  "/pricing": { description: "Plans per user, per month, with everything each one includes.", image: "/images/pricing-two-colleagues-reviewing-plan.jpg" },
  "/features": { description: "Every calling, routing, texting and AI feature, with the plan it comes on.", image: "/images/features-team-laughing-at-laptop.jpg" },
  "/contact-us": { description: "Talk to our team about your phones, numbers and the plan that fits.", image: "/images/contact-hand-using-smartphone-contact-icons.jpg" },
  "/business-sms": { description: "Text customers from your business number, with photos and files.", image: "/images/business-sms-reply-from-laptop-and-phone.jpg" },
  "/shared-sms": { description: "One team inbox for customer texts, from $19.99 per user per month.", image: "/images/business-sms-texting-at-desk-wide.jpg" },
  "/integrations": { description: "Connect your phone system to your CRM, Microsoft Teams and email.", image: "/images/integrations-connected-apps-on-phone.jpg" },
  "/ai-voice-agents": { description: "AI agents that answer calls, help callers and pass them to your team.", image: "/images/ai-agents-chatbot-on-phone.jpg" },
  "/ai-voice-agents/ai-receptionist": { description: "Greets every caller and sends them to the right person or team.", image: "/images/ai-receptionist-woman-checking-calls-on-phone.jpg" },
  "/ai-voice-agents/support-agent": { description: "Answers common questions and writes up support tickets from calls.", image: "/images/ai-support-robot-on-desk.jpg" },
  "/ai-voice-agents/sales-agent": { description: "Picks up new-customer calls and passes ready buyers to your sales team.", image: "/images/ai-sales-agent-robot-over-hand.jpg" },
  "/ai-voice-agents/scheduling-agent": { description: "Books, moves and cancels appointments by phone.", image: "/images/ai-scheduling-calendar-over-laptop.jpg" },
  "/about-us": { description: "Serving businesses since 1984, now in VoIP and the cloud.", image: "/images/about-team-smiling-in-office-meeting.jpg" },
  "/reviews": { description: "What businesses say about working with Atlantis.", image: "/images/reviews-five-star-rating-on-phone.jpg" },
  "/faq": { description: "Straight answers about pricing, switching, equipment and support.", image: "/images/faq-light-bulb-on-orange.jpg" },
  "/blog": { description: "Guides on phone systems, copper retirement and missed calls.", image: "/images/blog-desk-notebook-coffee-on-orange.jpg" },
  "/industries": { description: "Phone systems set up for the way your industry works.", image: "/images/industries-workers-from-different-fields-smiling.jpg" },
  // Each IT service page: its one-line summary and the photo from its page.
  ...Object.fromEntries(
    [...itServicePages, securitySystems, customSoftware].map((p) => [p.path, { description: p.summary, image: p.photo.src }]),
  ),
  // Each industry page: its one-line summary and the photo from its page.
  ...Object.fromEntries(
    industryPages.map((p) => [industryPath(p), { description: p.summary, image: p.photo?.src ?? industryPhotoFallback.src }]),
  ),
};

// Shown in their own column in every mega menu. A group that also lists one
// of these leaves it out of its main column.
export const menuQuickHeading = "Get Started";
export const menuQuickLinks: NavLink[] = [{ path: "/pricing" }, { path: "/features", label: "Features" }, { path: "/contact-us" }];

// Header call to action; it replaces "Contact" in the main nav.
export const headerCta = { label: "Contact Atlantis", href: "/contact-us" } as const;

export const freeOfferLinks = [
  { label: "Free Copper Line Audit", href: "/copper-line-audit" },
  { label: "Free Quote Comparison", href: "/quote-comparison" },
] as const;

// Name, address, phone (NAP) — keep identical everywhere: footer, schema,
// Google Business Profile. Source: atlantisutility.com footer.
export const business = {
  legalName: "Atlantis Utility, Inc.",
  address: {
    street: "1445 Donlon St, Ste 14",
    city: "Ventura",
    region: "CA",
    postalCode: "93003",
    country: "US",
    mapUrl: "https://maps.app.goo.gl/9pxh62tRQ962Qz6V7",
  },
  phone: { display: "(805) 658-2329", tel: "+18056582329" },
  email: "customers@atlantisutility.com",
  hoursSummary: "Mon to Fri, 8am to 5pm PT",
  timeZone: "America/Los_Angeles",
  reviewsUrl: "https://share.google/m7GhQaNt6yLIyA8cb",
} as const;

// Weekly hours; `opens`/`closes` are 24h for schema.org.
export const officeHours = [
  { day: "Monday", opens: "08:00", closes: "17:00" },
  { day: "Tuesday", opens: "08:00", closes: "17:00" },
  { day: "Wednesday", opens: "08:00", closes: "17:00" },
  { day: "Thursday", opens: "08:00", closes: "17:00" },
  { day: "Friday", opens: "08:00", closes: "17:00" },
  { day: "Saturday", opens: null, closes: null },
  { day: "Sunday", opens: null, closes: null },
] as const;

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/atlantisutility", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/atlantisutilityinc/", icon: "instagram" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/atlantis-utility/", icon: "linkedin" },
  { label: "YouTube", href: "https://www.youtube.com/@AtlantisUtility", icon: "youtube" },
] as const;

export const footerNav = [
  {
    title: "What We Do",
    links: [
      { label: "Business Phone Systems", href: "/business-phone-systems" },
      { label: "Business VoIP", href: "/business-voip" },
      { label: "Hosted PBX", href: "/hosted-voip-pbx" },
      { label: "SIP Trunking", href: "/sip-trunking" },
      { label: "POTS Line Replacement", href: "/pots-line-replacement" },
    ],
  },
  {
    title: "Who We Help",
    links: [
      { label: "Industries We Serve", href: "/industries" },
      { label: "Areas We Serve", href: "/locations" },
      { label: "Solutions by Business Type", href: "/solutions" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Atlantis", href: "/about-us" },
      { label: "Our History", href: "/about-us#our-history" },
      { label: "Customer Reviews", href: "/reviews" },
      { label: "Google Reviews", href: "https://share.google/m7GhQaNt6yLIyA8cb" },
      { label: "Blog & Resources", href: "/blog" },
      { label: "Contact Us", href: "/contact-us" },
    ],
  },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
] as const;
