import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The root layout lives under app/[lang], so 404s need their own document.
    globalNotFound: true,
  },
};

export default nextConfig;
