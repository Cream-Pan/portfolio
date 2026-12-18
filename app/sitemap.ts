import type { MetadataRoute } from "next";
import { SITE_URL, worksList } from "@/app/data/portfolioData";
import { LANGUAGES, localizePath } from "@/app/lib/i18n";

type Page = {
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: Page[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/works", changeFrequency: "monthly", priority: 0.8 },
    ...worksList.map((work) => ({
      path: `/works/${work.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];

  return pages.flatMap((page) =>
    LANGUAGES.map((lang) => ({
      url: `${SITE_URL}${localizePath(page.path, lang)}`,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: Object.fromEntries(
          LANGUAGES.map((l) => [l, `${SITE_URL}${localizePath(page.path, l)}`])
        ),
      },
    }))
  );
}
