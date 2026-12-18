import {
  contactSection,
} from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";

export function ContactSection({ lang }: { lang: Language }) {
  return (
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
  );
}
