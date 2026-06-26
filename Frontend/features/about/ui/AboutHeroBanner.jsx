"use client";

import HeroBackdrop from "@/shared/components/HeroBackdrop";
import PageBannerSlider from "@/shared/components/PageBannerSlider";
import {
  hasBannerImages,
  shouldUseBannerSlider,
  shouldUseContentOverBanner,
} from "@/shared/utils/bannerDisplay";

/** About CMS hero — full text hero when checkbox is on; image-only slider when off. */
export default function AboutHeroBanner({ hero, bannerSlides = [] }) {
  const heroData = hero || {};

  const showContentHero = shouldUseContentOverBanner(heroData, bannerSlides, {
    contentDefault: true,
  });
  const showBannerSlider =
    hasBannerImages(heroData, bannerSlides) &&
    shouldUseBannerSlider(heroData, bannerSlides, { contentDefault: true }) &&
    !showContentHero;

  if (showBannerSlider) {
    return (
      <PageBannerSlider
        pageId="about"
        hero={heroData}
        bannerSlides={bannerSlides}
        className="about-page-banner page-image-banner"
        srHeading={
          heroData.title?.replace(/<[^>]+>/g, " ") || "About Avinash Magneto The Mall"
        }
        alt="About Avinash Magneto The Mall, Raipur"
      />
    );
  }

  if (!showContentHero && !heroData.title && !heroData.lead) {
    return null;
  }

  return (
    <section className="about-hero" aria-label="About Avinash Magneto Mall">
      <HeroBackdrop hero={heroData} className="about-hero-bg" />
      <div className="about-hero-scrim" aria-hidden="true" />
      <div className="about-hero-mesh" aria-hidden="true" />
      <div className="about-hero-inner">
        <div className="about-hero-row">
          {heroData.eyebrow ? (
            <span className="about-hero-eyebrow">{heroData.eyebrow}</span>
          ) : null}
          {heroData.pill ? <span className="about-hero-pill">{heroData.pill}</span> : null}
        </div>
        {heroData.title ? (
          <h1
            className="about-hero-title"
            dangerouslySetInnerHTML={{ __html: heroData.title }}
          />
        ) : (
          <h1 className="about-hero-title">About Avinash Magneto The Mall</h1>
        )}
        {heroData.lead ? <p className="about-hero-lead">{heroData.lead}</p> : null}
        {heroData.btn1_text ? (
          <div className="about-hero-actions">
            <a
              href={heroData.btn1_link || "/contact"}
              className="about-hero-btn about-hero-btn--primary"
            >
              {heroData.btn1_text}
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}
