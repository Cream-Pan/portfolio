"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePortfolio } from "@/app/context/PortfolioContext";
import { navItems } from "@/app/data/portfolioData";
import {
  localizePath,
  switchLanguagePath,
  type Language,
} from "@/app/lib/i18n";

const MOBILE_MENU_ID = "mobile-navigation";

export function Navbar({ lang }: { lang: Language }) {
  const { theme, toggleTheme, mounted } = usePortfolio();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const otherLang: Language = lang === "ja" ? "en" : "ja";
  const switchHref = switchLanguagePath(pathname ?? "/", otherLang);

  // モバイルメニューは Esc キーとヘッダーの外のクリックでも閉じる
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-200"
      style={{
        backgroundColor: "var(--header-bg)",
        borderColor: "var(--header-border)",
      }}
    >
      <nav className="w-full max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link
          href={localizePath("/", lang)}
          className="font-bold text-lg text-emerald-primary hover:opacity-80 transition-opacity shrink-0"
        >
          TI.
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-4 lg:gap-5 text-xs lg:text-sm font-medium text-slate-700 dark:text-slate-200">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={localizePath(item.href, lang)}
              className="hover:text-emerald-primary dark:hover:text-white transition-colors whitespace-nowrap"
            >
              {item.label[lang]}
            </Link>
          ))}
        </div>

        {/* Right Controls: JP/EN Toggle, Theme Toggle, Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {/* JP / EN Language Toggle */}
          <Link
            href={switchHref}
            hrefLang={otherLang}
            aria-label={
              lang === "ja" ? "Switch language to English" : "日本語に切り替え"
            }
            className="inline-flex items-center rounded-full border border-slate-300 dark:border-slate-600/80 bg-white/70 dark:bg-slate-900/50 p-0.5 text-xs font-bold transition-colors hover:border-emerald-primary cursor-pointer"
          >
            <span
              className={`px-2 py-0.5 rounded-full transition-colors ${
                lang === "ja"
                  ? "bg-emerald-primary text-white"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              JP
            </span>
            <span
              className={`px-2 py-0.5 rounded-full transition-colors ${
                lang === "en"
                  ? "bg-emerald-primary text-white"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              EN
            </span>
          </Link>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark"
                ? lang === "ja"
                  ? "ライトモードに切替"
                  : "Switch to Light Mode"
                : lang === "ja"
                  ? "ダークモードに切替"
                  : "Switch to Dark Mode"
            }
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-slate-300 dark:border-slate-600/80 bg-white/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 hover:border-emerald-primary hover:text-emerald-primary transition-colors cursor-pointer"
          >
            {mounted && theme === "light" ? (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-300 dark:border-slate-600/80 bg-white/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 hover:border-emerald-primary transition-colors cursor-pointer"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div
          id={MOBILE_MENU_ID}
          className="md:hidden border-t px-6 py-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium text-slate-700 dark:text-slate-200"
          style={{
            backgroundColor: "var(--header-bg)",
            borderColor: "var(--header-border)",
          }}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={localizePath(item.href, lang)}
              onClick={() => setMobileMenuOpen(false)}
              className="hover:text-emerald-primary dark:hover:text-white transition-colors"
            >
              {item.label[lang]}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
