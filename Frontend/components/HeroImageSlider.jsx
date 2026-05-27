"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroImageSlider({ images, stats }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroImages = images && images.length > 0 ? images : [];

  useEffect(() => {
    if (!heroImages.length) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [activeIndex, heroImages.length]);

  if (!heroImages.length && !stats) return null;

  return (
    <div className="hero-showcase">
      <div className="hero-showcase__main">
        {heroImages.map((src, index) => (
          <Image
            key={`${src}-${index}`}
            src={src}
            alt="Magneto Mall luxury atrium"
            fill
            unoptimized
            sizes="(max-width: 968px) 100vw, 50vw"
            priority={index === 0}
            className={`hero-showcase__main-image ${index === activeIndex ? "is-active" : ""}`}
          />
        ))}
        {stats && (
          <div className="hero-showcase__statbar">
            <div className="hero-showcase__stat">
              <strong>{stats.stat1_number}</strong>
              <span>{stats.stat1_label}</span>
            </div>
            <div className="hero-showcase__stat">
              <strong>{stats.stat2_number}</strong>
              <span>{stats.stat2_label}</span>
            </div>
            <div className="hero-showcase__stat">
              <strong>{stats.stat3_number}</strong>
              <span>{stats.stat3_label}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


