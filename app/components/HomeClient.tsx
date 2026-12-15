"use client";

import Image from "next/image";
import Link from "next/link";
import { usePortfolio } from "@/app/context/PortfolioContext";
import {
  achievementsSection,
  contactSection,
  experienceSection,
  heroSection,
  researchSection,
  skillsSection,
  socialLinks,
  timelineSection,
  worksList,
  worksSectionLabels,
  type TimelineCategory,
} from "@/app/data/portfolioData";
import { FujitsuBadge, type BadgeAvailability } from "./FujitsuBadge";
import { WorkMedia } from "./WorkMedia";

const CATEGORY_STYLES: Record<TimelineCategory, string> = {
  Certification:
    "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  Release:
    "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  Research:
    "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30",
  Award:
    "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  Internship:
    "bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30",
  Education:
    "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
};

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-4">
        <h2 className="text-2xl font-bold text-text-main shrink-0">{title}</h2>
        <div className="h-px grow bg-border-subtle" />
      </div>
      {subtitle && (
        <p className="mt-2 text-sm text-text-sub">{subtitle}</p>
      )}
    </div>
  );
}

export function HomeClient({
  badgeAvailability,
}: {
  badgeAvailability: BadgeAvailability;
}) {
  const { lang } = usePortfolio();

  const featuredWorks = worksList.filter((w) => w.featured);
  const archiveWorks = worksList.filter((w) => !w.featured);

  return (
    <main className="min-h-screen w-full max-w-5xl mx-auto px-6 py-16 md:py-24">
      {/* ===== Section 1: Hero & About ===== */}
      <section id="about" className="mb-16">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-2 border-emerald-primary/30 shadow-lg shrink-0">
            <Image
              src="/images/boku.jpg"
              className="object-cover w-full h-full"
              alt={heroSection.name[lang]}
              fill
              priority
            />
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-text-main tracking-tight">
              {heroSection.name[lang]}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-primary font-medium">
              {heroSection.affiliationSchool[lang]} /{" "}
              <a
                href={socialLinks.xlab}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-emerald-primary/40 hover:decoration-emerald-primary transition-all"
              >
                {heroSection.affiliationLab}
              </a>
            </p>
          </div>
        </div>

        <p className="mt-8 text-xl sm:text-2xl font-bold text-text-main leading-snug">
          {heroSection.catchphrase[lang]}
        </p>
        <p className="mt-3 text-base text-text-sub leading-relaxed">
          {heroSection.subCopy[lang]}
        </p>
        <div className="mt-6 w-12 h-1 bg-emerald-primary rounded-full" />

        <div className="mt-8 space-y-4 text-text-sub leading-relaxed text-base">
          {heroSection.aboutParagraphs[lang].map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {/* 3 Core Strengths */}
        <div className="mt-12">
          <h2 className="text-sm font-semibold text-emerald-primary uppercase tracking-wider mb-5">
            {heroSection.aboutHeading[lang]}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {heroSection.strengths.map((strength, idx) => (
              <div
                key={strength.id}
                className="p-6 rounded-2xl border border-border-subtle bg-surface-card transition-all duration-300 hover:border-emerald-primary/40 hover:-translate-y-0.5"
              >
                <div className="text-xs font-mono font-bold text-emerald-primary mb-2">
                  0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-text-main mb-3">
                  {strength.title[lang]}
                </h3>
                <p className="text-sm text-text-sub leading-relaxed">
                  {strength.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Section 2: Timeline ===== */}
      <section
        id="timeline"
        className="mb-16 border-t border-border-subtle pt-14"
      >
        <SectionHeader title={timelineSection.heading[lang]} />

        <div className="relative border-l-2 border-border-subtle ml-2 pl-6 space-y-6">
          {timelineSection.items.map((item, idx) => (
            <div key={`${item.date}-${idx}`} className="relative">
              <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-emerald-primary ring-4 ring-[var(--background)]" />
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-xs font-mono font-bold text-emerald-primary">
                  {item.date}
                </span>
                {item.categories.map((cat) => (
                  <span
                    key={cat}
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${CATEGORY_STYLES[cat]}`}
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <p className="text-sm sm:text-base text-text-main leading-relaxed">
                {item.text[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Section 3: Featured Works ===== */}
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
                  href={`/works/${work.slug}`}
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

      {/* ===== Section 4: Experience ===== */}
      <section
        id="experience"
        className="mb-16 border-t border-border-subtle pt-14"
      >
        <SectionHeader title={experienceSection.heading[lang]} />

        <div className="grid gap-6">
          {experienceSection.items.map((exp) => (
            <div
              key={exp.id}
              className="p-6 sm:p-8 rounded-2xl border border-border-subtle bg-surface-card transition-all duration-300 hover:border-emerald-primary/40"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <h3 className="text-lg sm:text-xl font-bold text-text-main">
                  {exp.company[lang]}
                </h3>
                <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-emerald-soft text-emerald-primary border border-emerald-primary/20 w-fit">
                  {exp.period[lang]}
                </span>
              </div>

              <p className="text-sm font-semibold text-emerald-primary mb-3">
                {exp.role[lang]}
              </p>

              <p className="text-sm sm:text-base text-text-sub leading-relaxed">
                {exp.description[lang]}
              </p>

              {exp.hasFujitsuBadge && (
                <FujitsuBadge
                  hasPng={badgeAvailability.hasPng}
                  hasPdf={badgeAvailability.hasPdf}
                />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ===== Section 5: Research ===== */}
      <section
        id="research"
        className="mb-16 border-t border-border-subtle pt-14"
      >
        <SectionHeader title={researchSection.heading[lang]} />

        <div className="p-6 sm:p-8 rounded-2xl border border-border-subtle bg-surface-card space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-primary">
              {researchSection.themeLabel[lang]}
            </span>
            <h3 className="mt-1 text-lg sm:text-xl font-bold text-text-main leading-snug">
              {researchSection.theme[lang]}
            </h3>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-primary">
              {researchSection.overviewLabel[lang]}
            </span>
            <p className="mt-1 text-sm sm:text-base text-text-sub leading-relaxed">
              {researchSection.overview[lang]}
            </p>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-primary">
              {researchSection.stackLabel[lang]}
            </span>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
              {researchSection.layers.map((layer) => (
                <div
                  key={layer.title}
                  className="p-4 rounded-xl border border-border-subtle bg-surface-card-alt"
                >
                  <h4 className="text-sm font-bold text-text-main mb-2.5">
                    {layer.title}
                  </h4>
                  <ul className="space-y-1.5">
                    {layer.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs sm:text-sm font-mono text-text-sub"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-primary shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Section 6: Achievements & Technical Articles ===== */}
      <section
        id="achievements"
        className="mb-16 border-t border-border-subtle pt-14"
      >
        <SectionHeader title={achievementsSection.heading[lang]} />

        <div className="grid gap-6 md:grid-cols-2">
          {/* Awards */}
          <div className="p-6 rounded-2xl bg-surface-card-alt border border-border-subtle">
            <h3 className="text-lg font-bold text-text-main mb-4">
              {achievementsSection.awardsTitle[lang]}
            </h3>
            <ul className="space-y-4 text-sm sm:text-base text-text-sub">
              {achievementsSection.awards.map((award) => (
                <li key={award.date} className="space-y-1">
                  <span className="block text-xs font-mono font-bold text-emerald-primary">
                    {award.date}
                  </span>
                  <span className="block font-medium text-text-main">
                    {award.title[lang]}
                  </span>
                  {award.workSlug && (
                    <Link
                      href={`/works/${award.workSlug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-primary hover:underline"
                    >
                      {achievementsSection.workLinkLabel[lang]} →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div className="p-6 rounded-2xl bg-surface-card-alt border border-border-subtle">
            <h3 className="text-lg font-bold text-text-main mb-4">
              {achievementsSection.certificationsTitle[lang]}
            </h3>
            <ul className="space-y-3 text-sm sm:text-base text-text-main">
              {achievementsSection.certifications.map((cert) => (
                <li key={cert.date} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-primary mt-2 shrink-0" />
                  <div>
                    <span className="block text-xs font-mono font-bold text-emerald-primary">
                      {cert.date}
                    </span>
                    <span>{cert.title[lang]}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== Section 7: Skills & Archive Works ===== */}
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
                    href={`/works/${work.slug}`}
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

      {/* ===== Contact & Footer ===== */}
      <footer
        id="contact"
        className="border-t border-border-subtle pt-14 pb-8 text-center"
      >
        <h2 className="text-xl font-bold text-text-main mb-6">
          {contactSection.heading[lang]}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 max-w-2xl mx-auto">
          {contactSection.items.map((item) => (
            <div
              key={item.href}
              className="p-4 rounded-xl border border-border-subtle bg-surface-card-alt"
            >
              <p className="text-text-sub text-xs uppercase tracking-wider font-semibold mb-1">
                {item.label[lang]}
              </p>
              <a
                href={item.href}
                {...(item.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="text-sm text-emerald-primary hover:underline font-mono break-all"
              >
                {item.display}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-12 text-xs text-text-sub">
          © 2026 Takato Ishii. Built with Next.js.
        </p>
      </footer>
    </main>
  );
}
