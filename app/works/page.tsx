"use client";

import Link from "next/link";
import { usePortfolio } from "@/app/context/PortfolioContext";
import { worksList, worksSectionLabels } from "@/app/data/portfolioData";
import { WorkMedia } from "@/app/components/WorkMedia";

export default function WorksPage() {
  const { lang } = usePortfolio();

  return (
    <main className="min-h-screen w-full max-w-5xl mx-auto px-6 py-16 md:py-24">
      <div className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-text-sub hover:text-emerald-primary transition-colors mb-4"
        >
          ← {worksSectionLabels.detailBlocks.backToHome[lang]}
        </Link>
        <div className="flex items-center gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-text-main">
            Works
          </h1>
          <div className="h-px grow bg-border-subtle" />
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {worksList.map((work) => (
          <article
            key={work.slug}
            className="group flex flex-col border border-border-subtle rounded-2xl p-6 bg-surface-card transition-all duration-300 hover:border-emerald-primary/40 hover:-translate-y-1"
          >
            <div className="mb-5">
              <WorkMedia
                title={work.title[lang]}
                videoPath={work.videoPath}
                imagePath={work.imagePath}
                variant="card"
              />
            </div>

            {work.badge && (
              <span className="inline-flex w-fit items-center text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 mb-2">
                {work.badge[lang]}
              </span>
            )}

            <h2 className="text-lg font-bold text-text-main group-hover:text-emerald-primary transition-colors">
              {work.title[lang]}
            </h2>

            <p className="mt-2 text-sm text-text-sub leading-relaxed grow">
              {work.summary[lang]}
            </p>

            <div className="mt-5 pt-3 border-t border-border-subtle">
              <Link
                href={`/works/${work.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-primary hover:opacity-80 transition-opacity"
              >
                {worksSectionLabels.viewDetails[lang]} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
