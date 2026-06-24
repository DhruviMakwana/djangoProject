import { unstable_noStore as noStore } from "next/cache";
import { pageMetadata } from "./siteMetadata";
import { PAGE_SEO_ROUTES } from "./pageSeoDefaults";
import { fetchPageSeo } from "./fetchPageSeo";

/**
 * Build Next.js metadata for a route — CMS fields only (no hardcoded fallbacks).
 * @param {string} pageKey — e.g. "home", "store", "food_zone"
 */
export async function buildPageMetadata(pageKey) {
  noStore();

  const route = PAGE_SEO_ROUTES[pageKey];
  if (!route) {
    throw new Error(`Unknown SEO page key: ${pageKey}`);
  }

  const cms = await fetchPageSeo(pageKey);

  const title = (cms?.meta_title || "").trim();
  const description = (cms?.meta_description || "").trim();
  const keywords = Array.isArray(cms?.keywords)
    ? cms.keywords.map((k) => String(k).trim()).filter(Boolean)
    : [];

  return pageMetadata({
    title,
    description,
    keywords,
    path: route.path,
  });
}
