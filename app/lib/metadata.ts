import type { Metadata } from "next";
import {
  SITE_URL,
  getWorkBySlug,
  siteMetadata,
} from "@/app/data/portfolioData";
import { buildAlternates, localizePath, type Language } from "./i18n";

export const OG_IMAGE = {
  url: "/og-image",
  width: 1200,
  height: 630,
};

function otherLocale(lang: Language) {
  return siteMetadata.ogLocale[lang === "ja" ? "en" : "ja"];
}

/** 各言語のルートレイアウトに置く、サイト全体の metadata */
export function buildSiteMetadata(lang: Language): Metadata {
  const title = siteMetadata.title[lang];
  const description = siteMetadata.shortDescription[lang];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: siteMetadata.titleTemplate[lang],
    },
    description: siteMetadata.description[lang],
    keywords: [
      "石井貴翔",
      "石井 貴翔",
      "Takato Ishii",
      "青山学院大学",
      "x-lab",
      "HCI",
      "XR",
      "Unity",
      "Android",
      lang === "ja" ? "ポートフォリオ" : "Portfolio",
    ],
    authors: [{ name: lang === "ja" ? "石井貴翔" : "Takato Ishii", url: SITE_URL }],
    creator: "石井貴翔",
    alternates: buildAlternates("/", lang),
    robots: {
      index: true,
      follow: true,
    },
    verification: {
      google: "1lER07Lu4N5LUlvf8SMolHoYSDaP3_YhF1fFMvt-BFc",
    },
    openGraph: {
      title,
      description,
      url: localizePath("/", lang),
      siteName: siteMetadata.siteName[lang],
      locale: siteMetadata.ogLocale[lang],
      alternateLocale: otherLocale(lang),
      type: "website",
      images: [{ ...OG_IMAGE, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** 作品一覧ページ */
export function buildWorksMetadata(lang: Language): Metadata {
  const title = siteMetadata.worksTitle[lang];
  const description = siteMetadata.worksDescription[lang];
  const fullTitle = siteMetadata.titleTemplate[lang].replace("%s", title);

  return {
    title,
    description,
    alternates: buildAlternates("/works", lang),
    openGraph: {
      title: fullTitle,
      description,
      url: localizePath("/works", lang),
      siteName: siteMetadata.siteName[lang],
      locale: siteMetadata.ogLocale[lang],
      alternateLocale: otherLocale(lang),
      type: "website",
      images: [{ ...OG_IMAGE, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** 作品詳細ページ。作品に画像があればそれを OGP 画像にする */
export function buildWorkMetadata(slug: string, lang: Language): Metadata {
  const work = getWorkBySlug(slug);
  if (!work) return {};

  const title = work.title[lang];
  const description = work.summary[lang];
  const fullTitle = siteMetadata.titleTemplate[lang].replace("%s", title);
  const path = `/works/${slug}`;
  const image = work.imagePath
    ? { url: work.imagePath, alt: title }
    : { ...OG_IMAGE, alt: title };

  return {
    title,
    description,
    alternates: buildAlternates(path, lang),
    openGraph: {
      title: fullTitle,
      description,
      url: localizePath(path, lang),
      siteName: siteMetadata.siteName[lang],
      locale: siteMetadata.ogLocale[lang],
      alternateLocale: otherLocale(lang),
      type: "article",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}
