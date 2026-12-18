import type { Language } from "@/app/lib/i18n";

export type LocalizedText = Record<Language, string>;

export type TimelineCategory =
  | "Certification"
  | "Release"
  | "Research"
  | "Award"
  | "Internship"
  | "Education";

export type TimelineEntry = {
  date: string;
  categories: TimelineCategory[];
  text: LocalizedText;
};

export type ExperienceEntry = {
  id: string;
  company: LocalizedText;
  period: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  hasFujitsuBadge?: boolean;
};

export type WorkLink = {
  label: LocalizedText;
  url: string;
};

export type WorkItem = {
  slug: string;
  featured: boolean;
  title: LocalizedText;
  badge?: LocalizedText;
  category: LocalizedText;
  techStack: string[];
  summary: LocalizedText;
  imagePath?: string;
  videoPath?: string;
  detail: {
    background: LocalizedText;
    approach: LocalizedText;
    outcome: LocalizedText;
    links: WorkLink[];
  };
};

export const SITE_URL = "https://takato-ishii.vercel.app";

export const socialLinks = {
  email: "aaotktcareer.05561519@gmail.com",
  github: "https://github.com/Cream-Pan",
  qiita: "https://qiita.com/Cream-Pan",
  zenn: "https://zenn.dev/cream_pan",
  xlab: "https://x-lab.team/",
};

export const siteMetadata = {
  title: {
    ja: "石井貴翔 (Takato Ishii) | ポートフォリオ",
    en: "Takato Ishii | Portfolio",
  },
  titleTemplate: {
    ja: "%s | 石井貴翔 (Takato Ishii)",
    en: "%s | Takato Ishii",
  },
  siteName: {
    ja: "石井貴翔 (Takato Ishii) | Portfolio",
    en: "Takato Ishii | Portfolio",
  },
  description: {
    ja: "青山学院大学 理工学研究科（x-lab）所属のエンジニア 石井貴翔（Takato Ishii）のポートフォリオ。HCI・耳装着型デバイス研究、XR・Web・モバイルアプリ開発、ハードウェアからソフトウェアまで一貫した制作実績を掲載しています。",
    en: "Portfolio of Takato Ishii, a graduate student engineer at Aoyama Gakuin University (x-lab). Covers HCI research on ear-worn devices, XR, web and mobile app development, and products built end to end from hardware to software.",
  },
  shortDescription: {
    ja: "青山学院大学 理工学研究科（x-lab）所属のエンジニア 石井貴翔（Takato Ishii）のポートフォリオ。",
    en: "Portfolio of Takato Ishii, a graduate student engineer at Aoyama Gakuin University (x-lab).",
  },
  ogLocale: {
    ja: "ja_JP",
    en: "en_US",
  },
  worksTitle: {
    ja: "Works",
    en: "Works",
  },
  worksDescription: {
    ja: "研究・コンテスト受賞作品・個人開発アプリなど、石井貴翔（Takato Ishii）の制作実績の一覧です。",
    en: "Projects by Takato Ishii, including research, award-winning contest entries, and personal apps.",
  },
  notFoundTitle: {
    ja: "ページが見つかりません",
    en: "Page not found",
  },
  notFoundDescription: {
    ja: "お探しのページは移動または削除された可能性があります。",
    en: "The page you are looking for may have been moved or removed.",
  },
};

export const navItems: { href: string; label: LocalizedText }[] = [
  { href: "/#about", label: { ja: "About", en: "About" } },
  { href: "/#timeline", label: { ja: "Timeline", en: "Timeline" } },
  { href: "/#works", label: { ja: "Works", en: "Works" } },
  { href: "/#experience", label: { ja: "Experience", en: "Experience" } },
  { href: "/#research", label: { ja: "Research", en: "Research" } },
  { href: "/#achievements", label: { ja: "Achievements", en: "Achievements" } },
  { href: "/#skills", label: { ja: "Skills", en: "Skills" } },
  { href: "/#contact", label: { ja: "Contact", en: "Contact" } },
];

export const heroSection = {
  name: {
    ja: "石井 貴翔",
    en: "Takato Ishii",
  },
  affiliationSchool: {
    ja: "青山学院大学 理工学研究科（大学院）",
    en: "Graduate School of Science and Engineering, Aoyama Gakuin University",
  },
  affiliationLab: "Computer Human Interaction Lab. (x-lab)",
  catchphrase: {
    ja: "技術を、日常に溶け込む「体験」へとつなげる。",
    en: "Connecting technology and daily life through natural experiences.",
  },
  subCopy: {
    ja: "「人がデバイスに合わせる」のではなく、必要な時だけそっと支えるインタラクションを。ハードウェアからソフトウェア、XRまで領域を横断して形にするエンジニア。",
    en: "Designing interactions that quietly support people when needed, rather than forcing people to adapt to devices. An engineer building across hardware, software, and XR.",
  },
  aboutHeading: {
    ja: "About & Core Strengths",
    en: "About & Core Strengths",
  },
  aboutParagraphs: {
    ja: [
      "「人がデバイスに合わせる」のではなく、テクノロジーが日常や現場に自然と溶け込み、必要な時だけそっと手助けしてくれる——そんな「人とモノが調和した体験」の設計を目指しています。",
      "青山学院大学 理工学研究科（x-lab）にて「人を環境評価のセンサとする」HCI（Human-Computer Interaction）分野の研究に取り組む傍ら、スマートグラスを用いたXR作業支援、モバイルアプリの個人開発・ストア公開、チームでのインタラクティブシステム開発など、領域を問わず実際に動くプロダクトを形にしてきました。",
      "技術の高度さそのものを目的にするのではなく、物理的な制約や複雑さを裏側で吸収し、使う人が直感的に扱える体験へと「つなげる」ことを大切にしています。",
    ],
    en: [
      "Rather than forcing people to adapt to devices, I aim to design experiences where people and technology harmonize—blending naturally into daily life and offering support only when needed.",
      'While conducting Human-Computer Interaction (HCI) research on "using humans as sensors for environmental evaluation" at Aoyama Gakuin University (x-lab), I have built working products across various domains, including smart-glass XR field support, independently published mobile apps, and interactive team systems.',
      "Rather than treating technical complexity as an end in itself, I focus on absorbing underlying constraints and connecting technology to intuitive user experiences.",
    ],
  },
  strengths: [
    {
      id: "implementation",
      title: {
        ja: "物理とデジタルをつなぐ一貫した実装力",
        en: "End-to-End Implementation Bridging Physical & Digital",
      },
      description: {
        ja: "小型基板や3D筐体といったハードウェア設計から、マイコン制御・通信処理、信号処理、Web・モバイル・XRアプリ開発まで、レイヤーを問わず一貫して実装できます。企画から開発、ストア公開・運用まで一人でやり切る自走力を備えています。",
        en: "Capable of building across layers—from compact PCB and 3D enclosure design to microcontroller firmware, signal processing, and Web, mobile, or XR applications. Experienced in taking products independently from ideation to store release and operation.",
      },
    },
    {
      id: "ux",
      title: {
        ja: "技術を直感的な体験へ落とし込むUX設計力",
        en: "User-Centered UX Design Connecting Tech to Daily Use",
      },
      description: {
        ja: "技術の新しさだけで終わらせず、使う人の認知負荷をどう下げるか、どうすれば自然に使えるかを重視して設計します。機能的な正しさだけでなく、空間の制約や人の感覚に寄り添うUI・インタラクションへとつなげます。",
        en: "Looking beyond technical novelty, I prioritize lowering cognitive load and making interactions feel natural. I design interfaces that go beyond pure functionality to respect physical constraints and human sensibility.",
      },
    },
    {
      id: "workflows",
      title: {
        ja: "制約を見極め、チームを前進させる仕組みづくり",
        en: "Practical Problem-Solving & Shared Workflows",
      },
      description: {
        ja: "ハードウェアの物理的制約や開発リードタイム、チーム内の技術的ギャップに対し、先回りしてボトルネックを整理します。疎結合な設計や、非エンジニアでも直感的にパラメータを調整できる環境づくりなど、仕組みの工夫で課題を解決しプロジェクトを進めます。",
        en: "Anticipating bottlenecks—whether hardware constraints, manufacturing lead times, or skill gaps within a team. I resolve issues through clean architecture and shared workflows, such as intuitive tuning tools for non-engineers, keeping projects moving smoothly.",
      },
    },
  ],
};

export const timelineSection = {
  heading: {
    ja: "Timeline",
    en: "Timeline",
  },
  items: [
    {
      date: "2023.10",
      categories: ["Certification"],
      text: {
        ja: "ITパスポート試験 合格",
        en: "Passed Information Technology Passport Examination (IP)",
      },
    },
    {
      date: "2024.02",
      categories: ["Release"],
      text: {
        ja: "Android向け2D脱出ゲーム『Illustration Room』を単独開発・Google Playにて一般公開",
        en: 'Independently developed and published 2D escape game "Illustration Room" on Google Play',
      },
    },
    {
      date: "2024.06",
      categories: ["Research"],
      text: {
        ja: "早期研究室配属制度（ラボワーク）により x-lab へ配属",
        en: "Joined x-lab via early lab assignment program",
      },
    },
    {
      date: "2024.09",
      categories: ["Award"],
      text: {
        ja: "ヒューマンインタフェース学会主催 学生コンテスト（SICHI 2024）最優秀賞 受賞（作品：EchoKey）",
        en: 'Grand Prize at HIS Student Contest (SICHI 2024) for "EchoKey"',
      },
    },
    {
      date: "2025.04",
      categories: ["Research"],
      text: {
        ja: "卒業研究（人をセンサとして利用する環境評価に向けた耳装着型デバイスの提案）を本格始動",
        en: "Initiated undergraduate thesis research on an ear-worn device for environmental evaluation using humans as sensors",
      },
    },
    {
      date: "2025.05",
      categories: ["Certification"],
      text: {
        ja: "基本情報技術者試験 合格",
        en: "Passed Fundamental Information Technology Engineer Examination (FE)",
      },
    },
    {
      date: "2025.09",
      categories: ["Award"],
      text: {
        ja: "ヒューマンインタフェース学会主催 学生コンテスト（SICHI 2025）企業賞 受賞（作品：DistrActive）",
        en: 'Corporate Award at HIS Student Contest (SICHI 2025) for "DistrActive"',
      },
    },
    {
      date: "2026.03",
      categories: ["Internship"],
      text: {
        ja: "株式会社Studist 長期インターンシップ開始（R&D部門 XR・AIアプリ開発）",
        en: "Started long-term R&D internship at Studist Inc. (XR & AI application development)",
      },
    },
    {
      date: "2026.03",
      categories: ["Award"],
      text: {
        ja: "青山学院大学 理工学部 卒業論文発表会 学科奨励賞 受賞",
        en: "Department Encouragement Award for Undergraduate Thesis, Aoyama Gakuin University",
      },
    },
    {
      date: "2026.04",
      categories: ["Education"],
      text: {
        ja: "青山学院大学 理工学研究科（大学院）進学",
        en: "Enrolled in Graduate School of Science and Engineering, Aoyama Gakuin University",
      },
    },
    {
      date: "2026.08 - 09",
      categories: ["Internship"],
      text: {
        ja: "ソニー株式会社 職場密着型インターンシップ参加（2週間）",
        en: "Completed 2-week workplace internship at Sony Corporation",
      },
    },
    {
      date: "2026.09 - 10",
      categories: ["Internship"],
      text: {
        ja: "富士通Japan株式会社 長期実践型インターンシップ参加（2ヶ月間）",
        en: "Completed 2-month practical internship at Fujitsu Japan Limited",
      },
    },
  ] as TimelineEntry[],
};

export const worksList: WorkItem[] = [
  {
    slug: "sichi2025",
    featured: true,
    title: {
      ja: "DistrActive：意識的な非集中状態の観測",
      en: "DistrActive: Observing Intentional Distraction States",
    },
    badge: {
      ja: "SICHI 2025 企業賞 受賞",
      en: "SICHI 2025 Corporate Award",
    },
    category: {
      ja: "Student Contest / VR & Bio-Sensing",
      en: "Student Contest / VR & Bio-Sensing",
    },
    techStack: ["Unity", "C#", "Python", "EEG", "OSC", "Meta Quest 3"],
    videoPath: "/movie/sichi2025_demo.mp4",
    summary: {
      ja: "集中するほど的が縮小し、意識的にリラックスすることで的が拡大する逆説的VRダーツシステム。唯一のUnityエンジニアとしてゲーム基盤を独力実装し、非エンジニアもInspector上で直感的にバランス調整できる共通環境を構築しました。",
      en: "A paradoxical VR darts system where the target shrinks during concentration and expands when relaxing. Built core mechanics as the sole Unity engineer and created custom Inspector tools for non-engineers to tune parameters.",
    },
    detail: {
      background: {
        ja: "現代の過剰な集中（過集中）による疲労に対し、意図的に集中を解くことでパフォーマンスを維持する「積極的な非集中」に着目し、脳波（EEG）から非集中状態を定量的に観測・支援するVRダーツシステムを開発しました。「ダーツを当てるには集中が必要だが、集中するほど的が縮小し、リラックスすると拡大する」という逆説的ギミックの実現にあたり、2ヶ月の限られた期間内で、Unityの専門知識を持たないメンバーとの技術的ギャップによりゲームバランス調整の議論と試行錯誤が停滞する課題に直面しました。",
        en: 'To combat fatigue caused by hyper-focus, we developed a VR darts system that observes and supports "intentional distraction" using real-time EEG data. The core paradox—where concentrating shrinks the target and relaxing expands it—required delicate balance tuning. Within a tight 2-month schedule, a technical gap between myself and non-engineer teammates initially slowed down parameter discussions and playtesting.',
      },
      approach: {
        ja: "チーム唯一のUnityエンジニアとして、ゲーム全体の基盤機能、ダーツの物理判定・点数計算ロジック、およびPythonで解析した脳波データをOSC通信でリアルタイム反映するデータパイプラインを独力で実装しました。さらに、技術に詳しくないメンバーでもUnity Inspector（管理画面）上で脳波の閾値や的の縮小率を直感的に調整できる共通コンポーネントを自作し、全員がVRゴーグルを被ってその場で試行錯誤できる開発フローを確立しました。",
        en: "As the sole Unity engineer on the team, I independently built the core game architecture, dart collision/scoring logic, and a real-time data pipeline streaming Python-analyzed EEG data via OSC. Furthermore, I built custom Unity Inspector tools allowing non-engineer members to intuitively adjust EEG thresholds and target scaling rates while playtesting in VR.",
      },
      outcome: {
        ja: "調整環境の共通化によりチーム全員が共通言語で議論できるようになり、納得感のあるジレンマ体験へと昇華させた結果、SICHI 2025にて企業賞を受賞しました。専門性の高い技術を扱うときほど、周囲を巻き込むための仕組みづくり（開発環境の共通化）がプロダクトの完成度を左右することを学びました。",
        en: "Shared tuning tools enabled the whole team to iterate using a common language, elevating the paradoxical gameplay and earning the Corporate Award at SICHI 2025. I learned that when handling complex technologies, building accessible workflows for teammates is critical to maximizing product quality.",
      },
      links: [
        {
          label: { ja: "公式ページ", en: "Official Page" },
          url: "https://sites.google.com/view/sichi/sichi2025?authuser=0",
        },
        {
          label: { ja: "研究室論文ページ", en: "Lab Paper" },
          url: "https://dl.x-lab.team/papers/56",
        },
        {
          label: { ja: "研究室note解説記事", en: "Article (note)" },
          url: "https://note.com/xlab_agu/n/n64fd4058e526",
        },
      ],
    },
  },
  {
    slug: "sichi2024",
    featured: true,
    title: {
      ja: "EchoKey：ヒアラブルデバイスの耳音響認証を利用した穴形状識別による様々なアプリケーションの提案",
      en: "EchoKey: Hearable Acoustic Authentication & Hole-Shape Recognition Applications",
    },
    badge: {
      ja: "SICHI 2024 最優秀賞 受賞",
      en: "SICHI 2024 Grand Prize",
    },
    category: {
      ja: "Student Contest / Hearable & HCI",
      en: "Student Contest / Hearable & HCI",
    },
    techStack: ["Python", "Acoustic Signal Processing", "Hearable Device", "Dart", "Flutter"],
    videoPath: "https://www.youtube.com/embed/YJVtM-0OyHY",
    summary: {
      ja: "耳音響認証技術を用いて耳穴を塞ぐ際の穴形状を識別し、個人認証とデバイス操作を同時に行うヒアラブルアプリケーション。早期配属制度を活用し、企画立案から選択式クイズ等のアプリ実装までを完遂し最優秀賞を受賞しました。",
      en: "A hearable application using ear acoustic authentication to verify identity and recognize hole shapes for device control. Contributed from ideation to implementing interactive quiz apps via early lab assignment, winning the Grand Prize.",
    },
    detail: {
      background: {
        ja: "ヒアラブルデバイスにおける耳音響認証技術を応用し、耳穴を塞ぐ際の物理的な穴形状の差異を音の反響特性によって識別することで、個人認証とデバイス操作を同時に行う新しいインタラクションを提案しました。早期研究室配属制度（ラボワーク）を利用して配属された直後での挑戦であり、当初は実装の引き出しが少ないという制約がありました。",
        en: "Applying ear acoustic authentication on hearable devices, we proposed a novel interaction that recognizes physical hole shapes when covering the ear canal, simultaneously achieving user authentication and device control. Joining the lab early via the lab-work program, I took on this challenge despite initially having limited implementation experience.",
      },
      approach: {
        ja: "企画・案出しの段階から主体的に参画し、「技術の凄さだけでなくユーザーがどう楽しむか」というUX視点でアプリケーションの具体化に貢献しました。不足していた知識を徹底的な調査と試行で補い、穴形状の識別結果を直感的な回答アクションへと結びつける「選択式クイズ」等のアプリケーション実装を完遂しました。",
        en: "I actively contributed from the ideation phase with a UX-first perspective on how users would enjoy the technology beyond its technical novelty. Through intensive research and prototyping, I implemented interactive applications such as a multiple-choice quiz that mapped recognized hole shapes to intuitive input actions.",
      },
      outcome: {
        ja: "技術の有用性を誰にでも直感的に伝わる体験へと落とし込んだ点が評価され、SICHI 2024にて最優秀賞を受賞しました。未経験の領域であっても、ユーザー体験を起点に泥臭く実装をやり抜くことで価値を生み出せる自信を得ました。",
        en: "Recognized for translating acoustic sensing into an intuitive user experience, our project won the Grand Prize at SICHI 2024. This experience proved that starting from user experience and persistently executing implementation can create high impact even in unfamiliar domains.",
      },
      links: [
        {
          label: { ja: "公式ページ", en: "Official Page" },
          url: "https://sites.google.com/view/sichi/sichi2024?authuser=0",
        },
        {
          label: { ja: "研究室論文ページ", en: "Lab Paper" },
          url: "https://dl.x-lab.team/papers/24",
        },
      ],
    },
  },
  {
    slug: "escape-game",
    featured: true,
    title: {
      ja: "Illustration Room（Android向け2D脱出ゲーム）",
      en: "Illustration Room (Android 2D Escape Game)",
    },
    badge: {
      ja: "Google Play 公開中",
      en: "Published on Google Play",
    },
    category: {
      ja: "Mobile Application",
      en: "Mobile Application",
    },
    techStack: ["Unity", "C#", "Google Play", "AdMob"],
    imagePath: "/images/escape-main.png",
    summary: {
      ja: "企画・イラスト制作・ロジック設計からGoogle Playストアへの一般公開・運用までを単独で完遂（2024年2月公開）。20種類以上のアイテム・ギミックの整合性を保つフラグ管理システムを自作しました。",
      en: "Independently planned, illustrated, engineered, and published on Google Play (Feb 2024). Built a custom flag-management system to maintain state consistency across 20+ items and gimmicks.",
    },
    detail: {
      background: {
        ja: "「自分の手で企画から設計・実装・ストアリリース・運用までの一連のプロダクト開発プロセスをすべて完遂する」ことを目標に、スマートフォン向け2D脱出ゲームの個人開発に挑戦しました。20種類以上のアイテムや謎解きギミックが複雑に絡み合うため、進行状態（フラグ）の不整合による進行不能バグを防ぐ堅牢な状態管理が課題でした。",
        en: "Aiming to complete the entire product lifecycle independently—from planning and illustration to engineering, store release, and operation—I developed a 2D mobile escape game. Managing state consistency across 20+ interconnected items and puzzles without soft-lock bugs was a key architectural challenge.",
      },
      approach: {
        ja: "イラスト素材の制作からUnity（C#）によるゲームロジック実装、ヒント機能・AdMob広告の組み込み、Google Play Developer Consoleでの審査・リリース対応まですべて単独で行いました。アイテム取得・使用・ギミック解除の状態遷移を一元管理するフラグ管理システムを自作し、拡張性とバグ耐性の高い設計を実現しました。",
        en: "I independently handled everything from creating illustrations and coding game logic in Unity (C#) to integrating hint systems, AdMob ads, and Google Play store submission. I built a centralized flag-management system to govern item acquisition and puzzle states cleanly.",
      },
      outcome: {
        ja: "2024年2月にGoogle Playストアでの一般公開を達成しました。開発して終わりにせず、リリース後の不具合修正アップデートやストア運用まで経験したことで、エンドユーザーに届ける責任感と完遂力を身につけました。",
        en: "Achieved public release on Google Play in February 2024. Experiencing post-launch bug-fix updates and store operations instilled a strong sense of ownership in delivering polished software to end-users.",
      },
      links: [
        {
          label: { ja: "Google Play", en: "Google Play" },
          url: "https://play.google.com/store/apps/details?id=com.creampan.illustrationroom",
        },
      ],
    },
  },
  {
    slug: "rubiks-cube",
    featured: false,
    title: {
      ja: "ルービックキューブ解法解説・タイマーWebサイト",
      en: "Rubik's Cube Tutorial & Timer Web Application",
    },
    category: {
      ja: "Web Application",
      en: "Web Application",
    },
    techStack: ["HTML", "CSS", "JavaScript", "Cookie", "Netlify"],
    imagePath: "/images/rubiks-main.png",
    summary: {
      ja: "特技であるルービックキューブの解法手順や歴史を論理的に構造化し、記録保存付きタイマーとともに一般公開したWebアプリ。",
      en: "A public web app structuring Rubik's Cube algorithms and history alongside a persistent timer powered by Cookies.",
    },
    detail: {
      background: {
        ja: "特技であるルービックキューブの解法手順の整理とタイム計測の効率化、および初心者にも論理的思考の楽しさを伝えることを目的に開発したWebアプリケーションです。",
        en: "Developed to organize speedcubing algorithms, streamline solve-time tracking, and introduce beginners to the logical thinking behind solving the Rubik's Cube.",
      },
      approach: {
        ja: "HTML / CSS / JavaScript を用いて軽量かつ直感的に操作できるUIを構築しました。ブラウザ上で即座に計測できるタイマー機能に加え、Cookieを活用したベストタイム・履歴のローカル保存機能を実装し、Netlifyにて一般公開しました。",
        en: "Built a lightweight, intuitive interface using HTML, CSS, and JavaScript. Implemented an instant browser-based timer with Cookie-backed local record persistence, and deployed the site publicly via Netlify.",
      },
      outcome: {
        ja: "日常の関心事や「自分や周囲が欲しい仕組み」をモダンなWeb技術で素早く形にして公開するプロトタイピング力とアウトプット習慣の原点となった作品です。",
        en: "This project established my habit of rapidly turning everyday interests into publicly accessible web tools through hands-on prototyping.",
      },
      links: [
        {
          label: { ja: "公開サイト (Live Demo)", en: "Live Demo" },
          url: "https://rubik-s.netlify.app/",
        },
      ],
    },
  },
  {
    slug: "maze-game",
    featured: false,
    title: {
      ja: "迷路自動生成3Dアクションゲーム",
      en: "Procedural 3D Maze Action Game",
    },
    category: {
      ja: "Game Development",
      en: "Game Development",
    },
    techStack: ["Unity", "C#", "Netlify"],
    imagePath: "/images/maze-main.png",
    summary: {
      ja: "プレイするたびに迷路構造がアルゴリズムによって自動生成・変化する3Dアクションゲーム。",
      en: "A 3D action game featuring procedural maze generation that dynamically changes the layout on every playthrough.",
    },
    detail: {
      background: {
        ja: "固定マップのゲームでは一度クリアするとルートを暗記してしまいリプレイ性が低下するという課題に対し、プレイするたびに構造が変化する3Dアクションゲームを制作しました。",
        en: "To overcome the low replayability of static maps where players memorize routes, I created a 3D action game whose maze structure regenerates dynamically on every playthrough.",
      },
      approach: {
        ja: "Unity / C# を用い、スタートからゴールまでの到達可能性を保証しつつ壁・通路を自動生成するアルゴリズムを実装しました。3D空間における一人称／三人称の視点制御、衝突判定、およびブラウザ上で手軽に遊べるWebGLビルド・Netlify公開までを一貫して行いました。",
        en: "Using Unity and C#, I implemented a procedural maze-generation algorithm guaranteeing solvable paths, along with 3D player movement, collision detection, and WebGL deployment on Netlify.",
      },
      outcome: {
        ja: "アルゴリズムによる空間の動的生成と、3D空間におけるプレイヤーの視認性・操作感のバランス設計の基礎を習得しました。",
        en: "Gained foundational skills in procedural spatial generation and balancing player visibility and controls in 3D environments.",
      },
      links: [
        {
          label: { ja: "公開サイト (Live Demo)", en: "Live Demo" },
          url: "https://maze-eat.netlify.app/",
        },
      ],
    },
  },
  {
    slug: "typing-game",
    featured: false,
    title: {
      ja: "タイピングゲーム『麵打（めんだ）』",
      en: 'Typing Game "Menda"',
    },
    category: {
      ja: "Game Development",
      en: "Game Development",
    },
    techStack: ["Unity", "C#", "Netlify"],
    imagePath: "/images/menda-main.png",
    summary: {
      ja: "「シュルレアリスム」をテーマに制作したPC向けローマ字タイピング練習アプリ。",
      en: "A PC romaji typing practice game built with Unity around a surrealist theme.",
    },
    detail: {
      background: {
        ja: "単調になりがちなPC向けローマ字タイピング練習に、独自のビジュアル表現とゲーム性を掛け合わせることで、楽しみながら継続できる体験を目指して開発しました。",
        en: "Designed to make PC romaji typing practice engaging and repeatable by combining typing mechanics with unique visual storytelling.",
      },
      approach: {
        ja: "「シュルレアリスム」をテーマに独自の世界観を演出するとともに、日本語ローマ字入力特有の複数入力パターン（例：「し」に対する si / shi、「ん」の処理など）を柔軟に許容・判定するタイピングエンジンをUnity（C#）で実装し、WebGL形式で公開しました。",
        en: 'Crafted around a surrealist theme, I engineered a flexible romaji input parser in Unity (C#) supporting multiple valid keystroke sequences (e.g., "si" and "shi") with responsive UI feedback, deployed as a WebGL app.',
      },
      outcome: {
        ja: "ユーザーの多様な入力クセをストレスなく受け入れる入力判定ロジックの設計と、世界観を含めたUI/UX演出の重要性を学びました。",
        en: "Learned the importance of forgiving input-parsing logic that accommodates varied user typing habits alongside cohesive visual UX.",
      },
      links: [
        {
          label: { ja: "公開サイト (Live Demo)", en: "Live Demo" },
          url: "https://men-da.netlify.app/",
        },
      ],
    },
  },
];

export function getWorkBySlug(slug: string): WorkItem | undefined {
  return worksList.find((work) => work.slug === slug);
}

export const worksSectionLabels = {
  featuredHeading: {
    ja: "Featured Works",
    en: "Featured Works",
  },
  featuredSubheading: {
    ja: "公に発表・リリース済みの主力プロダクト",
    en: "Published & Award-Winning Flagship Projects",
  },
  archiveHeading: {
    ja: "Archive Works",
    en: "Archive Works",
  },
  archiveSubheading: {
    ja: "プロトタイピング・個人制作習作",
    en: "Prototypes & Personal Creations",
  },
  viewDetails: {
    ja: "詳細を見る",
    en: "View Details",
  },
  playVideo: {
    ja: "動画を再生",
    en: "Play video",
  },
  noMedia: {
    ja: "メディアなし",
    en: "No Media Available",
  },
  detailBlocks: {
    background: {
      ja: "1. 背景・課題",
      en: "1. Background & Challenge",
    },
    approach: {
      ja: "2. 技術的工夫・担当役割",
      en: "2. Technical Approach & Role",
    },
    outcome: {
      ja: "3. 成果・学び",
      en: "3. Outcome & Key Takeaways",
    },
    links: {
      ja: "4. 関連リンク",
      en: "4. Links",
    },
    techStack: {
      ja: "使用技術",
      en: "Tech Stack",
    },
    backToHome: {
      ja: "Homeに戻る",
      en: "Back to Home",
    },
    categoryPrefix: {
      ja: "Category",
      en: "Category",
    },
  },
};

export const experienceSection = {
  heading: {
    ja: "Experience",
    en: "Experience",
  },
  items: [
    {
      id: "studist",
      company: {
        ja: "株式会社Studist",
        en: "Studist Inc.",
      },
      period: {
        ja: "2026.03 - Present",
        en: "2026.03 - Present",
      },
      role: {
        ja: "長期インターンシップ（R&D部門 XR・AIアプリケーション開発エンジニア）",
        en: "Long-Term Internship (R&D Division, XR & AI Application Engineer)",
      },
      description: {
        ja: "スマートグラス（Android XR / XREAL）を用いた現場作業支援アプリケーションのプロトタイピングに従事。両手が塞がる現場環境を想定したUI設計や、実運用を見据えたコンポーネント設計・技術検証を担当。",
        en: "Engaged in prototyping field-work support applications using smart glasses (Android XR / XREAL). Responsible for UI design tailored to hands-free environments and component architecture for practical deployment.",
      },
    },
    {
      id: "fujitsu-japan",
      company: {
        ja: "富士通Japan株式会社",
        en: "Fujitsu Japan Limited",
      },
      period: {
        ja: "2026.09 - 2026.10（2ヶ月間）",
        en: "2026.09 - 2026.10 (2 Months)",
      },
      role: {
        ja: "長期実践型インターンシップ（社会インフラ向けシステム構築・運用業務体験）",
        en: "2-Month Practical Internship (Social Infrastructure System Engineering & Operations)",
      },
      description: {
        ja: "公共・防災領域におけるシステム設計・構築・テスト・運用保守の現場プロセスを体験し、社会インフラに求められる堅牢性と品質担保の観点を習得。",
        en: "Experienced end-to-end system design, construction, testing, and operations in public/disaster-prevention domains, mastering reliability and quality assurance standards for social infrastructure.",
      },
      hasFujitsuBadge: true,
    },
    {
      id: "sony",
      company: {
        ja: "ソニー株式会社",
        en: "Sony Corporation",
      },
      period: {
        ja: "2026.08 - 2026.09（2週間）",
        en: "2026.08 - 2026.09 (2 Weeks)",
      },
      role: {
        ja: "職場密着型インターンシップ",
        en: "2-Week Workplace Internship",
      },
      description: {
        ja: "Android（Kotlin）を用いた新規アプリケーションの企画・UI設計からプロトタイプ実装、社内ユーザーテストによるアジャイルな改善サイクルまでを一貫して経験。",
        en: "Experienced the full cycle from ideation and UI design to Android (Kotlin) prototyping and iterative improvements via internal user testing.",
      },
    },
  ] as ExperienceEntry[],
  badgeLabels: {
    verifiedTitle: {
      ja: "Official Open Badge Verified",
      en: "Official Open Badge Verified",
    },
    badgeCaption: {
      ja: "富士通Japan インターンシップ修了オープンバッジ",
      en: "Fujitsu Japan Internship Completion Open Badge",
    },
    clickToEnlarge: {
      ja: "クリックで拡大",
      en: "Click to enlarge",
    },
    openPdf: {
      ja: "オープンバッジ証明書 (PDF) を開く",
      en: "View Certificate (PDF)",
    },
    placeholderDesc: {
      ja: "2ヶ月間の社会インフラ領域インターンシップ修了認定オープンバッジ",
      en: "Certified completion of the 2-month social infrastructure systems internship",
    },
    closeModal: {
      ja: "閉じる",
      en: "Close",
    },
  },
};

export const researchSection = {
  heading: {
    ja: "Research",
    en: "Research",
  },
  themeLabel: {
    ja: "研究テーマ",
    en: "Research Theme",
  },
  theme: {
    ja: "人をセンサとして利用する環境評価に向けた耳装着型デバイスの提案",
    en: "Proposal of an Ear-Worn Device for Environmental Evaluation Using Humans as Sensors",
  },
  overviewLabel: {
    ja: "研究概要",
    en: "Overview",
  },
  overview: {
    ja: "従来の固定式環境センサでは把握が難しい「環境が個人に与える身体的負荷」を評価するため、人の生理反応そのものを環境の出力として捉えるHCIアプローチの研究を行っています。",
    en: "To evaluate the physical load an environment places on individuals—which conventional stationary sensors cannot capture—I research an HCI approach that treats human physiological responses as environmental outputs.",
  },
  stackLabel: {
    ja: "垂直統合の技術スタック（Full-Stack Implementation Scope）",
    en: "Full-Stack Implementation Scope",
  },
  layers: [
    {
      title: "Hardware / Firmware",
      items: [
        "KiCad (Rigid / Flex PCB Design)",
        "Fusion 360 (3D Enclosure)",
        "C++ / Arduino / ESP32 (I2C, BLE)",
      ],
    },
    {
      title: "Software / Data Pipeline",
      items: [
        "Web Bluetooth API",
        "JavaScript / HTML / CSS / Chart.js (Real-time Visualization)",
        "Python / Flask (Signal Processing & Analysis)",
      ],
    },
  ],
};

export const achievementsSection = {
  heading: {
    ja: "Achievements",
    en: "Achievements",
  },
  awardsTitle: {
    ja: "Awards",
    en: "Awards",
  },
  awards: [
    {
      date: "2026.03",
      title: {
        ja: "青山学院大学 理工学部 卒業論文発表会 学科奨励賞 受賞",
        en: "Department Encouragement Award for Undergraduate Thesis, Aoyama Gakuin University",
      },
    },
    {
      date: "2025.09",
      title: {
        ja: "ヒューマンインタフェース学会主催 学生コンテスト（SICHI 2025）企業賞 受賞",
        en: "Corporate Award, HIS Student Contest (SICHI 2025)",
      },
      workSlug: "sichi2025",
    },
    {
      date: "2024.09",
      title: {
        ja: "ヒューマンインタフェース学会主催 学生コンテスト（SICHI 2024）最優秀賞 受賞",
        en: "Grand Prize, HIS Student Contest (SICHI 2024)",
      },
      workSlug: "sichi2024",
    },
  ],
  certificationsTitle: {
    ja: "Certifications",
    en: "Certifications",
  },
  certifications: [
    {
      date: "2025.05",
      title: {
        ja: "基本情報技術者試験 合格",
        en: "Fundamental Information Technology Engineer Examination (FE)",
      },
    },
    {
      date: "2023.10",
      title: {
        ja: "ITパスポート試験 合格",
        en: "Information Technology Passport Examination (IP)",
      },
    },
  ],
  workLinkLabel: {
    ja: "対象作品の詳細",
    en: "View Project Details",
  },
};

export const skillsSection = {
  heading: {
    ja: "Skills & Archive Works",
    en: "Skills & Archive Works",
  },
  coreTitle: {
    ja: "Core Skills",
    en: "Core Skills",
  },
  coreSubtitle: {
    ja: "実践・プロダクト開発レベル",
    en: "Production & Product Development",
  },
  coreCategories: [
    {
      title: "Software / XR",
      skills: [
        "C# (Unity / XR Interaction Toolkit / XREAL SDK)",
        "Kotlin (Android)",
        "C++ (Arduino / ESP32)",
      ],
    },
    {
      title: "Web / Frontend",
      skills: [
        "TypeScript / JavaScript (Next.js / React)",
        "HTML / CSS",
        "Chart.js (Real-time Visualization)",
        "Web Bluetooth API",
      ],
    },
    {
      title: "Backend / Data Analysis",
      skills: ["Python (Flask / Signal Processing / ML)"],
    },
    {
      title: "Hardware / CAD",
      skills: ["KiCad (Rigid / Flex PCB Design)", "Fusion 360 (3D CAD)"],
    },
    {
      title: "Architecture / Tools",
      skills: [
        "REST API / Loosely Coupled Design",
        "Binary Packet Design",
        "Git / GitHub",
        "Linux",
      ],
    },
  ],
  subTitle: {
    ja: "Sub Skills",
    en: "Sub Skills",
  },
  subSubtitle: {
    ja: "講義・基礎レベル",
    en: "Coursework & Foundational Knowledge",
  },
  subSkills: [
    "Ruby / Ruby on Rails",
    "Java",
    "C",
    "MySQL",
    "R",
    "Matlab",
  ],
};

export const contactSection = {
  heading: {
    ja: "Contact",
    en: "Contact",
  },
  items: [
    {
      label: { ja: "Email", en: "Email" },
      display: socialLinks.email,
      href: `mailto:${socialLinks.email}`,
      external: false,
    },
    {
      label: { ja: "GitHub", en: "GitHub" },
      display: socialLinks.github,
      href: socialLinks.github,
      external: true,
    },
    {
      label: { ja: "Qiita", en: "Qiita" },
      display: socialLinks.qiita,
      href: socialLinks.qiita,
      external: true,
    },
    {
      label: { ja: "Zenn", en: "Zenn" },
      display: socialLinks.zenn,
      href: socialLinks.zenn,
      external: true,
    },
  ],
};
