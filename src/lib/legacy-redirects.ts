// URLs from the old WordPress site, each sent to its page on this one so the
// rankings and links they earned carry over (taken from the old site's
// sitemaps: page, post and category).
//
// `to` is the page that replaces it. While that page is still a draft
// (noindex), the redirect goes to `fallback` instead, because sending an old
// URL's ranking into a noindex page throws it away. Building the page, by
// removing `draft` in pages.ts, switches its redirect over on the next deploy.

import { pages } from "./pages";

type Legacy = { from: string; to: string; fallback?: string };

const legacy: Legacy[] = [
  // Posts
  { from: "/copper-line-shutdown", to: "/blog/copper-line-retirement" },
  { from: "/ai-receptionists", to: "/ai-voice-agents/ai-receptionist" },
  { from: "/category/:slug*", to: "/blog" },

  // Phone systems
  { from: "/hosted-pbx", to: "/hosted-voip-pbx" },
  { from: "/phone-systems-for-small-business", to: "/business-phone-systems" },
  { from: "/carrier-services", to: "/sip-trunking" },
  { from: "/solutions", to: "/features" },

  // Industries
  { from: "/industries/healthcare-phone-systems", to: "/industries/healthcare" },
  { from: "/industries/call-center-phone-systems", to: "/industries/call-centers", fallback: "/industries" },
  { from: "/industries/school-phone-systems", to: "/industries/education", fallback: "/industries" },
  { from: "/industries/government-phone-systems", to: "/industries/government", fallback: "/industries" },
  { from: "/industries/retail-phone-systems", to: "/industries/retail", fallback: "/industries" },
  { from: "/industries/hospitality-phone-systems", to: "/industries/hospitality", fallback: "/industries" },
  { from: "/industries/manufacturing-phone-systems", to: "/industries/manufacturing-warehousing", fallback: "/industries" },
  { from: "/industries/construction-phone-systems", to: "/industries/construction", fallback: "/industries" },
  { from: "/industries/real-estate-phone-systems", to: "/industries/real-estate", fallback: "/industries" },
  { from: "/industries/professional-services-phone-systems", to: "/industries/professional-services", fallback: "/industries" },

  // IT services (all drafts for now, so they land on the home page)
  { from: "/managed-it-services", to: "/it-services/managed-it-services", fallback: "/" },
  { from: "/cybersecurity", to: "/it-services/network-security", fallback: "/" },
  { from: "/structured-cabling", to: "/network-cabling", fallback: "/" },
  { from: "/business-security-cameras", to: "/security-systems", fallback: "/" },

  // Legal
  { from: "/disclaimer", to: "/terms-and-conditions" },
  { from: "/accessibility-statement", to: "/" },
];

const drafts = new Set<string>(pages.filter((p) => "draft" in p && p.draft).map((p) => p.path));

export const legacyRedirects = legacy.map(({ from, to, fallback }) => ({
  source: from,
  destination: drafts.has(to) && fallback ? fallback : to,
  permanent: true,
}));
