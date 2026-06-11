"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  STORE_BANNER_ALTS,
  STORE_BANNER_SLIDES,
  storeBannerSlideKey,
} from "@/shared/config/storeBannerSlides";
import { PAGE_HERO_BANNERS } from "@/shared/config/pageHeroBanners";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

function uniqueSlides(urls) {
  const seen = new Set();
  return urls.filter((src) => {
    if (!src) return false;
    const key = storeBannerSlideKey(src);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function altForSlide(src, index) {
  const publicPath = STORE_BANNER_SLIDES.find(
    (path) => storeBannerSlideKey(path) === storeBannerSlideKey(src)
  );
  if (publicPath && STORE_BANNER_ALTS[publicPath]) return STORE_BANNER_ALTS[publicPath];
  if (storeBannerSlideKey(src).includes("slide08")) {
    return "Jewellery and luxury retail at Magneto The Mall";
  }
  return `Store highlights at Magneto The Mall — banner ${index + 1}`;
}

export default function StoreBrandBanner({ hero, srHeading }) {
  const candidateSlides = useMemo(() => {
    const primary =
      resolveImageUrl(hero?.banner_image_url || hero?.image_url, "store", 0) ||
      resolveImageUrl(PAGE_HERO_BANNERS.store, "store", 0);

    const marketing = STORE_BANNER_SLIDES.map((src, idx) =>
      resolveImageUrl(src, "store", idx + 1)
    ).filter(Boolean);

    return uniqueSlides([primary, ...marketing]);
  }, [hero]);

  const [broken, setBroken] = useState(() => new Set());
  const [active, setActive] = useState(0);

  const slides = useMemo(
    () => candidateSlides.filter((src) => !broken.has(storeBannerSlideKey(src))),
    [candidateSlides, broken]
  );

  const markBroken = useCallback((src) => {
    const key = storeBannerSlideKey(src);
    setBroken((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  }, []);

  useEffect(() => {
    setActive((i) => (slides.length ? Math.min(i, slides.length - 1) : 0));
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  return (
    <section className="store-hero-block" aria-label="Store at Magneto The Mall">
      {srHeading ? <h1 className="store-sr-heading">{srHeading}</h1> : null}

      <div className="store-hero-banner store-hero-banner--slider" aria-roledescription="carousel">
        {slides.map((src, idx) => (
          <img
            key={storeBannerSlideKey(src)}
            src={src}
            alt={altForSlide(src, idx)}
            width={1920}
            height={1080}
            className={idx === active ? "is-active" : ""}
            aria-hidden={idx !== active}
            loading={idx === 0 ? "eager" : "lazy"}
            decoding="async"
            onError={() => markBroken(src)}
          />
        ))}

        {slides.length > 1 ? (
          <div className="store-hero-banner__dots" role="tablist" aria-label="Store banners">
            {slides.map((src, idx) => (
              <button
                key={`dot-${storeBannerSlideKey(src)}`}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Banner ${idx + 1}`}
                className={idx === active ? "is-active" : ""}
                onClick={() => setActive(idx)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
