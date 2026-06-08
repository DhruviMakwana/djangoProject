import { getDjangoPublicOrigin } from "@/core/config/env";
import { pickGalleryImage } from "@/shared/config/galleryImages";

const BROKEN_PATTERNS = ["pexels.com", "unsplash.com", "tmdb.org"];

function resolvePptPublicPath(src) {
  const match = String(src).match(/(slide\d+_\d+)/i);
  if (!match) return null;
  const base = match[1].toLowerCase();
  if (base === "slide07_1") return "/images/ppt/slide07_1.png";
  if (base === "slide06_1") return "/images/ppt/slide06_1.jpg";
  if (base === "slide09_1") return "/images/ppt/slide09_1.jpg";
  if (base === "slide02_1") return "/images/ppt/slide02_1.jpg";
  const extMatch = String(src).match(/\.(jpe?g|png|webp)$/i);
  const ext = extMatch ? extMatch[0].toLowerCase() : ".png";
  return `/images/ppt/${base}${ext}`;
}

function looksBrokenPath(src) {
  const low = src.toLowerCase();
  if (low.includes("images/ppt/") || /slide\d+_\d+/.test(low)) {
    return false;
  }
  return BROKEN_PATTERNS.some((p) => low.includes(p));
}

/**
 * Normalize CMS/API image paths for Next.js (media URL, relative, or public static).
 */
export function resolveImageUrl(src, fallbackPool, fallbackIndex = 0) {
  if (!src || typeof src !== "string") {
    return fallbackPool ? pickGalleryImage(fallbackPool, fallbackIndex) : null;
  }
  const trimmed = src.trim();
  if (!trimmed) {
    return fallbackPool ? pickGalleryImage(fallbackPool, fallbackIndex) : null;
  }
  const apiOrigin = getDjangoPublicOrigin();

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    if (looksBrokenPath(trimmed)) {
      return fallbackPool ? pickGalleryImage(fallbackPool, fallbackIndex) : trimmed;
    }
    try {
      const parsed = new URL(trimmed);
      if (parsed.pathname.startsWith("/media/")) {
        return parsed.pathname;
      }
    } catch {
      /* keep absolute URL */
    }
    return trimmed;
  }

  if (trimmed.startsWith("/media/")) {
    return trimmed;
  }

  if (trimmed.startsWith("/images/")) {
    return trimmed;
  }

  const pptPath = resolvePptPublicPath(trimmed);
  if (pptPath) {
    return pptPath;
  }

  // CMS uploads named like slide08_1.jpg → serve demo PPT assets from /images/ppt/
  if (/slide\d+_\d+/i.test(trimmed)) {
    const fromUpload = resolvePptPublicPath(trimmed);
    if (fromUpload) return fromUpload;
  }

  // CMS copies official gallery into /media/uploads/ — serve from Next public when possible
  if (
    trimmed.includes("food-gallery") ||
    trimmed.includes("store-gallery") ||
    trimmed.includes("offices-gallery") ||
    trimmed.includes("guestrooms-gallery") ||
    trimmed.includes("fun-games-banner") ||
    trimmed.includes("food-zone-banner") ||
    trimmed.includes("store-shopping-banner") ||
    trimmed.includes("clubroom-banner") ||
    trimmed.includes("movies-banner")
  ) {
    const basename = trimmed.split("/").pop().split("?")[0];
    return `/images/official/${basename}`;
  }

  if (looksBrokenPath(trimmed)) {
    return fallbackPool ? pickGalleryImage(fallbackPool, fallbackIndex) : null;
  }

  if (trimmed.startsWith("uploads/") || trimmed.startsWith("images/")) {
    return `/media/${trimmed.replace(/^\//, "")}`;
  }

  if (trimmed.startsWith("/")) {
    return `${apiOrigin}${trimmed}`;
  }

  return `${apiOrigin}/media/${trimmed}`;
}
