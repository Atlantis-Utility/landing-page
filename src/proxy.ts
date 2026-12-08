import { type NextRequest, NextResponse } from "next/server";
import { getIndustryPage } from "@/content/industry-pages";
import { getProduct } from "@/content/products";

// Product and industry pages stream, so a missing slug can't set a 404 status
// from the page itself. Unknown slugs are sent to a path with no route, which
// Next answers with the not-found page and a real 404.
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const exists = section === "products" ? getProduct(slug) : getIndustryPage(slug);
  if (slug && exists) return NextResponse.next();
  return NextResponse.rewrite(new URL(`/${section}/missing/not-found`, request.url));
}

export const config = { matcher: ["/products/:slug", "/industries/:slug"] };
