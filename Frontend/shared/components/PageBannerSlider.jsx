"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { collectBannerSlides } from "@/shared/utils/bannerDisplay";

const ROTATE_MS = 5000;

/**
 * Full-width page banner — auto-slider when multiple CMS images exist.
 * Hero banner_image_url is slide 1; PageBannerSlide rows are slides 2+.
 */
export default function PageBannerSlider({
  pageId,
  hero,
  bannerSlides = [],
  alt = "",
  srHeading,
  className,
  ariaLabel,
}) {
  const slides = useMemo(
    () => collectBannerSlides(hero, bannerSlides, alt),
    [hero, bannerSlides, alt]
  );

  const [broken, setBroken] = useState(() => new Set());
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);

  const visible = useMemo(
    () => slides.filter((s) => !broken.has(s.src)),
    [slides, broken]
  );

  const markBroken = useCallback((src) => {
    setBroken((prev) => new Set(prev).add(src));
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

  if (!visible.length) return null;

  const isSlider = visible.length > 1;
  const rootClass = [
    "page-banner-slider",
    `page-banner-slider--${pageId}`,
    className,
    isSlider ? "page-banner-slider--multi" : "",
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
              onClick={() => setActive(idx)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
