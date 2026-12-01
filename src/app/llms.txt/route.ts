import { plans } from "@/content/plans";
import { allPosts, postPath } from "@/content/posts";
import { productName, productPath, products } from "@/content/products";
import { livePages } from "@/lib/pages";
import { business, menuPreviews, site } from "@/lib/site";
import type { PagePath } from "@/lib/pages";

// llms.txt (llmstxt.org): a plain summary of the site for AI assistants and
// answer engines, built from the same data as the pages so it stays in step.

const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

export function GET() {
  const pageLines = livePages
    .filter((p) => p.path !== "/")
    .map((p) => {
      const note = menuPreviews[p.path as PagePath]?.description;
      return `- [${p.title}](${url(p.path)})${note ? `: ${note}` : ""}`;
    });

  const planLines = plans.map(
    (p) => `- ${p.name}: ${p.price === "Custom" ? "custom pricing" : `${p.price} ${p.unit}`}. ${p.description}`,
  );

  const body = `# ${business.legalName}

> ${site.description}

Atlantis configures business phone systems to each customer's specifications, ships them ready to plug in, and supports them after setup. Services include cloud (hosted) PBX, business VoIP, UCaaS, SIP trunking, copper (POTS) line replacement, number porting, business texting and AI voice agents.

## Contact

- Phone: ${business.phone.display}
- Email: ${business.email}
- Address: ${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}
- Hours: ${business.hoursSummary} (Pacific Time)
- Contact page: ${url("/contact-us")}

## Plans

Prices are per user, per month. Taxes and fees not included. Compare every feature: ${url("/pricing")}

${planLines.join("\n")}

## Pages

${pageLines.join("\n")}

## Phones and adapters

${products.map((p) => `- [${productName(p)} ${p.kind}](${url(productPath(p))}): ${p.tagline}`).join("\n")}

## Guides

${allPosts.map((p) => `- [${p.title}](${url(postPath(p))}): ${p.summary}`).join("\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
