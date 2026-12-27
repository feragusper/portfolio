import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Analytics from "@/components/Analytics";
import TopBar from "@/components/TopBar";
import { isLang, LANGS } from "@/content/types";
import { LangProvider } from "@/lib/client";
import { fontVars } from "@/lib/fonts";
import { SITE_URL } from "@/lib/routes";
import "../globals.css";
import "../chapters.css";
import "../life.css";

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
          <TopBar />
          {children}
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
