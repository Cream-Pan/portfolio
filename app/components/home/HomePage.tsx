import fs from "node:fs";
import path from "node:path";
import type { Language } from "@/app/lib/i18n";
import { AboutSection } from "./AboutSection";
import { TimelineSection } from "./TimelineSection";
import { FeaturedWorksSection } from "./FeaturedWorksSection";
import { ExperienceSection } from "./ExperienceSection";
import { ResearchSection } from "./ResearchSection";
import { AchievementsSection } from "./AchievementsSection";
import { SkillsSection } from "./SkillsSection";
import { ContactSection } from "./ContactSection";

/** トップページ。日本語（/）と英語（/en）の両方から使う */
export function HomePage({ lang }: { lang: Language }) {
  // バッジの画像・PDF が置かれているかをビルド時に確かめる
  const badgesDir = path.join(process.cwd(), "public", "badges");
  const badgeAvailability = {
    hasPng: fs.existsSync(path.join(badgesDir, "fujitsu-open-badge.png")),
    hasPdf: fs.existsSync(path.join(badgesDir, "fujitsu-open-badge.pdf")),
  };

  return (
    <main className="min-h-screen w-full max-w-5xl mx-auto px-6 py-16 md:py-24">
      <AboutSection lang={lang} />
      <TimelineSection lang={lang} />
      <FeaturedWorksSection lang={lang} />
      <ExperienceSection lang={lang} badgeAvailability={badgeAvailability} />
      <ResearchSection lang={lang} />
      <AchievementsSection lang={lang} />
      <SkillsSection lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}
