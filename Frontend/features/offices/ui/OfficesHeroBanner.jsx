"use client";

import ContentOverBanner from "@/shared/components/ContentOverBanner";
import PageBannerSlider from "@/shared/components/PageBannerSlider";
import {
  hasBannerImages,
  shouldUseBannerSlider,
  shouldUseContentOverBanner,
} from "@/shared/utils/bannerDisplay";

const heroCopy = (hero) => (
  <>
    <span className="offices-kicker">{hero?.kicker}</span>
    <h1 className="offices-hero-title">{hero?.title}</h1>
    <p className="offices-hero-lead">{hero?.lead}</p>
    <div className="offices-hero-actions">
      {hero?.btn1_text ? (
        <a href={hero.btn1_link} className="offices-btn offices-btn--primary">
          {hero.btn1_text}
        </a>
      ) : null}
      {hero?.btn2_text ? (
        <a href={hero.btn2_link} className="offices-btn offices-btn--ghost">
          {hero.btn2_text}
        </a>
      ) : null}
    </div>
  </>
);

/** Offices CMS hero — image-only slider or text-over-banner when checkbox is on. */
export default function OfficesHeroBanner({ hero, bannerSlides = [] }) {
  if (!hero && !hasBannerImages(hero, bannerSlides)) {
    return null;
  }

  const showContentHero = shouldUseContentOverBanner(hero, bannerSlides, {
    contentDefault: false,
  });
  const showBannerSlider =
    hasBannerImages(hero, bannerSlides) &&
    shouldUseBannerSlider(hero, bannerSlides, { contentDefault: false }) &&
    !showContentHero;

  if (showBannerSlider) {
    return (
      <PageBannerSlider
        pageId="offices"
        hero={hero}
        bannerSlides={bannerSlides}
        className="offices-page-banner page-image-banner"
        srHeading={hero?.title || "Magneto Offices & Workspaces, Raipur"}
        alt="Magneto Offices and workspaces at Avinash Magneto The Mall, Raipur"
      />
    );
  }

  if (!showContentHero) {
    return null;
  }

  return (
    <ContentOverBanner
      hero={hero}
      className="offices-hero"
      bgClassName="offices-hero-bg"
      scrimClassName="offices-hero-scrim"
      innerClassName="offices-hero-inner offices-container"
      ariaLabel="Magneto Offices"
    >
      {heroCopy(hero)}
    </ContentOverBanner>
  );
}
