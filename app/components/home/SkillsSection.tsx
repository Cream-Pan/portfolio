import Link from "next/link";
import {
  skillsSection,
  worksList,
  worksSectionLabels,
} from "@/app/data/portfolioData";
import { localizePath, type Language } from "@/app/lib/i18n";
import { WorkMedia } from "@/app/components/WorkMedia";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection({ lang }: { lang: Language }) {
  const archiveWorks = worksList.filter((w) => !w.featured);

  return (
    <section
      id="skills"
      className="mb-16 border-t border-border-subtle pt-14"
    >
      <SectionHeader title={skillsSection.heading[lang]} />

      {/* Core Skills */}
      <div className="mb-10">
        <div className="flex items-baseline gap-3 mb-6">
          <h3 className="text-lg font-bold text-text-main">
            {skillsSection.coreTitle[lang]}
          </h3>
          <span className="text-xs text-text-sub">
            {skillsSection.coreSubtitle[lang]}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsSection.coreCategories.map((category) => (
            <div key={category.title} className="space-y-3">
              <h4 className="text-xs font-semibold text-emerald-primary uppercase tracking-wider">
                {category.title}
              </h4>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-3 py-1 bg-emerald-soft text-emerald-primary rounded-full border border-emerald-primary/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sub Skills */}
      <div className="mb-14 p-5 rounded-2xl border border-border-subtle bg-surface-card-alt">
        <div className="flex items-baseline gap-3 mb-3">
          <h3 className="text-sm font-bold text-text-main">
            {skillsSection.subTitle[lang]}
          </h3>
          <span className="text-xs text-text-sub">
            {skillsSection.subSubtitle[lang]}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {skillsSection.subSkills.map((skill) => (
            <span
              key={skill}
              className="text-xs font-mono px-3 py-1 rounded-full border border-border-subtle bg-surface-card text-text-sub"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Archive Works */}
      <div>
        <div className="mb-6">
          <h3 className="text-xl font-bold text-text-main">
            {worksSectionLabels.archiveHeading[lang]}
          </h3>
          <p className="text-sm text-text-sub mt-1">
            {worksSectionLabels.archiveSubheading[lang]}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {archiveWorks.map((work) => (
            <article
              key={work.slug}
              className="group flex flex-col border border-border-subtle rounded-2xl p-6 bg-surface-card transition-all duration-300 ease-out hover:shadow-xl hover:shadow-emerald-900/10 hover:border-emerald-primary/40 hover:-translate-y-1"
            >
              <div className="mb-5">
                <WorkMedia
                  title={work.title[lang]}
                  videoPath={work.videoPath}
                  imagePath={work.imagePath}
                  variant="card"
                  lang={lang}
                />
              </div>

              <h4 className="text-base font-bold text-text-main group-hover:text-emerald-primary transition-colors">
                {work.title[lang]}
              </h4>

              <div className="flex flex-wrap gap-1.5 mt-3">
                {work.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2.5 py-0.5 bg-emerald-soft text-emerald-primary rounded-full border border-emerald-primary/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-3 text-sm text-text-sub leading-relaxed grow">
                {work.summary[lang]}
              </p>

              <div className="mt-5 pt-3 border-t border-border-subtle">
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
      </div>
    </section>
  );
}
