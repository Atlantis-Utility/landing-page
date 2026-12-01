import type { MetadataRoute } from "next";
import { business, site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: business.legalName,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#fffbf9", // --color-canvas
    theme_color: "#fffbf9",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
