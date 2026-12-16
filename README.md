<div id="top"></div>

## 使用技術一覧

<p style="display: inline">
  <img src="https://img.shields.io/badge/-Next.js-000000.svg?logo=next.js&style=for-the-badge">
  <img src="https://img.shields.io/badge/-React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB">
  <img src="https://img.shields.io/badge/-TypeScript-3178C6.svg?logo=typescript&style=for-the-badge&logoColor=white">
  <img src="https://img.shields.io/badge/-TailwindCSS-000000.svg?logo=tailwindcss&style=for-the-badge">
  <img src="https://img.shields.io/badge/-Vercel-000000.svg?logo=vercel&style=for-the-badge">
  <img src="https://img.shields.io/badge/-GitHub-181717.svg?logo=github&style=for-the-badge">
</p>

## 目次

1. [プロジェクトについて](#プロジェクトについて)
2. [環境・技術スタック](#環境技術スタック)
3. [ディレクトリ構成](#ディレクトリ構成)
4. [主な機能](#主な機能)
5. [設計における工夫](#設計における工夫)
6. [ローカル起動・ビルド](#ローカル起動ビルド)
7. [開発者情報](#開発者情報)

## プロジェクト名

Portfolio

## プロジェクトについて

ハードウェアからソフトウェア・XRまで領域を横断して開発を行うエンジニア **石井 貴翔（Takato Ishii）** のポートフォリオサイトです。
研究活動（HCI / 耳装着型デバイス）、コンテスト受賞作品、個人開発アプリ、インターンシップ経験、スキルセットを整理し、日英バイリンガルかつダーク／ライトテーマ対応のUIで閲覧できるよう構築しています。

<p align="right">(<a href="#top">トップへ</a>)</p>

## 環境・技術スタック

| 言語・フレームワーク  | バージョン |
| --------------------- | ---------- |
| Next.js (App Router)  | 16.1.3     |
| React                 | 19.2.3     |
| TypeScript            | 5.x        |
| Tailwind CSS          | 4.x        |

<p align="right">(<a href="#top">トップへ</a>)</p>

## ディレクトリ構成

```text
.
├── app/
│   ├── components/
│   │   ├── FujitsuBadge.tsx       # 富士通Japan オープンバッジ表示（PNG拡大モーダル・PDF閲覧・フォールバック）
│   │   ├── HomeClient.tsx         # Homeページ7セクション構成のクライアントコンポーネント
│   │   ├── Navbar.tsx             # 固定ヘッダー（セクションナビ・JP/EN切替・テーマ切替・モバイルメニュー）
│   │   ├── WorkDetailClient.tsx   # 作品詳細ページの統一4ブロックレイアウト
│   │   └── WorkMedia.tsx          # 動画（mp4 / YouTube埋め込み）・静止画の共通表示コンポーネント
│   ├── context/
│   │   └── PortfolioContext.tsx   # JP/EN言語・ダーク/ライトテーマ状態管理（localStorage永続化）
│   ├── data/
│   │   ├── portfolioData.ts       # サイト全体の日英バイリンガルデータ辞書
│   │   └── works-data.ts          # portfolioData.ts からの作品データ再エクスポート
│   ├── works/
│   │   ├── page.tsx               # 作品一覧ページ
│   │   └── [slug]/
│   │       └── page.tsx           # 作品詳細ページ（全6作品のSSG対応動的ルート）
│   ├── globals.css                # Tailwind v4 テーマ定義（ライト／ダークモードCSS変数）
│   ├── icon.png                   # サイトのファビコン
│   ├── layout.tsx                 # 共通レイアウト・Provider・初期テーマ適用スクリプト
│   ├── page.tsx                   # トップページ（バッジファイルのサーバー側存在確認を含む）
│   ├── robots.ts                  # 検索エンジン向けクロール許可設定
│   └── sitemap.ts                 # Home・作品一覧・全作品詳細のサイトマップ生成
├── public/
│   ├── badges/
│   │   ├── fujitsu-open-badge.png # 富士通Japan オープンバッジ画像
│   │   └── fujitsu-open-badge.pdf # 富士通Japan オープンバッジ証明書PDF
│   ├── images/                    # プロフィール・作品サムネイル画像
│   └── movie/                     # 作品デモ動画（sichi2025_demo.mp4 など）
├── eslint.config.mjs              # ESLint設定
├── next.config.ts                 # Next.js設定
├── package.json                   # 依存パッケージ・スクリプト定義
├── postcss.config.mjs             # PostCSS設定
├── tsconfig.json                  # TypeScript設定
└── README.md                      # プロジェクト説明書
```

<p align="right">(<a href="#top">トップへ</a>)</p>

## 主な機能

### ユーザーインターフェース
* **日英バイリンガル切り替え（`JP / EN`）**: ヘッダーのトグルボタンから日本語・英語を即座に切り替え可能で、選択状態は `localStorage` に保持されます。Homeページだけでなく全6つの作品詳細ページまでシームレスに切り替わります。
* **ダークモード / ライトモード切り替え**: 既存のダークネイビー基調（`#0f1635` × エメラルドグリーン `#10b981`）を維持しつつ、ライトモードへの切り替えと `localStorage` による状態保持に対応しています。
* **レスポンシブデザイン**: デスクトップ・タブレット・スマートフォンそれぞれに最適化されたグリッドレイアウトとモバイルナビゲーションを備えています。
* **初期表示のちらつき抑制**: 言語・テーマは `localStorage` に保存し、初回レンダリング前に適用するスクリプトと同期してデザインのちらつきを抑えています。
* **アクセシビリティ配慮**: トグルボタンやモーダルにラベル・状態・フォーカススタイルを設け、モーダルは `Esc` キーで閉じられます。

### コンテンツ・機能構成
* **7セクション構成のHomeページ**:
  1. **Hero & About**: プロフィール、所属研究室（[x-lab](https://x-lab.team/)）リンク、キャッチコピー、3つの強み（Core Strengths）
  2. **Timeline**: カテゴリバッジ（`Certification` / `Release` / `Research` / `Award` / `Internship` / `Education`）付きの時系列実績
  3. **Featured Works**: 主力プロダクト3選（デモ動画・YouTube埋め込みプレビュー付き、詳細ページへの単一導線）
  4. **Experience**: インターンシップ実績と富士通Japan オープンバッジ表示UI
  5. **Research**: 研究テーマ・概要およびハードウェアからWeb可視化・解析までの垂直統合技術スタック
  6. **Achievements**: 受賞歴（Awards）・資格（Certifications）
  7. **Skills & Archive Works**: レイヤー別に整理した Core / Sub スキルと個人制作アーカイブ3選
* **統一フォーマットの作品詳細ページ（`/works/[slug]`）**: 全6作品を「1. 背景・課題 / 2. 技術的工夫・担当役割 / 3. 成果・学び / 4. 関連リンク」の4ブロック構成で掲載し、外部リンク（公式ページ、論文、note、Google Play、デモサイト）を詳細ページ内に集約しています。
* **作品一覧ページ（`/works`）**: 全作品をカード形式で一覧表示し、Featured・アーカイブを含む各作品の詳細ページへ導線を提供します。
* **作品メディア表示（`WorkMedia`）**: MP4動画・YouTube埋め込み・静止画を共通コンポーネントで切り替え、一覧カードと詳細ページで同じ表示ルールを利用しています。
* **オープンバッジ表示コンポーネント（`FujitsuBadge`）**: `public/badges/` 配下の PNG・PDF の有無をサーバー側で自動判定し、画像存在時はクリックでモーダル拡大、PDF存在時は別タブプレビューボタンを表示します（未配置時も404やビルドエラーを起こさずプレースホルダー表示へフォールバック）。
* **検索エンジン向けメタデータと構造化情報**: `Metadata` / OGP / Twitter Card に加え、人物情報を `Person` 型の JSON-LDで設定しています。各作品ページはタイトル・概要・OG画像・Canonical URLを個別に生成します。
* **サイトマップ・クロール制御**: `robots.ts` と `sitemap.ts` を実装し、Home・作品一覧・全作品詳細を検索エンジン向けに公開しています。Google Search Console の検証メタタグも設定済みです。

<p align="right">(<a href="#top">トップへ</a>)</p>

## 設計における工夫

* **データ一元管理によるバイリンガル保守性**: サイト全体のテキストと作品情報を [portfolioData.ts](app/data/portfolioData.ts) に集約し、型安全な `LocalizedText` 構造で日英表記の抜け漏れを防いでいます。
* **Hydration Mismatch・ちらつき防止**: `PortfolioProvider` では React 19 の `useSyncExternalStore` を用いて `localStorage` と同期し、さらに [layout.tsx](app/layout.tsx) の初期化スクリプトによって初回描画時のテーマちらつきを抑制しています。
* **導線の明確化**: Homeページの Works カードには詳細ページへのリンクのみを配置し、外部リンクを詳細ページへ集約することで、背景や技術的工夫を含めて作品を理解しやすい情報設計としています。
* **静的生成による作品ページ配信**: `generateStaticParams` を利用し、作品一覧に定義された全6作品をビルド時に静的ルートとして生成しています。
* **SEOを意識したサーバー／クライアント分離**: トップページではサーバー側でバッジファイルの存在確認を行い、画面操作を必要とする部分はクライアントコンポーネントへ分離しています。

<p align="right">(<a href="#top">トップへ</a>)</p>

## ローカル起動・ビルド

```bash
# 開発サーバーの起動
npm run dev

# 型チェック・Lint・本番ビルド
npx tsc --noEmit
npm run lint
npm run build
```

<p align="right">(<a href="#top">トップへ</a>)</p>

## 開発者情報

* **Name**: 石井 貴翔 / Takato Ishii
* **Affiliation**: 青山学院大学 理工学研究科（大学院） / [Computer Human Interaction Lab. (x-lab)](https://x-lab.team/)
* **Portfolio**: [https://takato-ishii.vercel.app/](https://takato-ishii.vercel.app/)
* **Email**: `aaotktcareer.05561519@gmail.com`
* **GitHub**: [https://github.com/Cream-Pan](https://github.com/Cream-Pan)
* **Qiita**: [https://qiita.com/Cream-Pan](https://qiita.com/Cream-Pan)
* **Zenn**: [https://zenn.dev/cream_pan](https://zenn.dev/cream_pan)

<p align="right">(<a href="#top">トップへ</a>)</p>
