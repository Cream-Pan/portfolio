import Link from "next/link";
import { siteMetadata, worksSectionLabels } from "@/app/data/portfolioData";
import { localizePath, type Language } from "@/app/lib/i18n";

export function NotFoundView({ lang }: { lang: Language }) {
  return (
    <main className="min-h-[70vh] w-full max-w-5xl mx-auto px-6 py-24 flex flex-col items-center justify-center text-center">
      <p className="text-sm font-mono font-bold text-emerald-primary">404</p>
      <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-text-main">
        {siteMetadata.notFoundTitle[lang]}
      </h1>
      <p className="mt-3 text-text-sub">
        {siteMetadata.notFoundDescription[lang]}
      </p>
      <Link
        href={localizePath("/", lang)}
        className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-primary hover:opacity-80 transition-opacity"
      >
        ← {worksSectionLabels.detailBlocks.backToHome[lang]}
      </Link>
    </main>
  );
}
