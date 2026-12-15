import type { MetadataRoute } from "next";
import { SITE_URL, worksList } from "@/app/data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  const workEntries: MetadataRoute.Sitemap = worksList.map((work) => ({
    url: `${SITE_URL}/works/${work.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/works`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...workEntries,
  ];
}
