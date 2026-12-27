"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { track } from "@/lib/umami";

const WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
const SCRIPT_SRC =
  process.env.NEXT_PUBLIC_UMAMI_SRC ?? "https://cloud.umami.is/script.js";

const SCROLL_MILESTONES = [25, 50, 75, 100];
export default function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    if (!WEBSITE_ID) return;

    // Scroll depth: fire once per milestone per page view
    const reached = new Set<number>();
    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const percent = (window.scrollY / scrollable) * 100;
      for (const milestone of SCROLL_MILESTONES) {
        if (percent >= milestone && !reached.has(milestone)) {
          reached.add(milestone);
          track("scroll-depth", { percent: milestone });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Section views: fire once per [data-section] when 10% visible.
    // The nomad chapter scrolls sideways and reports its own stops.
    const seen = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.section;
          if (id && entry.isIntersecting && !seen.has(id)) {
            seen.add(id);
            track("section-view", { section: id });
          }
        }
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll("[data-section]").forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [pathname]);

  if (!WEBSITE_ID) return null;

  return (
    <Script
      src={SCRIPT_SRC}
      data-website-id={WEBSITE_ID}
      strategy="afterInteractive"
    />
  );
}
