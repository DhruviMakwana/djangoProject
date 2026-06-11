"use client";

import React from "react";
import Link from "next/link";
import "@/styles/app.css";
import DiningCarousel from "@/shared/components/DiningCarousel";
import HeroImageSlider from "@/shared/components/HeroImageSlider";
import HomeEventsCalendar from "@/shared/components/HomeEventsCalendar";
import HomeUpcomingEventsBanner from "@/shared/components/HomeUpcomingEventsBanner";
import HomeBrandsHostSplit from "@/shared/components/HomeBrandsHostSplit";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import { useHomeData } from "../state/useHomeData";
import { resolveHref } from "@/shared/utils/resolveHref";
import { PAGE_HERO_BANNERS } from "@/shared/config/pageHeroBanners";

export default function HomePage() {
  const {
    isLoading,
    email,
    setEmail,
    subStatus,
    handleSubscribe,
    heroSection,
    heroBanners,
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
    return <BrandPageLoading label="Loading home" />;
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
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>

      {/* 1. UPCOMING EVENTS — full-width banner at top */}
      {upcomingEvents.length > 0 && (
        <HomeUpcomingEventsBanner events={upcomingEvents} lead />
      )}

      {/* 2. HERO SPLIT SECTION */}
      {heroSection && (
        <section
          className={`hero-split${heroSection.show_banner_content === false ? " hero-split--image-only" : ""}`}
        >
          <div className="hero-split-content">
            {heroSection.show_banner_content !== false && (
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
                  <Link href={resolveHref(heroSection.btn1_link, "/store")} className="hero-btn primary">
                    {heroSection.btn1_text}
                  </Link>
                )}
                {heroSection.btn2_text && (
                  <Link href={resolveHref(heroSection.btn2_link, "/contact")} className="hero-btn secondary">
                    {heroSection.btn2_text}
                  </Link>
                )}
              </div>
            </div>
            )}
            <div className="hero-image-side hero-image-side--ppt-banner">
              <HeroImageSlider
                images={
                  heroBanners.length
                    ? heroBanners
                    : [PAGE_HERO_BANNERS.home]
                }
                stats={heroSection}
                stackedStats
              />
            </div>
          </div>
        </section>
      )}

      {/* 3. WHAT'S ON AT MAGNETO — event card grid */}
      {upcomingEvents.length > 0 && (
        <HomeEventsCalendar
          events={upcomingEvents}
          activeIndex={activeEventIndex}
          onSelect={setActiveEventIndex}
        />
      )}

      {/* 4. WORLD-CLASS BRANDS — Palladium-style split host carousel */}
      {iconicSection && iconicBrands.length > 0 && (
        <HomeBrandsHostSplit
          section={iconicSection}
          brands={iconicBrands}
          activeIndex={activeBrandIndex}
          onSelect={setActiveBrandIndex}
          onPrev={() =>
            setActiveBrandIndex((i) => (i - 1 + iconicBrands.length) % iconicBrands.length)
          }
          onNext={() => setActiveBrandIndex((i) => (i + 1) % iconicBrands.length)}
        />
      )}

      {/* 3. FEATURED EXPERIENCES */}
      {extraSection && (
        <section className="featured-section">
          <div className="luxury-header-shell">
            <div className="luxury-badge-container">
              <span className="luxury-badge-pill">🌟 {extraSection.tag || "Immersive World"}</span>
            </div>
            <h2 className="luxury-section-heading">
              Signature Attractions <span className="gold-accent"></span>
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
              <p className="newsletter-status" style={{ marginTop: '1rem', color: 'var(--color-primary)', fontSize: '0.95rem', fontWeight: '500' }}>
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
