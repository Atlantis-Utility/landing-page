import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/legacy-redirects";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    // Photos opt out with `unoptimized` and ship as the original files.
    // This covers the small images that still go through Next (avatars,
    // logo): WebP at 95, as AVIF smooths fine texture.
    qualities: [95],
    formats: ["image/webp"],
  },
  partialPrefetching: true,
  // Test copies of the site (any *.vercel.app address) must stay out of search
  // results; only www.atlantisutility.com should be indexed.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      // Old product URLs, kept working after the catalog moved to one page per phone.
      { source: "/products/yealink-cordless", destination: "/products/yealink-w73p", permanent: true },
      // The IT services overview page was removed; Managed IT is the closest page.
      { source: "/it-services", destination: "/it-services/managed-it-services", permanent: true },
      // The old WordPress site's pages and posts.
      ...legacyRedirects,
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
