// Service-area pages: /locations, one page per county and one per city.
// Every city page is built from this data, so each one needs its own local
// facts (area codes, nearby places, what businesses there look like). Keep the
// facts conservative and checkable: no invented customer counts, response
// times or addresses. Atlantis serves every area listed here on-site from the
// Ventura office (confirmed by the owner, December 2026).
//
// To add a city: add it to `cities` with its county, area codes and nearby
// slugs. Nearby slugs that don't have a page yet show as plain text.

import { moreCities } from "./location-cities-more";

/** A photo; `credit` is set for openly licensed photos that need attribution. */
export type Photo = { src: string; alt: string; credit?: { author: string; license: string; licenseUrl?: string; source: string } };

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
  /** Hero photo (wide). Leave out to use a photo of the town from place-photos.ts, or none. */
  image?: Photo;
  /** Business districts and areas within the city. */
  districts: string[];
  /** A second paragraph: how local businesses use their phones and network. */
  profile: string;
  /** Which of the five page designs this city uses (0-4). Neighbours should differ. */
  layout: 0 | 1 | 2 | 3 | 4;
  /** Photo behind the closing call to action; different on every page. Leave out for a plain band. */
  cta?: Photo;
};

export type NeedIcon = "people" | "mobile" | "menu" | "paging" | "camera" | "cable" | "record" | "teams" | "text" | "queue" | "globe" | "shield" | "plug" | "scale";

/** A local problem (in the customer's words) and how Atlantis solves it. */
export type Need = { title: string; pain: string; fix: string; icon: NeedIcon };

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
      { name: "Ojai Valley", blurb: "Small businesses, hospitality and wellness.", places: ["ojai", "oak-view", "meiners-oaks", "mira-monte", "casitas-springs"] },
      { name: "Santa Clara River Valley", blurb: "Agriculture, packing houses and small towns.", places: ["santa-paula", "fillmore", "piru"] },
    ],
    industries: ["manufacturing-warehousing", "healthcare", "professional-services", "construction", "restaurants", "retail"],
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
      { name: "Santa Ynez Valley", blurb: "Wine country, tasting rooms and small towns.", places: ["solvang", "buellton", "santa-ynez", "los-olivos", "ballard", "los-alamos", "lake-cachuma"] },
      { name: "Lompoc Valley", blurb: "Aerospace, agriculture and local services.", places: ["lompoc", "vandenberg-village", "mission-hills"] },
      { name: "Santa Maria Valley", blurb: "Agriculture, food processing and a growing retail corridor.", places: ["santa-maria", "orcutt", "guadalupe", "casmalia"] },
      { name: "Cuyama Valley", blurb: "Farming communities in the county’s far northeast.", places: ["new-cuyama", "cuyama", "ventucopa"] },
    ],
    industries: ["hospitality", "restaurants", "tech-companies", "healthcare", "real-estate", "manufacturing-warehousing"],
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
      { name: "Downtown and Central LA", blurb: "Offices, studios, garment and food businesses at the city’s core.", places: ["los-angeles", "west-hollywood", "vernon", "commerce", "huntington-park", "maywood", "bell", "cudahy", "bell-gardens", "fairfax", "hollywood", "atwater-village", "eagle-rock", "highland-park", "east-los-angeles"] },
      { name: "Westside and the coast", blurb: "Media, tech, professional offices and coastal businesses.", places: ["malibu", "santa-monica", "culver-city", "beverly-hills", "inglewood", "brentwood", "century-city", "mar-vista", "marina-del-rey", "pacific-palisades", "playa-del-rey", "venice", "westchester", "westwood", "ladera-heights", "topanga"] },
      { name: "San Fernando Valley and the Verdugos", blurb: "Studios, medical offices and small businesses.", places: ["burbank", "glendale", "la-canada-flintridge", "san-fernando", "calabasas", "hidden-hills", "agoura-hills", "westlake-village", "north-hollywood", "studio-city", "toluca-lake", "sun-valley", "pacoima", "sylmar", "granada-hills", "tujunga", "la-crescenta-montrose", "west-hills", "woodland-hills"] },
      { name: "West San Gabriel Valley", blurb: "Healthcare, retail, restaurants and family-run businesses.", places: ["pasadena", "south-pasadena", "san-marino", "alhambra", "monterey-park", "san-gabriel", "rosemead", "temple-city", "arcadia", "sierra-madre", "el-monte", "south-el-monte", "east-san-gabriel", "altadena"] },
      { name: "Foothills and East San Gabriel Valley", blurb: "Distribution, light industry, colleges and retail.", places: ["monrovia", "bradbury", "duarte", "irwindale", "azusa", "glendora", "baldwin-park", "west-covina", "covina", "la-puente", "industry", "walnut", "diamond-bar", "san-dimas", "la-verne", "claremont", "pomona", "hacienda-heights", "rowland-heights", "charter-oak", "valinda", "west-puente-valley"] },
      { name: "South Bay", blurb: "Aerospace, logistics, offices and beach-town retail.", places: ["el-segundo", "manhattan-beach", "hermosa-beach", "redondo-beach", "torrance", "hawthorne", "lawndale", "gardena", "lomita", "carson", "lennox", "harbor-city", "harbor-gateway", "san-pedro", "wilmington"] },
      { name: "Palos Verdes and Catalina", blurb: "Home offices, small businesses and island hospitality.", places: ["palos-verdes-estates", "rancho-palos-verdes", "rolling-hills", "rolling-hills-estates", "avalon", "two-harbors"] },
      { name: "Long Beach and the Gateway Cities", blurb: "The port, manufacturing, distribution and retail.", places: ["long-beach", "signal-hill", "lakewood", "bellflower", "paramount", "compton", "lynwood", "south-gate", "downey", "norwalk", "cerritos", "artesia", "hawaiian-gardens", "walnut-park", "willowbrook", "rancho-dominguez"] },
      { name: "Whittier and the southeast", blurb: "Industrial parks, healthcare and neighborhood retail.", places: ["whittier", "pico-rivera", "montebello", "santa-fe-springs", "la-mirada", "la-habra-heights", "south-whittier"] },
      { name: "Santa Clarita and Antelope Valley", blurb: "Growing business parks and aerospace.", places: ["santa-clarita", "lancaster", "palmdale", "valencia", "newhall", "canyon-country", "stevenson-ranch", "castaic", "val-verde", "acton", "quartz-hill", "littlerock", "lake-los-angeles"] },
    ],
    industries: ["professional-services", "healthcare", "tech-companies", "restaurants", "retail", "real-estate"],
    cta: { src: "/images/ucaas-video-meeting-on-laptop-wide.jpg", alt: "A colleague joining a video meeting on a laptop" },
  },
];
const baseCities: City[] = [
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
      { icon: "queue", title: "Weekend rushes", pain: "Summer weekends near the harbor and downtown bring a wave of calls, and the phone rings out while staff are busy with the customers in front of them.", fix: "A phone menu and ring groups (Pro and up) spread calls across your team, so fewer callers end up in voicemail." },
      { icon: "people", title: "Callers bounced around", pain: "Patients and clients call the main line, get transferred twice and still don't reach the person they need.", fix: "Direct extensions on every plan and a phone menu send each caller to scheduling, billing or a specific person the first time." },
      { icon: "mobile", title: "Missed calls when you step out", pain: "You split the day between the shop and the office, and the business line only rings on a desk phone nobody is sitting at.", fix: "The mobile app rings the business line on your cell and shows your business number when you call back." },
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
      { icon: "mobile", title: "Customers can't reach the field", pain: "Growers, distributors and service crews spend the day in fields and on the road, so calls to the office go unanswered.", fix: "The mobile app puts the business line on each crew lead's phone, so calls reach them wherever the work is." },
      { icon: "paging", title: "Calls lost on the warehouse floor", pain: "A phone rings in the office while the person it's for is out on the loading dock and never hears it.", fix: "Cordless phones and overhead paging (add-on) let warehouse and yard staff hear calls and pick them up." },
      { icon: "menu", title: "Callers who prefer Spanish", pain: "Spanish-speaking callers hang up when the greeting is English only.", fix: "Record your phone menu in English and Spanish, so callers can choose the language that suits them." },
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
      { icon: "menu", title: "Every call lands on the front desk", pain: "Calls for sales, service and shipping all hit the front desk, and the line backs up while they transfer each one.", fix: "An auto attendant sends callers straight to the right department, so the front desk isn't the bottleneck." },
      { icon: "cable", title: "A new suite and three vendors", pain: "The lease starts Monday, but the phones, computers and Wi-Fi still need cabling, and every vendor is waiting on another.", fix: "We run the network cabling and set up the phones together before move-in day, with one team to call." },
      { icon: "paging", title: "A shop floor nobody can reach", pain: "The office has desk phones, the shop floor has nothing, and calls for the shop go unanswered.", fix: "Desk phones up front, cordless phones and paging (add-on) on the floor, all on one system." },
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
      { icon: "record", title: "Losing track of client calls", pain: "Client-facing teams lose track of what was said on the phone and who is still waiting for a callback.", fix: "Call recording (Pro and up) and call queues (Premium and up) help your team keep track of conversations and who's waiting." },
      { icon: "people", title: "Patients passed from desk to desk", pain: "Patients calling about scheduling, billing or referrals get transferred around before they reach the right desk.", fix: "A phone menu routes each type of call to its own desk or group, so patients reach the right person sooner." },
      { icon: "shield", title: "Phones and network from different vendors", pain: "When something breaks, the phone company blames the network and the IT vendor blames the phones.", fix: "Network security and managed IT come from the same team that runs your phones, so there's one call to make." },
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
      { icon: "mobile", title: "Office calls that miss the crew", pain: "Contractors are on job sites all day, and calls to the office line sit in voicemail until someone gets back.", fix: "The mobile app and simultaneous ring (Pro and up) ring the desk and the crew's cell at the same time." },
      { icon: "camera", title: "Shops and yards nobody is watching", pain: "Equipment yards and shops sit empty after hours, and you only find out about a problem the next morning.", fix: "Security cameras for storefronts, shops and yards, with viewing from your phone." },
      { icon: "menu", title: "Evening calls with nowhere to go", pain: "Calls after closing ring an empty office, and the urgent ones wait until morning.", fix: "Business hours routing sends after-hours calls to voicemail or an on-call phone automatically." },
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
      { icon: "queue", title: "Busy-season call overload", pain: "In peak season, hotels and restaurants get more calls than the front desk can answer, and guests hit voicemail.", fix: "Call queues (Premium and up) hold callers in line with a message instead of sending them to voicemail." },
      { icon: "text", title: "Guests who'd rather text", pain: "Guests want to confirm a reservation or ask a quick question without waiting on hold.", fix: "Text guests from your business number with the Shared SMS Inbox (add-on), and the whole team sees the conversation." },
      { icon: "camera", title: "Blind spots at the entrance", pain: "Lobbies, entrances and storerooms are busy, and nobody can keep an eye on all of them.", fix: "Security cameras placed for lobbies, entrances and storerooms, viewable from your phone." },
    ],
    image: { src: "/images/hotel-front-desk-guest-wide.jpg", alt: "Guest checking in at a hotel front desk, typical of Santa Barbara hospitality" },
    districts: ["State Street and downtown", "The Funk Zone", "Upper State Street offices", "Santa Barbara Harbor and waterfront"],
    profile:
      "Santa Barbara’s busy seasons bring call spikes for hotels, restaurants and shops. Queues, texting and after-hours routing help guests and clients reach someone, even when the front desk is busy.",
    layout: 1,
    cta: { src: "/images/about-team-smiling-in-office-meeting.jpg", alt: "A team smiling together in an office meeting" },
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
      { icon: "globe", title: "Sites that can't reach each other", pain: "Packing houses, offices and field sites each have their own phones, and passing a caller along means giving out another number.", fix: "One phone system for every site, and staff transfer calls between locations on every plan." },
      { icon: "plug", title: "Copper lines on borrowed time", pain: "Alarms, fax machines and elevator phones in older buildings still run on copper lines that carriers are retiring.", fix: "We plan the move for alarms, fax and elevator phones before those copper lines are retired." },
      { icon: "menu", title: "An English-only greeting", pain: "Many callers prefer Spanish, and an English-only greeting loses them before they reach anyone.", fix: "Record your phone menu in English and Spanish, so callers can choose the language that suits them." },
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
      { icon: "scale", title: "Phones that can't keep up with hiring", pain: "The team grows fast, and every new hire means a new desk phone, a new line and a wait.", fix: "Add or remove users and numbers as the team changes, with no new hardware needed for remote staff." },
      { icon: "teams", title: "Calls that live outside your tools", pain: "Your team works in Microsoft Teams and the CRM, but calls happen somewhere else and never get logged.", fix: "Microsoft Teams (Enterprise) and CRM integrations (Premium and up) bring calls into the apps your team already uses." },
      { icon: "shield", title: "A network built one fix at a time", pain: "Wi-Fi, cabling and security were added piece by piece, and nobody owns the whole picture.", fix: "Secure networks, Wi-Fi and cabling for labs and offices, from the same team that runs your phones." },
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
      { icon: "globe", title: "Offices that work like separate companies", pain: "Downtown, the Westside and the Valley each run their own phones, and sending a caller across town means a brand-new call.", fix: "One phone system for every office, with extensions and transfers between locations on every plan." },
      { icon: "menu", title: "A number that looks out of town", pain: "Customers in the Valley see a 213 number and wonder whether you're really local to them.", fix: "Local numbers in 213, 323, 310, 424, 818 and 747, so each location shows a number customers recognize." },
      { icon: "mobile", title: "A hybrid team on an office-only line", pain: "Half the team works from home and half is on the road, but the main number only rings in the office.", fix: "The mobile app and web phone (Pro and up) let staff answer the business line from the office, home or the road." },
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
      { icon: "mobile", title: "Calls missed at showings", pain: "Agents spend the day at showings and on PCH, and calls to the office go unanswered.", fix: "The mobile app rings the business number on each agent's phone, wherever they are." },
      { icon: "plug", title: "Outages that cut you off", pain: "A power or internet outage can leave the office phones silent right when clients are calling.", fix: "Calls can forward to a cell phone on every plan if the office loses power or internet." },
      { icon: "text", title: "Clients waiting on a reply", pain: "Clients want showing times and confirmations by text, not a voicemail.", fix: "Text clients from your business number with the Shared SMS Inbox (add-on)." },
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
export const cities: City[] = [...baseCities, ...moreCities];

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
  "acton": "Acton",
  "altadena": "Altadena",
  "atwater-village": "Atwater Village",
  "brentwood": "Brentwood",
  "canyon-country": "Canyon Country",
  "casitas-springs": "Casitas Springs",
  "casmalia": "Casmalia",
  "castaic": "Castaic",
  "century-city": "Century City",
  "charter-oak": "Charter Oak",
  "eagle-rock": "Eagle Rock",
  "east-los-angeles": "East Los Angeles",
  "east-san-gabriel": "East San Gabriel",
  "fairfax": "Fairfax",
  "granada-hills": "Granada Hills",
  "hacienda-heights": "Hacienda Heights",
  "harbor-city": "Harbor City",
  "harbor-gateway": "Harbor Gateway",
  "highland-park": "Highland Park",
  "hollywood": "Hollywood",
  "la-crescenta-montrose": "La Crescenta-Montrose",
  "ladera-heights": "Ladera Heights",
  "lake-cachuma": "Lake Cachuma",
  "lake-los-angeles": "Lake Los Angeles",
  "lennox": "Lennox",
  "littlerock": "Littlerock",
  "mar-vista": "Mar Vista",
  "marina-del-rey": "Marina del Rey",
  "newhall": "Newhall",
  "north-hollywood": "North Hollywood",
  "pacific-palisades": "Pacific Palisades",
  "pacoima": "Pacoima",
  "playa-del-rey": "Playa del Rey",
  "quartz-hill": "Quartz Hill",
  "rancho-dominguez": "Rancho Dominguez",
  "rowland-heights": "Rowland Heights",
  "san-pedro": "San Pedro",
  "south-whittier": "South Whittier",
  "stevenson-ranch": "Stevenson Ranch",
  "studio-city": "Studio City",
  "sun-valley": "Sun Valley",
  "sylmar": "Sylmar",
  "toluca-lake": "Toluca Lake",
  "topanga": "Topanga",
  "tujunga": "Tujunga",
  "two-harbors": "Two Harbors",
  "val-verde": "Val Verde",
  "valencia": "Valencia",
  "valinda": "Valinda",
  "venice": "Venice",
  "ventucopa": "Ventucopa",
  "walnut-park": "Walnut Park",
  "west-hills": "West Hills",
  "west-puente-valley": "West Puente Valley",
  "westchester": "Westchester",
  "westwood": "Westwood",
  "willowbrook": "Willowbrook",
  "wilmington": "Wilmington",
  "woodland-hills": "Woodland Hills",
};


export const getCounty = (slug: string) => counties.find((c) => c.slug === slug);
export const getCity = (slug: string) => cities.find((c) => c.slug === slug);
export const citiesIn = (county: CountySlug) => cities.filter((c) => c.county === county);
/** Nearby places that have their own page (the only ones shown as cards). */
export const nearbyPages = (city: City) => city.nearby.filter((slug) => cities.some((c) => c.slug === slug));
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
