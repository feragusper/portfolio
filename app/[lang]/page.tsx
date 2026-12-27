import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/components/Home";
import { isLang } from "@/content/types";
import { pageMetadata } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return pageMetadata(lang, "home");
}

export default function Page() {
  return <Home />;
}
