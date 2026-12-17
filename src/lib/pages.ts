import { locationPages } from "../content/locations";

// Every public page on the site, from the approved sitemap. `parent` records
// where a page sits in the sitemap; `label` is the shorter name used in menus.

export type Page = {
  path: string;
  title: string;
  label?: string;
  parent?: string;
  /** Not built yet: kept out of search (noindex), the sitemap and llms.txt. */
  draft?: boolean;
};

export const pages = [
  { path: "/", title: "Home" },

  // Phone systems
  { path: "/business-phone-systems", title: "Business Phone Systems" },
  { path: "/business-voip", title: "Business VoIP", parent: "/business-phone-systems" },
  { path: "/hosted-voip-pbx", title: "Hosted VoIP PBX", label: "Hosted PBX", parent: "/business-phone-systems" },
  { path: "/ucaas", title: "UCaaS (Unified Communications)", label: "UCaaS", parent: "/business-phone-systems" },
  { path: "/sip-trunking", title: "SIP Trunking", parent: "/business-phone-systems" },
  { path: "/pots-line-replacement", title: "POTS Line Replacement", label: "POTS Replacement", parent: "/business-phone-systems" },
  { path: "/number-porting", title: "Number Porting", parent: "/business-phone-systems" },

  // Features and AI
  { path: "/features", title: "All Features" },
  { path: "/business-sms", title: "Business SMS", parent: "/features" },
  { path: "/shared-sms", title: "Shared SMS Inbox", parent: "/business-sms" },
  { path: "/integrations", title: "Integrations", parent: "/features" },
  { path: "/ai-voice-agents", title: "AI Voice Agents", parent: "/features" },
  { path: "/ai-voice-agents/ai-receptionist", title: "AI Receptionist", parent: "/ai-voice-agents" },
  { path: "/ai-voice-agents/support-agent", title: "AI Support Agent", parent: "/ai-voice-agents" },
  { path: "/ai-voice-agents/sales-agent", title: "AI Sales Agent", parent: "/ai-voice-agents" },
  { path: "/ai-voice-agents/scheduling-agent", title: "AI Scheduling Agent", parent: "/ai-voice-agents" },

  // Products and pricing
  // Each phone's own page comes from src/content/products.ts.
  { path: "/products", title: "Products" },
  { path: "/pricing", title: "Pricing" },

  // Industries
  { path: "/industries", title: "Industries Overview", label: "All Industries" },
  { path: "/industries/healthcare", title: "Healthcare", parent: "/industries" },
  { path: "/industries/professional-services", title: "Professional Services", parent: "/industries", draft: true },
  { path: "/industries/real-estate", title: "Real Estate", parent: "/industries", draft: true },
  { path: "/industries/construction", title: "Construction", parent: "/industries", draft: true },
  { path: "/industries/manufacturing-warehousing", title: "Manufacturing & Warehousing", parent: "/industries", draft: true },
  { path: "/industries/hospitality", title: "Hospitality", parent: "/industries", draft: true },
  { path: "/industries/retail", title: "Retail", parent: "/industries", draft: true },
  { path: "/industries/government", title: "Government", parent: "/industries", draft: true },
  { path: "/industries/education", title: "Education", parent: "/industries", draft: true },
  { path: "/industries/call-centers", title: "Call Centers", parent: "/industries", draft: true },
  { path: "/industries/restaurants", title: "Restaurants", parent: "/industries", draft: true },
  { path: "/industries/non-profit", title: "Non Profit", parent: "/industries", draft: true },
  { path: "/industries/ad-agencies", title: "Ad Agencies", parent: "/industries", draft: true },
  { path: "/industries/franchises", title: "Franchises", parent: "/industries", draft: true },
  { path: "/industries/auto-shops", title: "Auto Shops", parent: "/industries", draft: true },
  { path: "/industries/tech-companies", title: "Tech Companies", parent: "/industries", draft: true },
  { path: "/industries/startups", title: "Startups", parent: "/industries", draft: true },
  { path: "/industries/financial-services", title: "Financial Services", parent: "/industries", draft: true },
  { path: "/industries/churches", title: "Churches", parent: "/industries", draft: true },

  // IT services
  { path: "/it-services", title: "IT Services Overview", draft: true },
  { path: "/it-services/managed-it-services", title: "Managed IT Services", parent: "/it-services", draft: true },
  { path: "/it-services/network-security", title: "Network Security", parent: "/it-services", draft: true },
  { path: "/network-cabling", title: "Network Cabling", parent: "/it-services", draft: true },
  { path: "/security-systems", title: "Security Camera Systems", parent: "/it-services", draft: true },
  { path: "/it-services/custom-software-development", title: "Custom Software & AI Development", parent: "/it-services", draft: true },

  // Company
  { path: "/about-us", title: "About Us" },
  { path: "/reviews", title: "Reviews" },
  { path: "/faq", title: "FAQ" },
  { path: "/blog", title: "Blog & Guides" },
  { path: "/contact-us", title: "Contact / Request Quote", label: "Contact Us" },

  // Footer only
  { path: "/privacy-policy", title: "Privacy Policy" },
  { path: "/terms-and-conditions", title: "Terms and Conditions" },
] as const satisfies readonly Page[];

export type PagePath = (typeof pages)[number]["path"];

// Service-area pages are generated from src/content/locations.ts.
const allPages: readonly Page[] = [...pages, ...locationPages];

const byPath = new Map<string, Page>(allPages.map((p) => [p.path, p]));

export const getPage = (path: string) => byPath.get(path);

// Pages that are built and indexable.
export const livePages = allPages.filter((p) => !p.draft);

// Home, then each parent up the sitemap, then the page itself.
export function pageTrail(path: string): Page[] {
  const trail: Page[] = [];
  for (let page = getPage(path); page; page = page.parent ? getPage(page.parent) : undefined) {
    trail.unshift(page);
  }
  if (path !== "/") trail.unshift(getPage("/")!);
  return trail;
}

// A menu entry: a page path plus an optional label that overrides the page's own.
// `image` replaces the mega menu photo while the link is hovered or focused.
export type NavLink = { path: PagePath; label?: string; image?: string };
// The first link is the group's overview page. `description` and `image`
// introduce the group in the desktop mega menu.
export type NavGroup = {
  label: string;
  /** Title above the group's links in the mega menu (default: `label`). */
  heading?: string;
  description: string;
  image: { src: string; alt: string };
  /** Columns for the group's links in the mega menu (default 1). */
  columns?: 1 | 2;
  links: NavLink[];
};

// A top-level header link with no menu.
export type NavPlainLink = { label: string; path: PagePath };

export const isNavGroup = (entry: NavGroup | NavPlainLink): entry is NavGroup => "links" in entry;

export const navLabel = (link: NavLink) => {
  const page = getPage(link.path)!;
  return link.label ?? page.label ?? page.title;
};

// True when the page exists and is built (not a draft).
export const isLive = (path: string) => {
  const page = getPage(path);
  return !!page && !page.draft;
};
