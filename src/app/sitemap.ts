import type { MetadataRoute } from "next";
import { allPosts, postPath } from "@/content/posts";
import { productPath, products } from "@/content/products";
import { livePages } from "@/lib/pages";
import { site } from "@/lib/site";

// Every built page in the approved sitemap (src/lib/pages.ts), plus each
// phone and guide. Unbuilt (draft) pages are noindex, so they stay out.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...livePages.filter((page) => page.path !== "/photo-credits").map((page) => ({
      url: page.path === "/" ? site.url : `${site.url}${page.path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page.path === "/" ? 1 : page.parent ? 0.6 : 0.8,
    })),
    ...products.map((product) => ({
      url: `${site.url}${productPath(product)}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...allPosts.map((post) => ({
      url: `${site.url}${postPath(post)}`,
      lastModified: new Date(`${post.date}T00:00:00`),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
