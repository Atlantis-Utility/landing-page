import type { Faq } from "../faq";

// One industry page. Every page under /industries/[slug] is built from one of
// these, with the same sections in the same order as the Healthcare page.
// Plan availability in this copy must match src/content/plans.ts.

/** Icons the problem panels and audience list can use (Phosphor names). */
export type IndustryIcon =
  | "Signpost" | "Hourglass" | "Stethoscope" | "MoonStars" | "Tooth" | "Heartbeat"
  | "Buildings" | "Briefcase" | "HouseLine" | "HardHat" | "Factory" | "Bed"
  | "Storefront" | "Bank" | "GraduationCap" | "Headset" | "ForkKnife" | "HandHeart"
  | "Megaphone" | "Wrench" | "RocketLaunch" | "ChartLineUp" | "Church" | "DeviceMobile"
  | "UsersThree" | "ChatText" | "Truck" | "Scales" | "Calculator" | "Car"
  | "SpeakerHigh" | "VideoCamera" | "ShieldCheck" | "CalendarCheck" | "Coffee" | "Warehouse"
  | "Desktop" | "Globe" | "Key" | "Palette" | "Lightning" | "Umbrella" | "Student"
  | "Books" | "Cloud" | "Cpu" | "Lightbulb" | "Hamburger" | "Gauge" | "Tag"
  | "ShoppingCart" | "ChartBar" | "Voicemail" | "Plugs" | "Prohibit" | "Database"
  | "Hammer" | "MapPin";

/** A heading set as a light lead and a bold finish, like every heading on the site. */
export type SplitHeading = { lead: string; bold: string };

export type IndustryPage = {
  slug: string;
  /** Short name, as in menus and breadcrumbs. */
  name: string;
  /** Full <title>, about 50 to 60 characters. */
  title: string;
  /** Meta description, about 140 to 160 characters. */
  description: string;
  /** schema.org Service */
  service: { name: string; serviceType: string };
  /** One line for the menu card and the industries overview. */
  summary: string;

  hero: SplitHeading & { body: string };

  /** Beside the caller table. Falls back to the placeholder until supplied. */
  photo?: { src: string; alt: string };
  /** Wide photo behind the closing call to action. `position` is an object-position class. */
  banner?: { src: string; alt: string; position?: string };

  calls: SplitHeading & {
    eyebrow: string;
    caption: string;
    items: { caller: string; handled: string }[];
  };

  /** Exactly four problems: they fill four panels. */
  problems: SplitHeading & {
    items: { problem: string; fix: string; plan: string; icon: IndustryIcon }[];
  };

  audiences: SplitHeading & {
    items: { title: string; body: string; icon: IndustryIcon }[];
  };

  services: SplitHeading & {
    intro: string;
    items: { title: string; body: string; href: string }[];
  };

  /** An optional plain answer to the question this industry always asks. */
  note?: SplitHeading & {
    body: string;
    cta: string;
    topicsTitle: string;
    topics: string[];
  };

  plans: SplitHeading & { intro: string };

  faqTitle: SplitHeading;
  /** Every question for this industry; the FAQ page lists them all. */
  faqs: Faq[];
  /** The questions shown on the page, at most five (default: the first five). */
  pageFaqs?: string[];
};
