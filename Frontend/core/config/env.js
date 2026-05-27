/** @returns {string} Base URL for Django `/api` (no trailing slash). */
export function getPublicApiBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim() || "http://127.0.0.1:8000";
  const base = raw.replace(/\/$/, "");
  return base.endsWith("/api") ? base : `${base}/api`;
}

/** Origin for static files and `/media/` (no trailing slash). */
export function getDjangoPublicOrigin() {
  const raw = process.env.NEXT_PUBLIC_DJANGO_ORIGIN?.trim();
  if (raw) return raw.replace(/\/$/, "");
  try {
    const u = new URL(getPublicApiBaseUrl());
    return `${u.protocol}//${u.host}`;
  } catch {
    return "http://127.0.0.1:8000";
  }
}
