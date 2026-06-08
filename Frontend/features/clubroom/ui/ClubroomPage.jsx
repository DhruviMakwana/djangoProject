"use client";

import { useEffect } from "react";
import { useClubroomData } from "../state/useClubroomData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import PageImageBanner from "@/shared/components/PageImageBanner";
import { showBannerContent, heroBgStyle } from "@/shared/utils/bannerDisplay";
import ClubShowcaseCard from "./ClubShowcaseCard";

export default function ClubroomPage() {
  const {
    hero,
    marqueeItems,
    featuredHeader,
    featuredNights,
    highlightsHeader,
    highlights,
    venueSections,
    cta,
    isLoading
  } = useClubroomData();

  useEffect(() => {
    if (isLoading) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".club-io");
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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [isLoading]);

  if (isLoading) {
    return <BrandPageLoading label="Loading clubroom" />;
  }

  const displayHero = hero;
  const displayMarquee = marqueeItems ? marqueeItems.map(item => item.text).filter(Boolean) : [];
  const displayFeaturedHeader = featuredHeader;
  const displayFeatured = featuredNights ? featuredNights.map((fn, idx) => ({
    id: fn.id,
    title: fn.title,
    tag: fn.tag,
    desc: fn.description,
    image: resolveImageUrl(fn.img_url, "clubroom", idx),
  })) : [];
  const displayHighlightsHeader = highlightsHeader;
  const displayHighlights = highlights ? highlights.map((h, idx) => ({
    title: h.title,
    text: h.text,
    image: resolveImageUrl(h.img_url, "clubroom", idx + 1),
  })) : [];
  const displayVenueSections = venueSections ? venueSections.map(sec => ({
    id: sec.id,
    kicker: sec.kicker,
    title: sec.title,
    lead: sec.lead,
    items: (sec.items || []).map((v, vIdx) => ({
      id: v.id,
      name: v.name,
      vibe: v.vibe,
      desc: v.desc,
      image: resolveImageUrl(v.img_url, "clubroom", vIdx + 4),
    }))
  })) : [];
  const displayCta = cta;

  const imageOnly = displayHero && !showBannerContent(displayHero, true);

  return (
    <main className={`club-page${imageOnly ? " club-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="clubroom"
          hero={displayHero}
          className="clubroom-page-banner page-image-banner"
          srHeading={`${displayHero.title_prefix || "Magneto"} ${displayHero.title_glow || "Club Room"}`}
          alt="Magneto Club Room at Magneto The Mall, Raipur"
        />
      ) : displayHero ? (
        <section className="club-hero" aria-label="Magneto Club Room">
          <div
            className="club-hero-bg"
            aria-hidden="true"
            style={heroBgStyle(displayHero)}
          />
          <div className="club-hero-scrim" aria-hidden="true" />
          <div className="club-hero-neon club-hero-neon--a" aria-hidden="true" />
          <div className="club-hero-neon club-hero-neon--b" aria-hidden="true" />
          <div className="club-hero-gridlines" aria-hidden="true" />
          <div className="club-hero-inner">
            <div className="club-hero-pills">
              <span className="club-hero-pill">{displayHero.pill1}</span>
              <span className="club-hero-dot" aria-hidden="true" />
              <span className="club-hero-pill club-hero-pill--dim">{displayHero.pill2}</span>
            </div>
            <h1 className="club-hero-title">
              {displayHero.title_prefix} <span className="club-hero-glow">{displayHero.title_glow}</span>
            </h1>
            <p className="club-hero-lead">
              {displayHero.lead}
            </p>
            <div className="club-hero-actions">
              <a href={displayHero.btn1_link} className="club-btn club-btn--gold">
                {displayHero.btn1_text}
              </a>
              <a href={displayHero.btn2_link} className="club-btn club-btn--outline">
                {displayHero.btn2_text}
              </a>
            </div>
          </div>
        </section>
      ) : null}

      {displayMarquee.length > 0 && (
        <section className="club-marquee club-io" aria-label="Nightlife services and amenities">
          <div className="club-marquee-inner">
            <div className="club-marquee-track" role="presentation">
              <span className="club-marquee-group">
                {displayMarquee.map((t, idx) => (
                  <span key={`${t}-${idx}`}>{t}</span>
                ))}
              </span>
              <span className="club-marquee-group" aria-hidden="true">
                {displayMarquee.map((t, idx) => (
                  <span key={`${t}-b-${idx}`}>{t}</span>
                ))}
              </span>
            </div>
          </div>
        </section>
      )}

      {displayFeatured.length > 0 && (
        <section className="club-featured-wrap" id="club-featured" aria-labelledby="club-featured-heading">
          <div className="club-container">
            {displayFeaturedHeader && (
              <header className="club-section-head club-io">
                <span className="club-kicker">{displayFeaturedHeader.kicker}</span>
                <h2 id="club-featured-heading">{displayFeaturedHeader.title}</h2>
                <p className="club-section-lead">{displayFeaturedHeader.lead}</p>
              </header>
            )}
            <ul className="club-featured-grid">
              {displayFeatured.map((f) => (
                <ClubShowcaseCard
                  key={f.id}
                  image={f.image}
                  tag={f.tag}
                  title={f.title}
                  description={f.desc}
                  ctaLabel="Enquire"
                />
              ))}
            </ul>
          </div>
        </section>
      )}

      {displayHighlights.length > 0 && (
        <section className="club-highlights" aria-label="Premium nightlife highlights">
          <div className="club-container">
            {displayHighlightsHeader && (
              <header className="club-section-head club-section-head--tight club-io">
                <span className="club-kicker">{displayHighlightsHeader.kicker}</span>
                <h2>{displayHighlightsHeader.title}</h2>
                <p className="club-section-lead">{displayHighlightsHeader.lead}</p>
              </header>
            )}
            <ul className="club-highlight-grid">
              {displayHighlights.map((h, idx) => (
                <ClubShowcaseCard
                  key={`${h.title}-${idx}`}
                  image={h.image}
                  tag={displayHighlightsHeader?.kicker || "Included"}
                  title={h.title}
                  description={h.text}
                  ctaLabel="Enquire"
                />
              ))}
            </ul>
          </div>
        </section>
      )}

      {displayVenueSections.length > 0 && (
        <div className="club-venues">
          {displayVenueSections.map((sec) => (
            <section key={sec.id} className="club-venue-section" aria-labelledby={`club-${sec.id}-heading`}>
              <div className="club-container">
                <header className="club-venue-head club-io">
                  <span className="club-kicker">{sec.kicker}</span>
                  <h2 id={`club-${sec.id}-heading`}>{sec.title}</h2>
                  <p className="club-venue-lead">{sec.lead}</p>
                </header>
                <ul className={`club-venue-grid club-venue-grid--${sec.items.length}`}>
                  {sec.items.map((v) => (
                    <ClubShowcaseCard
                      key={v.id}
                      image={v.image}
                      tag={v.vibe}
                      title={v.name}
                      description={v.desc}
                      ctaLabel="Book this room"
                    />
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      )}

      {displayCta && (
        <section className="club-cta club-io" aria-label="Private events">
          <div className="club-container club-cta-inner">
            <div className="club-cta-copy">
              <h2>{displayCta.title}</h2>
              <p>{displayCta.text}</p>
            </div>
            <a href={displayCta.btn_link} className="club-btn club-btn--gold">
              {displayCta.btn_text}
            </a>
          </div>
        </section>
      )}
    </main>
  );
}
