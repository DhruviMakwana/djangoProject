/** Shared SEO constants — Avinash Magneto The Mall, Raipur */

import { MALL_BRAND_NAME } from "@/shared/config/mallBrand";

export const SITE_NAME = `${MALL_BRAND_NAME} Raipur`;

// =============================================================================
// SITE_URL — only ONE line below should be active
// BLOCK A — LIVE: https://www.magnetothemall.com  (Status: OFF)
// BLOCK B — DEV:  http://localhost:3000          (Status: ON)
// =============================================================================
// export const SITE_URL = "https://www.magnetothemall.com";  // BLOCK A — LIVE
export const SITE_URL = "http://localhost:3000"; // BLOCK B — DEV (active now)
export const SITE_LOCALE = "en_IN";
export const SITE_DESCRIPTION =
  "Avinash Magneto The Mall on G.E. Road, Raipur — 120+ brands, food court, PVR Cinemas, events, and family entertainment. Open 11 AM – 10 PM daily.";

export const DEFAULT_OG_IMAGE = "/brand/avinash-magneto-logo.png";

/** All public routes for sitemap.xml */
export const PUBLIC_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/store", priority: 0.9, changeFrequency: "weekly" },
  { path: "/food-zone", priority: 0.9, changeFrequency: "weekly" },
  { path: "/movies", priority: 0.85, changeFrequency: "weekly" },
  { path: "/events", priority: 0.85, changeFrequency: "weekly" },
  { path: "/fun-games", priority: 0.8, changeFrequency: "monthly" },
  { path: "/clubroom", priority: 0.85, changeFrequency: "monthly" },
  { path: "/mall-map", priority: 0.75, changeFrequency: "monthly" },
  { path: "/services", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
  { path: "/pr-media", priority: 0.7, changeFrequency: "weekly" },
  { path: "/offers", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
];

export function absoluteUrl(path = "") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

function socialImages(imagePath = DEFAULT_OG_IMAGE) {
  const url = imagePath.startsWith("http") ? imagePath : absoluteUrl(imagePath);
  return [{ url, width: 1200, height: 630, alt: SITE_NAME }];
}

/** Root layout metadata (Next.js app/layout.jsx) */
export const rootMetadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${MALL_BRAND_NAME} Raipur | Shopping, Dining & Entertainment`,
    template: `%s | ${MALL_BRAND_NAME} Raipur`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${MALL_BRAND_NAME} Raipur | Shopping, Dining & Entertainment`,
    description: SITE_DESCRIPTION,
    images: socialImages(),
  },
  twitter: {
    card: "summary_large_image",
    title: `${MALL_BRAND_NAME} Raipur | Shopping, Dining & Entertainment`,
    description: SITE_DESCRIPTION,
    images: [absoluteUrl(DEFAULT_OG_IMAGE)],
  },
  icons: {
    icon: [{ url: "/brand/logo-mark.png", sizes: "32x32", type: "image/png" }],
    shortcut: ["/brand/logo-mark.png"],
    apple: [{ url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

/** Per-page metadata (Next.js page.jsx exports) */
export function pageMetadata({
  title,
  description,
  keywords = [],
  path = "",
  noIndex = false,
  ogImage = DEFAULT_OG_IMAGE,
}) {
  const url = absoluteUrl(path || "/");
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const uniqueKeywords = keywords.length ? [...new Set(keywords.filter(Boolean))] : [];

  const meta = {
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      url,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type: "website",
      images: socialImages(ogImage),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      images: [ogImage.startsWith("http") ? ogImage : absoluteUrl(ogImage)],
    },
  };

  if (title) meta.title = title;
  if (description) {
    meta.description = description;
    meta.openGraph.description = description;
    meta.twitter.description = description;
  }
  if (uniqueKeywords.length) meta.keywords = uniqueKeywords;

  return meta;
}
