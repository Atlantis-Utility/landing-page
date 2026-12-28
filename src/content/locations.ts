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
  /** Two short paragraphs on the county's business landscape. */
  landscape: string[];
  /** The county's areas, each with the places in it (slugs; pages link, others are text). */
  regions: { name: string; blurb: string; places: string[] }[];
  /** Industry page slugs that fit the county's business mix. */
  industries: string[];
  /** Wide photo for the county page. */
  image: { src: string; alt: string };
  /** Photo behind the closing call to action; different on every page. */
  cta: { src: string; alt: string };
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
  /** Business districts and areas within the city. */
  districts: string[];
  /** A second paragraph: how local businesses use their phones and network. */
  profile: string;
  /** Which of the five page designs this city uses (0-4). Neighbours should differ. */
  layout: 0 | 1 | 2 | 3 | 4;
  /** Photo behind the closing call to action; different on every page. */
  cta: { src: string; alt: string };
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
    landscape: [
      "Ventura County’s economy runs from agriculture on the Oxnard Plain and shipping through the Port of Hueneme to biotech, finance and corporate offices in the Conejo Valley. In between are thousands of small businesses: clinics, contractors, restaurants, shops and professional offices.",
      "That mix shapes how businesses here use their phones. Growers and crews answer from the field, warehouses need calls heard on the floor, and offices need callers routed to the right desk. Being based in Ventura, our team is close to all of it.",
    ],
    regions: [
      { name: "West County and the coast", blurb: "The county’s largest cities, the harbor and the port.", places: ["ventura", "oxnard", "port-hueneme", "el-rio", "saticoy", "channel-islands-beach"] },
      { name: "Camarillo and the Las Posas area", blurb: "Business parks, the airport district and farmland.", places: ["camarillo", "somis", "santa-rosa-valley"] },
      { name: "Conejo Valley", blurb: "Corporate campuses, biotech and professional offices.", places: ["thousand-oaks", "newbury-park", "westlake", "oak-park", "lake-sherwood", "casa-conejo"] },
      { name: "Simi Valley and Moorpark", blurb: "Industrial parks, contractors and neighborhood retail.", places: ["simi-valley", "moorpark", "bell-canyon", "santa-susana"] },
      { name: "Ojai Valley", blurb: "Small businesses, hospitality and wellness.", places: ["ojai", "oak-view", "meiners-oaks", "mira-monte"] },
      { name: "Santa Clara River Valley", blurb: "Agriculture, packing houses and small towns.", places: ["santa-paula", "fillmore", "piru"] },
    ],
    industries: ["manufacturing-warehousing", "healthcare", "professional-services", "construction", "restaurants", "retail"],
    image: { src: "/images/warehouse-supervisor-on-phone-with-checklist.jpg", alt: "A warehouse supervisor taking a call between the aisles, typical of Ventura County logistics" },
    cta: { src: "/images/number-porting-woman-on-desk-phone-wide.jpg", alt: "A business owner talking on her desk phone" },
  },
  {
    slug: "santa-barbara-county",
    name: "Santa Barbara County",
    intro:
      "From Carpinteria and Santa Barbara up through Goleta, the Santa Ynez Valley, Lompoc and Santa Maria, our team serves businesses along the whole Santa Barbara County coast and inland valleys.",
    areaCodes: ["805"],
    landscape: [
      "Santa Barbara County stretches from the tourism, dining and professional offices of the South Coast to tech and research in Goleta, wine country in the Santa Ynez Valley, Vandenberg Space Force Base near Lompoc and agriculture across the Santa Maria Valley.",
      "Distances are long and seasons are busy. Hotels and tasting rooms see peak-season call spikes, growers and packing houses run several sites, and many businesses need staff to answer the main line from wherever they are.",
    ],
    regions: [
      { name: "South Coast", blurb: "Hospitality, dining, professional offices and the waterfront.", places: ["santa-barbara", "montecito", "summerland", "carpinteria", "mission-canyon", "toro-canyon", "hope-ranch"] },
      { name: "Goleta and Isla Vista", blurb: "Tech companies, research and business parks.", places: ["goleta", "isla-vista"] },
      { name: "Santa Ynez Valley", blurb: "Wine country, tasting rooms and small towns.", places: ["solvang", "buellton", "santa-ynez", "los-olivos", "ballard", "los-alamos"] },
      { name: "Lompoc Valley", blurb: "Aerospace, agriculture and local services.", places: ["lompoc", "vandenberg-village", "mission-hills"] },
      { name: "Santa Maria Valley", blurb: "Agriculture, food processing and a growing retail corridor.", places: ["santa-maria", "orcutt", "guadalupe"] },
      { name: "Cuyama Valley", blurb: "Farming communities in the county’s far northeast.", places: ["new-cuyama", "cuyama"] },
    ],
    industries: ["hospitality", "restaurants", "tech-companies", "healthcare", "real-estate", "manufacturing-warehousing"],
    image: { src: "/images/hotel-receptionist-answering-guest-call.jpg", alt: "A hotel receptionist answering a guest call, typical of Santa Barbara County hospitality" },
    cta: { src: "/images/hosted-pbx-agent-on-headset-call-wide.jpg", alt: "A team member answering a call on a headset" },
  },
  {
    slug: "los-angeles-county",
    name: "Los Angeles County",
    intro:
      "Los Angeles County has businesses of every size and kind, spread across dozens of cities and area codes. We set up phone systems, cabling and cameras on-site, and keep each location on one system.",
    areaCodes: ["213", "323", "310", "424", "818", "747", "626", "562", "661"],
    landscape: [
      "Los Angeles County is the most populous county in the United States, with 88 cities and businesses in every industry: entertainment and media, healthcare, professional services, logistics around the ports of Los Angeles and Long Beach, aerospace, retail and restaurants.",
      "Many businesses here run more than one location, across more than one area code. We put every site on one phone system, with local numbers customers recognize and calls that transfer between offices.",
    ],
    regions: [
      { name: "Downtown and Central LA", blurb: "Offices, studios and the city’s core.", places: ["los-angeles", "west-hollywood"] },
      { name: "Westside and the coast", blurb: "Media, tech, professional offices and coastal businesses.", places: ["malibu", "santa-monica", "culver-city", "beverly-hills", "inglewood"] },
      { name: "San Fernando Valley", blurb: "Studios, medical offices and small businesses.", places: ["burbank", "glendale", "calabasas", "agoura-hills", "westlake-village", "san-fernando"] },
      { name: "San Gabriel Valley", blurb: "Healthcare, retail and family-run businesses.", places: ["pasadena", "alhambra", "arcadia", "el-monte", "west-covina", "pomona"] },
      { name: "South Bay and Harbor", blurb: "Aerospace, logistics and the ports.", places: ["torrance", "long-beach", "redondo-beach", "manhattan-beach", "hawthorne", "carson"] },
      { name: "Gateway Cities", blurb: "Manufacturing, distribution and retail.", places: ["downey", "whittier", "norwalk", "cerritos", "lakewood", "compton"] },
      { name: "Santa Clarita and Antelope Valley", blurb: "Growing business parks and aerospace.", places: ["santa-clarita", "lancaster", "palmdale"] },
    ],
    industries: ["professional-services", "healthcare", "tech-companies", "restaurants", "retail", "real-estate"],
    image: { src: "/images/pasadena-city-hall-wide.jpg", alt: "Pasadena City Hall in Los Angeles County" },
    cta: { src: "/images/ucaas-video-meeting-on-laptop-wide.jpg", alt: "A colleague joining a video meeting on a laptop" },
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
    districts: ["Downtown and Main Street", "Ventura Harbor", "Midtown medical offices", "Ventura Auto Center", "Eastside business parks"],
    profile:
      "Many Ventura businesses are small teams where the owner answers the phone, so calls need to reach a cell when nobody is at the desk. Larger offices add a phone menu, ring groups and call recording as they grow, without changing providers.",
    layout: 0,
    cta: { src: "/images/pricing-two-colleagues-reviewing-plan-wide.jpg", alt: "Two colleagues reviewing a plan together" },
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
    districts: ["Port of Hueneme area", "Downtown Oxnard", "The Collection at RiverPark", "Oxnard Airport area", "Industrial areas along Rice Avenue"],
    profile:
      "Logistics and agriculture businesses here often have an office, a warehouse and people in the field all answering the same line. One phone system ties them together, with paging on the floor and the mobile app for crews on the move.",
    layout: 1,
    cta: { src: "/images/auto-repair-shop-service-bays-wide.jpg", alt: "Service bays at a local repair shop" },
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
    districts: ["Camarillo Airport business district", "Business parks along the 101", "Camarillo Premium Outlets", "Old Town Camarillo"],
    profile:
      "Companies in Camarillo’s business parks often move or expand suites. We plan cabling, phones and Wi-Fi together so a new space is ready when you move in.",
    layout: 2,
    cta: { src: "/images/sip-trunking-team-reviewing-tablet-wide.jpg", alt: "A team reviewing details on a tablet" },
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
    districts: ["Rancho Conejo business area", "Thousand Oaks Boulevard", "The Oaks and Janss Marketplace", "Conejo Valley corporate campuses"],
    profile:
      "Client-facing offices in Thousand Oaks expect calls to be answered professionally and routed fast. Call queues, recording and integrations help larger teams, while smaller practices can start on a simpler plan.",
    layout: 3,
    cta: { src: "/images/financial-advisor-meeting-clients-wide.jpg", alt: "An advisor meeting with clients in an office" },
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
    districts: ["West End industrial area", "Simi Valley Town Center", "Los Angeles Avenue retail", "Tapo Canyon business parks"],
    profile:
      "Contractors and trades in Simi Valley spend much of the day on job sites, so the office line has to follow them. Shops and yards add security cameras they can check from a phone.",
    layout: 4,
    cta: { src: "/images/managed-it-team-reviewing-network-on-laptop-wide.jpg", alt: "A team reviewing their network on a laptop" },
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
    districts: ["State Street and downtown", "The Funk Zone", "Upper State Street offices", "Santa Barbara Harbor and waterfront"],
    profile:
      "Santa Barbara’s busy seasons bring call spikes for hotels, restaurants and shops. Queues, texting and after-hours routing help guests and clients reach someone, even when the front desk is busy.",
    layout: 1,
    cta: { src: "/images/restaurant-dining-room-guests-wide.jpg", alt: "Guests dining at a busy local restaurant" },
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
    districts: ["Broadway corridor", "Santa Maria Town Center", "Santa Maria Airport business park", "Agricultural and packing areas"],
    profile:
      "Many Santa Maria businesses run several sites across the valley, from offices to packing houses and fields. One phone system connects them, and copper lines for alarms and fax move over before they’re retired.",
    layout: 3,
    cta: { src: "/images/business-sms-texting-at-desk-wide.jpg", alt: "An employee texting a customer from her desk" },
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
    districts: ["Business parks along Hollister Avenue", "Areas near Santa Barbara Airport", "Old Town Goleta", "Camino Real Marketplace"],
    profile:
      "Goleta’s tech and research teams grow quickly and often work hybrid. Users and numbers can be added as the team changes, and calls can run inside the tools the team already uses.",
    layout: 0,
    cta: { src: "/images/custom-software-developers-reviewing-build-wide.jpg", alt: "Developers reviewing a build together" },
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
    districts: ["Downtown LA", "Hollywood", "Mid-Wilshire", "The Westside", "The San Fernando Valley"],
    profile:
      "Los Angeles businesses often have offices in different parts of the city, each with its own area code. We keep every location on one system, so staff transfer calls between sites and customers dial a local number.",
    layout: 2,
    cta: { src: "/images/call-center-agents-headsets-wide.jpg", alt: "Agents taking calls on headsets" },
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
    districts: ["Malibu Civic Center", "Cross Creek", "Point Dume", "Along Pacific Coast Highway"],
    profile:
      "In Malibu, staff are often away from a desk, at a showing, a client’s home or out along the coast. The business line rings on their phone, and calls forward to cells automatically if the office goes offline.",
    layout: 4,
    cta: { src: "/images/features-team-laughing-at-laptop-wide.jpg", alt: "A small team laughing together at a laptop" },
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
  "fillmore": "Fillmore",
  "piru": "Piru",
  "oak-view": "Oak View",
  "meiners-oaks": "Meiners Oaks",
  "mira-monte": "Mira Monte",
  "lake-sherwood": "Lake Sherwood",
  "casa-conejo": "Casa Conejo",
  "buellton": "Buellton",
  "solvang": "Solvang",
  "santa-ynez": "Santa Ynez",
  "los-olivos": "Los Olivos",
  "ballard": "Ballard",
  "mission-hills": "Mission Hills",
  "cuyama": "Cuyama",
  "toro-canyon": "Toro Canyon",
  "west-hollywood": "West Hollywood",
  "inglewood": "Inglewood",
  "san-fernando": "San Fernando",
  "alhambra": "Alhambra",
  "arcadia": "Arcadia",
  "el-monte": "El Monte",
  "west-covina": "West Covina",
  "pomona": "Pomona",
  "torrance": "Torrance",
  "long-beach": "Long Beach",
  "redondo-beach": "Redondo Beach",
  "manhattan-beach": "Manhattan Beach",
  "hawthorne": "Hawthorne",
  "carson": "Carson",
  "downey": "Downey",
  "whittier": "Whittier",
  "norwalk": "Norwalk",
  "cerritos": "Cerritos",
  "lakewood": "Lakewood",
  "compton": "Compton",
  "santa-clarita": "Santa Clarita",
  "lancaster": "Lancaster",
  "palmdale": "Palmdale",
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

// Round photos for the "Nearby" cards. A place with its own photo here uses it;
// a place with a page uses its page photo; anything else gets a photo from the
// pool below. To use a specific photo for a place, add it to `placePhotos`
// (file in public/images/locations/, keyed by place slug).
export const placePhotos: Record<string, string> = {};

const photoPool = [
  "/images/business-owner-mobile-call.jpg",
  "/images/florist-taking-phone-order-at-counter.jpg",
  "/images/realtor-on-phone-outside-listed-home.jpg",
  "/images/mechanic-on-phone-at-repair-shop-computer.jpg",
  "/images/host-taking-reservation-on-restaurant-phone.jpg",
  "/images/studio-manager-on-phone-at-front-desk.jpg",
  "/images/accountant-on-desk-phone-reviewing-documents.jpg",
  "/images/site-foreman-on-phone-at-framing-job.jpg",
  "/images/doctor-greeting-patients-clinic.jpg",
  "/images/startup-founder-on-phone-with-laptop.jpg",
  "/images/warehouse-supervisor-on-phone-with-checklist.jpg",
  "/images/hotel-receptionist-answering-guest-call.jpg",
];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** A photo for each nearby place, with no repeats within one list. */
export function nearbyPhotos(owner: string, slugs: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  const used = new Set<string>();
  let n = hash(owner);
  for (const slug of slugs) {
    let src = placePhotos[slug] ?? cities.find((c) => c.slug === slug)?.image.src;
    if (!src || used.has(src)) {
      do src = photoPool[n++ % photoPool.length];
      while (used.has(src) && used.size < photoPool.length);
    }
    used.add(src);
    out[slug] = src;
  }
  return out;
}
