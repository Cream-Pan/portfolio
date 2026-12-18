import Image from "next/image";
import { worksSectionLabels } from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";
import { getYouTubeId } from "@/app/lib/youtube";
import { LazyVideo } from "./LazyVideo";
import { YouTubeEmbed } from "./YouTubeEmbed";

type WorkMediaProps = {
  title: string;
  lang: Language;
  videoPath?: string;
  imagePath?: string;
  variant?: "card" | "detail";
};

/** 作品の動画（mp4 / YouTube）か画像を表示する。一覧カードと詳細ページで共通 */
export function WorkMedia({
  title,
  lang,
  videoPath,
  imagePath,
  variant = "detail",
}: WorkMediaProps) {
  const youTubeId = videoPath ? getYouTubeId(videoPath) : null;

  const containerClass =
    variant === "card"
      ? "w-full aspect-video relative overflow-hidden bg-slate-900/70 rounded-xl border border-slate-200 dark:border-slate-800"
      : "mb-12 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 aspect-video relative";

  return (
    <div className={containerClass}>
      {youTubeId ? (
        <YouTubeEmbed
          videoId={youTubeId}
          title={title}
          playLabel={`${worksSectionLabels.playVideo[lang]}: ${title}`}
        />
      ) : videoPath ? (
        <LazyVideo
          src={videoPath}
          title={title}
          className="absolute inset-0 w-full h-full object-contain"
        />
      ) : imagePath ? (
        <Image
          src={imagePath}
          alt={title}
          fill
          sizes={
            variant === "card"
              ? "(min-width: 768px) 50vw, 100vw"
              : "(min-width: 1024px) 1024px, 100vw"
          }
          className={
            variant === "card"
              ? "object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              : "object-cover"
          }
        />
      ) : (
        <div className="flex h-full items-center justify-center text-slate-500 text-sm">
          {worksSectionLabels.noMedia[lang]}
        </div>
      )}
    </div>
  );
}
