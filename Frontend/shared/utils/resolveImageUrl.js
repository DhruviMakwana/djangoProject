import { getDjangoPublicOrigin } from "@/core/config/env";

/**
 * Normalize CMS/API image paths — serves from Django media only (no /images/ public fallbacks).
 */
export function resolveImageUrl(src) {
  if (!src || typeof src !== "string") return null;

  const trimmed = src.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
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

  if (trimmed.startsWith("uploads/")) {
    return `/media/${trimmed.replace(/^\//, "")}`;
  }

  if (trimmed.startsWith("/")) {
    const apiOrigin = getDjangoPublicOrigin();
    return `${apiOrigin}${trimmed}`;
  }

  return `/media/${trimmed.replace(/^\//, "")}`;
}
