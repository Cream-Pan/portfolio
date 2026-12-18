import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // 日本語・英語でルートレイアウトを分けているので、どのルートにも当てはまらない
    // URL の 404 は app/global-not-found.tsx で出す
    globalNotFound: true,
  },
};

export default nextConfig;
