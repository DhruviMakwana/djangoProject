"use client";

import ContentOverBanner from "@/shared/components/ContentOverBanner";
import PageBannerSlider from "@/shared/components/PageBannerSlider";
import {
  hasBannerImages,
  showBannerContent,
} from "@/shared/utils/bannerDisplay";

function ClubroomHeroCopy({ heroData }) {
  return (
    <>
      {(heroData.pill1 || heroData.pill2) && (
        <div className="club-hero-pills">
          {heroData.pill1 ? <span className="club-hero-pill">{heroData.pill1}</span> : null}
          {heroData.pill1 && heroData.pill2 ? (
            <span className="club-hero-dot" aria-hidden="true" />
          ) : null}
          {heroData.pill2 ? (
            <span className="club-hero-pill club-hero-pill--dim">{heroData.pill2}</span>
          ) : null}
        </div>
      )}
      <h1 className="club-hero-title">
        {heroData.title_prefix ? `${heroData.title_prefix} ` : null}
        <span className="club-hero-glow">{heroData.title_glow || "Office & Space"}</span>
      </h1>
      {heroData.lead ? <p className="club-hero-lead">{heroData.lead}</p> : null}
    </>
  );
}

const contentOverlayConfig = (heroData) => ({
  scrimClassName: "club-hero-scrim",
  innerClassName: "club-hero-inner",
  children: <ClubroomHeroCopy heroData={heroData} />,
});

/**
 * Office & Space hero — when show_banner_content is on, text is ALWAYS layered on the banner
 * (single image, multi-slide carousel, or no image).
 */
export default function ClubroomHeroBanner({ hero, bannerSlides = [] }) {
  const heroData = hero || {};
  const showText = showBannerContent(heroData, true);
  const srHeading = `${heroData.title_prefix || "Magneto"} ${heroData.title_glow || "Office & Space"}`;

  if (!hasBannerImages(heroData, bannerSlides)) {
    if (!showText) return null;
    return (
      <ContentOverBanner
        hero={heroData}
        className="club-hero"
        bgClassName="club-hero-bg"
        scrimClassName="club-hero-scrim"
        innerClassName="club-hero-inner"
        ariaLabel="Magneto Office and Space"
      >
        <ClubroomHeroCopy heroData={heroData} />
      </ContentOverBanner>
    );
  }

  return (
    <PageBannerSlider
      pageId="clubroom"
      hero={heroData}
      bannerSlides={bannerSlides}
      className="clubroom-page-banner page-image-banner"
      srHeading={srHeading}
      alt="Office and Space at Avinash Magneto The Mall, Raipur"
      ariaLabel="Magneto Office and Space"
      contentOverlay={showText ? contentOverlayConfig(heroData) : null}
    />
  );
}

export function isClubroomBannerOnly(hero, bannerSlides = []) {
  const heroData = hero || {};
  return hasBannerImages(heroData, bannerSlides) && !showBannerContent(heroData, true);
}
