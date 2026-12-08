import type { PagePath } from "@/lib/pages";
import type { Faq } from "../faq";

// One IT service page. Managed IT, Network Security and Network Cabling are all
// built from one of these, with the same sections in the same order.
//
// Keep claims to what Atlantis has approved elsewhere on the site: one team for
// phones and the network, run for you or alongside an existing IT provider.
// No certifications, response times or round-the-clock promises.

/** A heading set as a light lead and a bold finish, like every heading on the site. */
type SplitHeading = { lead: string; bold: string };

export type ItServicePage = {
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

  /** Beside the overview; also the menu card photo. */
  photo: { src: string; alt: string };
  /** Wide photo behind the closing call to action. `position` is an object-position class. */
  banner: { src: string; position?: string };

  /** What the service is, and the work it covers. */
  overview: SplitHeading & { eyebrow: string; body: string[]; items: string[] };

  /** Four problems, what each one causes, and what we do about it. */
  fixes: SplitHeading & { eyebrow: string; items: { topic: string; before: string; after: string }[] };

  /** The "one team" band: a short case and two ways it plays out. */
  team: SplitHeading & { body: string; panels: [Panel, Panel] };

  /** The section only this page has, chosen for what its visitors need. */
  feature: Feature;
  /** Which side the overview photo sits on, so the three pages don't mirror each other. */
  photoSide?: "left" | "right";

  faqTitle: SplitHeading;
  /** At most five. */
  faqs: Faq[];
  /** Label for the button beside the questions. */
  faqCta: string;
};

type Panel = { title: string; body: string };

type FeatureHeading = SplitHeading & { eyebrow: string; body: string };

/**
 * - steps: a real sequence, so it's numbered (Managed IT: how it starts).
 * - checklist: visitors tick what's in place on their own network (Network Security).
 * - places: where cable runs in an office and what it connects (Network Cabling).
 */
export type Feature =
  | (FeatureHeading & { kind: "steps"; items: { title: string; body: string }[] })
  | (FeatureHeading & { kind: "checklist"; items: string[]; allDone: string; someLeft: string })
  | (FeatureHeading & { kind: "places"; items: { icon: "desk" | "wifi" | "camera" | "closet"; place: string; body: string }[] });
