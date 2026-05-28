"use client";

import React from 'react';
import '@/styles/app.css';
import DiningCarousel from '@/shared/components/DiningCarousel';
import HeroImageSlider from '@/shared/components/HeroImageSlider';
import { useHomeData } from '../state/useHomeData';

export default function HomePage() {
  const {
    isLoading,
    email,
    setEmail,
    subStatus,
    handleSubscribe,
    heroSection,
    heroImages,
    iconicSection,
    iconicBrands,
    extraSection,
    extraExperiences,
    videoSection,
    videoPills,
    diningSection,
    diningSpots,
    newsSection,
    newsItems,
    upcomingEvents,
    activeEventIndex,
    setActiveEventIndex,
    activeBrandIndex,
    setActiveBrandIndex,
    theme,
    toggleTheme
  } = useHomeData();

  if (isLoading) {
    return (
      <div className="loading-screen" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a', color: '#d4af37' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>Loading Magneto Experience...</div>
      </div>
    );
  }

  return (
    <main className={`home-main ${theme}-mode`}>
      {/* THEME TOGGLE BUTTON */}
      <div className="theme-toggle-wrapper">
        <button 
          className="theme-toggle-btn" 
          onClick={toggleTheme} 
          aria-label="Toggle dark/light theme"
        >
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>

      {/* 1. HERO SPLIT SECTION */}
      {heroSection && (
        <section className="hero-split">
          <div className="hero-split-content">
            <div className="hero-text-side">
              <span className="hero-tagline">{heroSection.tagline || "Curated Luxury"}</span>
              <h1 
                className="hero-title"
                dangerouslySetInnerHTML={{ __html: heroSection.title || "The Magneto <br /> Experience" }}
              />
              <p className="hero-subtitle">
                {heroSection.subtitle || "Discover a world where architectural grandeur meets exclusive designer collections. Your journey into high-end retail excellence starts here."}
              </p>
              <div className="hero-actions">
                {heroSection.btn1_text && (
                  <a href={heroSection.btn1_link || "#"} className="hero-btn primary">
                    {heroSection.btn1_text}
                  </a>
                )}
                {heroSection.btn2_text && (
                  <a href={heroSection.btn2_link || "#"} className="hero-btn secondary">
                    {heroSection.btn2_text}
                  </a>
                )}
              </div>
            </div>
            <div className="hero-image-side">
              <HeroImageSlider images={heroImages} stats={heroSection} />
            </div>
          </div>
        </section>
      )}

      {/* 2. UPCOMING EVENTS HERO SHOWCASE */}
      {upcomingEvents.length > 0 && (
        <section className="events-hero-showcase" aria-label="Upcoming Headline Events">
          {/* Background Images with smooth opacity transitions */}
          <div className="events-hero-bg-container">
            {upcomingEvents.map((evt, idx) => (
              <div 
                key={`bg-${evt.id || idx}`}
                className={`events-hero-bg-slide ${idx === activeEventIndex ? 'active' : ''}`}
                style={{
                  backgroundImage: `url(${evt.img_url || evt.image_url})`
                }}
              />
            ))}
            <div className="events-hero-overlay"></div>
            <div className="events-hero-vignette"></div>
          </div>

          <div className="events-hero-content-shell">
            <div className="events-hero-header-top">
              <span className="events-hero-kicker">Upcoming Experience</span>
              <div className="events-hero-progress-bar">
                <div 
                  className="events-hero-progress-fill" 
                  key={activeEventIndex}
                />
              </div>
            </div>

            <div className="events-hero-glass-box">
              <div className="events-hero-main-info">
                {upcomingEvents.map((evt, idx) => (
                  <div 
                    key={`info-${evt.id || idx}`} 
                    className={`events-hero-slide-info ${idx === activeEventIndex ? 'active' : ''}`}
                  >
                    <div className="events-hero-meta">
                      <span className="events-hero-date-pill">
                        <span className="date-icon">📅</span> <strong>{evt.day}</strong> {evt.month}
                      </span>
                      <span className="events-hero-tag-badge">⚡ {evt.tag}</span>
                    </div>
                    <h1 className="events-hero-headline">{evt.title}</h1>
                    <p className="events-hero-desc-copy">{evt.description}</p>
                    <div className="events-hero-cta-row">
                      <a href="/contact" className="events-hero-btn-primary">Reserve Access</a>
                      <a href="/events" className="events-hero-btn-secondary">Explore All Events</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom thumbnail selector */}
            <div className="events-hero-thumbnails">
              {upcomingEvents.map((evt, idx) => (
                <button
                  key={`thumb-${evt.id || idx}`}
                  className={`events-hero-thumb-btn ${idx === activeEventIndex ? 'active' : ''}`}
                  onClick={() => setActiveEventIndex(idx)}
                  aria-label={`View event ${evt.title}`}
                >
                  <div className="thumb-img-wrapper">
                    <img src={evt.img_url || evt.image_url} alt="" />
                  </div>
                  <div className="thumb-text-wrapper">
                    <span className="thumb-date">{evt.day} {evt.month}</span>
                    <span className="thumb-title">{evt.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2. WORLD-CLASS BRANDS INTERACTIVE SHOWCASE */}
      {iconicSection && iconicBrands.length > 0 && (
        <section className="brands-showcase-section">
          <div className="luxury-header-shell">
            <div className="luxury-badge-container">
              <span className="luxury-badge-pill">✨ {iconicSection.tag || "Curated Collection"}</span>
            </div>
            <h2 className="luxury-section-heading">
              World-Class Brands <span className="gold-accent">.</span>
            </h2>
            <p className="brands-subtitle">
              {iconicSection.subtitle}
            </p>
            <div className="glowing-divider-line">
              <div className="glow-dot"></div>
            </div>
          </div>

          <div className="flagship-interactive-shell">
            {/* Top brand ribbon navigation */}
            <div className="flagship-ribbon-nav" role="tablist" aria-label="Luxury brand selector">
              {iconicBrands.map((brand, idx) => (
                <button
                  key={`pill-${brand.id || idx}`}
                  role="tab"
                  aria-selected={idx === activeBrandIndex}
                  className={`flagship-ribbon-pill ${idx === activeBrandIndex ? 'selected' : ''}`}
                  onClick={() => setActiveBrandIndex(idx)}
                >
                  <span className="ribbon-cat">{brand.category}</span>
                  <span className="ribbon-name">{brand.name}</span>
                </button>
              ))}
            </div>

            {/* Main Flagship Stage */}
            <div className="flagship-stage-container">
              {iconicBrands.map((brand, idx) => {
                const isSelected = idx === activeBrandIndex;
                if (!isSelected) return null;
                return (
                  <div key={`stage-${brand.id || idx}`} className="flagship-stage-view fade-in-animation">
                    <div className="flagship-stage-media">
                      <img src={brand.img_url || brand.image_url} alt={brand.name} />
                      <div className="stage-gradient-veil"></div>
                    </div>

                    <div className="flagship-stage-overlay-panel">
                      <div className="flagship-glass-card">
                        <div className="glass-card-header">
                          <span className="flagship-tag-pulse"></span>
                          <span className="flagship-category">{brand.category}</span>
                        </div>
                        <h3 
                          className="flagship-brand-title"
                          style={{
                            fontFamily: brand.font_family || "inherit",
                            letterSpacing: brand.letter_spacing || "normal",
                            fontWeight: brand.font_weight || "900",
                            fontStyle: brand.font_style || "normal",
                          }}
                        >
                          {brand.name}
                        </h3>
                        <div className="flagship-gold-line"></div>
                        <p className="flagship-desc-copy">{brand.description}</p>
                        
                        <div className="flagship-actions">
                          <a href="/contact" className="flagship-btn-primary">
                            <span>Explore Boutique</span>
                            <span className="gold-arrow">↗</span>
                          </a>
                          <span className="flagship-index-counter">0{idx + 1} / 0{iconicBrands.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom spotlight thumbnail row */}
            <div className="flagship-spotlight-row">
              <div className="spotlight-header">
                <span>Brand Spotlight</span>
                <div className="spotlight-line"></div>
              </div>
              <div className="spotlight-grid">
                {iconicBrands.map((brand, idx) => (
                  <button
                    key={`spot-${brand.id || idx}`}
                    className={`spotlight-thumb-card ${idx === activeBrandIndex ? 'active' : ''}`}
                    onClick={() => setActiveBrandIndex(idx)}
                    aria-label={`View ${brand.name}`}
                  >
                    <div className="spot-thumb-img">
                      <img src={brand.img_url || brand.image_url} alt="" />
                    </div>
                    <div className="spot-thumb-info">
                      <span className="spot-cat">{brand.category}</span>
                      <span className="spot-name">{brand.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. FEATURED EXPERIENCES */}
      {extraSection && (
        <section className="featured-section">
          <div className="luxury-header-shell">
            <div className="luxury-badge-container">
              <span className="luxury-badge-pill">🌟 {extraSection.tag || "Immersive World"}</span>
            </div>
            <h2 className="luxury-section-heading">
              Signature Attractions <span className="gold-accent">.</span>
            </h2>
            <div className="glowing-divider-line">
              <div className="glow-dot"></div>
            </div>
          </div>

          <div className="experience-grid">
            {extraExperiences.map((exp, idx) => (
              <div className="mall-experience-card luxury-card-elevated" key={idx}>
                <div className="exp-card-image">
                  <img src={exp.img_url || exp.image_url} alt={exp.title} />
                  <div className="exp-overlay-gradient"></div>
                </div>
                <div className="exp-glass-content">
                  <div className="exp-header-row">
                    <span className="exp-icon-box" aria-hidden="true">{exp.icon || "✨"}</span>
                    <span className="exp-index-pill">0{idx + 1} // Signature</span>
                  </div>
                  <div className="exp-text-body">
                    <h3 className="exp-title-premium">{exp.title}</h3>
                    <p className="exp-desc-premium">{exp.description}</p>
                    <div className="exp-footer-row">
                      <a href={exp.link_url || "#"} className="exp-cta-button">
                        <span>{exp.link_text || "Explore Experience"}</span>
                        <span className="cta-arrow">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. FEATURED VIDEO */}
      {videoSection && (
        <section className="video-showcase-section">
          <div className="video-showcase-copy">
            <span className="section-tag">{videoSection.tag}</span>
            <h2 
              className="section-title"
              dangerouslySetInnerHTML={{ __html: videoSection.title }}
            />
            <p className="video-showcase-text">
              {videoSection.description}
            </p>
            <div className="video-pills" aria-label="Video highlights">
              {videoPills.map((pill, idx) => <span key={idx}>{pill}</span>)}
            </div>
          </div>

          <div className="video-frame-shell">
            <iframe
              src={videoSection.youtube_embed_url}
              title="Magneto Mall video preview"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {/* 5. FOOD & DINING SPLIT SECTION */}
      <DiningCarousel 
        sectionData={diningSection} 
        items={diningSpots} 
      />

      {/* 6. EMAIL SUBSCRIPTION */}
      {newsSection && (
        <section className="newsletter-section">
          <div className="newsletter-card">
            <div className="newsletter-copy">
              <span className="section-tag">{newsSection.tag}</span>
              <h2 className="newsletter-title">{newsSection.title}</h2>
              <p>
                {newsSection.description}
              </p>
            </div>

            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <label className="sr-only" htmlFor="newsletter-email">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
            {subStatus && (
              <p className="newsletter-status" style={{ marginTop: '1rem', color: '#d4af37', fontSize: '0.95rem', fontWeight: '500' }}>
                {subStatus}
              </p>
            )}
          </div>

          {newsItems.length > 0 && (
            <div className="newsletter-marquee" aria-label="Upcoming Magneto experiences">
              <div className="newsletter-marquee-track">
                {newsItems.map((item, index) => (
                  <span key={`marquee-${index}`} className="newsletter-marquee-item">
                    {item.icon ? (
                      <span 
                        className="newsletter-marquee-icon" 
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: item.icon }}
                      />
                    ) : (
                      <span className="newsletter-marquee-icon" aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                    <span>{item.text || item.label}</span>
                  </span>
                ))}
                {newsItems.map((item, index) => (
                  <span key={`marquee-repeat-${index}`} className="newsletter-marquee-item" aria-hidden="true">
                    {item.icon ? (
                      <span 
                        className="newsletter-marquee-icon" 
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: item.icon }}
                      />
                    ) : (
                      <span className="newsletter-marquee-icon" aria-hidden="true">
                        {item.icon}
                      </span>
                    )}
                    <span>{item.text || item.label}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
