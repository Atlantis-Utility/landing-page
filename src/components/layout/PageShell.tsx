import type { ReactNode } from "react";
import { MotionDirector } from "@/components/animation/MotionDirector";
import { SmoothScroll } from "@/components/animation/SmoothScroll";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

// Header, main, footer and the page's structured data, plus the motion
// leaves. Those come last in the tree so their effects run once every
// section above has hydrated.
export function PageShell({
  children,
  schema,
  solidHeader = false,
}: {
  children: ReactNode;
  schema?: Record<string, unknown>[];
  /** Show the header's dark bar from the top, for pages that open on a light section. */
  solidHeader?: boolean;
}) {
  // Breadcrumbs for every page that names its WebPage node, unless the page
  // already supplies its own.
  const webPage = schema?.find((n) => String(n["@id"] ?? "").endsWith("#webpage"));
  const hasCrumbs = schema?.some((n) => n["@type"] === "BreadcrumbList");
  const graph =
    schema && webPage && !hasCrumbs
      ? [...schema, breadcrumbSchema(String(webPage.url).slice(site.url.length) || "/")]
      : schema;

  return (
    <>
      <SiteHeader solid={solidHeader} />
      <main id="main">{children}</main>
      <SiteFooter />
      {graph && <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />}
      <SmoothScroll />
      <MotionDirector />
    </>
  );
}
