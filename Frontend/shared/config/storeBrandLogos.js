/**
 * Official store brand logos — synced from magneto_backend/data/store_logos.json
 * via scripts/download_store_logos.py
 */
import storeLogosManifest from "./storeLogos.manifest.json";

function slugify(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeKey(name) {
  return String(name || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const LOGO_BY_KEY = Object.entries(storeLogosManifest || {}).reduce((acc, [name, path]) => {
  acc[normalizeKey(name)] = path;
  acc[slugify(name)] = path;
  return acc;
}, {});

/**
 * Resolve a brand logo path for store cards (official-site style).
 */
export function resolveStoreBrandLogo(brandName) {
  if (!brandName) return null;

  const key = normalizeKey(brandName);
  if (LOGO_BY_KEY[key]) return LOGO_BY_KEY[key];

  const slug = slugify(brandName);
  if (LOGO_BY_KEY[slug]) return LOGO_BY_KEY[slug];

  for (const [manifestName, path] of Object.entries(storeLogosManifest || {})) {
    const mk = normalizeKey(manifestName);
    if (mk.includes(key) || key.includes(mk)) return path;
  }

  return null;
}
