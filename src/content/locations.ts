// Service-area pages: /locations, one page per county and one per city.
// Every city page is built from this data, so each one needs its own local
// facts (area codes, nearby places, what businesses there look like). Keep the
// facts conservative and checkable: no invented customer counts, response
// times or addresses. Atlantis serves every area listed here on-site from the
// Ventura office (confirmed by the owner, December 2026).
//
// To add a city: add it to `cities` with its county, area codes and nearby
// slugs. Nearby slugs that don't have a page yet show as plain text.

export type CountySlug = "ventura-county" | "santa-barbara-county" | "los-angeles-county";

export type County = {
  slug: CountySlug;
  name: string;
  intro: string;
  areaCodes: string[];
};

export type City = {
  slug: string;
  name: string;
  county: CountySlug;
  areaCodes: string[];
  /** One or two sentences about the local business community. */
  intro: string;
  /** Slugs of neighbouring cities and communities. */
  nearby: string[];
  /** Industry page slugs (under /industries) that fit the local mix. */
  industries: string[];
};

export const locationsPath = "/locations";
export const locationPath = (slug: string) => `${locationsPath}/${slug}`;

export const counties: County[] = [
  {
    slug: "ventura-county",
    name: "Ventura County",
    intro:
      "Our office is in Ventura, so Ventura County is home ground. From Oxnard and Camarillo to the Conejo Valley, Simi Valley and Ojai, we install, support and look after business phone systems across the county.",
    areaCodes: ["805", "818"],
  },
  {
    slug: "santa-barbara-county",
    name: "Santa Barbara County",
    intro:
      "From Carpinteria and Santa Barbara up through Goleta, the Santa Ynez Valley, Lompoc and Santa Maria, our team serves businesses along the whole Santa Barbara County coast and inland valleys.",
    areaCodes: ["805"],
  },
  {
    slug: "los-angeles-county",
    name: "Los Angeles County",
    intro:
      "Los Angeles County has businesses of every size and kind, spread across dozens of cities and area codes. We set up phone systems, cabling and cameras on-site, and keep each location on one system.",
    areaCodes: ["213", "323", "310", "424", "818", "747", "626", "562", "661"],
  },
];

export const cities: City[] = [
  // Ventura County
  {
    slug: "ventura",
    name: "Ventura",
    county: "ventura-county",
    areaCodes: ["805"],
    intro:
      "Our office is on Donlon Street in Ventura, so local businesses work with a team based right here. We look after shops and restaurants downtown, medical and professional offices, and businesses around the harbor.",
    nearby: ["oxnard", "ojai", "santa-paula", "saticoy", "el-rio", "camarillo"],
    industries: ["healthcare", "restaurants", "professional-services", "real-estate"],
  },
  {
    slug: "oxnard",
    name: "Oxnard",
    county: "ventura-county",
    areaCodes: ["805"],
    intro:
      "Oxnard's businesses range from agriculture and logistics tied to the Port of Hueneme to retail centers, restaurants and service companies. Many run several sites or teams in the field, and need calls to reach the right person wherever they are.",
    nearby: ["port-hueneme", "ventura", "camarillo", "el-rio", "channel-islands-beach", "saticoy"],
    industries: ["manufacturing-warehousing", "restaurants", "retail", "construction"],
  },
  {
    slug: "camarillo",
    name: "Camarillo",
    county: "ventura-county",
    areaCodes: ["805"],
    intro:
      "Camarillo brings together business parks along the 101, light industry around the airport and a busy retail scene. Offices here often need a phone system that handles a front desk, a warehouse floor and staff on the road.",
    nearby: ["oxnard", "somis", "santa-rosa-valley", "moorpark", "thousand-oaks", "ventura"],
    industries: ["manufacturing-warehousing", "professional-services", "retail", "tech-companies"],
  },
  {
    slug: "thousand-oaks",
    name: "Thousand Oaks",
    county: "ventura-county",
    areaCodes: ["805"],
    intro:
      "Thousand Oaks is home to biotech and corporate campuses alongside a large community of medical, financial and professional offices across the Conejo Valley.",
    nearby: ["newbury-park", "westlake", "moorpark", "simi-valley", "camarillo", "agoura-hills"],
    industries: ["healthcare", "financial-services", "professional-services", "tech-companies"],
  },
  {
    slug: "simi-valley",
    name: "Simi Valley",
    county: "ventura-county",
    areaCodes: ["805"],
    intro:
      "Simi Valley's business parks, medical offices, contractors and neighborhood retail centers keep the city busy. Many teams split their day between the office and job sites, so calls need to follow them.",
    nearby: ["moorpark", "thousand-oaks", "santa-susana", "bell-canyon", "oak-park", "los-angeles"],
    industries: ["construction", "healthcare", "retail", "auto-shops"],
  },

  // Santa Barbara County
  {
    slug: "santa-barbara",
    name: "Santa Barbara",
    county: "santa-barbara-county",
    areaCodes: ["805"],
    intro:
      "From State Street shops and restaurants to hotels, wine tasting rooms and professional offices, Santa Barbara businesses rely on calls from visitors and locals alike.",
    nearby: ["goleta", "montecito", "mission-canyon", "summerland", "carpinteria", "isla-vista"],
    industries: ["hospitality", "restaurants", "real-estate", "professional-services"],
  },
  {
    slug: "santa-maria",
    name: "Santa Maria",
    county: "santa-barbara-county",
    areaCodes: ["805"],
    intro:
      "Santa Maria's economy is built on agriculture and food processing, healthcare and a growing retail corridor, with many businesses serving the whole Santa Maria Valley.",
    nearby: ["orcutt", "guadalupe", "los-alamos", "vandenberg-village", "lompoc", "new-cuyama"],
    industries: ["manufacturing-warehousing", "healthcare", "retail", "auto-shops"],
  },
  {
    slug: "goleta",
    name: "Goleta",
    county: "santa-barbara-county",
    areaCodes: ["805"],
    intro:
      "Goleta is a hub for tech companies, research firms and business parks near UC Santa Barbara and the Santa Barbara Airport, alongside local shops and service businesses.",
    nearby: ["isla-vista", "santa-barbara", "mission-canyon", "hope-ranch"],
    industries: ["tech-companies", "startups", "professional-services", "education"],
  },

  // Los Angeles County
  {
    slug: "los-angeles",
    name: "Los Angeles",
    county: "los-angeles-county",
    areaCodes: ["213", "323", "310", "424", "818", "747"],
    intro:
      "Los Angeles businesses cover every industry, from Downtown offices to studios, clinics, restaurants and shops across the Westside and the Valley. Many work across several area codes and locations, and want them all on one phone system.",
    nearby: ["glendale", "burbank", "pasadena", "santa-monica", "culver-city", "beverly-hills"],
    industries: ["professional-services", "healthcare", "restaurants", "tech-companies"],
  },
  {
    slug: "malibu",
    name: "Malibu",
    county: "los-angeles-county",
    areaCodes: ["310", "424"],
    intro:
      "Malibu's restaurants, hospitality, real estate offices and home-based businesses stretch along the coast, where staff are often away from a desk and still need to answer the business line.",
    nearby: ["santa-monica", "calabasas", "agoura-hills", "westlake-village", "los-angeles"],
    industries: ["real-estate", "hospitality", "restaurants", "professional-services"],
  },
];

// Names for nearby places that don't have a page yet, so they can still be listed.
export const placeNames: Record<string, string> = {
  ojai: "Ojai",
  "santa-paula": "Santa Paula",
  saticoy: "Saticoy",
  "el-rio": "El Rio",
  "port-hueneme": "Port Hueneme",
  "channel-islands-beach": "Channel Islands Beach",
  somis: "Somis",
  "santa-rosa-valley": "Santa Rosa Valley",
  moorpark: "Moorpark",
  "newbury-park": "Newbury Park",
  westlake: "Westlake",
  "agoura-hills": "Agoura Hills",
  "santa-susana": "Santa Susana",
  "bell-canyon": "Bell Canyon",
  "oak-park": "Oak Park",
  montecito: "Montecito",
  "mission-canyon": "Mission Canyon",
  summerland: "Summerland",
  carpinteria: "Carpinteria",
  "isla-vista": "Isla Vista",
  orcutt: "Orcutt",
  guadalupe: "Guadalupe",
  "los-alamos": "Los Alamos",
  "vandenberg-village": "Vandenberg Village",
  lompoc: "Lompoc",
  "new-cuyama": "New Cuyama",
  "hope-ranch": "Hope Ranch",
  glendale: "Glendale",
  burbank: "Burbank",
  pasadena: "Pasadena",
  "santa-monica": "Santa Monica",
  "culver-city": "Culver City",
  "beverly-hills": "Beverly Hills",
  calabasas: "Calabasas",
  "westlake-village": "Westlake Village",
};

export const getCounty = (slug: string) => counties.find((c) => c.slug === slug);
export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
export const citiesIn = (county: CountySlug) => cities.filter((c) => c.county === county);
export const placeName = (slug: string) => getCity(slug)?.name ?? placeNames[slug] ?? slug;

// Entries for the site's page list (src/lib/pages.ts): breadcrumbs, sitemap, llms.txt.
export const locationPages = [
  { path: locationsPath, title: "Service Areas" },
  ...counties.map((c) => ({ path: locationPath(c.slug), title: c.name, parent: locationsPath })),
  ...cities.map((c) => ({ path: locationPath(c.slug), title: c.name, parent: locationPath(c.county) })),
];

// "805" -> "805", ["213","323"] -> "213 and 323", three or more -> "213, 323 and 310".
export const listJoin = (items: string[]) =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
