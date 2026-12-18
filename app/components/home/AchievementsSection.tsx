import Link from "next/link";
import {
  achievementsSection,
} from "@/app/data/portfolioData";
import { localizePath, type Language } from "@/app/lib/i18n";
import { SectionHeader } from "./SectionHeader";

export function AchievementsSection({ lang }: { lang: Language }) {
  return (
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
                    href={localizePath(`/works/${award.workSlug}`, lang)}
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
  );
}
