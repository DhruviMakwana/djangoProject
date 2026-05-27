"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TransformComponent, TransformWrapper, useControls } from "react-zoom-pan-pinch";
import { useMallMapData } from "../hooks/useMallMapData";
import MallMapFloorPlan from "./MallMapFloorPlan";
import { MallMapShopIcon } from "@/components/mallMapIcons";
import {
  MALL_MAP_FLOORS,
  getMallPathHintD,
} from "@/components/mallMapStores";
import "@/components/mall-map.css";

const EXIT_MS = 260;
const PREVIEW_FLOORS = MALL_MAP_FLOORS.filter((f) => f.id !== "ground");

function MallMapZoomToolbar() {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="mall-map-zoom-tools">
      <div className="mall-map-zoom-tools__hud-gauge" aria-hidden="true">
        <span className="mall-map-zoom-tools__tick"></span>
        <span className="mall-map-zoom-tools__tick"></span>
        <span className="mall-map-zoom-tools__tick"></span>
        <span className="mall-map-zoom-tools__tick"></span>
        <span className="mall-map-zoom-tools__tick"></span>
      </div>
      <div className="mall-map-zoom-tools__actions">
        <button
          type="button"
          className="mall-map-zoom-tools__btn"
          onClick={() => zoomIn(0.15)}
          aria-label="Zoom in"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="11" y1="8" x2="11" y2="14" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </button>
        <button
          type="button"
          className="mall-map-zoom-tools__btn"
          onClick={() => zoomOut(0.15)}
          aria-label="Zoom out"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
            <line x1="8" y1="11" x2="14" y2="11" />
          </svg>
        </button>
        <button
          type="button"
          className="mall-map-zoom-tools__btn mall-map-zoom-tools__btn--text"
          onClick={() => resetTransform(380)}
          aria-label="Reset zoom layout"
        >
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h6v6" />
            <path d="M9 21H3v-6" />
            <path d="M21 15v6h-6" />
            <path d="M3 9V3h6" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function MallMapPage() {
  const { storesByFloor, searchIndex, isLoading: isMapLoading } = useMallMapData();
  const searchWrapRef = useRef(null);
  const transformRef = useRef(null);
  const zoomTimer = useRef(null);
  const [floorId, setFloorId] = useState(MALL_MAP_FLOORS[0].id);
  const [canvasVisible, setCanvasVisible] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const swapTimer = useRef(null);

  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const nextTheme = prev === "light" ? "dark" : "light";
      localStorage.setItem("theme", nextTheme);
      return nextTheme;
    });
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      if (theme === "dark") {
        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");
      } else {
        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");
      }
    }
  }, [theme]);

  const [query, setQuery] = useState("");
  const [resultsOpen, setResultsOpen] = useState(false);

  const floorMeta = useMemo(() => MALL_MAP_FLOORS.find((f) => f.id === floorId) ?? MALL_MAP_FLOORS[0], [floorId]);

  const stores = useMemo(() => storesByFloor[floorId] ?? [], [storesByFloor, floorId]);

  const selectedStore = useMemo(
    () => stores.find((s) => s.id === selectedId) ?? null,
    [stores, selectedId]
  );

  const pathD = useMemo(() => {
    if (!selectedStore) return null;
    return getMallPathHintD(selectedStore, floorId);
  }, [selectedStore, floorId]);

  const filteredSearch = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 1) return [];
    return searchIndex
      .filter((s) => s.searchBlob.includes(q) || s.name.toLowerCase().includes(q))
      .slice(0, 14);
  }, [query, searchIndex]);

  const goToFloor = useCallback((nextId, options = {}) => {
    const keep = options.keepStoreId;
    if (nextId === floorId) {
      if (keep != null) setSelectedId(keep);
      return;
    }
    if (swapTimer.current) window.clearTimeout(swapTimer.current);
    setCanvasVisible(false);
    swapTimer.current = window.setTimeout(() => {
      setFloorId(nextId);
      setSelectedId(keep != null ? keep : null);
      setCanvasVisible(true);
      swapTimer.current = null;
    }, EXIT_MS);
  }, [floorId]);

  useEffect(() => {
    return () => {
      if (swapTimer.current) window.clearTimeout(swapTimer.current);
      if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    };
  }, []);

  useEffect(() => {
    const onDoc = (e) => {
      if (!searchWrapRef.current?.contains(e.target)) setResultsOpen(false);
    };
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
  }, []);

  const openFromSearch = useCallback(
    (entry) => {
      setQuery(entry.name);
      setResultsOpen(false);
      goToFloor(entry.floorId, { keepStoreId: entry.id });
    },
    [goToFloor]
  );

  const onSearchKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") {
        setResultsOpen(false);
        return;
      }
      if (e.key === "Enter" && filteredSearch.length > 0) {
        openFromSearch(filteredSearch[0]);
      }
    },
    [filteredSearch, openFromSearch]
  );

  const handleSelectStore = useCallback((store) => {
    setSelectedId((cur) => (cur === store.id ? null : store.id));
  }, []);

  useEffect(() => {
    if (transformRef.current) {
      transformRef.current.resetTransform(420);
    }
  }, [floorId]);

  useEffect(() => {
    if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    if (!selectedStore || !canvasVisible) {
      if (!selectedStore && transformRef.current) {
        transformRef.current.resetTransform(420);
      }
      return;
    }
    zoomTimer.current = window.setTimeout(() => {
      const el = document.getElementById(`mall-map-anchor-${selectedStore.id}`);
      if (el && transformRef.current) {
        transformRef.current.zoomToElement(el, 1.45, 520, "easeOut");
      }
    }, 180);
    return () => {
      if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    };
  }, [selectedStore, floorId, canvasVisible]);

  return (
    <main className="mall-map-page">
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

      <header className="mall-map-hero">
        <div className="mall-map-container mall-map-hero-inner">
          <p className="mall-map-kicker">Magneto · The Mall</p>
          <h1 className="mall-map-hero h1">Interactive directory</h1>
          <p className="mall-map-hero-lead">
            Explore levels with our state-of-the-art interactive vector map. Highlight zones, toggle 3D floors, and tap unit blocks for premium navigation.
          </p>
        </div>
      </header>

      <section className="mall-map-body" aria-labelledby="mall-map-heading">
        <h2 id="mall-map-heading" className="mall-map-visually-hidden">
          Mall map and directory
        </h2>

        <div className="mall-map-container mall-map-toolbar">
          <div className="mall-map-search" ref={searchWrapRef}>
            <label htmlFor="mall-map-search-input" className="mall-map-search__label">
              Search directory
            </label>
            <div className="mall-map-search__field">
              <svg className="mall-map-search__icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <path d="M16 16l5 5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
              <input
                id="mall-map-search-input"
                type="search"
                className="mall-map-search__input"
                placeholder="Search by brand name or category…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setResultsOpen(true);
                }}
                onFocus={() => setResultsOpen(true)}
                onKeyDown={onSearchKeyDown}
                autoComplete="off"
              />
            </div>
            {resultsOpen && query.trim().length > 0 && (
              <ul className="mall-map-search__results" role="listbox">
                {filteredSearch.length === 0 ? (
                  <li className="mall-map-search__empty">No matches found.</li>
                ) : (
                  filteredSearch.map((s) => (
                    <li key={s.id} role="option">
                      <button type="button" className="mall-map-search__hit" onClick={() => openFromSearch(s)}>
                        <span className="mall-map-search__hit-name">{s.name}</span>
                        <span className="mall-map-search__hit-meta">
                          {s.category} · {s.floorLabel}
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>

          {/* Premium Category Filter bar */}
          <div className="mall-map-categories-rail">
            {[
              { id: null, label: "All Categories", icon: "bag" },
              { id: "retail", label: "Retail", icon: "bag" },
              { id: "beauty", label: "Beauty", icon: "spa" },
              { id: "food", label: "Dining", icon: "utensils" },
              { id: "gaming", label: "Entertainment", icon: "game" },
              { id: "services", label: "Services", icon: "bank" },
            ].map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id || "all"}
                  type="button"
                  className={`mall-map-cat-pill${active ? " is-active" : ""}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className="mall-map-cat-pill__icon">
                    <MallMapShopIcon type={cat.icon} />
                  </span>
                  <span className="mall-map-cat-pill__label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mall-map-container mall-map-main-grid">
          {/* Premium 3D Isometric Floors stack */}
          <div className="mall-map-floors-rail">
            <div className="mall-map-stack-header">
              <span className="mall-map-stack-tag">Wayfinding</span>
              <h4 className="mall-map-stack-title">Plaza Levels</h4>
            </div>
            <nav className="mall-map-floors mall-map-floors--stack" aria-label="Floors">
              {MALL_MAP_FLOORS.slice().reverse().map((f) => {
                const isActive = f.id === floorId;
                return (
                  <button
                    key={f.id}
                    type="button"
                    className={`mall-map-floor-btn mall-map-floor-btn--stack${isActive ? " is-active" : ""}`}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (f.id === floorId) {
                        setSelectedId(null);
                        return;
                      }
                      goToFloor(f.id);
                    }}
                    style={{ "--floor-color": f.accent }}
                  >
                    <span className="mall-map-floor-btn__short" style={{ backgroundColor: f.accent }}>
                      {f.shortLabel}
                    </span>
                    <span className="mall-map-floor-btn__text">
                      <strong>{f.label}</strong>
                      <small>{f.subtitle}</small>
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mall-map-center">
            <div className="mall-map-meta">
              <span className="mall-map-meta__floor">{floorMeta.label}</span>
              <span className="mall-map-meta__count">
                {`${stores.length} units`} · Scroll/pinch to zoom · Drag to pan
              </span>
            </div>

            {floorId === "ground" && (
              <div className="mall-map-quick-levels" aria-label="Other floors">
                {PREVIEW_FLOORS.map((f) => (
                  <button key={f.id} type="button" className="mall-map-quick-levels__card" onClick={() => goToFloor(f.id)}>
                    <span className="mall-map-quick-levels__svg" aria-hidden="true">
                      <MallMapFloorPlan floorId={f.id} variant="mini" stores={[]} />
                    </span>
                    <span className="mall-map-quick-levels__meta">
                      <strong>{f.label}</strong>
                      <small>{f.shortLabel} · {f.subtitle}</small>
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div
              className={`mall-map-viewport${floorId === "ground" ? " is-ground-focus" : ""}`}
              role="application"
              aria-label={`Map ${floorMeta.label}`}
            >
              {isMapLoading ? (
                <div className="mall-map-loader">
                  <div className="mall-map-loader__spinner"></div>
                  <span>Loading dynamic layout...</span>
                </div>
              ) : (
                <TransformWrapper
                  ref={transformRef}
                  initialScale={1}
                  minScale={0.7}
                  maxScale={2.2}
                  limitToBounds
                  centerOnInit
                  wheel={{ step: 0.05 }}
                  doubleClick={{ mode: "reset", animationTime: 280 }}
                  smooth
                >
                  <div className="mall-map-tc-outer">
                    <MallMapZoomToolbar />
                    <TransformComponent wrapperClass="mall-map-tc-wrap" contentClass="mall-map-tc-content" wrapperStyle={{ width: "100%", height: "100%" }}>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={floorId}
                          className="mall-map-canvas-stack"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: canvasVisible ? 1 : 0, scale: canvasVisible ? 1 : 0.99 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          style={{ pointerEvents: canvasVisible ? "auto" : "none" }}
                        >
                          <div className="mall-map-viewport--iso" style={{ position: "relative" }}>
                            <div className="mall-map-grid-layer" />
                            <MallMapFloorPlan
                              floorId={floorId}
                              pathD={pathD}
                              variant="full"
                              stores={stores}
                              selectedId={selectedId}
                              activeCategory={activeCategory}
                              onSelectStore={handleSelectStore}
                            />
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </TransformComponent>
                  </div>
                </TransformWrapper>
              )}
            </div>
          </div>

          <aside className="mall-map-panel" aria-label="Selection">
            <AnimatePresence mode="wait">
              {selectedStore ? (
                <motion.div
                  key={selectedStore.id}
                  className="mall-map-panel__inner"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.32 }}
                >
                  <div className="mall-map-panel__badge-row">
                    <span className="mall-map-panel__tag">{selectedStore.category}</span>
                    <span className="mall-map-panel__status">Open</span>
                  </div>
                  
                  <div className="mall-map-panel__title-row">
                    <span className="mall-map-panel__icon-wrap">
                      <MallMapShopIcon type={selectedStore.icon} />
                    </span>
                    <h3 className="mall-map-panel__title">{selectedStore.name}</h3>
                  </div>

                  <span className="mall-map-panel__floor">{floorMeta.label} · Unit {selectedStore.id.split('-')[1]}</span>
                  <div className="mall-map-panel__divider"></div>
                  <p className="mall-map-panel__desc">{selectedStore.description}</p>
                  
                  <div className="mall-map-panel__hint">
                    <div className="mall-map-panel__hint-line"></div>
                    <p className="mall-map-panel__desc">
                      Directions loaded. An animated pathway has been drawn on the map. Find your way starting from the primary floor elevator corridor.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="ph"
                  className="mall-map-panel__placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="mall-map-panel__placeholder-graphic">
                    <MallMapShopIcon type="bag" />
                  </div>
                  <h3 className="mall-map-panel__title">Explore unit directory</h3>
                  <p className="mall-map-panel__desc">
                    Tap any store on the map or use the filters and search above. Real-time path directions and store details will populate here.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </aside>
        </div>
      </section>
    </main>
  );
}
