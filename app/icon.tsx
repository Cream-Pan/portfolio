import { ImageResponse } from "next/og";
import { CharacterIcon, loadCharacterDataUrl } from "@/app/lib/brand-images";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const src = await loadCharacterDataUrl();
  return new ImageResponse(<CharacterIcon src={src} size={size.width} />, size);
}
