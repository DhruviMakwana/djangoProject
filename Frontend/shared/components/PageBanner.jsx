"use client";

import PageBannerSlider from "@/shared/components/PageBannerSlider";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import {
  shouldUseBannerSlider,
  shouldUseContentOverBanner,
} from "@/shared/utils/bannerDisplay";

/**
 * Page hero — auto slider when multiple CMS images exist (like Store).
 * Single image + show_banner_content → text over banner.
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
  const useSlider = shouldUseBannerSlider(hero, bannerSlides, {
    contentDefault,
    alwaysSlider,
  });
  const useContent = shouldUseContentOverBanner(hero, bannerSlides, {
    contentDefault,
    alwaysSlider,
  });

  if (useSlider) {
    return (
      <PageBannerSlider
        pageId={pageId}
        hero={hero}
        bannerSlides={bannerSlides}
        className={className}
        srHeading={srHeading}
        alt={alt}
        ariaLabel={ariaLabel}
      />
    );
  }

  if (useContent && contentOverBanner) {
    const { children, ...rest } = contentOverBanner;
    return (
      <ContentOverBanner hero={hero} {...rest}>
        {children}
      </ContentOverBanner>
    );
  }

  return null;
}
