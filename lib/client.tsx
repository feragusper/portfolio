"use client";

import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";
import type { Lang } from "@/content/types";
import { UI, type Ui } from "@/content/ui";

const LangContext = createContext<Lang>("es");

/** The language always comes from the URL (/es, /en). */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = (): Lang => useContext(LangContext);
export const useUi = (): Ui => UI[useLang()];

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** Hydration-safe reduced motion check. */
export function useCalm(): boolean {
  return useSyncExternalStore(subscribeMotion, () => window.matchMedia(QUERY).matches, () => false);
}
