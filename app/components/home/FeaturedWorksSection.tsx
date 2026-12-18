import Link from "next/link";
import {
  worksList,
  worksSectionLabels,
} from "@/app/data/portfolioData";
import { localizePath, type Language } from "@/app/lib/i18n";
import { WorkMedia } from "@/app/components/WorkMedia";
import { SectionHeader } from "./SectionHeader";

export function FeaturedWorksSection({ lang }: { lang: Language }) {
  const featuredWorks = worksList.filter((w) => w.featured);

  return (
    <section id="works" className="mb-16 border-t border-border-subtle pt-14">
      <SectionHeader
        title={worksSectionLabels.featuredHeading[lang]}
        subtitle={worksSectionLabels.featuredSubheading[lang]}
      />

      <div className="grid gap-8">
        {featuredWorks.map((work) => (
          <article
            key={work.slug}
            className="group flex flex-col border border-border-subtle rounded-2xl p-6 sm:p-8 bg-surface-card transition-all duration-300 ease-out hover:shadow-xl hover:shadow-emerald-900/10 hover:border-emerald-primary/40 hover:-translate-y-1"
          >
            {work.badge && (
              <div className="mb-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                  {work.badge[lang]}
                </span>
              </div>
            )}

            <div className="w-full max-w-2xl mx-auto mb-6">
              <WorkMedia
                title={work.title[lang]}
                videoPath={work.videoPath}
                imagePath={work.imagePath}
                variant="card"
                lang={lang}
              />
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-bold text-text-main group-hover:text-emerald-primary transition-colors">
                {work.title[lang]}
              </h3>
              <div className="flex flex-wrap gap-2">
                {work.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 bg-emerald-soft text-emerald-primary rounded-full border border-emerald-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-4 text-text-sub leading-relaxed text-sm sm:text-base">
              {work.summary[lang]}
            </p>

            <div className="mt-6">
              <Link
                href={localizePath(`/works/${work.slug}`, lang)}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-primary hover:opacity-80 transition-opacity"
              >
                {worksSectionLabels.viewDetails[lang]}
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14M12 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
