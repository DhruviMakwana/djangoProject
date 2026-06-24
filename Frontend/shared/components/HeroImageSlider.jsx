"use client";

import { useEffect, useState } from "react";

export default function HeroImageSlider({ images, stats, showStats = true, stackedStats = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroImages = images && images.length > 0 ? images : [];
  const displayStats = showStats && stats;

  useEffect(() => {
    if (heroImages.length <= 1) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 4500);

    return () => window.clearTimeout(timer);
  }, [activeIndex, heroImages.length]);

  if (!heroImages.length && !stats) return null;

  const imageNodes = heroImages.map((src, index) => (
    <img
      key={`${src}-${index}`}
      src={src}
      alt="Avinash Magneto The Mall, Raipur"
      loading={index === 0 ? "eager" : "lazy"}
      decoding="async"
      className={`hero-showcase__main-image ${index === activeIndex ? "is-active" : ""}`}
    />
  ));

  return (
    <div className="hero-showcase">
      <div className={`hero-showcase__main${stackedStats ? " hero-showcase__main--stacked" : ""}`}>
        {stackedStats ? (
          <div className="hero-showcase__media">{imageNodes}</div>
        ) : (
          imageNodes
        )}
        {displayStats ? (
          <div className="hero-showcase__stats-wrap">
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
            {stats.stat_footer ? (
              <p className="hero-showcase__stat-footer">{stats.stat_footer}</p>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}


