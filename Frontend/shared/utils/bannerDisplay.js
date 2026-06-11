import { resolveImageUrl } from "./resolveImageUrl";
import { PAGE_HERO_BANNERS } from "@/shared/config/pageHeroBanners";

/** Whether the hero should render text/content on the banner (vs image-only). */
export function showBannerContent(hero, defaultValue = true) {
  if (!hero) return false;
  if (typeof hero.show_banner_content === "boolean") {
    return hero.show_banner_content;
  }
  return defaultValue;
}

/**
 * Banner image from CMS only (banner_image_url or legacy image_url).
 * No frontend static fallbacks — upload or seed via Django admin.
 */
export function resolveHeroBannerUrl(hero, pageId = null) {
  const fallback =
    pageId && PAGE_HERO_BANNERS[pageId] ? PAGE_HERO_BANNERS[pageId] : null;
  if (!hero) return fallback;
  return (
    resolveImageUrl(hero.banner_image_url) ||
    resolveImageUrl(hero.image_url) ||
    fallback
  );
}

/** @deprecated Prefer <HeroBackdrop /> — kept for gradual migration */
export function heroBgStyle(hero) {
  const src = resolveHeroBannerUrl(hero);
  if (!src) return undefined;
  return { backgroundImage: `url("${src}")` };
}
