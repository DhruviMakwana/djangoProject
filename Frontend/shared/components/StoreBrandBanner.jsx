"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

function altForSlide(index) {
  return index === 0
    ? "Jewellery and luxury retail at Avinash Magneto The Mall"
    : `Store highlights at Avinash Magneto The Mall — banner ${index + 1}`;
}

export default function StoreBrandBanner({ hero, srHeading }) {
  const candidateSlides = useMemo(() => {
    const primary = resolveImageUrl(hero?.banner_image_url || hero?.image_url);
    return primary ? [primary] : [];
  }, [hero]);

  const [broken, setBroken] = useState(() => new Set());
  const [active, setActive] = useState(0);

  const slides = useMemo(
    () => candidateSlides.filter((src) => !broken.has(src)),
    [candidateSlides, broken]
  );

  const markBroken = useCallback((src) => {
    setBroken((prev) => new Set(prev).add(src));
  }, []);

  useEffect(() => {
    setActive(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % slides.length);
    }, 5000);
    return () => clearInterval(id);
  }, [slides.length]);

  if (!slides.length) return null;

  return (
    <section className="store-hero-banner" aria-label="Store highlights at Magneto">
      {srHeading ? <h1 className="store-sr-heading">{srHeading}</h1> : null}
      <div className="store-hero-banner__stage">
        {slides.map((src, idx) => (
          <div
            key={src}
            className={`store-hero-banner__slide${idx === active ? " is-active" : ""}`}
            aria-hidden={idx !== active}
          >
            <img src={src} alt={altForSlide(idx)} onError={() => markBroken(src)} />
          </div>
        ))}
      </div>
    </section>
  );
}
