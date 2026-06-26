"use client";

import { useMemo, useState } from "react";
import { useStoreData } from "../state/useStoreData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import PageBanner from "@/shared/components/PageBanner";
import {
  hasBannerImages,
  shouldUseBannerSlider,
  shouldUseContentOverBanner,
} from "@/shared/utils/bannerDisplay";
import {
  isAllFilterActive,
  isFilterActive,
  matchesMultiFilter,
  toggleMultiFilter,
} from "@/shared/utils/multiFilter";
import "@/styles/academia-public-pages.css";

export default function StorePage() {
  const { hero, bannerSlides, brands, categories, floors, isLoading } = useStoreData();
  const showPageLoader = useBrandPageLoading(isLoading);
  const [selectedCategories, setSelectedCategories] = useState(() => new Set());
  const [selectedFloors, setSelectedFloors] = useState(() => new Set());
  const [brokenImages, setBrokenImages] = useState({});

  const markImageBroken = (id) => {
    setBrokenImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const brandLogo = (brand) => {
    if (brokenImages[`logo-${brand.id}`]) return null;

    return resolveImageUrl(brand.image) || null;
  };

  const filtered = useMemo(() => {
    return brands.filter((b) => {
      const catMatch = matchesMultiFilter(selectedCategories, b.category);
      const floorMatch = matchesMultiFilter(selectedFloors, b.floor);
      return catMatch && floorMatch;
    });
  }, [brands, selectedCategories, selectedFloors]);

  const hasFilters = !isAllFilterActive(selectedCategories) || !isAllFilterActive(selectedFloors);

  const clearAll = () => {
    setSelectedCategories(new Set());
    setSelectedFloors(new Set());
  };

  const resolveCardClasses = (brand) => {
    const classes = ["st-card", "st-card--lux"];
    if (brand.size === "featured") classes.push("featured");
    if (brand.size === "wide") classes.push("wide");
    if (brand.size === "compact") classes.push("compact");
    return classes.join(" ");
  };

  const brandInitials = (name) =>
    String(name || "M")
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  if (showPageLoader) {
    return <BrandPageLoading label="Loading store" />;
  }

  const bannerOnly =
    shouldUseBannerSlider(hero, bannerSlides, { contentDefault: false }) &&
    !shouldUseContentOverBanner(hero, bannerSlides, { contentDefault: false });

  return (
    <main
      className={`store-page${
        !hasBannerImages(hero, bannerSlides) ? " no-hero" : bannerOnly ? " store-page--banner-only" : ""
      }`}
    >
      <PageBanner
        pageId="store"
        hero={hero}
        bannerSlides={bannerSlides}
        className="store-hero-banner"
        contentDefault={false}
        srHeading="Luxury Shopping at Avinash Magneto The Mall, Raipur — 120+ Brands on G.E. Road"
        alt="Luxury shopping at Avinash Magneto The Mall, Raipur"
        ariaLabel="Store highlights at Magneto"
        contentOverBanner={{
          className: "store-hero store-hero--over-banner",
          bgClassName: "store-hero-bg",
          scrimClassName: "store-hero-scrim",
          innerClassName: "store-hero-inner",
          ariaLabel: "Luxury shopping at Avinash Magneto The Mall",
          children: (
            <>
              <span className="st-tag">{hero?.tagline || "Iconic Brands"}</span>
              <h1
                className="store-hero-title"
                dangerouslySetInnerHTML={{
                  __html: hero?.title || 'The Magneto<br /><em>Store</em>',
                }}
              />
              <p className="store-hero-lead">
                {hero?.description ||
                  "World's most prestigious brands under one roof — from haute couture to statement footwear and timeless jewellery."}
              </p>
              <div className="store-hero-stats">
                {hero?.stat1_num ? (
                  <div className="st-hero-stat">
                    <span className="st-hero-stat-num">{hero.stat1_num}</span>
                    <span className="st-hero-stat-label">{hero.stat1_label}</span>
                  </div>
                ) : null}
                {hero?.stat2_num ? (
                  <div className="st-hero-stat">
                    <span className="st-hero-stat-num">{hero.stat2_num}</span>
                    <span className="st-hero-stat-label">{hero.stat2_label}</span>
                  </div>
                ) : null}
                {hero?.stat3_num ? (
                  <div className="st-hero-stat">
                    <span className="st-hero-stat-num">{hero.stat3_num}</span>
                    <span className="st-hero-stat-label">{hero.stat3_label}</span>
                  </div>
                ) : null}
              </div>
            </>
          ),
        }}
      />

      <div className="store-body store-content-band">
        <aside className="store-sidebar">
          <div className="st-filter-group">
            <p className="st-filter-group-title">Category</p>
            <div className="st-filter-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`st-filter-item${isFilterActive(selectedCategories, cat, "All") ? " active" : ""}`}
                  aria-pressed={isFilterActive(selectedCategories, cat, "All")}
                  onClick={() => toggleMultiFilter(cat, "All", setSelectedCategories)}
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
                  type="button"
                  className={`st-filter-item${isFilterActive(selectedFloors, f, "All Floors") ? " active" : ""}`}
                  aria-pressed={isFilterActive(selectedFloors, f, "All Floors")}
                  onClick={() => toggleMultiFilter(f, "All Floors", setSelectedFloors)}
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
          <div className="st-grid st-grid--editorial">
            {filtered.map((brand) => {
              const logo = brandLogo(brand);
              return (
                <article key={brand.id} className={resolveCardClasses(brand)}>
                  {brand.size === "featured" ? (
                    <span className="st-lux-badge">Signature</span>
                  ) : null}
                  <div className="st-lux-stage">
                    {logo ? (
                      <img
                        className="st-lux-logo"
                        src={logo}
                        alt={brand.name}
                        loading="lazy"
                        onError={() => markImageBroken(`logo-${brand.id}`)}
                      />
                    ) : (
                      <div className="st-lux-logo-fallback" aria-hidden="true">
                        <span>{brandInitials(brand.name)}</span>
                      </div>
                    )}
                  </div>
                  <div className="st-lux-plaque">
                    <p className="st-lux-category">{brand.category}</p>
                    <h3 className="st-lux-name">{brand.name}</h3>
                    <p className="st-lux-tagline">{brand.tagline}</p>
                    <span className="st-lux-floor">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9" />
                      </svg>
                      {brand.floor}
                    </span>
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
