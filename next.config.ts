import type { NextConfig } from "next";

const TEN_DAYS_SECONDS = 60 * 60 * 24 * 10; // 864000 seconds
const THIRTY_DAYS_SECONDS = 60 * 60 * 24 * 30; // 2592000 seconds

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    tenDays: {
      stale: TEN_DAYS_SECONDS,
      revalidate: TEN_DAYS_SECONDS,
      expire: THIRTY_DAYS_SECONDS,
    },
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
      {
        source: "/north-star.svg",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${TEN_DAYS_SECONDS}, stale-while-revalidate=86400`,
          },
        ],
      },
      {
        source: "/favicon.ico",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${TEN_DAYS_SECONDS}, stale-while-revalidate=86400`,
          },
        ],
      },
      {
        source: "/:path*.mp3.mpeg",
        headers: [
          { key: "Content-Type", value: "audio/mpeg" },
        ],
      },
    ];
  },
};

export default nextConfig;
