import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PortfolioProvider } from "@/app/context/PortfolioContext";
import { Navbar } from "@/app/components/Navbar";
import { SITE_URL, socialLinks } from "@/app/data/portfolioData";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "石井貴翔 (Takato Ishii) | ポートフォリオ",
    template: "%s | 石井貴翔 (Takato Ishii)",
  },
  description:
    "青山学院大学 理工学研究科（x-lab）所属のエンジニア 石井貴翔（Takato Ishii）のポートフォリオ。HCI・耳装着型デバイス研究、XR・Web・モバイルアプリ開発、ハードウェアからソフトウェアまで一貫した制作実績を掲載しています。",
  keywords: [
    "石井貴翔",
    "石井 貴翔",
    "Takato Ishii",
    "青山学院大学",
    "x-lab",
    "HCI",
    "XR",
    "Unity",
    "Android",
    "ポートフォリオ",
  ],
  authors: [{ name: "石井貴翔", url: SITE_URL }],
  creator: "石井貴翔",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.png",
  },
  verification: {
    google: "1lER07Lu4N5LUlvf8SMolHoYSDaP3_YhF1fFMvt-BFc",
  },
  openGraph: {
    title: "石井貴翔 (Takato Ishii) | ポートフォリオ",
    description:
      "青山学院大学 理工学研究科（x-lab）所属のエンジニア 石井貴翔（Takato Ishii）のポートフォリオ。",
    url: SITE_URL,
    siteName: "石井貴翔 (Takato Ishii) | Portfolio",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/icon.png",
        alt: "石井貴翔 (Takato Ishii) Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "石井貴翔 (Takato Ishii) | ポートフォリオ",
    description:
      "青山学院大学 理工学研究科（x-lab）所属のエンジニア 石井貴翔（Takato Ishii）のポートフォリオ。",
    images: ["/icon.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "石井貴翔",
  alternateName: ["石井 貴翔", "Takato Ishii"],
  url: SITE_URL,
  image: `${SITE_URL}/icon.png`,
  jobTitle: "Graduate Student / Software & Hardware Engineer",
  affiliation: {
    "@type": "Organization",
    name: "青山学院大学 理工学研究科 (Computer Human Interaction Lab. / x-lab)",
    url: socialLinks.xlab,
  },
  sameAs: [
    socialLinks.github,
    socialLinks.qiita,
    socialLinks.zenn,
    socialLinks.xlab,
  ],
  knowsAbout: [
    "Human-Computer Interaction",
    "XR",
    "Unity",
    "Embedded Systems",
    "Web Development",
    "Android",
  ],
};

const themeInitScript = `
(function() {
  try {
    var theme = localStorage.getItem('portfolio-theme');
    if (theme === 'light') {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    }
    var lang = localStorage.getItem('portfolio-lang');
    if (lang === 'en' || lang === 'ja') {
      document.documentElement.lang = lang;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className="dark scroll-smooth"
      style={{ colorScheme: "dark" }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PortfolioProvider>
          <Navbar />
          <div className="pt-16">{children}</div>
        </PortfolioProvider>
      </body>
    </html>
  );
}
