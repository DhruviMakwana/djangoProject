"use client";

import { useEffect, useState, useCallback } from "react";
import { useAboutData } from "../app/about/useAboutData";

export default function About() {
  const { hero, metrics, splits, strip, pillars, gallery, cta, isLoading } = useAboutData();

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
    return (
      <div className="loading-screen" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a', color: '#d4af37' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>Loading About Magneto Mall...</div>
      </div>
    );
  }

  return (
    <main className="about-page">
      {hero && (
        <section className="about-hero" aria-label="About Magneto Mall">
          <div className="about-hero-bg" aria-hidden="true" />
          <div className="about-hero-scrim" aria-hidden="true" />
          <div className="about-hero-mesh" aria-hidden="true" />
          <div className="about-hero-inner">
            <div className="about-hero-row">
              <span className="about-hero-eyebrow">{hero.eyebrow}</span>
              <span className="about-hero-pill">{hero.pill}</span>
            </div>
            <h1 className="about-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
            <p className="about-hero-lead">{hero.lead}</p>
            <div className="about-hero-actions">
              <a href={hero.btn1_link} className="about-hero-btn about-hero-btn--primary">
                {hero.btn1_text}
              </a>
              <a href={hero.btn2_link} className="about-hero-btn about-hero-btn--ghost">
                {hero.btn2_text}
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
                <li key={m.id} className="about-metric">
                  <span className="about-metric-value">{m.value}</span>
                  <span className="about-metric-label">{m.label}</span>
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
                      <img src={s.img_url || s.image_url} alt={s.title} loading="lazy" />
                    </div>
                  </figure>
                </>
              ) : (
                <>
                  <figure className="about-split-figure">
                    <div className="about-split-frame">
                      <img src={s.img_url || s.image_url} alt={s.title} loading="lazy" />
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
          <div className="about-strip-bg" aria-hidden="true" />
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
                <li key={p.id || idx} className="about-pillar about-io">
                  <div className="about-pillar-media">
                    <img src={p.img_url || p.image_url || p.image} alt="" loading="lazy" />
                    <div className="about-pillar-icon" aria-hidden="true">
                      {p.icon ? (
                        p.icon.trim().startsWith("<svg") ? (
                          <span dangerouslySetInnerHTML={{ __html: p.icon }} />
                        ) : (
                          <img src={p.icon} alt="" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        )
                      ) : (
                        p.icon_fallback
                      )}
                    </div>
                  </div>
                  <div className="about-pillar-body">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {gallery && gallery.length > 0 && (
        <section className="about-section about-section--gallery" aria-labelledby="about-gallery-heading">
          <div className="about-container">
            <header className="about-block-head about-block-head--on-light about-io">
              <span className="about-kicker about-kicker--dark">On the ground</span>
              <h2 id="about-gallery-heading">Architectural moments</h2>
              <p className="about-block-lead about-block-lead--on-light">
                A glimpse of the volumes, materials, and terraces that make Magneto a reference project in the region.
              </p>
            </header>
            <div className="about-mosaic about-io">
              {gallery.map((g) => (
                <figure key={g.id} className={`about-mosaic-item ${g.is_tall ? 'about-mosaic-item--tall' : ''}`}>
                  <img src={g.img_url || g.image_url} alt={g.alt_text || ""} loading="lazy" />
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
