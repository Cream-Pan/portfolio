import { ImageResponse } from "next/og";
import { SITE_URL } from "@/app/data/portfolioData";
import { loadCharacterDataUrl } from "@/app/lib/brand-images";

// SNS で共有されたときのサムネイル（1200×630）。ビルド時に 1 回だけ作る。
// 作品ページのうち画像がある作品は、その画像を使う（app/lib/metadata.ts）。

export const dynamic = "force-static";

const SIZE = { width: 1200, height: 630 };
const JA_NAME = "石井 貴翔";

/**
 * 漢字を描くために Google Fonts から Noto Sans JP を必要な文字だけ取ってくる。
 * 取れなければ null を返し、漢字の行を出さずに作る（ビルドは止めない）。
 */
async function loadJapaneseFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&text=${encodeURIComponent(text)}`
    ).then((res) => res.text());
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const [character, jaFont] = await Promise.all([
    loadCharacterDataUrl(),
    loadJapaneseFont(JA_NAME),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#0f1635",
          color: "#f8fafc",
          padding: "0 80px",
          gap: 64,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={character} alt="" width={334} height={512} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -1 }}>
            Takato Ishii
          </div>
          {jaFont && (
            <div
              style={{
                fontSize: 40,
                fontFamily: "Noto Sans JP",
                color: "#94a3b8",
                marginTop: 4,
              }}
            >
              {JA_NAME}
            </div>
          )}
          <div
            style={{
              width: 72,
              height: 6,
              borderRadius: 3,
              background: "#10b981",
              margin: "32px 0",
            }}
          />
          <div style={{ fontSize: 34, color: "#10b981", fontWeight: 700 }}>
            HCI Research × XR / Web / Mobile
          </div>
          <div style={{ fontSize: 28, color: "#94a3b8", marginTop: 12 }}>
            From hardware to software
          </div>
          <div style={{ fontSize: 24, color: "#64748b", marginTop: 48 }}>
            {new URL(SITE_URL).host}
          </div>
        </div>
      </div>
    ),
    {
      ...SIZE,
      fonts: jaFont
        ? [{ name: "Noto Sans JP", data: jaFont, weight: 700, style: "normal" }]
        : undefined,
    }
  );
}
