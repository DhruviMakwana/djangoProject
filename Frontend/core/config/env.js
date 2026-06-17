// #############################################################################
//
//   HOW TO USE THIS FILE
//
//   Fallback values when NEXT_PUBLIC_* env vars are not set.
//   Only ONE block below should be active.
//
//   LOCAL DEV  →  BLOCK B active (as it is now)
//   LIVE VPS   →  comment BLOCK B, uncomment BLOCK A
//
// #############################################################################

// =============================================================================
// BLOCK A — LIVE (https://www.magnetothemall.com)
// Status: OFF (commented)
// =============================================================================
//
// const DEFAULT_API_ORIGIN = "https://www.magnetothemall.com";
// const DEFAULT_DJANGO_ORIGIN = "https://www.magnetothemall.com";

// =============================================================================
// BLOCK B — DEV (http://127.0.0.1:8000)
// Status: ON (active now)
// =============================================================================

const DEFAULT_API_ORIGIN = "http://127.0.0.1:8000";
const DEFAULT_DJANGO_ORIGIN = "http://127.0.0.1:8000";

/** @returns {string} Base URL for Django `/api` (no trailing slash). */
export function getPublicApiBaseUrl() {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim() || DEFAULT_API_ORIGIN;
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
    return DEFAULT_DJANGO_ORIGIN;
  }
}
