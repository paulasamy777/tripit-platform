import type { MetadataRoute } from "next";
import { absoluteUrl } from "~/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: new Date(), // evaluated at build time (static export)
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
