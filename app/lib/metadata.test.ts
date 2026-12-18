import { describe, expect, it } from "vitest";
import { worksList } from "@/app/data/portfolioData";
import {
  OG_IMAGE,
  buildSiteMetadata,
  buildWorkMetadata,
  buildWorksMetadata,
} from "./metadata";

const workWithImage = worksList.find((w) => w.imagePath)!;
const workWithoutImage = worksList.find((w) => !w.imagePath)!;

describe("buildSiteMetadata", () => {
  it("言語ごとにタイトル・説明・OGP の locale を切り替える", () => {
    const ja = buildSiteMetadata("ja");
    const en = buildSiteMetadata("en");

    expect(ja.description).toContain("石井貴翔");
    expect(en.description).toContain("Takato Ishii");
    expect(ja.openGraph).toMatchObject({ locale: "ja_JP", alternateLocale: "en_US", url: "/" });
    expect(en.openGraph).toMatchObject({ locale: "en_US", alternateLocale: "ja_JP", url: "/en" });
  });

  it("hreflang で日本語と英語のトップを結ぶ", () => {
    expect(buildSiteMetadata("en").alternates).toEqual({
      canonical: "/en",
      languages: { ja: "/", en: "/en", "x-default": "/" },
    });
  });
});

describe("buildWorksMetadata", () => {
  it("作品一覧に固有のタイトルと canonical を付ける", () => {
    const en = buildWorksMetadata("en");
    expect(en.title).toBe("Works");
    expect(en.alternates?.canonical).toBe("/en/works");
  });
});

describe("buildWorkMetadata", () => {
  it("画像がある作品はその画像を OGP 画像にする", () => {
    const meta = buildWorkMetadata(workWithImage.slug, "ja");
    expect(meta.openGraph?.images).toEqual([
      { url: workWithImage.imagePath, alt: workWithImage.title.ja },
    ]);
  });

  it("画像がない作品（動画だけの作品）はサイト共通の OGP 画像にする", () => {
    const meta = buildWorkMetadata(workWithoutImage.slug, "en");
    expect(meta.openGraph?.images).toEqual([
      { ...OG_IMAGE, alt: workWithoutImage.title.en },
    ]);
    expect(meta.alternates?.canonical).toBe(`/en/works/${workWithoutImage.slug}`);
  });

  it("存在しない slug なら空の metadata を返す", () => {
    expect(buildWorkMetadata("no-such-work", "ja")).toEqual({});
  });
});
