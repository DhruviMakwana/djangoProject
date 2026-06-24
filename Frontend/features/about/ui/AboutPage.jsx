"use client";

import { useAboutData } from "../state/useAboutData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";
import HeroBackdrop from "@/shared/components/HeroBackdrop";
import GalleryImage from "@/shared/components/GalleryImage";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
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
  const showPageLoader = useBrandPageLoading(isLoading);

  useScrollReveal(".about-io", !showPageLoader, {
    rootMargin: "0px 0px -7% 0px",
    revision: splits.length + highlightSections.length,
    markVisibleImmediately: [
      ".about-metrics--overview .about-lux-metric",
      ".about-overview-footnote",
      ".about-highlight-section__heading",
      ".about-highlight-section__intro",
      ".about-highlight-card",
      ".about-split",
    ],
  });

  if (showPageLoader) {
    return <BrandPageLoading label="Loading about" />;
  }

  const heroData = hero || {};

  return (
    <main className="about-page">
      <section className="about-hero" aria-label="About Avinash Magneto Mall">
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
          ) : (
            <h1 className="about-hero-title">About Avinash Magneto The Mall</h1>
          )}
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

      {splits && splits.length > 0 && splits.map((s, idx) => {
        const splitImage = resolveImageUrl(s.img_url || s.image_url);
        return (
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
                  {splitImage ? (
                    <figure className="about-split-figure">
                      <div className="about-split-frame">
                        <GalleryImage src={splitImage} alt={s.title || "Avinash Magneto The Mall"} />
                      </div>
                    </figure>
                  ) : null}
                </>
              ) : (
                <>
                  {splitImage ? (
                    <figure className="about-split-figure">
                      <div className="about-split-frame">
                        <GalleryImage src={splitImage} alt={s.title || "Avinash Magneto The Mall"} />
                      </div>
                    </figure>
                  ) : null}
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
        );
      })}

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
