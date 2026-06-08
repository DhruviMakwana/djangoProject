"use client";

import React, { useState, useEffect } from 'react';
import '@/styles/modern-ui.css';
import { resolveImageUrl } from '@/shared/utils/resolveImageUrl';
import { diningImageForTitle } from '@/shared/config/diningSpotImages';

export default function DiningCarousel({ sectionData, items }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const carouselItems = items && items.length > 0 ? items.map((item, idx) => ({
    id: item.id,
    title: item.title,
    tag: item.tag,
    desc: item.description || item.desc,
    img:
      diningImageForTitle(item.title, idx) ||
      resolveImageUrl(item.image_url || item.img_url || item.img, "food", idx),
    link: item.link || '/food-zone'
  })) : [];

  // Auto-play logic
  useEffect(() => {
    if (isPaused || !carouselItems.length) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % carouselItems.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, [isPaused, carouselItems.length]);

  if (!carouselItems.length || !sectionData) return null;

  const activeItem = carouselItems[activeIndex % carouselItems.length] || carouselItems[0];

  return (
    <section className="dining-interactive-section">
      <div className="dining-layout">

        {/* LEFT COMPONENT - DYNAMIC MAIN IMAGE */}
        <div className="dining-main-display">
          <img
            key={activeItem.id} // Force remount for transition effect
            src={activeItem.img}
            alt={activeItem.title}
            className="dining-main-img fade-in-animation"
          />
          <div className="dining-main-overlay"></div>
          <div className="dining-main-content fade-in-up-animation">
            <span className="dining-tag">{activeItem.tag}</span>
            <h3 className="dining-title">{activeItem.title}</h3>
            <p className="dining-desc">{activeItem.desc}</p>
            <a href={activeItem.link} className="dining-link">View Menu</a>
          </div>
        </div>

        {/* RIGHT COMPONENT - STATIC TEXT & CAROUSEL */}
        <div className="dining-right-panel">

          {/* Top Text Block */}
          <div className="dining-header-block">
            <h2 
              className="dining-section-title"
              dangerouslySetInnerHTML={{ __html: sectionData.title }}
            />
            <p className="dining-section-desc">
              {sectionData.subtitle}
            </p>
            <a href="/food-zone" className="view-all-link">View All</a>
          </div>

          {/* Bottom Carousel Track */}
          <div
            className="dining-cards-container"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="dining-cards-track">
              {/* Render items twice for infinite loop effect in CSS, but manage active state manually */}
              {[...carouselItems, ...carouselItems].map((item, index) => {
                const actualIndex = index % carouselItems.length;
                const isActive = actualIndex === activeIndex;

                return (
                  <div
                    key={index}
                    className={`small-dining-card ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveIndex(actualIndex)}
                  >
                    <div className="small-card-img-wrapper">
                      <img src={item.img} alt={item.title} className="small-card-img" />
                    </div>
                    <div className="small-card-info">
                      <div className="small-card-logo">🍽️</div>
                      <span className="small-card-title">{item.title}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}


