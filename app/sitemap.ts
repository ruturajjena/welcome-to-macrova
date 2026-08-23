import type { MetadataRoute } from "next";
import theme from "@/config/theme";

/** Dynamic sitemap. Add a route here when a new page ships. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = theme.brand.domain;
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${base}/privacy/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${base}/support/`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
