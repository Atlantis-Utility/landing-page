import { planPhrase } from "./plan-availability";

// The Industries overview. Features named here are in src/content/plans.ts, though
// some depend on the plan: plan names come from plan-availability.ts. Each row shows the photo its industry page opens with
// (`photo` in src/content/industry-pages); this placeholder covers a page without one.
export const industryPlaceholderImage = {
  src: "/images/placeholder-photo.svg",
  alt: "Photo needed for this industry",
};

export const industryAnchor = (href: string) => `industry-${href.split("/").pop()}`;

export const industries: { name: string; href: string; body: string}[] = [
  {
    name: "Healthcare",
    href: "/industries/healthcare",
    body: "Patients call about appointments, billing and refills while your front desk is checking people in. Send each call to the right person, and choose what callers hear when the office is closed.",
  },
  {
    name: "Professional Services",
    href: "/industries/professional-services",
    body: `Clients expect to reach the person handling their work. Give each person a direct number, and let them answer it from a desk phone, cell phone or, ${planPhrase("Desktop app")}, a computer.`,
  },
  {
    name: "Real Estate",
    href: "/industries/real-estate",
    body: `Agents spend much of the day away from the office, and a missed call can be a missed client. Take calls from the mobile app with your business number on them, and send texts ${planPhrase("Business texting (SMS/MMS)")}.`,
  },
  {
    name: "Construction",
    href: "/industries/construction",
    body: `Your crews, suppliers and clients all need answers while your team is spread across job sites. The mobile app, and ring groups ${planPhrase("Ring groups and hunt groups")}, help more calls reach someone who can pick up.`,
  },
  {
    name: "Manufacturing & Warehousing",
    href: "/industries/manufacturing-warehousing",
    body: `Staff on the floor can’t always get to a desk. Use cordless phones, and paging ${planPhrase("Phone paging")}, to reach people across the building, and route calls to sales, shipping or the front office.`,
  },
  {
    name: "Hospitality",
    href: "/industries/hospitality",
    body: `Guests call about bookings, directions and requests at all hours. Send those calls to the right desk, and use intercom and paging ${planPhrase("Intercom")} to keep your staff in touch.`,
  },
  {
    name: "Retail",
    href: "/industries/retail",
    body: "Many callers only want your hours or location. An auto attendant can answer those questions, so your staff can stay with the customers in the store.",
  },
  {
    name: "Government",
    href: "/industries/government",
    body: "Residents often don’t know which office they need. Menu options and extensions help them reach the right department, and clear messages tell them your hours.",
  },
  {
    name: "Education",
    href: "/industries/education",
    body: `Families and staff need the front office, attendance or a specific teacher. Route calls with extensions and menus, and use paging ${planPhrase("Phone paging")} to make announcements.`,
  },
  {
    name: "Call Centers",
    href: "/industries/call-centers",
    body: `When call volume is your business, nobody should have to guess who’s next. Call queues ${planPhrase("Call queues")} hold callers in line and send them to the next free agent, and call recording is available ${planPhrase("Call recording")}.`,
  },
  {
    name: "Restaurants",
    href: "/industries/restaurants",
    body: "The phone often rings when your staff are busiest. An auto attendant can share your hours and location, and ring the host stand when a caller needs a person.",
  },
  {
    name: "Nonprofit",
    href: "/industries/non-profit",
    body: "Your budget should go toward your mission, and your staff and volunteers aren’t always in one place. Start with the features you need and use the mobile app to stay reachable.",
  },
  {
    name: "Ad Agencies",
    href: "/industries/ad-agencies",
    body: `Clients want to reach their account team quickly, and your team isn’t always at a desk. Use direct numbers for calls, and ring groups and videoconferencing ${planPhrase("Videoconferencing")}.`,
  },
  {
    name: "Franchises",
    href: "/industries/franchises",
    body: `Each location needs its own phones, and customers should get the same experience at all of them. Connect your locations on one system, so staff can dial extensions and transfer calls between them. Multi-site management is available ${planPhrase("Multi-site management")}.`,
  },
  {
    name: "Auto Shops",
    href: "/industries/auto-shops",
    body: `Customers call about appointments, repair status and parts while your team is in the bay. A simple menu separates those calls, and business texting ${planPhrase("Business texting (SMS/MMS)")} lets you send updates.`,
  },
  {
    name: "Tech Companies",
    href: "/industries/tech-companies",
    body: `Your team may work from the office, from home or both. Run your phones from the cloud with the mobile app, add the web phone ${planPhrase("Web phone")}, and add users as you hire.`,
  },
  {
    name: "Startups",
    href: "/industries/startups",
    body: "You need to look established without buying equipment you might outgrow. Start with a business number and the mobile app, and add features as your team grows.",
  },
  {
    name: "Financial Services",
    href: "/industries/financial-services",
    body: "Clients want a direct line to someone who knows their account. Give advisors their own numbers, route calls to the right team, and answer from inside or outside the office.",
  },
  {
    name: "Churches",
    href: "/industries/churches",
    body: "A small office staff handles questions about services, events and pastoral care. Your auto attendant greeting can share service times, and route calls to the right person during the week.",
  },
];
