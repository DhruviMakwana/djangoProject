"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TransformComponent, TransformWrapper, useControls } from "react-zoom-pan-pinch";
import { useMallMapData } from "../state/useMallMapData";
import { MALL_MAP_FLOORS } from "@/shared/utils/mallMapStores";
import { MALL_BRAND_NAME_SHORT } from "@/shared/config/mallBrand";
import "@/styles/academia-public-pages.css";

const EXIT_MS = 260;

function MallMapZoomToolbar() {
  const { zoomIn, zoomOut } = useControls();

  return (
    <div className="mall-map-zoom-tools">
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
      </div>
    </div>
  );
}

export default function MallMapPage() {
  const { floorImages, isLoading: isMapLoading } = useMallMapData();
  const transformRef = useRef(null);
  const [floorId, setFloorId] = useState(null);
  const [canvasVisible, setCanvasVisible] = useState(true);
  const swapTimer = useRef(null);

  const floorMeta = useMemo(
    () => (floorId ? MALL_MAP_FLOORS.find((f) => f.id === floorId) ?? null : null),
    [floorId]
  );

  const activeFloorImage = floorId ? floorImages?.[floorId] : null;

  const goToFloor = useCallback(
    (nextId) => {
      if (nextId === floorId) return;
      if (swapTimer.current) window.clearTimeout(swapTimer.current);
      setCanvasVisible(false);
      swapTimer.current = window.setTimeout(() => {
        setFloorId(nextId);
        setCanvasVisible(true);
        swapTimer.current = null;
      }, EXIT_MS);
    },
    [floorId]
  );

  useEffect(() => {
    return () => {
      if (swapTimer.current) window.clearTimeout(swapTimer.current);
    };
  }, []);

  useEffect(() => {
    transformRef.current?.resetTransform(420);
  }, [floorId]);

  return (
    <main className="mall-map-page">
      <header className="mall-map-hero">
        <div className="mall-map-container mall-map-hero-inner">
          <p className="mall-map-kicker">{MALL_BRAND_NAME_SHORT}</p>
          <h1 className="mall-map-hero-title">Floor plans</h1>
          <p className="mall-map-hero-lead">
            Select a level to view its floor plan. Use zoom controls or scroll and drag to explore the layout.
          </p>
        </div>
      </header>

      <section className="mall-map-body" aria-labelledby="mall-map-heading">
        <h2 id="mall-map-heading" className="mall-map-visually-hidden">
          Mall floor plans
        </h2>

        <div className="mall-map-container mall-map-main-grid mall-map-main-grid--plans">
          <div className="mall-map-floors-rail">
            <div className="mall-map-stack-header">
              <span className="mall-map-stack-tag">Levels</span>
              <h4 className="mall-map-stack-title">Choose a floor</h4>
            </div>
            <nav className="mall-map-floors mall-map-floors--stack" aria-label="Floors">
              {MALL_MAP_FLOORS.slice()
                .reverse()
                .map((f) => {
                  const isActive = f.id === floorId;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className={`mall-map-floor-btn mall-map-floor-btn--stack${isActive ? " is-active" : ""}`}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={(e) => {
                        e.stopPropagation();
                        goToFloor(f.id);
                      }}
                      style={{ "--floor-color": f.accent }}
                    >
                      <span className="mall-map-floor-btn__short" style={{ backgroundColor: f.accent }}>
                        {f.shortLabel}
                      </span>
                      <span className="mall-map-floor-btn__text">
                        <strong>{f.label}</strong>
                      </span>
                    </button>
                  );
                })}
            </nav>
          </div>

          <div className="mall-map-center">
            {floorMeta ? (
              <div className="mall-map-meta">
                <span className="mall-map-meta__floor">{floorMeta.label}</span>
                <span className="mall-map-meta__count">Scroll/pinch to zoom · Drag to pan</span>
              </div>
            ) : null}

            <div
              className="mall-map-viewport"
              role="application"
              aria-label={floorMeta ? `${floorMeta.label} floor plan` : "Floor plan viewer"}
            >
              {isMapLoading ? (
                <div className="mall-map-loader">
                  <div className="mall-map-loader__spinner" />
                  <span>Loading floor plans…</span>
                </div>
              ) : !floorId ? (
                <div className="mall-map-empty-state">
                  <p>Select a floor from the list to view its plan.</p>
                </div>
              ) : !activeFloorImage ? (
                <div className="mall-map-empty-state">
                  <p>No floor plan image has been uploaded for {floorMeta?.label ?? "this level"} yet.</p>
                </div>
              ) : (
                <TransformWrapper
                  ref={transformRef}
                  initialScale={1}
                  minScale={0.7}
                  maxScale={3}
                  limitToBounds
                  centerOnInit
                  wheel={{ step: 0.05 }}
                  doubleClick={{ mode: "reset", animationTime: 280 }}
                  smooth
                >
                  <div className="mall-map-tc-outer">
                    <MallMapZoomToolbar />
                    <TransformComponent
                      wrapperClass="mall-map-tc-wrap"
                      contentClass="mall-map-tc-content"
                      wrapperStyle={{ width: "100%", height: "100%" }}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={floorId}
                          className="mall-map-floor-plan"
                          initial={{ opacity: 0, scale: 0.98 }}
                          animate={{ opacity: canvasVisible ? 1 : 0, scale: canvasVisible ? 1 : 0.99 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <img
                            src={activeFloorImage}
                            alt={`${floorMeta?.label ?? "Floor"} plan`}
                            className="mall-map-floor-plan__img"
                            draggable={false}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </TransformComponent>
                  </div>
                </TransformWrapper>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
