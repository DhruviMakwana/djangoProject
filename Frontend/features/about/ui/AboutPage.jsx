"use client";

import { useEffect } from "react";
import { useAboutData } from "../state/useAboutData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import PageImageBanner from "@/shared/components/PageImageBanner";
import HeroBackdrop from "@/shared/components/HeroBackdrop";
import GalleryImage from "@/shared/components/GalleryImage";
import { showBannerContent } from "@/shared/utils/bannerDisplay";
import AboutHighlightBlock from "./AboutHighlightBlock";

export default function AboutPage() {
  const {
    hero,
    overviewFootnote,
    overviewMetrics,
    excellenceMetrics,
    splits,
    highlightSections,
    isLoading,
  } = useAboutData();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".about-io");
    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.07 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [isLoading]);

  if (isLoading) {
    return <BrandPageLoading label="Loading about" />;
  }

  const heroData = hero || {};
  const imageOnly = hero ? !showBannerContent(hero, true) : false;

  return (
    <main className={`about-page${imageOnly ? " about-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="about"
          hero={heroData}
          className="about-page-banner page-image-banner"
          srHeading={hero?.title?.replace(/<[^>]+>/g, " ") || "About Magneto The Mall"}
          alt="About Magneto The Mall, Raipur"
        />
      ) : (
        <section className="about-hero" aria-label="About Magneto Mall">
          <HeroBackdrop hero={heroData} className="about-hero-bg" />
          <div className="about-hero-scrim" aria-hidden="true" />
          <div className="about-hero-mesh" aria-hidden="true" />
          <div className="about-hero-inner">
            <div className="about-hero-row">
              {hero?.eyebrow ? <span className="about-hero-eyebrow">{hero.eyebrow}</span> : null}
              {hero?.pill ? <span className="about-hero-pill">{hero.pill}</span> : null}
            </div>
            {hero?.title ? (
              <h1 className="about-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
            ) : null}
            {hero?.lead ? <p className="about-hero-lead">{hero.lead}</p> : null}
            {hero?.btn1_text ? (
              <div className="about-hero-actions">
                <a
                  href={hero?.btn1_link || "/contact"}
                  className="about-hero-btn about-hero-btn--primary"
                >
                  {hero.btn1_text}
                </a>
              </div>
            ) : null}
          </div>
        </section>
      )}

      {overviewMetrics.length > 0 && (
        <section className="about-metrics about-metrics--overview about-io" aria-label="Magneto mall overview">
          <div className="about-container">
            <ul className="about-metrics-grid about-metrics-grid--overview">
              {overviewMetrics.map((m) => (
                <li key={m.id} className="about-lux-metric about-io">
                  <span className="about-lux-metric__value">{m.value}</span>
                  <span className="about-lux-metric__label">{m.label}</span>
                </li>
              ))}
            </ul>
            {overviewFootnote?.text ? (
              <p className="about-overview-footnote">{overviewFootnote.text}</p>
            ) : null}
          </div>
        </section>
      )}

      {highlightSections.map((section) => (
        <AboutHighlightBlock key={section.key || section.id} section={section} />
      ))}

      {splits && splits.length > 0 && splits.map((s, idx) => (
        <section key={s.id} className={`about-section ${s.is_reverse ? "about-section--muted" : ""}`} id={idx === 0 ? "about-intro" : undefined}>
          <div className="about-container">
            <div className={`about-split ${s.is_reverse ? "about-split--reverse" : ""} about-io`}>
              {!s.is_reverse ? (
                <>
                  <div className="about-split-copy">
                    {s.kicker ? <span className="about-kicker about-kicker--dark">{s.kicker}</span> : null}
                    {s.title ? <h2>{s.title}</h2> : null}
                    {s.para1 ? <p>{s.para1}</p> : null}
                    {s.para2 ? <p>{s.para2}</p> : null}
                  </div>
                  <figure className="about-split-figure">
                    <div className="about-split-frame">
                      <GalleryImage src={s.img_url || s.image_url} alt={s.title || "Magneto The Mall"} />
                    </div>
                  </figure>
                </>
              ) : (
                <>
                  <figure className="about-split-figure">
                    <div className="about-split-frame">
                      <GalleryImage src={s.img_url || s.image_url} alt={s.title || "Magneto The Mall"} />
                    </div>
                  </figure>
                  <div className="about-split-copy">
                    {s.kicker ? <span className="about-kicker about-kicker--dark">{s.kicker}</span> : null}
                    {s.title ? <h2>{s.title}</h2> : null}
                    {s.para1 ? <p>{s.para1}</p> : null}
                    {s.para2 ? <p>{s.para2}</p> : null}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      {excellenceMetrics.length > 0 && (
        <section className="about-metrics about-metrics--excellence about-io" aria-label="Avinash Group excellence">
          <div className="about-container">
            <ul className="about-metrics-grid">
              {excellenceMetrics.map((m) => (
                <li key={m.id} className="about-lux-metric about-io">
                  <span className="about-lux-metric__value">{m.value}</span>
                  <span className="about-lux-metric__label">{m.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </main>
  );
}
