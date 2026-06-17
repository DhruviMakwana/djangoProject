import { resolveImageUrl } from "./resolveImageUrl";

/** Hero primary + secondary image + CMS extra slides → unique list for banner slider. */
export function collectBannerSlides(hero, bannerSlides = [], defaultAlt = "") {
  const seen = new Set();
  const out = [];

  const push = (src, alt) => {
    if (!src || seen.has(src)) return;
    seen.add(src);
    out.push({ src, alt: alt || defaultAlt });
  };

  if (hero) {
    push(resolveImageUrl(hero.banner_image_url), defaultAlt);
    push(resolveImageUrl(hero.image_url), defaultAlt);
  }

  for (const slide of bannerSlides) {
    push(
      resolveImageUrl(slide?.img_url || slide?.image_url),
      slide?.alt_text || defaultAlt
    );
  }

  return out;
}

export function hasBannerImages(hero, bannerSlides = [], defaultAlt = "") {
  return collectBannerSlides(hero, bannerSlides, defaultAlt).length > 0;
}

export function hasMultipleBannerImages(hero, bannerSlides = [], defaultAlt = "") {
  return collectBannerSlides(hero, bannerSlides, defaultAlt).length > 1;
}

/**
 * Store-style carousel when multiple images exist, or single image-only banner.
 */
export function shouldUseBannerSlider(
  hero,
  bannerSlides = [],
  { contentDefault = false, alwaysSlider = false } = {}
) {
  if (!hasBannerImages(hero, bannerSlides)) return false;
  if (alwaysSlider) return true;
  if (hasMultipleBannerImages(hero, bannerSlides)) return true;
  return !showBannerContent(hero, contentDefault);
}

/** Whether to render text-over-banner hero (single image + CMS content on banner). */
export function shouldUseContentOverBanner(
  hero,
  bannerSlides = [],
  { contentDefault = false, alwaysSlider = false } = {}
) {
  if (!hero || alwaysSlider) return false;
  if (!showBannerContent(hero, contentDefault)) return false;
  return !hasMultipleBannerImages(hero, bannerSlides);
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
