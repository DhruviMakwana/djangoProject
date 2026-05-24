"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TransformComponent, TransformWrapper, useControls } from "react-zoom-pan-pinch";
import MallMapFloorPlan from "./MallMapFloorPlan";
import {
  getMallMapFlatIndex,
  getMallPathHintD,
  MALL_MAP_FLOORS,
  MALL_MAP_STORES_BY_FLOOR,
} from "./mallMapStores";
import "./mall-map.css";

const EXIT_MS = 260;

const searchIndex = getMallMapFlatIndex();

const PREVIEW_FLOORS = MALL_MAP_FLOORS.filter((f) => f.id !== "ground");

function MallMapZoomToolbar() {
  const { zoomIn, zoomOut, resetTransform } = useControls();
  return (
    <div className="dm-zoom-tools">
      <button type="button" className="dm-zoom-tools__btn" onClick={() => zoomIn(0.45)} aria-label="Zoom in">
        +
      </button>
      <button type="button" className="dm-zoom-tools__btn" onClick={() => zoomOut(0.45)} aria-label="Zoom out">
        −
      </button>
      <button type="button" className="dm-zoom-tools__btn dm-zoom-tools__btn--fit" onClick={() => resetTransform(380)}>
        Fit
      </button>
    </div>
  );
}

export default function MallMap() {
  const searchWrapRef = useRef(null);
  const transformRef = useRef(null);
  const zoomTimer = useRef(null);
  const [floorId, setFloorId] = useState(MALL_MAP_FLOORS[0].id);
  const [canvasVisible, setCanvasVisible] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const swapTimer = useRef(null);

  const [query, setQuery] = useState("");
  const [resultsOpen, setResultsOpen] = useState(false);

  const floorMeta = useMemo(() => MALL_MAP_FLOORS.find((f) => f.id === floorId) ?? MALL_MAP_FLOORS[0], [floorId]);

  const stores = MALL_MAP_STORES_BY_FLOOR[floorId] ?? [];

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
  }, [query]);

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
        transformRef.current.zoomToElement(el, 2.5, 520, "easeOut");
      }
    }, 180);
    return () => {
      if (zoomTimer.current) window.clearTimeout(zoomTimer.current);
    };
  }, [selectedStore, floorId, canvasVisible]);

  return (
    <main className="dm-page">
      <header className="dm-page__hero">
        <div className="mall-map-container dm-page__hero-inner">
          <p className="dm-page__eyebrow">Magneto · The Mall</p>
          <h1 className="dm-page__title">Interactive map</h1>
          <p className="dm-page__lead">
            Search a store, tap a unit on the plan, and explore floors with smooth zoom — inspired by premium mall
            wayfinding, built for clarity.
          </p>
        </div>
      </header>

      <section className="dm-page__body" aria-labelledby="dm-map-heading">
        <h2 id="dm-map-heading" className="mall-map-visually-hidden">
          Mall map and directory
        </h2>

        <div className="mall-map-container dm-toolbar">
          <div className="dm-search" ref={searchWrapRef}>
            <label htmlFor="dm-search-input" className="dm-search__label">
              Search stores
            </label>
            <div className="dm-search__field">
              <svg className="dm-search__icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" strokeWidth="1.75" />
                <path d="M16 16l5 5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
              <input
                id="dm-search-input"
                type="search"
                className="dm-search__input"
                placeholder="Search by name or category…"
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
              <ul className="dm-search__results" role="listbox">
                {filteredSearch.length === 0 ? (
                  <li className="dm-search__empty">No matches.</li>
                ) : (
                  filteredSearch.map((s) => (
                    <li key={s.id} role="option">
                      <button type="button" className="dm-search__hit" onClick={() => openFromSearch(s)}>
                        <span className="dm-search__hit-name">{s.name}</span>
                        <span className="dm-search__hit-meta">
                          {s.category} · {s.floorLabel}
                        </span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
          </div>
        </div>

        <div className="mall-map-container dm-layout">
          <div className="dm-floors-rail">
            <nav className="dm-floors" aria-label="Floors">
              {MALL_MAP_FLOORS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`dm-floors__btn${f.id === floorId ? " is-active" : ""}`}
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
                >
                  <span className="dm-floors__abbr">{f.shortLabel}</span>
                  <span className="dm-floors__text">
                    <strong>{f.label}</strong>
                    <small>{f.subtitle}</small>
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="dm-map-column">
            <div className="dm-map-meta">
              <span className="dm-map-meta__floor">{floorMeta.label}</span>
              <span className="dm-map-meta__count">
                {floorMeta.isTerrace ? "Facilities" : `${stores.length} units`} · Drag to pan · Scroll to zoom
              </span>
            </div>

            {floorId === "ground" && (
              <div className="dm-quick" aria-label="Other floors">
                {PREVIEW_FLOORS.map((f) => (
                  <button key={f.id} type="button" className="dm-quick__btn" onClick={() => goToFloor(f.id)}>
                    <span className="dm-quick__thumb" aria-hidden="true">
                      <MallMapFloorPlan floorId={f.id} variant="mini" stores={[]} />
                    </span>
                    <span className="dm-quick__lbl">
                      {f.shortLabel} · {f.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <div
              className={`dm-viewport${floorId === "ground" ? " dm-viewport--tall" : ""}`}
              role="application"
              aria-label={`Map ${floorMeta.label}`}
            >
              <TransformWrapper
                ref={transformRef}
                initialScale={1}
                minScale={0.45}
                maxScale={4}
                limitToBounds
                centerOnInit
                wheel={{ step: 0.1 }}
                doubleClick={{ mode: "reset", animationTime: 280 }}
                smooth
              >
                <div className="dm-tc">
                  <MallMapZoomToolbar />
                  <TransformComponent wrapperClass="dm-tc__wrap" contentClass="dm-tc__content" wrapperStyle={{ width: "100%", height: "100%" }}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={floorId}
                        className="dm-canvas"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: canvasVisible ? 1 : 0, scale: canvasVisible ? 1 : 0.99 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        style={{ pointerEvents: canvasVisible ? "auto" : "none" }}
                      >
                        <div className="dm-canvas__iso">
                          <MallMapFloorPlan
                            floorId={floorId}
                            pathD={pathD}
                            variant="full"
                            stores={stores}
                            selectedId={selectedId}
                            onSelectStore={handleSelectStore}
                          />
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </TransformComponent>
                </div>
              </TransformWrapper>
            </div>
          </div>

          <aside className="dm-panel" aria-label="Selection">
            <AnimatePresence mode="wait">
              {selectedStore ? (
                <motion.div
                  key={selectedStore.id}
                  className="dm-panel__inner"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.32 }}
                >
                  <p className="dm-panel__cat">{selectedStore.category}</p>
                  <h3 className="dm-panel__name">{selectedStore.name}</h3>
                  <p className="dm-panel__floor">{floorMeta.label}</p>
                  <p className="dm-panel__desc">{selectedStore.description}</p>
                </motion.div>
              ) : (
                <motion.div
                  key="ph"
                  className="dm-panel__placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="dm-panel__cat">Directory</p>
                  <h3 className="dm-panel__name">Choose a unit</h3>
                  <p className="dm-panel__desc">
                    Tap any store block on the plan or search above. Details show here — name and description only.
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
