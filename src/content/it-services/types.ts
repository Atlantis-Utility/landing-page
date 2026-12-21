import type { PagePath } from "@/lib/pages";
import type { Faq } from "../faq";

// What every IT service page shares: metadata, the hero, the menu card and the
// questions. Each page then adds its own sections in its own content file, so
// the three pages can be laid out differently.
//
// Keep claims to what Atlantis has approved elsewhere on the site: one team for
// phones and the network, run for you or alongside an existing IT provider.
// No certifications, response times or round-the-clock promises.

/** A heading set as a light lead and a bold finish, like every heading on the site. */
export type SplitHeading = { lead: string; bold: string };

export type ItServiceBase = {
  path: PagePath;
  /** Full <title>, about 50 to 60 characters. */
  title: string;
  /** Meta description, about 140 to 160 characters. */
  description: string;
  /** schema.org Service */
  service: { name: string; serviceType: string };
  /** One line for the menu card. */
  summary: string;
  hero: SplitHeading & { body: string };
  /** Used on the page and as the menu card photo. */
  photo: { src: string; alt: string };
  /** Wide photo behind the closing call to action. `position` is an object-position class. */
  banner: { src: string; alt: string; position?: string };
  faqTitle: SplitHeading;
  /** At most five. */
  faqs: Faq[];
  /** Label for the button beside the questions. */
  faqCta: string;
};

/** A titled block with a short body. */
export type Item = { title: string; body: string };
