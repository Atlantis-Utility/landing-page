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
  /** What the area is known for, as short tags. */
  knownFor: string[];
  /** What local businesses most often need from a phone system. */
  needs: Need[];
  /** Hero photo (wide) and its alt text. */
  image: { src: string; alt: string };
};

export type NeedIcon = "people" | "mobile" | "menu" | "paging" | "camera" | "cable" | "record" | "teams" | "text" | "queue" | "globe" | "shield" | "plug" | "scale";

export type Need = { title: string; body: string; icon: NeedIcon };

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
    knownFor: ["Downtown Main Street", "Ventura Harbor", "Medical offices", "Restaurants and tourism"],
    needs: [
      { icon: "queue", title: "Handling busy weekends", body: "Restaurants and shops near the beach get call spikes on weekends and in summer. A phone menu and ring groups (Pro and up) spread calls across staff so fewer go to voicemail." },
      { icon: "people", title: "Calls that reach the right person", body: "Medical and professional offices route patients and clients to scheduling, billing or a specific person, with direct extensions on every plan." },
      { icon: "mobile", title: "Answering away from the desk", body: "Owners who split time between the shop and the office answer the business line on the mobile app, showing the business number." },
    ],
    image: { src: "/images/restaurant-dining-room-guests-wide.jpg", alt: "Guests dining at a busy restaurant, the kind of local business Atlantis serves in Ventura" },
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
    knownFor: ["Agriculture", "Port of Hueneme logistics", "Warehousing and distribution", "Retail and restaurants"],
    needs: [
      { icon: "mobile", title: "Teams in the field", body: "Growers, distributors and service crews take business calls on the mobile app, so customers reach them in the field or on the road." },
      { icon: "paging", title: "Warehouse and yard coverage", body: "Overhead paging (add-on) and cordless phones help staff on a warehouse floor or loading dock hear and answer calls." },
      { icon: "menu", title: "English and Spanish phone menus", body: "Record your phone menu greeting in English and Spanish, so callers can choose the language that suits them." },
    ],
    image: { src: "/images/warehouse-manager-scanning-inventory-wide.jpg", alt: "Warehouse manager scanning inventory, typical of Oxnard logistics businesses" },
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
    knownFor: ["Business parks along the 101", "Camarillo Airport area", "Light manufacturing", "Retail and outlets"],
    needs: [
      { icon: "menu", title: "One number, several departments", body: "An auto attendant sends callers to sales, service or shipping, so the front desk isn't the bottleneck." },
      { icon: "cable", title: "Cabling for new suites", body: "Moving into a new business park suite? We run network cabling for phones, computers and Wi-Fi before move-in day." },
      { icon: "paging", title: "Office and shop floor together", body: "Desk phones up front, cordless phones and paging (add-on) on the shop floor, all on one system." },
    ],
    image: { src: "/images/tech-team-open-office-wide.jpg", alt: "Team working in an open office, like the business parks in Camarillo" },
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
    knownFor: ["Biotech and life sciences", "Medical offices", "Financial and professional services", "Conejo Valley corporate campuses"],
    needs: [
      { icon: "record", title: "Professional call handling", body: "Call recording (Pro and up) and call queues (Premium and up) help client-facing teams keep track of what was said and who's waiting." },
      { icon: "people", title: "Patients reaching the right desk", body: "Medical practices route scheduling, billing and referrals separately, so patients aren't bounced around." },
      { icon: "shield", title: "A secure office network", body: "Network security and managed IT from the same team that runs your phones." },
    ],
    image: { src: "/images/clinic-doctor-and-nurse-in-hallway-wide.jpg", alt: "Doctor and nurse in a clinic hallway, like the medical offices in Thousand Oaks" },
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
    knownFor: ["Business and industrial parks", "Contractors and trades", "Medical offices", "Neighborhood retail"],
    needs: [
      { icon: "mobile", title: "Calls that follow the crew", body: "Contractors take office calls on the mobile app at job sites, and simultaneous ring (Pro and up) rings desk and cell together." },
      { icon: "camera", title: "Cameras for shops and yards", body: "Security cameras for storefronts, shops and equipment yards, with viewing on your phone." },
      { icon: "menu", title: "After-hours routing", body: "Business hours routing sends evening calls to voicemail or an on-call phone, automatically." },
    ],
    image: { src: "/images/construction-crew-reviewing-plans-on-site-wide.jpg", alt: "Construction crew reviewing plans on site, like the contractors in Simi Valley" },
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
    knownFor: ["State Street shops and dining", "Hotels and hospitality", "Wine tasting rooms", "Professional offices"],
    needs: [
      { icon: "queue", title: "Peak-season call volume", body: "Hotels and restaurants get far more calls in busy season. Call queues (Premium and up) hold callers in line instead of sending them to voicemail." },
      { icon: "text", title: "Texting guests", body: "Confirm reservations and answer quick questions by text from your business number with the Shared SMS Inbox (add-on)." },
      { icon: "camera", title: "Cameras for front desks and entrances", body: "Security cameras placed for lobbies, entrances and storerooms, viewable from your phone." },
    ],
    image: { src: "/images/hotel-front-desk-guest-wide.jpg", alt: "Guest checking in at a hotel front desk, typical of Santa Barbara hospitality" },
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
    knownFor: ["Agriculture and food processing", "Healthcare", "Retail corridor", "Valley-wide service businesses"],
    needs: [
      { icon: "globe", title: "Several sites on one system", body: "Packing houses, offices and field sites share one phone system, and staff transfer calls between locations on every plan." },
      { icon: "plug", title: "Replacing old copper lines", body: "Older buildings often still run alarms, fax or elevator phones on copper lines. We move them over before those lines are retired." },
      { icon: "menu", title: "English and Spanish phone menus", body: "Record your phone menu greeting in English and Spanish, so callers can choose the language that suits them." },
    ],
    image: { src: "/images/boutique-owner-with-clothing-rack-wide.jpg", alt: "Shop owner with a clothing rack, like the retailers in Santa Maria" },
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
    knownFor: ["Tech companies", "Research near UC Santa Barbara", "Business parks near the airport", "Startups"],
    needs: [
      { icon: "scale", title: "Adding people as you grow", body: "Add or remove users and numbers as the team changes, without new hardware for remote staff." },
      { icon: "teams", title: "Working in the tools you use", body: "Microsoft Teams (Enterprise) and CRM integrations (Premium and up) keep calls in the apps your team already lives in." },
      { icon: "shield", title: "Network security and cabling", body: "Secure networks, Wi-Fi and cabling for labs and offices, from the same team that runs your phones." },
    ],
    image: { src: "/images/startup-team-coworking-space-wide.jpg", alt: "Startup team in a coworking space, like the tech companies in Goleta" },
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
    knownFor: ["Entertainment and media", "Professional services", "Healthcare", "Restaurants and retail"],
    needs: [
      { icon: "globe", title: "Several locations, one system", body: "Offices in Downtown, the Westside and the Valley share one phone system, with extensions and transfers between locations on every plan." },
      { icon: "menu", title: "Local numbers in every area code", body: "Keep or add numbers in 213, 323, 310, 424, 818 and 747, so each location has a local number customers recognize." },
      { icon: "mobile", title: "Hybrid and remote teams", body: "Staff answer the business line from the office, home or the road with the mobile app and web phone (Pro and up)." },
    ],
    image: { src: "/images/professional-team-meeting-wide.jpg", alt: "Professional team in a meeting, like the offices across Los Angeles" },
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
    knownFor: ["Real estate", "Hospitality and dining", "Boutique and home-based businesses", "The coast along PCH"],
    needs: [
      { icon: "mobile", title: "Answering from anywhere", body: "Agents and owners answer the business number on the mobile app at showings, on PCH or at home." },
      { icon: "plug", title: "Calls during outages", body: "If the office loses power or internet, calls can forward to a cell phone on every plan, so clients still get through." },
      { icon: "text", title: "Texting clients", body: "Send showing times and confirmations by text from your business number with the Shared SMS Inbox (add-on)." },
    ],
    image: { src: "/images/realtor-showing-couple-new-home-wide.jpg", alt: "Realtor showing a couple a new home, like the real estate offices in Malibu" },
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
