// 日本語は接頭辞なし（/ 、/works ...）、英語は /en を付ける（/en 、/en/works ...）。
// URL と言語の対応はこのファイルにだけ書く。

export const LANGUAGES = ["ja", "en"] as const;
export type Language = (typeof LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = "ja";

const EN_PREFIX = "/en";

/** サイト内パス（"/"、"/works/foo"、"/#about" など）を指定言語の URL にする */
export function localizePath(path: string, lang: Language): string {
  if (lang === DEFAULT_LANGUAGE) return path;
  if (path === "/") return EN_PREFIX;
  // "/#about" → "/en#about"
  if (path.startsWith("/#")) return `${EN_PREFIX}${path.slice(1)}`;
  return `${EN_PREFIX}${path}`;
}

/** URL のパス名から言語を判定する */
export function languageFromPathname(pathname: string): Language {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`)
    ? "en"
    : "ja";
}

/** URL のパス名から言語の接頭辞を外す（"/en/works" → "/works"） */
export function stripLanguagePrefix(pathname: string): string {
  if (pathname === EN_PREFIX) return "/";
  if (pathname.startsWith(`${EN_PREFIX}/`)) {
    return pathname.slice(EN_PREFIX.length);
  }
  return pathname;
}

/** 今のページと同じ内容の、別の言語のページの URL */
export function switchLanguagePath(pathname: string, to: Language): string {
  return localizePath(stripLanguagePrefix(pathname), to);
}

/** metadata の alternates（canonical と hreflang）を作る */
export function buildAlternates(path: string, lang: Language) {
  return {
    canonical: localizePath(path, lang),
    languages: {
      ja: localizePath(path, "ja"),
      en: localizePath(path, "en"),
      "x-default": localizePath(path, DEFAULT_LANGUAGE),
    },
  };
}
