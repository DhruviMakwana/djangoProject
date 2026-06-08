"use client";
import { useState, useMemo } from "react";
import "@/styles/academia-public-pages.css";
import { useFoodZoneData } from "../state/useFoodZoneData";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import PageImageBanner from "@/shared/components/PageImageBanner";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import { showBannerContent } from "@/shared/utils/bannerDisplay";

// SVG icon helpers
const ClockIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
);
const BuildingIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-2 10v-5a1 1 0 00-1-1h-2a1 1 0 00-1 1v5m4 0H9"/></svg>
);
const ChevronRightIcon = () => (
  <svg viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
);

export default function FoodZonePage() {
  const { hero, restaurants, categories, cuisines, floors, isLoading } = useFoodZoneData();
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCuisine, setActiveCuisine] = useState("All Cuisines");
  const [activeFloor, setActiveFloor] = useState("All Floors");

  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      const catMatch = activeCategory === "All" || r.category === activeCategory;
      const cuisineMatch = activeCuisine === "All Cuisines" || r.cuisine.includes(activeCuisine);
      const floorMatch = activeFloor === "All Floors" || r.floor === activeFloor;
      return catMatch && cuisineMatch && floorMatch;
    });
  }, [restaurants, activeCategory, activeCuisine, activeFloor]);

  const clearAll = () => {
    setActiveCategory("All");
    setActiveCuisine("All Cuisines");
    setActiveFloor("All Floors");
  };

  const hasFilters =
    activeCategory !== "All" ||
    activeCuisine !== "All Cuisines" ||
    activeFloor !== "All Floors";

  if (isLoading) {
    return <BrandPageLoading label="Loading food zone" />;
  }

  const imageOnly = hero && !showBannerContent(hero, false);

  return (
    <main className={`food-zone-page ${!hero ? "no-hero" : ""}${imageOnly ? " food-zone-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="food-zone"
          hero={hero}
          className="food-zone-hero-banner"
          srHeading="Food Zone at Magneto The Mall, Raipur — Dining & Food Court on G.E. Road"
          alt="Culinary Experience — dining and food court at Magneto The Mall, Raipur"
        />
      ) : hero ? (
        <ContentOverBanner
          hero={hero}
          className="food-zone-hero"
          bgClassName="fz-hero-bg"
          scrimClassName="fz-hero-overlay"
          innerClassName="fz-hero-inner"
          ariaLabel="Food and dining at Magneto The Mall"
        >
          <span className="fz-tag">{hero.tagline}</span>
          <h1 dangerouslySetInnerHTML={{ __html: hero.title }} />
          <p>{hero.description}</p>
          <div className="fz-hero-stats">
            <div className="fz-stat-pill">
              <strong>{hero.stat1_num}</strong>
              <span>{hero.stat1_label}</span>
            </div>
            <div className="fz-stat-pill">
              <strong>{hero.stat2_num}</strong>
              <span>{hero.stat2_label}</span>
            </div>
            <div className="fz-stat-pill">
              <strong>{hero.stat3_num}</strong>
              <span>{hero.stat3_label}</span>
            </div>
          </div>
        </ContentOverBanner>
      ) : null}

      {/* BODY */}
      <div className="food-zone-body">
        {/* SIDEBAR */}
        <aside className="food-zone-sidebar">
          {/* Category */}
          <div className="fz-filter-group">
            <p className="fz-filter-group-title">Category</p>
            <div className="fz-filter-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`fz-filter-chip${activeCategory === cat ? " active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Cuisine */}
          <div className="fz-filter-group">
            <p className="fz-filter-group-title">Cuisine</p>
            <div className="fz-filter-list">
              {cuisines.map((c) => (
                <button
                  key={c}
                  className={`fz-filter-chip cuisine-chip${activeCuisine === c ? " active" : ""}`}
                  onClick={() => setActiveCuisine(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Floor */}
          <div className="fz-filter-group">
            <p className="fz-filter-group-title">Floor</p>
            <div className="fz-filter-list">
              {floors.map((f) => (
                <button
                  key={f}
                  className={`fz-filter-chip${activeFloor === f ? " active" : ""}`}
                  onClick={() => setActiveFloor(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {hasFilters && (
            <button className="fz-clear-btn" onClick={clearAll}>
              ✕ Clear All Filters
            </button>
          )}
        </aside>

        {/* MAIN GRID */}
        <div className="food-zone-main">
          <div className="fz-results-bar">
            <p className="fz-count">
              Showing <span>{filtered.length}</span> restaurant{filtered.length !== 1 ? "s" : ""}
            </p>
            <select className="fz-sort-select">
              <option>Sort: A – Z</option>
              <option>Sort: Floor</option>
              <option>Sort: Open Now</option>
            </select>
          </div>

          <div className="fz-grid">
            {filtered.length === 0 ? (
              <div className="fz-no-results">
                <h3>No restaurants found</h3>
                <p>Try adjusting your filters to see more options.</p>
              </div>
            ) : (
              filtered.map((r) => (
                <article key={r.id} className="fz-card">
                  {/* Image */}
                  <div className="fz-card-img-wrap">
                    <img src={r.image} alt={r.name} />
                    <span className="fz-card-badge">{r.category}</span>
                    <span className={`fz-card-open${r.isOpen ? "" : " closed"}`} title={r.isOpen ? "Open Now" : "Closed"} />
                  </div>

                  {/* Body */}
                  <div className="fz-card-body">
                    <h3 className="fz-card-name">{r.name}</h3>
                    <p className="fz-card-cuisine">{r.cuisine}</p>
                    <p className="fz-card-desc">{r.desc}</p>

                    {/* Meta */}
                    <div className="fz-card-meta">
                      <div className="fz-meta-item">
                        <ClockIcon />
                        <span>{r.openTime}</span>
                        <span style={{ marginLeft: "auto", fontSize: "11px", fontWeight: 700, color: r.isOpen ? "#22c55e" : "#ef4444" }}>
                          {r.isOpen ? "Open Now" : "Closed"}
                        </span>
                      </div>
                      <div className="fz-meta-item">
                        <BuildingIcon />
                        <span>{r.floor}</span>
                      </div>
                      <div className="fz-meta-item">
                        <MapPinIcon />
                        <span>Magneto Mall, Raipur</span>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="fz-card-footer">
                    <a href="#" className="fz-reserve-btn">Reserve a Table</a>
                    <a href="#" className="fz-map-btn">
                      View on Map
                      <ChevronRightIcon />
                    </a>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
