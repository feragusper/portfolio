import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NomadChapter from "@/components/nomad/NomadChapter";
import { isLang } from "@/content/types";
import { pageMetadata } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/laburo">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return pageMetadata(lang, "work");
}

export default function Page() {
  return <NomadChapter />;
}
