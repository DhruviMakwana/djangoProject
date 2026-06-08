"use client";

import { useEffect, useMemo, useState } from "react";
import { useStoreData } from "../state/useStoreData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { resolveStoreBrandLogo } from "@/shared/config/storeBrandLogos";
import PageImageBanner from "@/shared/components/PageImageBanner";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import { showBannerContent } from "@/shared/utils/bannerDisplay";
import "@/styles/academia-public-pages.css";

export default function StorePage() {
  const { hero, brands, heroSlides, categories, floors, isLoading } = useStoreData();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeFloor, setActiveFloor] = useState("All Floors");
  const [activeSlide, setActiveSlide] = useState(0);
  const [brokenImages, setBrokenImages] = useState({});

  const markImageBroken = (id) => {
    setBrokenImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const brandLogo = (brand) => {
    if (brokenImages[`logo-${brand.id}`]) return null;

    const manifestLogo = resolveStoreBrandLogo(brand.name);
    if (manifestLogo) {
      return resolveImageUrl(manifestLogo, "store", brand.id) || manifestLogo;
    }

    return null;
  };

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

  const resolveCardClasses = () => "st-card";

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
    return <BrandPageLoading label="Loading store" />;
  }

  const contentOnBanner = hero && showBannerContent(hero, false);

  return (
    <main
      className={`store-page ${!hero ? "no-hero" : ""}${
        hero && !contentOnBanner ? " store-page--banner-only" : ""
      }${contentOnBanner ? " store-page--content-banner" : ""}`}
    >
      {hero && !contentOnBanner ? (
        <PageImageBanner
          pageId="store"
          hero={hero}
          className="store-hero-banner"
          srHeading="Luxury Shopping at Magneto The Mall, Raipur — 120+ Brands on G.E. Road"
          alt="Luxury Experience — premium retail brands at Magneto The Mall, Raipur"
        />
      ) : (
        hero && (
          <ContentOverBanner
            hero={hero}
            className="store-hero store-hero--over-banner"
            bgClassName="store-hero-bg"
            scrimClassName="store-hero-scrim"
            innerClassName="store-hero-inner store-container"
            ariaLabel="Luxury retail at Magneto The Mall"
          >
            <span className="st-tag">{hero.tagline}</span>
            <h1 className="store-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
            <div className="store-hero-divider" />
            <p className="store-hero-lead">{hero.description}</p>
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
          </ContentOverBanner>
        )
      )}

      {contentOnBanner && heroSlides && heroSlides.length > 0 && (
        <section className="store-featured-strip" aria-label="Featured store highlights">
          <div className="store-container">
            <div className="store-hero-slider">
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
                <button type="button" onClick={previousSlide} aria-label="Previous feature">‹</button>
                <button type="button" onClick={nextSlide} aria-label="Next feature">›</button>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="store-body">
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
            <button type="button" className="st-clear-btn" onClick={clearAll}>
              Clear filters
            </button>
          )}
        </aside>

        <section className="store-grid-section">
          <header className="store-grid-header">
            <h2>All brands</h2>
            <p>{filtered.length} boutique{filtered.length !== 1 ? "s" : ""} on display</p>
          </header>
          <div className="store-grid">
            {filtered.map((brand) => {
              const logo = brandLogo(brand);
              return (
                <article key={brand.id} className={resolveCardClasses(brand)}>
                  <div className="st-card-media">
                    <img
                      src={resolveImageUrl(brand.image_url, "store", brand.id)}
                      alt={brand.name}
                      loading="lazy"
                      onError={() => markImageBroken(brand.id)}
                    />
                    {logo && (
                      <img
                        className="st-card-logo"
                        src={logo}
                        alt=""
                        loading="lazy"
                        onError={() => markImageBroken(`logo-${brand.id}`)}
                      />
                    )}
                  </div>
                  <div className="st-card-body">
                    <span className="st-card-cat">{brand.category}</span>
                    <h3>{brand.name}</h3>
                    <p>{brand.tagline}</p>
                    <span className="st-card-floor">{brand.floor}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
