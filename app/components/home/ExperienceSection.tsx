import {
  experienceSection,
} from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";
import {
  FujitsuBadge,
  type BadgeAvailability,
} from "@/app/components/FujitsuBadge";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection({
  lang,
  badgeAvailability,
}: {
  lang: Language;
  badgeAvailability: BadgeAvailability;
}) {
  return (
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
                lang={lang}
                hasPng={badgeAvailability.hasPng}
                hasPdf={badgeAvailability.hasPdf}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
