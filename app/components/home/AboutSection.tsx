import Image from "next/image";
import {
  heroSection,
  socialLinks,
} from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";

export function AboutSection({ lang }: { lang: Language }) {
  return (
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
  );
}
