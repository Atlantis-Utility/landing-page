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

  // Old pages Google still had indexed (Search Console "Not found", December 2026)
  { from: "/index.html", to: "/" },
  { from: "/contact.html", to: "/contact-us" },
  { from: "/cdn-cgi/l/email-protection", to: "/contact-us" },
  { from: "/services", to: "/" },
  { from: "/news", to: "/blog" },
  { from: "/voip-network-products", to: "/products" },
  { from: "/thank-you-page", to: "/" },
  { from: "/thank-you", to: "/" },
  { from: "/quote-request-received", to: "/" },
  { from: "/high-speed-internet", to: "/" },
  { from: "/lte-internet", to: "/" },
  { from: "/lte-backup-internet", to: "/" },
  { from: "/malibu", to: "/locations/malibu" },
  { from: "/business-communication-solutions-malibu", to: "/locations/malibu" },
  { from: "/business-communication-solutions-oxnard", to: "/locations/oxnard" },
  { from: "/business-communication-solutions-in-oxnard-ca", to: "/locations/oxnard" },
  { from: "/business-communication-solutions-in-paso-robles-ca", to: "/" },
  { from: "/business-communications-solutions-in-paso-robles", to: "/" },
  { from: "/blog/the-advantages-of-business-voip-why-malibu-companies-should-make-the-switch", to: "/business-voip" },
  { from: "/blog/unlocking-seamless-communication-how-voip-solutions-boost-productivity-for-ventura-california-businesses", to: "/business-voip" },
  { from: "/blog/importance-of-replacing-an-aging-phone-system", to: "/blog/signs-your-phone-system-is-costing-you-customers" },
  { from: "/blog/benefits-to-having-atlantis-utility-be-your-go-to-company-for-phone-internet-cameras-and-cabling", to: "/about-us" },
  { from: "/blog/telecommunication-solutions-for-remote-work-in-paso-robles", to: "/blog" },
  { from: "/blog/the-history-of-telecommunications-in-paso-robles-from-landlines-to-fiber-optic", to: "/blog" },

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
