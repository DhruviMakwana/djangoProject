/**
 * Store slider slides 2–3 only (slide 1 = CMS jewellery hero).
 * High-quality fashion banners — local files from download_slider_images.py
 */
export const STORE_BANNER_SLIDES = [
  "/images/store/calvin-klein-banner.jpg",
  "/images/store/calvin-klein-banner-2.jpg",
];

export const STORE_BANNER_ALTS = {
  "/images/store/calvin-klein-banner.jpg": "Premium fashion and apparel at Magneto The Mall",
  "/images/store/calvin-klein-banner-2.jpg": "Curated style and luxury retail at Magneto",
};

export function storeBannerSlideKey(url) {
  const value = String(url || "");
  const slideMatch = value.match(/slide(\d+)_(\d+)/i);
  if (slideMatch) return `slide${slideMatch[1]}_${slideMatch[2]}`.toLowerCase();
  const file = value.split("/").pop()?.split("?")[0]?.toLowerCase() || "";
  return file || value.toLowerCase();
}
