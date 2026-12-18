import { ImageResponse } from "next/og";
import { CharacterIcon, loadCharacterDataUrl } from "@/app/lib/brand-images";

// iOS のホーム画面用。透過が黒くなるので背景色を付ける
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const src = await loadCharacterDataUrl();
  return new ImageResponse(
    <CharacterIcon src={src} size={size.width} background="#0f1635" />,
    size
  );
}
