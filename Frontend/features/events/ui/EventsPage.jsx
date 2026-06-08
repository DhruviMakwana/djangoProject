"use client";

import React from "react";
import { useEventsData } from "../state/useEventsData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import PageImageBanner from "@/shared/components/PageImageBanner";
import { showBannerContent, heroBgStyle } from "@/shared/utils/bannerDisplay";

export default function EventsPage() {
  const { isLoading, hero, highlights, featured, upcoming } = useEventsData();

  if (isLoading) {
    return <BrandPageLoading label="Loading events" />;
  }

  const imageOnly = hero && !showBannerContent(hero, false);

  return (
    <main className={`events-page${imageOnly ? " events-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="events"
          hero={hero}
          className="events-page-banner"
          srHeading="Events & Celebrations at Magneto The Mall, Raipur"
          alt="Events and celebrations at Magneto The Mall, Raipur"
        />
      ) : hero ? (
        <section className="events-hero" aria-label="Events at Magneto The Mall">
          <div className="events-hero-bg" aria-hidden="true" style={heroBgStyle(hero)} />
          <div className="events-hero-scrim" aria-hidden="true" />
          <div className="events-hero-bokeh" aria-hidden="true" />
          <div className="events-container events-hero-inner">
            <div className="events-hero-pills">
              {hero.season && <span className="events-hero-season">{hero.season}</span>}
              {hero.season && hero.live_text && <span className="events-hero-dot" aria-hidden="true" />}
              {hero.live_text && <span className="events-hero-live">{hero.live_text}</span>}
            </div>
            {hero.eyebrow && <span className="events-hero-eyebrow">{hero.eyebrow}</span>}
            <h1 className="events-hero-title">{hero.title}</h1>
            {hero.lead && <p className="events-hero-lead">{hero.lead}</p>}
          </div>
        </section>
      ) : null}

      {highlights.length > 0 && (
        <section className="events-promo-strip events-io" aria-label="Magneto events ecosystem">
          <div className="events-container">
            <header className="events-promo-head">
              <span className="events-kicker">Why Magneto</span>
              <h2>Experiences that move Raipur</h2>
              <p>Creator partnerships, digital reach, and in-mall activations — built for brands and families.</p>
            </header>
            <ul className="events-promo-grid">
              {highlights.map((h, idx) => (
                <li key={h.id || idx} className="events-promo-card">
                  <span className="events-promo-icon" aria-hidden="true">
                    {idx === 0 ? "✦" : "◆"}
                  </span>
                  <span className="events-promo-eyebrow">{h.eyebrow}</span>
                  <h3 className="events-promo-title">{h.title}</h3>
                  <p className="events-promo-sub">{h.subtitle}</p>
                  {h.cta && h.href ? (
                    <a href={h.href} className="events-promo-cta">
                      {h.cta}
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="events-body" aria-labelledby="events-featured-heading">
        <div className="events-container">
          <header className="events-section-head events-io" id="events-featured">
            <span className="events-kicker">Headline calendar</span>
            <h2 id="events-featured-heading">Featured events</h2>
            <p>Reserved seating and hospitality add-ons for our signature evenings—book early as capacity is intentionally limited.</p>
          </header>

          {featured.length > 0 && (
            <ul className="events-featured-list">
              {featured.map((f, i) => (
                <li key={f.id || i} className={`events-feature-card events-io events-feature-card--${i === 0 ? "a" : "b"}`}>
                  <div className="events-feature-media">
                    <img src={f.img_url || f.image_url} alt="" width={1000} height={667} loading="lazy" />
                    <div className="events-feature-date" aria-hidden="true">
                      <span className="day">{f.day}</span>
                      <span className="mon">{f.month}</span>
                      <span className="year">{f.year}</span>
                    </div>
                  </div>
                  <div className="events-feature-content">
                    <span className="events-feature-tag">{f.tag}</span>
                    <h3>{f.title}</h3>
                    <p>{f.description}</p>
                    <div className="events-feature-meta">
                      <span>{f.time}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {upcoming.length > 0 && (
            <>
              <header className="events-section-head events-io" id="events-upcoming">
                <span className="events-kicker">Coming up</span>
                <h2>Upcoming events</h2>
                <p>Seasonal décor, cultural programming, and brand-first activations across the atrium and plaza.</p>
              </header>
              <div className="events-scroll-wrap">
                <ul className="events-upcoming-grid">
                  {upcoming.map((e, idx) => (
                    <li key={e.id || idx} className="events-upcoming-card events-io">
                      <article className="events-upcoming-poster">
                        <img
                          src={e.img_url || e.image_url}
                          alt={e.title || "Upcoming event at Magneto The Mall"}
                          width={640}
                          height={400}
                          loading="lazy"
                          className="events-upcoming-poster__img"
                        />
                        <div className="events-upcoming-poster__scrim" aria-hidden="true" />
                        <div className="events-upcoming-poster__content">
                          {e.tag ? <span className="events-upcoming-tag">{e.tag}</span> : null}
                          <h3 className="events-upcoming-title">{e.title}</h3>
                          {e.description ? <p className="events-upcoming-desc">{e.description}</p> : null}
                          <time className="events-upcoming-date" dateTime={e.date_iso || undefined}>
                            {e.date_display || `${e.day} ${e.month} ${e.year}`}
                          </time>
                        </div>
                      </article>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
