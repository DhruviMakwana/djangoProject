"use client";

import Link from "next/link";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

export default function HomeBrandsHostSplit({
  section,
  brands,
  activeIndex,
  onSelect,
  onPrev,
  onNext,
}) {
  if (!section || !brands.length) return null;

  const brand = brands[activeIndex] || brands[0];
  const img = resolveImageUrl(brand.img_url || brand.image_url, "store", activeIndex);

  return (
    <section className="brands-host-split-section" aria-label="World-class brands at Magneto">
      <div className="brands-host-split-section__inner">
        <header className="brands-host-split-section__head">
          <span className="brands-host-split-section__kicker">
            {section.tag || "Premium Retail"}
          </span>
          <h2
            className="brands-host-split-section__title"
            dangerouslySetInnerHTML={{
              __html: section.title || "Host to Central India's <span>Finest Brands</span>",
            }}
          />
          {section.subtitle ? (
            <p className="brands-host-split-section__subtitle">{section.subtitle}</p>
          ) : null}
        </header>

        <div className="brands-host-split">
          <button
            type="button"
            className="brands-host-split__arrow brands-host-split__arrow--prev"
            onClick={onPrev}
            aria-label="Previous brand"
          >
            ‹
          </button>

          <div className="brands-host-split__stage" key={brand.id || activeIndex}>
            <div className="brands-host-split__media">
              {img ? <img src={img} alt={brand.name} loading="lazy" /> : null}
            </div>
            <div className="brands-host-split__panel">
              <span className="brands-host-split__category">{brand.category}</span>
              <h3
                className="brands-host-split__name"
                style={{
                  fontFamily: brand.font_family || "inherit",
                  letterSpacing: brand.letter_spacing || "normal",
                  fontWeight: brand.font_weight || "900",
                  fontStyle: brand.font_style || "normal",
                }}
              >
                {brand.name}
              </h3>
              <p className="brands-host-split__desc">{brand.description}</p>
              <Link href="/store" className="brands-host-split__cta">
                Explore
              </Link>
              <div className="brands-host-split__dots" role="tablist" aria-label="Select brand">
                {brands.map((b, idx) => (
                  <button
                    key={b.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIndex}
                    className={`brands-host-split__dot${idx === activeIndex ? " is-active" : ""}`}
                    onClick={() => onSelect(idx)}
                    aria-label={b.name}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="brands-host-split__arrow brands-host-split__arrow--next"
            onClick={onNext}
            aria-label="Next brand"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
