import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bimo Aryo Tedjo — Portfolio | Fresh Graduate Management Business",
  description:
    "Portofolio profesional Bimo Aryo Tedjo, Fresh Graduate Management Business dari Universitas Esa Unggul & Ex-Intern BPJS Ketenagakerjaan.",
  openGraph: {
    title: "Bimo Aryo Tedjo — Portfolio | Management & Business Development",
    description:
      "Portofolio profesional Bimo Aryo Tedjo, Fresh Graduate Management Business dari Universitas Esa Unggul & Ex-Intern BPJS Ketenagakerjaan.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t==='dark'){document.documentElement.classList.add('dark');}var l=localStorage.getItem('lang');if(l){document.documentElement.lang=l;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 antialiased selection:bg-neutral-800 selection:text-white dark:selection:bg-neutral-200 dark:selection:text-neutral-900 transition-colors duration-300">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {children}
      </body>
    </html>
  );
}
