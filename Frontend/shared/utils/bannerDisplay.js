import { resolveImageUrl } from "./resolveImageUrl";

/** Hero primary + CMS extra slides → unique list for banner slider. */
export function collectBannerSlides(hero, bannerSlides = [], defaultAlt = "") {
  const seen = new Set();
  const out = [];

  const push = (src, alt) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    out.push({ src, alt: alt || defaultAlt });
  };

  push(resolveHeroBannerUrl(hero), defaultAlt);

  for (const slide of bannerSlides) {
    push(
      resolveImageUrl(slide?.img_url || slide?.image_url),
      slide?.alt_text || defaultAlt
    );
  }

  return out;
}

/** Whether the hero should render text/content on the banner (vs image-only). */
export function showBannerContent(hero, defaultValue = true) {
  if (!hero) return false;
  if (typeof hero.show_banner_content === "boolean") {
    return hero.show_banner_content;
  }
  return defaultValue;
}

/** Banner image from CMS only (banner_image_url or legacy image_url). */
export function resolveHeroBannerUrl(hero) {
  if (!hero) return null;
  return (
    resolveImageUrl(hero.banner_image_url) ||
    resolveImageUrl(hero.image_url) ||
    null
  );
}

/** @deprecated Prefer <HeroBackdrop /> — kept for gradual migration */
export function heroBgStyle(hero) {
  const src = resolveHeroBannerUrl(hero);
  if (!src) return undefined;
  return { backgroundImage: `url("${src}")` };
}
