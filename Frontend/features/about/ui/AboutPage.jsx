"use client";

import { useEffect, useMemo } from "react";
import { useAboutData } from "../state/useAboutData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import PageImageBanner from "@/shared/components/PageImageBanner";
import HeroBackdrop from "@/shared/components/HeroBackdrop";
import GalleryImage from "@/shared/components/GalleryImage";
import { showBannerContent } from "@/shared/utils/bannerDisplay";
import AboutPillarCard from "./AboutPillarCard";

export default function AboutPage() {
  const { hero, metrics, splits, strip, pillars, gallery, cta, isLoading } = useAboutData();

  const galleryItems = useMemo(() => {
    const seen = new Set();
    return (gallery || [])
      .map((g, idx) => ({
        ...g,
        src: resolveImageUrl(g.img_url || g.image_url, "about", idx),
      }))
      .filter((g) => {
        if (!g.src || seen.has(g.src)) return false;
        if (/store-gallery-\d+\.jpe?g/i.test(g.src)) return false;
        seen.add(g.src);
        return true;
      })
      .slice(0, 8);
  }, [gallery]);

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
          <HeroBackdrop hero={heroData} pageId="about" className="about-hero-bg" />
          <div className="about-hero-scrim" aria-hidden="true" />
          <div className="about-hero-mesh" aria-hidden="true" />
          <div className="about-hero-inner">
            <div className="about-hero-row">
              {hero?.eyebrow ? <span className="about-hero-eyebrow">{hero.eyebrow}</span> : null}
              {hero?.pill ? <span className="about-hero-pill">{hero.pill}</span> : null}
            </div>
            <h1
              className="about-hero-title"
              dangerouslySetInnerHTML={{
                __html:
                  hero?.title ||
                  'Pride of Raipur, <br /><span class="about-hero-accent">built on trust</span>',
              }}
            />
            {hero?.lead ? <p className="about-hero-lead">{hero.lead}</p> : null}
            <div className="about-hero-actions">
              <a
                href={hero?.btn1_link || "/contact"}
                className="about-hero-btn about-hero-btn--primary"
              >
                {hero?.btn1_text || "Contact us"}
              </a>
            </div>
          </div>
        </section>
      )}

      {metrics && metrics.length > 0 && (
        <section className="about-metrics about-io" aria-label="Magneto in numbers">
          <div className="about-container">
            <ul className="about-metrics-grid">
              {metrics.map((m) => (
                <li key={m.id} className="about-lux-metric about-io">
                  <span className="about-lux-metric__value">{m.value}</span>
                  <span className="about-lux-metric__label">{m.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {splits && splits.length > 0 && splits.map((s, idx) => (
        <section key={s.id} className={`about-section ${s.is_reverse ? 'about-section--muted' : ''}`} id={idx === 0 ? "about-intro" : undefined}>
          <div className="about-container">
            <div className={`about-split ${s.is_reverse ? 'about-split--reverse' : ''} about-io`}>
              {!s.is_reverse ? (
                <>
                  <div className="about-split-copy">
                    <span className="about-kicker about-kicker--dark">{s.kicker}</span>
                    <h2>{s.title}</h2>
                    <p>{s.para1}</p>
                    {s.para2 && <p>{s.para2}</p>}
                  </div>
                  <figure className="about-split-figure">
                    <div className="about-split-frame">
                      <GalleryImage
                        src={s.img_url || s.image_url}
                        pool="about"
                        index={idx}
                        alt={s.title}
                      />
                    </div>
                  </figure>
                </>
              ) : (
                <>
                  <figure className="about-split-figure">
                    <div className="about-split-frame">
                      <GalleryImage
                        src={s.img_url || s.image_url}
                        pool="about"
                        index={idx}
                        alt={s.title}
                      />
                    </div>
                  </figure>
                  <div className="about-split-copy">
                    <span className="about-kicker about-kicker--dark">{s.kicker}</span>
                    <h2>{s.title}</h2>
                    <p>{s.para1}</p>
                    {s.para2 && <p>{s.para2}</p>}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>
      ))}

      {strip && (
        <section className="about-strip about-io" aria-label="The Magneto experience">
          <div
            className="about-strip-bg"
            aria-hidden="true"
            style={{ backgroundImage: 'url("/images/mall/atrium-multilevel-hero.jpg")' }}
          />
          <div className="about-strip-scrim" aria-hidden="true" />
          <div className="about-container about-strip-inner">
            <span className="about-kicker about-kicker--light">{strip.kicker}</span>
            <h2 className="about-strip-title">{strip.title}</h2>
            <p className="about-strip-text">{strip.text}</p>
          </div>
        </section>
      )}

      {pillars && pillars.length > 0 && (
        <section className="about-section" aria-labelledby="about-highlights-heading">
          <div className="about-container">
            <header className="about-block-head about-io">
              <span className="about-kicker about-kicker--dark">Highlights</span>
              <h2 id="about-highlights-heading">What defines us</h2>
              <p className="about-block-lead">
                Four pillars shape every decision—from leasing to lighting—so your visit feels coherent, generous, and quietly luxurious.
              </p>
            </header>
            <ul className="about-pillars">
              {pillars.map((p, idx) => (
                <AboutPillarCard
                  key={p.id || idx}
                  image={p.img_url || p.image_url || p.image}
                  imageIndex={idx}
                  title={p.title}
                  description={p.text}
                  icon={p.icon}
                  iconFallback={p.icon_fallback}
                />
              ))}
            </ul>
          </div>
        </section>
      )}

      {galleryItems.length > 0 && (
        <section className="about-section about-section--gallery" aria-labelledby="about-gallery-heading">
          <div className="about-container">
            <header className="about-block-head about-block-head--on-light about-io">
              <span className="about-kicker about-kicker--dark">On the ground</span>
              <h2 id="about-gallery-heading">Life inside Magneto</h2>
              <p className="about-block-lead about-block-lead--on-light">
                Shopping atriums, dining decks, offices, and entertainment — a curated look at the mall experience.
              </p>
            </header>
            <div className="about-showcase about-io">
              {galleryItems.map((g, idx) => (
                <figure
                  key={g.id}
                  className={`about-showcase-item${idx === 0 ? " about-showcase-item--hero" : ""}`}
                >
                  <img src={g.src} alt={g.alt_text || "Magneto The Mall"} loading="lazy" />
                  {g.alt_text ? <figcaption className="about-showcase-caption">{g.alt_text}</figcaption> : null}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {cta && (
        <section className="about-cta about-io" aria-label="Connect with Magneto">
          <div className="about-container about-cta-inner">
            <div className="about-cta-copy">
              <h2>{cta.title}</h2>
              <p>{cta.text}</p>
            </div>
            <a href={cta.btn_link} className="about-cta-btn">
              {cta.btn_text}
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
