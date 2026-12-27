import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Summary from "@/components/Summary";
import { isLang } from "@/content/types";
import { pageMetadata } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/resumen">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return pageMetadata(lang, "summary");
}

export default function Page() {
  return <Summary />;
}
