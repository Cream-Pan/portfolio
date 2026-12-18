"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * 最初はサムネイル画像だけを出し、クリックされてから YouTube の iframe を読み込む。
 * iframe を置くと、再生しなくてもページを開いた時点で YouTube のプレイヤー一式を読み込むため、その分を後回しにする。
 */
export function YouTubeEmbed({
  videoId,
  title,
  playLabel,
}: {
  videoId: string;
  title: string;
  playLabel: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title={title}
        className="absolute inset-0 w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={playLabel}
      className="group/yt absolute inset-0 w-full h-full cursor-pointer"
    >
      <Image
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        fill
        unoptimized
        className="object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover/yt:bg-black/35 transition-colors">
        <span className="flex items-center justify-center w-16 h-11 rounded-xl bg-red-600 shadow-lg group-hover/yt:scale-110 transition-transform">
          <svg
            className="w-6 h-6 text-white"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
