"use client";

import { useEffect, useRef, useState } from "react";

/**
 * 画面に近づくまで動画ファイルを読み込まない <video>。
 * 見える位置に来たら src を入れ、ミュートで自動再生する（今までの見せ方は変えない）。
 */
export function LazyVideo({
  src,
  title,
  className,
}: {
  src: string;
  title: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={visible ? src : undefined}
      aria-label={title}
      preload="none"
      controls
      muted
      autoPlay
      loop
      playsInline
      className={className}
    />
  );
}
