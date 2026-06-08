/**
 * Use CMS link when valid; otherwise fall back to an in-site route.
 */
export function resolveHref(link, fallback = "/") {
  if (!link) return fallback;
  const trimmed = String(link).trim();
  if (!trimmed || trimmed === "#" || trimmed === "#!") return fallback;
  return trimmed;
}
