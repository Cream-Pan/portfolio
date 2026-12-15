"use client";

import Image from "next/image";

type WorkMediaProps = {
  title: string;
  videoPath?: string;
  imagePath?: string;
  variant?: "card" | "detail";
};

export const getEmbedUrl = (url: string) => {
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    if (url.includes("/embed/")) {
      return url;
    }
    const videoId = url.split("v=")[1] || url.split("/").pop()?.split("?")[0];
    return `https://www.youtube.com/embed/${videoId}`;
  }
  return url;
};

export function WorkMedia({
  title,
  videoPath,
  imagePath,
  variant = "detail",
}: WorkMediaProps) {
  const isYouTube =
    videoPath?.includes("youtube.com") || videoPath?.includes("youtu.be");

  const containerClass =
    variant === "card"
      ? "w-full aspect-video relative overflow-hidden bg-slate-900/70 rounded-xl border border-slate-200 dark:border-slate-800"
      : "mb-12 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 aspect-video relative";

  return (
    <div className={containerClass}>
      {videoPath ? (
        isYouTube ? (
          <iframe
            src={getEmbedUrl(videoPath)}
            title={title}
            className="absolute inset-0 w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <video
            src={videoPath}
            controls
            muted
            autoPlay
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-contain"
          />
        )
      ) : imagePath ? (
        <Image
          src={imagePath}
          alt={title}
          fill
          className={
            variant === "card"
              ? "object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              : "object-cover"
          }
        />
      ) : (
        <div className="flex h-full items-center justify-center text-slate-500 text-sm">
          No Media Available
        </div>
      )}
    </div>
  );
}
