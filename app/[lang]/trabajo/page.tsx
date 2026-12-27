import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Story from "@/components/story/Story";
import { isLang } from "@/content/types";
import { pageMetadata } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/trabajo">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return pageMetadata(lang, "work");
}

export default function Page() {
  return <Story />;
}
