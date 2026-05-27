"use client";

import React from "react";
import { useEventsData } from "../hooks/useEventsData";

export default function EventsPage() {
  const { isLoading, hero, highlights, featured, upcoming } = useEventsData();

  if (isLoading) {
    return (
      <div className="loading-screen" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0d0d0d', color: '#d4af37' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: '300', letterSpacing: '2px' }}>Loading Magneto Events...</div>
      </div>
    );
  }

  return (
    <main className="events-page">
      {hero && (
        <section className="events-hero" aria-label="Events at Magneto Mall">
          <div className="events-hero-bg" aria-hidden="true" />
          <div className="events-hero-scrim" aria-hidden="true" />
          <div className="events-hero-bokeh" aria-hidden="true" />
          <div className="events-hero-inner">
            <div className="events-hero-pills">
              <span className="events-hero-season">{hero.season}</span>
              <span className="events-hero-dot" aria-hidden="true" />
              <span className="events-hero-live">{hero.live_text}</span>
            </div>
            <span className="events-hero-eyebrow">{hero.eyebrow}</span>
            <h1 className="events-hero-title">{hero.title}</h1>
            <p className="events-hero-lead">{hero.lead}</p>
            <div className="events-hero-actions">
              <a href="#events-featured" className="events-hero-btn events-hero-btn--primary">
                Featured events
              </a>
              <a href="#events-upcoming-heading" className="events-hero-btn events-hero-btn--ghost">
                Full calendar
              </a>
            </div>
          </div>
        </section>
      )}

      {highlights.length > 0 && (
        <section className="events-highlights events-io" aria-label="Offers and promotions">
          <div className="events-container">
            <ul className="events-highlight-grid">
              {highlights.map((h, idx) => (
                <li key={h.id || idx} className="events-highlight-card">
                  <div className="events-highlight-media">
                    <img src={h.img_url || h.image_url} alt="" width={1200} height={600} loading="lazy" />
                    <div className="events-highlight-scrim" aria-hidden="true" />
                  </div>
                  <div className="events-highlight-body">
                    <span className="events-highlight-eyebrow">{h.eyebrow}</span>
                    <h2 className="events-highlight-title">{h.title}</h2>
                    <p className="events-highlight-sub">{h.subtitle}</p>
                    <a href={h.href} className="events-highlight-cta">
                      {h.cta} →
                    </a>
                  </div>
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
                    <h3 className="events-feature-title">{f.title}</h3>
                    <p className="events-feature-time">{f.time}</p>
                    <p className="events-feature-desc">{f.description}</p>
                    <div className="events-feature-actions">
                      <a href="/contact" className="events-btn-primary">
                        Book now
                      </a>
                      <a href="#events-upcoming-heading" className="events-btn-ghost">
                        More dates
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <header className="events-section-head events-section-head--spaced events-io">
            <span className="events-kicker">Save the date</span>
            <h2 id="events-upcoming-heading">Upcoming at Magneto</h2>
            <p>Six curated experiences this season—swipe on mobile or explore the grid on desktop.</p>
          </header>
        </div>

        {upcoming.length > 0 && (
          <div className="events-scroll-wrap">
            <div className="events-upcoming-grid" role="list">
              {upcoming.map((e, i) => (
                <article key={e.id || i} className="event-card events-io" role="listitem">
                  <div className="event-card-image">
                    <img src={e.img_url || e.image_url} alt={`${e.title} event`} width={800} height={1000} loading="lazy" />
                  </div>
                  <div className="event-card-overlay" aria-hidden="true" />
                  <div className="event-card-date">
                    <span className="day">{e.day}</span>
                    <span className="mon">{e.month}</span>
                    <span className="year">{e.year}</span>
                  </div>
                  <div className="event-card-body">
                    <span className="event-card-tag">{e.tag}</span>
                    <h3 className="event-card-title">{e.title}</h3>
                    <p className="event-card-desc">{e.description}</p>
                    <a href="/contact" className="event-card-cta">
                      Reserve access →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
