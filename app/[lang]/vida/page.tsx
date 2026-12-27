import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Life from "@/components/life/Life";
import { isLang } from "@/content/types";
import { pageMetadata } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/vida">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return pageMetadata(lang, "life");
}

export default function Page() {
  return <Life />;
}
