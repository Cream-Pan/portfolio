import Link from "next/link";
import {
  worksSectionLabels,
  type WorkItem,
} from "@/app/data/portfolioData";
import { localizePath, type Language } from "@/app/lib/i18n";
import { WorkMedia } from "./WorkMedia";

/** 作品詳細ページ。日本語（/works/...）と英語（/en/works/...）の両方から使う */
export function WorkDetail({
  work: project,
  lang,
}: {
  work: WorkItem;
  lang: Language;
}) {
  const labels = worksSectionLabels.detailBlocks;

  return (
    <main className="min-h-screen w-full max-w-5xl mx-auto px-6 py-16 md:py-24">
      <section>
        {/* Breadcrumb back link */}
        <div className="mb-6">
          <Link
            href={localizePath("/#works", lang)}
            className="inline-flex items-center gap-1.5 text-sm text-text-sub hover:text-emerald-primary transition-colors"
          >
            ← {labels.backToHome[lang]}
          </Link>
        </div>

        {/* Title & Badge */}
        <div className="mb-8 space-y-3">
          {project.badge && (
            <div className="flex justify-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30">
                {project.badge[lang]}
              </span>
            </div>
          )}
          <div className="flex items-center gap-4">
            <div className="h-px grow bg-border-subtle" />
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-text-main shrink text-center wrap-break-word leading-tight">
              {project.title[lang]}
            </h1>
            <div className="h-px grow bg-border-subtle hidden sm:block" />
          </div>
        </div>

        {/* Media (Preserved existing video / YouTube iframe / image) */}
        <WorkMedia
          title={project.title[lang]}
          videoPath={project.videoPath}
          imagePath={project.imagePath}
          variant="detail"
          lang={lang}
        />

        {/* Unified 4-Block Detail Layout + Tech Stack Sidebar */}
        <div className="grid md:grid-cols-3 gap-10 lg:gap-12">
          <div className="md:col-span-2 space-y-10">
            {/* 1. Background & Challenge */}
            <div>
              <h2 className="text-xl font-bold text-emerald-primary mb-3 flex items-center gap-2">
                <span>■</span> {labels.background[lang]}
              </h2>
              <p className="text-text-sub leading-relaxed text-sm md:text-base">
                {project.detail.background[lang]}
              </p>
            </div>

            {/* 2. Technical Approach & Role */}
            <div>
              <h2 className="text-xl font-bold text-emerald-primary mb-3 flex items-center gap-2">
                <span>■</span> {labels.approach[lang]}
              </h2>
              <p className="text-text-sub leading-relaxed text-sm md:text-base">
                {project.detail.approach[lang]}
              </p>
            </div>

            {/* 3. Outcome & Key Takeaways */}
            <div>
              <h2 className="text-xl font-bold text-emerald-primary mb-3 flex items-center gap-2">
                <span>■</span> {labels.outcome[lang]}
              </h2>
              <p className="text-text-sub leading-relaxed text-sm md:text-base">
                {project.detail.outcome[lang]}
              </p>
            </div>

            {/* 4. Links */}
            <div>
              <h2 className="text-xl font-bold text-emerald-primary mb-4 flex items-center gap-2">
                <span>■</span> {labels.links[lang]}
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.detail.links.map((linkItem) => (
                  <a
                    key={linkItem.url}
                    href={linkItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-primary/40 bg-emerald-soft/40 text-emerald-primary text-sm font-bold hover:bg-emerald-primary hover:text-white transition-colors"
                  >
                    <span>{linkItem.label[lang]}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Tech Stack */}
          <aside className="bg-surface-card-alt p-6 rounded-2xl border border-border-subtle h-fit">
            <h2 className="text-sm font-bold text-text-main mb-6 tracking-widest uppercase border-b border-border-subtle pb-2">
              {labels.techStack[lang]}
            </h2>
            <ul className="space-y-3 text-sm text-text-sub font-medium">
              {project.techStack.map((tech) => (
                <li key={tech} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-primary shrink-0" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <div className="mt-16 pt-8 border-t border-border-subtle flex flex-wrap justify-between items-center gap-4">
          <Link
            href={localizePath("/", lang)}
            className="text-sm text-text-sub hover:text-emerald-primary transition-colors"
          >
            ← {labels.backToHome[lang]}
          </Link>
          <span className="text-xs text-text-sub">
            {labels.categoryPrefix[lang]}: {project.category[lang]}
          </span>
        </div>
      </section>
    </main>
  );
}
