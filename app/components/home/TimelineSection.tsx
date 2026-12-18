import {
  timelineSection,
  type TimelineCategory,
} from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";
import { SectionHeader } from "./SectionHeader";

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

export function TimelineSection({ lang }: { lang: Language }) {
  return (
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
  );
}
