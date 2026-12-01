import { plans } from "@/content/plans";
import { pageTrail } from "./pages";
import { site } from "./site";

// schema.org nodes shared across pages. Each page passes them to PageShell.

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;

export const webPageSchema = (type: string, path: string, name: string, description: string) => ({
  "@type": type,
  "@id": `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name,
  description,
  isPartOf: { "@id": `${site.url}/#website` },
  about: { "@id": `${site.url}/#organization` },
});

// BreadcrumbList from the sitemap's parent links. `leaf` adds a last step for
// pages outside src/lib/pages.ts, such as a blog post under /blog.
export function breadcrumbSchema(path: string, leaf?: { name: string; path: string }) {
  const steps = pageTrail(path).map((p) => ({ name: p.title, path: p.path }));
  if (leaf) steps.push(leaf);
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(leaf?.path ?? path)}#breadcrumb`,
    itemListElement: steps.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      item: absoluteUrl(s.path),
    })),
  };
}

// The phone plans as an offer catalog, so search and AI answers can quote
// prices straight from src/content/plans.ts. Custom-priced plans carry no price.
export function planCatalogSchema(path: string) {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#plans`,
    name: "Business phone plans",
    serviceType: "Business phone service",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "United States" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Atlantis business phone plans",
      itemListElement: plans.map((p) => {
        const price = p.price.startsWith("$") ? p.price.slice(1) : null;
        return {
          "@type": "Offer",
          name: `${p.name} plan`,
          description: p.description,
          url: absoluteUrl(path),
          ...(price
            ? {
                price,
                priceCurrency: "USD",
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  price,
                  priceCurrency: "USD",
                  unitText: "per user per month",
                },
              }
            : {}),
        };
      }),
    },
  };
}
