import { unstable_noStore as noStore } from "next/cache";
import { getServerPublicClient } from "@/core/api/publicClient";

/** Load CMS SEO for a page key (server-side). Returns null when not configured. */
export async function fetchPageSeo(pageKey) {
  noStore();

  try {
    const api = getServerPublicClient();
    const data = await api.getPageSeo(pageKey);
    if (!data || typeof data !== "object") return null;
    return data;
  } catch {
    return null;
  }
}
