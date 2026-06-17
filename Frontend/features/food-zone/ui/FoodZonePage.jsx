"use client";
import { useState, useMemo } from "react";
import "@/styles/academia-public-pages.css";
import { useFoodZoneData } from "../state/useFoodZoneData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import PageBanner from "@/shared/components/PageBanner";
import { hasBannerImages, shouldUseBannerSlider } from "@/shared/utils/bannerDisplay";
import {
  isAllFilterActive,
  isFilterActive,
  matchesMultiFilter,
  toggleMultiFilter,
} from "@/shared/utils/multiFilter";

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
export default function FoodZonePage() {
  const { hero, bannerSlides, restaurants, categories, cuisines, floors, isLoading } = useFoodZoneData();
  const showPageLoader = useBrandPageLoading(isLoading);
  const [selectedCategories, setSelectedCategories] = useState(() => new Set());
  const [selectedCuisines, setSelectedCuisines] = useState(() => new Set());
  const [selectedFloors, setSelectedFloors] = useState(() => new Set());

  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      const catMatch = matchesMultiFilter(selectedCategories, r.category);
      const cuisineMatch =
        isAllFilterActive(selectedCuisines) ||
        [...selectedCuisines].some((cuisine) => r.cuisine.includes(cuisine));
      const floorMatch = matchesMultiFilter(selectedFloors, r.floor);
      return catMatch && cuisineMatch && floorMatch;
    });
  }, [restaurants, selectedCategories, selectedCuisines, selectedFloors]);

  const clearAll = () => {
    setSelectedCategories(new Set());
    setSelectedCuisines(new Set());
    setSelectedFloors(new Set());
  };

  const hasFilters =
    !isAllFilterActive(selectedCategories) ||
    !isAllFilterActive(selectedCuisines) ||
    !isAllFilterActive(selectedFloors);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading food zone" />;
  }

  const bannerOnly = shouldUseBannerSlider(hero, bannerSlides, { contentDefault: false });

  return (
    <main
      className={`food-zone-page${
        !hasBannerImages(hero, bannerSlides) ? " no-hero" : bannerOnly ? " food-zone-page--banner-only" : ""
      }`}
    >
      <PageBanner
        pageId="food-zone"
        hero={hero}
        bannerSlides={bannerSlides}
        className="food-zone-hero-banner"
        contentDefault={false}
        srHeading="Food Zone at Magneto The Mall, Raipur — Dining on G.E. Road"
        alt="Dining and food zone at Magneto The Mall, Raipur"
      />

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
                  type="button"
                  className={`fz-filter-chip${isFilterActive(selectedCategories, cat, "All") ? " active" : ""}`}
                  aria-pressed={isFilterActive(selectedCategories, cat, "All")}
                  onClick={() => toggleMultiFilter(cat, "All", setSelectedCategories)}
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
                  type="button"
                  className={`fz-filter-chip cuisine-chip${isFilterActive(selectedCuisines, c, "All Cuisines") ? " active" : ""}`}
                  aria-pressed={isFilterActive(selectedCuisines, c, "All Cuisines")}
                  onClick={() => toggleMultiFilter(c, "All Cuisines", setSelectedCuisines)}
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
                  type="button"
                  className={`fz-filter-chip${isFilterActive(selectedFloors, f, "All Floors") ? " active" : ""}`}
                  aria-pressed={isFilterActive(selectedFloors, f, "All Floors")}
                  onClick={() => toggleMultiFilter(f, "All Floors", setSelectedFloors)}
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
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
