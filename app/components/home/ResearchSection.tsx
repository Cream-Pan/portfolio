import {
  researchSection,
} from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";
import { SectionHeader } from "./SectionHeader";

export function ResearchSection({ lang }: { lang: Language }) {
  return (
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
  );
}
