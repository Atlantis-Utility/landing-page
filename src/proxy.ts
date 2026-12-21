import { type NextRequest, NextResponse } from "next/server";
import { getIndustryPage } from "@/content/industry-pages";
import { getCity, getCounty } from "@/content/locations";
import { getProduct } from "@/content/products";

// Product, industry and location pages stream, so a missing slug can't set a
// 404 status from the page itself. Unknown slugs are sent to a path with no
// route, which Next answers with the not-found page and a real 404.
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const known =
    section === "products"
      ? !!getProduct(slug)
      : section === "industries"
        ? !!getIndustryPage(slug)
        : !!(getCity(slug) || getCounty(slug));
  if (slug && known) return NextResponse.next();
  return NextResponse.rewrite(new URL(`/${section}/missing/not-found`, request.url));
}

export const config = { matcher: ["/products/:slug", "/industries/:slug", "/locations/:slug"] };
