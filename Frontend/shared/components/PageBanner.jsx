"use client";

import ContentOverBanner from "@/shared/components/ContentOverBanner";
import PageBannerSlider from "@/shared/components/PageBannerSlider";
import {
  hasBannerImages,
  shouldUseBannerSlider,
  shouldUseContentOverBanner,
} from "@/shared/utils/bannerDisplay";

/**
 * Page hero — banner slider for images; optional text overlay when show_banner_content is on.
 */
export default function PageBanner({
  pageId,
  hero,
  bannerSlides = [],
  alt = "",
  srHeading,
  className,
  ariaLabel,
  contentDefault = false,
  alwaysSlider = false,
  contentOverBanner = null,
}) {
  const useOverlay = shouldUseContentOverBanner(hero, bannerSlides, {
    contentDefault,
    alwaysSlider,
  });
  const useSlider = shouldUseBannerSlider(hero, bannerSlides, {
    contentDefault,
    alwaysSlider,
  });

  // CMS text-on-banner (checkbox on) — works with or without a banner image uploaded
  if (useOverlay && contentOverBanner && (!hasBannerImages(hero, bannerSlides) || !useSlider)) {
    return (
      <ContentOverBanner
        hero={hero}
        className={contentOverBanner.className}
        bgClassName={contentOverBanner.bgClassName}
        scrimClassName={contentOverBanner.scrimClassName}
        innerClassName={contentOverBanner.innerClassName}
        ariaLabel={contentOverBanner.ariaLabel || ariaLabel}
      >
        {contentOverBanner.children}
      </ContentOverBanner>
    );
  }

  if (!hasBannerImages(hero, bannerSlides)) {
    return null;
  }

  if (!useSlider && !useOverlay) {
    return null;
  }

  const overlay =
    useOverlay && contentOverBanner
      ? {
          scrimClassName: contentOverBanner.scrimClassName,
          innerClassName: contentOverBanner.innerClassName,
          children: contentOverBanner.children,
        }
      : null;

  return (
    <PageBannerSlider
      pageId={pageId}
      hero={hero}
      bannerSlides={bannerSlides}
      className={className}
      srHeading={srHeading}
      alt={alt}
      ariaLabel={ariaLabel}
      contentOverlay={overlay}
    />
  );
}
