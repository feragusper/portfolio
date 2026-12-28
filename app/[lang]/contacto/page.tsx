import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import { isLang } from "@/content/types";
import { pageMetadata } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/contacto">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return pageMetadata(lang, "contact");
}

export default function Page() {
  return <main id="main" tabIndex={-1}><Contact page /></main>;
}
