import { resolveImageUrl } from "./resolveImageUrl";

function resolveBannerSource(raw) {
  if (!raw || typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return resolveImageUrl(trimmed) || trimmed;
}

export function bannerSourceKey(src) {
  if (!src) return null;
  try {
    if (src.startsWith("http://") || src.startsWith("https://")) {
      return new URL(src).pathname;
    }
  } catch {
    /* keep relative path */
  }
  return src.split("?")[0];
}

/** Banner carousel fields only (excludes hero `image_url` — that is copy-section art, not a slide). */
const HERO_SLIDER_FIELD_NAMES = [
  "banner_img_url",
  "banner_image_url",
  "banner_image_2_url",
  "banner_image_3_url",
  "image1_url",
  "image2_url",
  "image3_url",
];

/** All hero image fields — backdrop may fall back to `image_url` when no banner is set. */
const HERO_BANNER_FIELD_NAMES = [
  ...HERO_SLIDER_FIELD_NAMES,
  "image_url",
];

/** Hero images + CMS PageBannerSlide rows → unique list for banner slider. */
export function collectBannerSlides(hero, bannerSlides = [], defaultAlt = "") {
  const seen = new Set();
  const out = [];

  const push = (rawSrc, alt) => {
    const src = resolveBannerSource(rawSrc);
    const key = bannerSourceKey(src);
    if (!src || !key || seen.has(key)) return;
    seen.add(key);
    out.push({ src, alt: alt || defaultAlt });
  };

  if (hero) {
    for (const field of HERO_SLIDER_FIELD_NAMES) {
      push(hero[field], defaultAlt);
    }
  }

  for (const slide of bannerSlides) {
    push(slide?.img_url || slide?.image_url, slide?.alt_text || defaultAlt);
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

/** First hero banner image (for single-image backdrops). */
export function resolveHeroBannerUrl(hero) {
  if (!hero) return null;
  for (const field of HERO_BANNER_FIELD_NAMES) {
    const src = resolveBannerSource(hero[field]);
    if (src) return src;
  }
  return null;
}

/** @deprecated Prefer <HeroBackdrop /> — kept for gradual migration */
export function heroBgStyle(hero) {
  const src = resolveHeroBannerUrl(hero);
  if (!src) return undefined;
  return { backgroundImage: `url("${src}")` };
}
