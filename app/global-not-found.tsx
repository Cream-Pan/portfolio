import type { Metadata } from "next";
import { RootDocument } from "@/app/components/RootDocument";
import { NotFoundView } from "@/app/components/NotFoundView";
import { siteMetadata } from "@/app/data/portfolioData";

// どのルートにも当てはまらない URL（/foo など）で表示される 404。
// ルートレイアウトが言語ごとに分かれているため、ここで <html> から組み立てる。

export const metadata: Metadata = {
  title: siteMetadata.notFoundTitle.ja,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <RootDocument lang="ja">
      <NotFoundView lang="ja" />
    </RootDocument>
  );
}
