"use client";

import { useEffect, useRef, useState } from "react";
import { ME } from "@/content/profile";
import type { Lang } from "@/content/types";
import { UI } from "@/content/ui";

/** The email address. A click copies it and says so. */
export default function Email({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(button: HTMLElement) {
    try {
      await navigator.clipboard.writeText(ME.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2500);
    } catch {
      // The browser refused: leave the address selected, ready to copy by hand.
      getSelection()?.selectAllChildren(button);
    }
  }

  return (
    <div>
      <button className="site__mail" type="button" aria-describedby="copy" onClick={(e) => copy(e.currentTarget)} data-umami-event="social-click" data-umami-event-network="email">{ME.email}</button>
      <span className="site__copy" id="copy" role="status" data-done={copied || undefined}>{copied ? UI.copied[lang] : UI.copy[lang]}</span>
    </div>
  );
}
