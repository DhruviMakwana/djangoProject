"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { collectBannerSlides, bannerSourceKey } from "@/shared/utils/bannerDisplay";

const ROTATE_MS = 5000;

/**
 * Full-width page banner — auto-slider when multiple CMS banner images exist.
 * Optional contentOverlay renders hero copy on top of the image (show_banner_content).
 */
export default function PageBannerSlider({
  pageId,
  hero,
  bannerSlides = [],
  alt = "",
  srHeading,
  className,
  ariaLabel,
  contentOverlay = null,
}) {
  const slides = useMemo(
    () => collectBannerSlides(hero, bannerSlides, alt),
    [hero, bannerSlides, alt]
  );

  const [broken, setBroken] = useState(() => new Set());
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);

  const visible = useMemo(
    () => slides.filter((s) => !broken.has(bannerSourceKey(s.src) || s.src)),
    [slides, broken]
  );

  const markBroken = useCallback((src) => {
    setBroken((prev) => new Set(prev).add(bannerSourceKey(src) || src));
  }, []);

  useEffect(() => {
    setActive(0);
  }, [visible.length]);

  useEffect(() => {
    if (visible.length <= 1) return undefined;
    const id = setInterval(() => {
      if (!pausedRef.current) {
        setActive((i) => (i + 1) % visible.length);
      }
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [visible.length]);

  const goTo = useCallback(
    (index) => {
      if (!visible.length) return;
      const next = ((index % visible.length) + visible.length) % visible.length;
      setActive(next);
    },
    [visible.length]
  );

  const touchStartX = useRef(null);

  const onTouchStart = useCallback((event) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    pausedRef.current = true;
  }, []);

  const onTouchEnd = useCallback(
    (event) => {
      const startX = touchStartX.current;
      touchStartX.current = null;
      if (startX == null || visible.length <= 1) {
        pausedRef.current = false;
        return;
      }

      const delta = event.changedTouches[0].clientX - startX;
      if (Math.abs(delta) >= 48) {
        goTo(active + (delta < 0 ? 1 : -1));
      }
      pausedRef.current = false;
    },
    [active, goTo, visible.length]
  );

  if (!visible.length) return null;

  const hasOverlay = Boolean(contentOverlay);
  const isSlider = visible.length > 1;
  const rootClass = [
    "page-banner-slider",
    `page-banner-slider--${pageId}`,
    className,
    isSlider ? "page-banner-slider--multi" : "",
    hasOverlay ? "page-banner-slider--with-content" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const pause = () => {
    pausedRef.current = true;
  };
  const resume = () => {
    pausedRef.current = false;
  };

  return (
    <section
      className={rootClass}
      aria-label={ariaLabel || `${pageId} highlights`}
      aria-roledescription={isSlider ? "carousel" : undefined}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
      onTouchStart={isSlider ? onTouchStart : undefined}
      onTouchEnd={isSlider ? onTouchEnd : undefined}
    >
      {srHeading ? <h1 className={`${pageId}-sr-heading`}>{srHeading}</h1> : null}
      <div className="page-banner-slider__stage">
        {visible.map((slide, idx) => (
          <div
            key={slide.src}
            className={`page-banner-slider__slide${idx === active ? " is-active" : ""}`}
            aria-hidden={idx !== active}
          >
            <img
              src={slide.src}
              alt={slide.alt || alt}
              onError={() => markBroken(slide.src)}
            />
          </div>
        ))}
      </div>

      {hasOverlay ? (
        <>
          <div
            className={contentOverlay.scrimClassName || "page-banner-slider__content-scrim"}
            aria-hidden="true"
          />
          <div className={contentOverlay.innerClassName || "page-banner-slider__content-inner"}>
            {contentOverlay.children}
          </div>
        </>
      ) : null}

      {isSlider ? (
        <div className="page-banner-slider__dots" role="tablist" aria-label="Banner slides">
          {visible.map((slide, idx) => (
            <button
              key={`dot-${slide.src}`}
              type="button"
              role="tab"
              aria-selected={idx === active}
              aria-label={`Slide ${idx + 1} of ${visible.length}`}
              className={idx === active ? "is-active" : ""}
              onClick={() => goTo(idx)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
