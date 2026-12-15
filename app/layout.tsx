import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PortfolioProvider } from "@/app/context/PortfolioContext";
import { Navbar } from "@/app/components/Navbar";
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
  title: "Takato Ishii | Portfolio",
  description: "石井貴翔 (Takato Ishii) - Portfolio",
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "Takato Ishii | Portfolio",
    description: "石井貴翔のポートフォリオ",
    url: "https://takato-ishii.vercel.app/",
    siteName: "Takato Ishii Portfolio",
    locale: "ja_JP",
    type: "website",
  },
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
