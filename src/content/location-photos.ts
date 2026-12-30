// Every photo on the service-area pages (/locations, county and city pages) is
// used once only, across all of those pages. This file hands them out:
//
// 1. Fixed photos (heroes, intros, closing banners, hub tiles) come from the
//    location data and the table below. `checkFixed` throws at build time if
//    any of them repeats.
// 2. Industry cards then take their industry page's photo, but only the first
//    page that shows that industry gets it; later cards show no photo.
// 3. Nearby cards take the next unused photo from `pool`. When the pool runs
//    out, the card shows an icon instead.
//
// To add photos (for example from Magnific), put them in public/images and add
// them to `pool`, or set a specific one in `fixed`.

import { isLive } from "../lib/pages";
import { getIndustryPage, industryPath } from "./industry-pages";
import { type City, type County, type Photo, cities, counties, nearbyPages, placeName } from "./locations";
import { placePhotos } from "./place-photos";
import { stockCta, stockHero } from "./stock-photos";

export type { Photo };

const p = (file: string, alt: string): Photo => ({ src: `/images/${file}.jpg`, alt });

// Photos that aren't in the location data itself.
export const fixed = {
  hubTiles: {
    "ventura-county": p("warehouse-supervisor-on-phone-with-checklist", "A warehouse supervisor taking a call between the aisles"),
    "santa-barbara-county": p("hotel-receptionist-answering-guest-call", "A hotel receptionist answering a guest call"),
    "los-angeles-county": p("pasadena-city-hall-wide", "Pasadena City Hall in Los Angeles County"),
  } as Record<County["slug"], Photo>,
  hubRows: {
    "ventura-county": p("business-team-discussing-voip-plan", "A business team discussing their phone plan"),
    "santa-barbara-county": p("hero-owner-with-coffee", "A business owner with a coffee at her shop"),
    "los-angeles-county": p("ucaas-man-on-video-call-at-laptop", "A professional on a video call at his laptop"),
  } as Record<County["slug"], Photo>,
  hubCta: p("business-phone-woman-on-mobile-call-wide", "A business owner on a mobile call"),
  countyHero: {
    "ventura-county": p("hero-business-owner-tablet", "A business owner checking orders on a tablet"),
    "santa-barbara-county": p("host-taking-reservation-on-restaurant-phone", "A restaurant host taking a reservation by phone"),
    "los-angeles-county": p("city-hall-clerk-on-phone-at-service-counter", "A clerk on the phone at a service counter"),
  } as Record<County["slug"], Photo>,
  countyBody: {
    "ventura-county": p("hero-team-reviewing-tablet", "A team reviewing details on a tablet"),
    "santa-barbara-county": p("about-cafe-owner-answering-business-call", "A cafe owner answering a business call"),
    "los-angeles-county": p("ad-agency-team-reviewing-campaign-wide", "An agency team reviewing a campaign together"),
  } as Record<County["slug"], Photo>,
  /** Second photo for cities whose design shows two (collage hero or photo intro). */
  citySecond: {
    camarillo: p("network-cabling-technician-testing-cables", "A technician testing network cables during an install"),
    "los-angeles": p("call-center-agent-smiling-on-customer-call", "An agent smiling on a customer call"),
    "thousand-oaks": p("doctor-greeting-patients-clinic", "A doctor greeting patients at a clinic"),
    "santa-maria": p("business-sms-restaurant-owner-texting", "A restaurant owner texting a customer"),
    "simi-valley": p("site-foreman-on-phone-at-framing-job", "A site foreman on the phone at a framing job"),
    malibu: p("realtor-on-phone-outside-listed-home", "A realtor on the phone outside a listed home"),
  } as Record<string, Photo>,
};

// Photos for the nearby cards, in the order they're handed out.
const pool = [
  "accountant-on-desk-phone-reviewing-documents",
  "mechanic-on-phone-at-repair-shop-computer",
  "studio-manager-on-phone-at-front-desk",
  "florist-taking-phone-order-at-counter",
  "agency-director-on-desk-phone-in-studio",
  "developer-on-headset-call-at-desk",
  "startup-founder-on-phone-with-laptop",
  "school-secretary-on-phone-at-front-office",
  "church-administrator-answering-office-phone",
  "food-bank-coordinator-on-phone",
  "financial-advisor-on-call-reviewing-document",
  "business-owner-mobile-call",
  "business-owner-phone-call",
  "bps-employee-answering-business-call",
  "bps-team-checking-mobile-calls",
  "bps-team-planning-call-flow",
  "business-sms-phone-on-office-desk",
  "business-sms-reply-from-laptop-and-phone",
  "business-sms-woman-reading-customer-text",
  "business-sms-woman-texting-outside-office",
  "business-voip-man-on-desk-phone-office",
  "copper-line-team-meeting",
  "custom-software-team-planning-app-at-whiteboard",
  "hosted-pbx-team-headset-calls",
  "hosted-pbx-woman-on-headset-call-laptop",
  "hw-business-desk-phone-office",
  "hw-employee-headset-call",
  "industries-workers-from-different-fields-smiling",
  "network-security-lead-on-call-checking-network",
  "office-employee-desk-phone-call",
  "pots-business-owner-smiling-in-office",
  "pots-managers-planning-multi-site-rollout-on-tablet",
  "sip-trunking-man-on-call-at-desk",
  "sip-trunking-team-reviewing-tablet-outside-office",
  "ucaas-microsoft-teams-business-call-on-laptop",
  "ucaas-woman-on-laptop-call-with-earphones",
  "about-team-reviewing-network-server-room",
  "ai-support-team-on-headset-calls",
  "security-camera-technician-mounting-camera-outside-business",
  "fitness-studio-group-class-wide",
  "students-walking-school-hallway-wide",
  "volunteer-sorting-donations-wide",
  "church-sanctuary-pews-wide",
  "network-security-engineer-inspecting-rack-wide",
  "network-cabling-technician-organizing-rack-wide",
  "security-camera-mounted-on-office-ceiling-wide",
  "pots-shop-owner-smiling-wide",
].map((f) => `/images/${f}.jpg`);

// "-wide" files are a crop of the same photo, so they count as one.
const key = (src: string) => src.replace(/-wide(\.jpg)$/, "$1");

// Business photos for closing banners when a town has no second photo of its own.
const ctaPool = [
  "bps-employee-answering-business-call",
  "business-owner-mobile-call",
  "business-voip-man-on-desk-phone-office",
  "accountant-on-desk-phone-reviewing-documents",
  "mechanic-on-phone-at-repair-shop-computer",
  "florist-taking-phone-order-at-counter",
  "studio-manager-on-phone-at-front-desk",
  "agency-director-on-desk-phone-in-studio",
  "financial-advisor-on-call-reviewing-document",
  "startup-founder-on-phone-with-laptop",
  "hosted-pbx-woman-on-headset-call-laptop",
  "pots-business-owner-smiling-in-office",
  "security-camera-technician-mounting-camera-outside-business",
  "network-cabling-technician-organizing-rack-wide",
  "business-sms-woman-texting-outside-office",
  "sip-trunking-man-on-call-at-desk",
  "hosted-pbx-team-headset-calls",
  "ucaas-woman-on-laptop-call-with-earphones",
  "pots-managers-planning-multi-site-rollout-on-tablet",
  "developer-on-headset-call-at-desk",
  "network-security-lead-on-call-checking-network",
  "business-sms-reply-from-laptop-and-phone",
  "ai-support-team-on-headset-calls",
  "office-employee-desk-phone-call",
  "industries-workers-from-different-fields-smiling",
  "custom-software-team-planning-app-at-whiteboard",
  "school-secretary-on-phone-at-front-office",
  "church-administrator-answering-office-phone",
  "food-bank-coordinator-on-phone",
  "about-team-reviewing-network-server-room",
  "ucaas-microsoft-teams-business-call-on-laptop",
  "business-sms-woman-reading-customer-text",
  "network-security-engineer-inspecting-rack-wide",
  "pots-shop-owner-smiling-wide",
  "growing-teams-hand-entering-code-on-desk-phone",
  "business-sms-phone-on-office-desk",
  "security-camera-mounted-on-office-ceiling-wide",
  "security-camera-box-on-building-wall",
  "security-camera-ptz-under-canopy",
  "integrations-connected-apps-on-phone",
  "security-camera-dome-on-office-ceiling",
  "fitness-studio-group-class-wide",
  "security-camera-bullet-on-brick-wall",
  "contact-hand-using-smartphone-contact-icons",
  "security-camera-turret-in-elevator",
  "reviews-five-star-rating-on-phone-wide",
];
const altFromFile = (f: string) => {
  const t = f.replace(/-wide$/, "").replace(/^(bps|pots|sip-trunking|hosted-pbx|ucaas|business-sms|business-voip|ai)-/, "").replace(/-/g, " ");
  return t.charAt(0).toUpperCase() + t.slice(1);
};

function baseFixed(): Photo[] {
  return [
    ...Object.values(fixed.hubTiles),
    ...Object.values(fixed.hubRows),
    fixed.hubCta,
    ...Object.values(fixed.countyHero),
    ...Object.values(fixed.countyBody),
    ...Object.values(fixed.citySecond),
    ...counties.map((c) => c.cta),
    ...cities.flatMap((c) => [heroOf(c), c.cta]).filter((ph): ph is Photo => !!ph),
  ];
}

// Closing-banner photo for every city: its own, else a second photo of the
// town, else a spare photo of a neighbouring town (labelled as such), else a
// business photo. Each is used once.
let ctaMap: Map<string, Photo> | undefined;
function getCtas(): Map<string, Photo> {
  if (ctaMap) return ctaMap;
  const used = new Set(baseFixed().map((ph) => key(ph.src)));
  const map = new Map<string, Photo>();
  const business = ctaPool.map((f) => ({ src: `/images/${f}.jpg`, alt: altFromFile(f) }));
  const take = (ph: Photo | undefined) => {
    if (!ph || used.has(key(ph.src))) return undefined;
    used.add(key(ph.src));
    return ph;
  };
  for (const city of cities) {
    if (city.cta) {
      map.set(city.slug, city.cta);
      continue;
    }
    const stock = take(stockCta[city.slug]);
    if (stock) {
      map.set(city.slug, stock);
      continue;
    }
    const own = (placePhotos[city.slug] ?? []).slice(1).find((ph) => !used.has(key(ph.src)));
    let ph = take(own);
    if (!ph) {
      for (const n of city.nearby) {
        const spare = (placePhotos[n] ?? []).slice(2).find((x) => !used.has(key(x.src)));
        if (spare) {
          ph = take({ ...spare, alt: `${placeName(n)}, near ${city.name}` });
          break;
        }
      }
    }
    while (!ph && business.length) ph = take(business.shift());
    if (ph) map.set(city.slug, ph);
  }
  ctaMap = map;
  return map;
}

/** The photo behind a city's closing call to action. */
export const ctaOf = (city: City): Photo | undefined => getCtas().get(city.slug);

function fixedPhotos(): Photo[] {
  const list: Photo[] = [
    ...baseFixed().filter((ph) => !cities.some((c) => c.cta === ph)),
    ...cities.map((c) => ctaOf(c)).filter((ph): ph is Photo => !!ph),
  ];
  const seen = new Map<string, string>();
  for (const ph of list) {
    const k = key(ph.src);
    if (seen.has(k)) throw new Error(`Location photo used twice: ${ph.src}`);
    seen.set(k, ph.src);
  }
  return list;
}

type Plan = { industry: Map<string, Photo | null>; nearby: Map<string, Photo | null> };

function buildPlan(): Plan {
  const used = new Set(fixedPhotos().map((ph) => key(ph.src)));
  const industry = new Map<string, Photo | null>();
  const nearby = new Map<string, Photo | null>();

  // Industry cards, in page order: counties, then cities.
  const pages: { slug: string; industries: string[] }[] = [...counties, ...cities];
  // A row of cards either all have photos or none do, so it stays even.
  for (const page of pages) {
    const shown = page.industries.map(getIndustryPage).filter((ip) => ip && isLive(industryPath(ip))).slice(0, 4);
    const photos = shown.map((ip) => ip!.photo);
    const allFree = photos.every((ph) => ph && !used.has(key(ph.src)));
    shown.forEach((ip, i) => {
      const ph = allFree ? photos[i]! : null;
      if (ph) used.add(key(ph.src));
      industry.set(`${page.slug}:${ip!.slug}`, ph);
    });
  }

  // Nearby cards, in city order.
  // A photo of the place itself comes first, then an unused business photo.
  const free = pool.filter((src) => !used.has(key(src)));
  for (const city of cities) {
    for (const slug of nearbyPages(city)) {
      const own = (placePhotos[slug] ?? []).find((ph) => !used.has(key(ph.src)));
      const src = own ? undefined : free.shift();
      const ph = own ?? (src ? { src, alt: "" } : null);
      if (ph) used.add(key(ph.src));
      nearby.set(`${city.slug}:${slug}`, ph);
    }
  }
  return { industry, nearby };
}

let plan: Plan | undefined;
const getPlan = () => (plan ??= buildPlan());

/** A city hero: its own photo, else a stock photo, else the first photo of the town, else none. */
export function heroOf(city: City): Photo | undefined {
  return city.image ?? stockHero[city.slug] ?? placePhotos[city.slug]?.[0];
}

export const industryPhoto = (page: string, industry: string) => getPlan().industry.get(`${page}:${industry}`) ?? null;
export const nearbyPhoto = (city: City, place: string) => getPlan().nearby.get(`${city.slug}:${place}`) ?? null;
