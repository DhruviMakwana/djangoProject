import type { NextConfig } from "next";

// #############################################################################
//
//   HOW TO USE THIS FILE
//
//   Only ONE djangoOrigin block should be active.
//   Only ONE images.remotePatterns block should be active.
//
//   LOCAL DEV  →  BLOCK B active (as it is now)
//   LIVE VPS   →  comment BLOCK B, uncomment BLOCK A
//
// #############################################################################

// =============================================================================
// BLOCK A — LIVE (https://www.magnetothemall.com)
// Status: OFF (commented) — turn ON before VPS deploy
// =============================================================================
//
// const djangoOrigin =
//   process.env.NEXT_PUBLIC_DJANGO_ORIGIN?.replace(/\/$/, "") ||
//   "https://www.magnetothemall.com";

// =============================================================================
// BLOCK B — DEV (http://127.0.0.1:8000)
// Status: ON (active now)
// =============================================================================

const djangoOrigin =
  process.env.NEXT_PUBLIC_DJANGO_ORIGIN?.replace(/\/$/, "") ||
  "http://127.0.0.1:8000";

const nextConfig: NextConfig = {
  // Put title/description/OG tags inside <head> in View Source (not streamed after body).
  // Required because generateMetadata() fetches CMS SEO from Django before rendering head.
  htmlLimitedBots: /.*/,

  async rewrites() {
    return [
      {
        source: "/media/:path*",
        destination: `${djangoOrigin}/media/:path*`,
      },
    ];
  },

  async redirects() {
    return [
      { source: "/clubroom", destination: "/office", permanent: true },
      { source: "/clubroom/enquire", destination: "/office/enquire", permanent: true },
      {
        source: "/clubroom/offices/enquire",
        destination: "/office/offices/enquire",
        permanent: true,
      },
      { source: "/offices", destination: "/office#offices", permanent: true },
      { source: "/offices/enquire", destination: "/office/offices/enquire", permanent: true },
    ];
  },

  experimental: {
    optimizePackageImports: ["@/shared", "@/features"],
  },

  onDemandEntries: {
    maxInactiveAge: 25 * 60 * 1000,
    pagesBufferLength: 5,
  },

  images: {
    remotePatterns: [
      // BLOCK A — LIVE images (Status: OFF)
      // {
      //   protocol: "https",
      //   hostname: "www.magnetothemall.com",
      //   pathname: "/media/**",
      // },

      // BLOCK B — DEV images (Status: ON)
      {
        protocol: "http",
        hostname: "127.0.0.1",
        pathname: "/media/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/media/**",
      },
    ],
  },
};

export default nextConfig;
