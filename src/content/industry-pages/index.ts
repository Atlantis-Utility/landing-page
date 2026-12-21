import { pickFaqs } from "../faq-pick";
import { adAgencies } from "./ad-agencies";
import { autoShops } from "./auto-shops";
import { callCenters } from "./call-centers";
import { churches } from "./churches";
import { construction } from "./construction";
import { education } from "./education";
import { financialServices } from "./financial-services";
import { franchises } from "./franchises";
import { government } from "./government";
import { healthcare } from "./healthcare";
import { hospitality } from "./hospitality";
import { manufacturingWarehousing } from "./manufacturing-warehousing";
import { nonProfit } from "./non-profit";
import { professionalServices } from "./professional-services";
import { realEstate } from "./real-estate";
import { restaurants } from "./restaurants";
import { retail } from "./retail";
import { startups } from "./startups";
import { techCompanies } from "./tech-companies";
import type { IndustryPage } from "./types";

export type { IndustryIcon, IndustryPage } from "./types";

// Every industry page, in menu order. Each one is served at /industries/[slug].
export const industryPages: IndustryPage[] = [
  healthcare,
  professionalServices,
  realEstate,
  construction,
  manufacturingWarehousing,
  hospitality,
  retail,
  government,
  education,
  callCenters,
  restaurants,
  nonProfit,
  adAgencies,
  franchises,
  autoShops,
  techCompanies,
  startups,
  financialServices,
  churches,
];

const bySlug = new Map(industryPages.map((p) => [p.slug, p]));

export const getIndustryPage = (slug: string) => bySlug.get(slug);

export const industryPath = (page: IndustryPage) => `/industries/${page.slug}`;

/** The questions shown on the page: at most five. */
export const industryPageFaqs = (page: IndustryPage) =>
  page.pageFaqs ? pickFaqs(page.faqs, page.pageFaqs) : page.faqs.slice(0, 5);

/** Used until an industry has its own photo. */
export const industryPhotoFallback = { src: "/images/placeholder-photo.svg", alt: "" };
