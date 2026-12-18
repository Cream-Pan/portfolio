import fs from "node:fs/promises";
import path from "node:path";

// favicon・OGP 画像は public/images/character.png（669×1024 の縦長イラスト）から
// ビルド時に作る。元画像の差し替えだけで全部に反映される。

const CHARACTER_PATH = path.join(
  process.cwd(),
  "public",
  "images",
  "character.png"
);
const CHARACTER_ASPECT = 1024 / 669; // 高さ / 幅

export async function loadCharacterDataUrl(): Promise<string> {
  const data = await fs.readFile(CHARACTER_PATH);
  return `data:image/png;base64,${data.toString("base64")}`;
}

/** イラストの上側（帽子と顔）を正方形に切り出したアイコン */
export function CharacterIcon({
  src,
  size,
  background,
}: {
  src: string;
  size: number;
  background?: string;
}) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        justifyContent: "center",
        overflow: "hidden",
        background: background ?? "transparent",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        width={size}
        height={Math.round(size * CHARACTER_ASPECT)}
        style={{ flexShrink: 0 }}
      />
    </div>
  );
}
