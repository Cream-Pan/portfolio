import "@/app/globals.css";
import { PortfolioProvider } from "@/app/context/PortfolioContext";
import { Navbar } from "@/app/components/Navbar";
import { SITE_URL, socialLinks } from "@/app/data/portfolioData";
import type { Language } from "@/app/lib/i18n";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "石井貴翔",
  alternateName: ["石井 貴翔", "Takato Ishii"],
  url: SITE_URL,
  image: `${SITE_URL}/images/character.png`,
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

// 初回描画の前に保存済みのテーマを当て、ちらつきを防ぐ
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
  } catch (e) {}
})();
`;

/** 日本語・英語それぞれのルートレイアウトが共通で使う <html> 全体 */
export function RootDocument({
  lang,
  children,
}: {
  lang: Language;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={lang}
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
      <body className="antialiased">
        <PortfolioProvider>
          <Navbar lang={lang} />
          <div className="pt-16">{children}</div>
        </PortfolioProvider>
      </body>
    </html>
  );
}
