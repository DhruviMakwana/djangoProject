"use client";

import { useEffect, useMemo, useState } from "react";
import { useStoreData } from "../state/useStoreData";
import "@/styles/academia-public-pages.css";

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

export default function StorePage() {
  const { hero, brands, heroSlides, categories, floors, isLoading } = useStoreData();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeFloor, setActiveFloor] = useState("All Floors");
  const [activeSlide, setActiveSlide] = useState(0);

  const filtered = useMemo(() => {
    return brands.filter((b) => {
      const catMatch = activeCategory === "All" || b.category === activeCategory;
      const floorMatch = activeFloor === "All Floors" || b.floor === activeFloor;
      return catMatch && floorMatch;
    });
  }, [brands, activeCategory, activeFloor]);

  const hasFilters = activeCategory !== "All" || activeFloor !== "All Floors";

  const clearAll = () => {
    setActiveCategory("All");
    setActiveFloor("All Floors");
  };

  useEffect(() => {
    if (!heroSlides || heroSlides.length === 0) return;
    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [activeSlide, heroSlides]);

  const goToSlide = (index) => setActiveSlide(index);
  const previousSlide = () => setActiveSlide((current) => (current - 1 + (heroSlides?.length || 0)) % (heroSlides?.length || 1));
  const nextSlide = () => setActiveSlide((current) => (current + 1) % (heroSlides?.length || 1));

  if (isLoading) {
    return (
      <div className="loading-screen" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a', color: '#d4af37' }}>
        <div style={{ fontSize: '1.25rem', fontWeight: '300', letterSpacing: '2px', textTransform: 'uppercase' }}>Loading Store Directory...</div>
      </div>
    );
  }

  return (
    <main className={`store-page ${!hero ? "no-hero" : ""}`}>
      {/* DARK EDITORIAL HERO */}
      {hero && (
        <section className="store-hero">
          {/* Giant watermark */}
          <div className="store-hero-watermark" aria-hidden="true">M</div>

          {/* Left content */}
          <div className="store-hero-left">
            <span className="st-tag">{hero.tagline}</span>
            <h1 dangerouslySetInnerHTML={{ __html: hero.title }} />
            <div className="store-hero-divider" />
            <p>{hero.description}</p>

            {/* Stat row */}
            <div className="store-hero-stats">
              <div className="st-hero-stat">
                <strong className="st-hero-stat-num">{hero.stat1_num}</strong>
                <span className="st-hero-stat-label">{hero.stat1_label}</span>
              </div>
              <div className="st-hero-stat">
                <strong className="st-hero-stat-num">{hero.stat2_num}</strong>
                <span className="st-hero-stat-label">{hero.stat2_label}</span>
              </div>
              <div className="st-hero-stat">
                <strong className="st-hero-stat-num">{hero.stat3_num}</strong>
                <span className="st-hero-stat-label">{hero.stat3_label}</span>
              </div>
            </div>
          </div>

          {/* Right image collage */}
          {heroSlides && heroSlides.length > 0 && (
            <div className="store-hero-right">
              <div className="store-hero-slider" aria-label="Featured store highlights">
                {heroSlides.map((slide, index) => (
                  <article
                    key={slide.id}
                    className={`store-hero-slide${index === activeSlide ? " active" : ""}`}
                    aria-hidden={index !== activeSlide}
                  >
                    <img src={slide.image} alt={slide.name} className="store-hero-slide-image" />
                    <div className="store-hero-slide-overlay" />
                    <div className="store-hero-slide-content">
                      <span className="store-hero-slide-category">{slide.category}</span>
                      <h2>{slide.name}</h2>
                      <p>{slide.description}</p>
                      <div className="store-hero-slide-meta">
                        <span>Featured tenant</span>
                        <strong>{slide.floor}</strong>
                      </div>
                    </div>
                  </article>
                ))}

                <div className="store-hero-slider-controls">
                  <button type="button" onClick={previousSlide} aria-label="Previous feature">
                    ‹
                  </button>
                  <button type="button" onClick={nextSlide} aria-label="Next feature">
                    ›
                  </button>
                </div>

                <div className="store-hero-slider-dots" aria-label="Featured store slides">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide.id}
                      type="button"
                      className={index === activeSlide ? "active" : ""}
                      onClick={() => goToSlide(index)}
                      aria-label={`Show ${slide.name}`}
                      aria-pressed={index === activeSlide}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* BODY */}
      <div className="store-body">
        {/* SIDEBAR */}
        <aside className="store-sidebar">
          <div className="st-filter-group">
            <p className="st-filter-group-title">Category</p>
            <div className="st-filter-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`st-filter-item${activeCategory === cat ? " active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span className="st-filter-dot" />
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="st-filter-group">
            <p className="st-filter-group-title">Floor</p>
            <div className="st-filter-list">
              {floors.map((f) => (
                <button
                  key={f}
                  className={`st-filter-item${activeFloor === f ? " active" : ""}`}
                  onClick={() => setActiveFloor(f)}
                >
                  <span className="st-filter-dot" />
                  {f}
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <button className="st-clear-btn" onClick={clearAll}>
              ✕ Clear Filters
            </button>
          )}
        </aside>

        {/* MAIN GRID */}
        <div className="store-main">
          <div className="st-results-bar">
            <p className="st-count">
              <span>{filtered.length}</span> brand{filtered.length !== 1 ? "s" : ""} available
            </p>
          </div>

          <div className="st-grid">
            {filtered.map((brand) => (
              <article
                key={brand.id}
                className={`st-card${brand.size === "featured" ? " featured" : brand.size === "wide" ? " wide" : ""}`}
              >
                {/* Background image */}
                <img
                  src={brand.image}
                  alt={brand.name}
                  className="st-card-img"
                />

                {/* Top badges */}
                <span className="st-card-cat">{brand.category}</span>
                <span className="st-card-floor">{brand.floor}</span>

                {/* Content */}
                <div className="st-card-content">
                  <div className="st-card-accent" />
                  <h3 className="st-card-brand">{brand.name}</h3>
                  <p className="st-card-tagline">{brand.tagline}</p>
                  <a href="#" className="st-card-cta">
                    Visit Store <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
