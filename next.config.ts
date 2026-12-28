import type { NextConfig } from "next";

/** Old CV addresses that people may still have. */
const OLD_CVS = { short: "cv", full: "cv-ats", ats: "cv-ats" };

const nextConfig: NextConfig = {
  redirects: async () => Object.entries(OLD_CVS).map(([old, now]) => ({
    source: `/cv/fernando-perez-${old}.pdf`, destination: `/cv/fernando-perez-${now}-en.pdf`, permanent: false,
  })),
  experimental: {
    // The root layout lives under app/[lang], so 404s need their own document.
    globalNotFound: true,
  },
};

export default nextConfig;
