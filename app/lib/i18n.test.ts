import { describe, expect, it } from "vitest";
import {
  buildAlternates,
  languageFromPathname,
  localizePath,
  stripLanguagePrefix,
  switchLanguagePath,
} from "./i18n";

describe("localizePath", () => {
  it("日本語はパスをそのまま返す", () => {
    expect(localizePath("/", "ja")).toBe("/");
    expect(localizePath("/works/sichi2025", "ja")).toBe("/works/sichi2025");
    expect(localizePath("/#about", "ja")).toBe("/#about");
  });

  it("英語は /en を付ける", () => {
    expect(localizePath("/", "en")).toBe("/en");
    expect(localizePath("/works", "en")).toBe("/en/works");
    expect(localizePath("/works/sichi2025", "en")).toBe("/en/works/sichi2025");
  });

  it("英語のトップのアンカーは /en#... にする（/en/#... にしない）", () => {
    expect(localizePath("/#about", "en")).toBe("/en#about");
  });
});

describe("languageFromPathname", () => {
  it("/en と /en/ 以下は英語", () => {
    expect(languageFromPathname("/en")).toBe("en");
    expect(languageFromPathname("/en/works")).toBe("en");
  });

  it("それ以外は日本語", () => {
    expect(languageFromPathname("/")).toBe("ja");
    expect(languageFromPathname("/works")).toBe("ja");
  });

  it("/en で始まるだけの別のパスは日本語として扱う", () => {
    expect(languageFromPathname("/english")).toBe("ja");
    expect(languageFromPathname("/enigma/works")).toBe("ja");
  });
});

describe("stripLanguagePrefix", () => {
  it("/en を外す", () => {
    expect(stripLanguagePrefix("/en")).toBe("/");
    expect(stripLanguagePrefix("/en/works/rubiks-cube")).toBe("/works/rubiks-cube");
  });

  it("日本語のパスや /en で始まるだけのパスは変えない", () => {
    expect(stripLanguagePrefix("/works")).toBe("/works");
    expect(stripLanguagePrefix("/english")).toBe("/english");
  });
});

describe("switchLanguagePath", () => {
  it("同じページの別言語の URL を返す", () => {
    expect(switchLanguagePath("/", "en")).toBe("/en");
    expect(switchLanguagePath("/en", "ja")).toBe("/");
    expect(switchLanguagePath("/works/maze-game", "en")).toBe("/en/works/maze-game");
    expect(switchLanguagePath("/en/works/maze-game", "ja")).toBe("/works/maze-game");
  });

  it("すでにその言語なら同じ URL を返す", () => {
    expect(switchLanguagePath("/en/works", "en")).toBe("/en/works");
    expect(switchLanguagePath("/works", "ja")).toBe("/works");
  });
});

describe("buildAlternates", () => {
  it("canonical は今の言語、hreflang は両方の言語と x-default（日本語）", () => {
    expect(buildAlternates("/works", "en")).toEqual({
      canonical: "/en/works",
      languages: { ja: "/works", en: "/en/works", "x-default": "/works" },
    });
    expect(buildAlternates("/", "ja").canonical).toBe("/");
  });
});
