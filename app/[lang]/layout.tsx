import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Analytics from "@/components/Analytics";
import TopBar from "@/components/TopBar";
import { isLang, LANGS } from "@/content/types";
import { UI } from "@/content/ui";
import { LangProvider } from "@/lib/client";
import { fontVars } from "@/lib/fonts";
import { SITE_URL } from "@/lib/routes";
import "../globals.css";
import "../chapters.css";
import "../life.css";
import "../summary.css";
import "../contact.css";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

export const dynamicParams = false;
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body className={`site ${fontVars}`}>
        <LangProvider lang={lang}>
          <a className="skip" href="#main">{UI[lang].nav.skip}</a>
          <TopBar />
          {children}
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
