"use client";

import BrandPageLoading from "@/shared/components/BrandPageLoading";
import PageImageBanner from "@/shared/components/PageImageBanner";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import { showBannerContent } from "@/shared/utils/bannerDisplay";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { usePrMediaData } from "../state/usePrMediaData";
import "@/styles/brand-pr-media-page.css";

const CATEGORY_LABELS = {
  press: "Press",
  social: "Social",
  campaign: "Campaign",
  screenshot: "Screenshot",
  video: "Video",
};

export default function PrMediaPage() {
  const {
    isLoading,
    hero,
    filteredItems,
    featuredItems,
    categories,
    activeCategory,
    setActiveCategory,
  } = usePrMediaData();

  if (isLoading) {
    return <BrandPageLoading label="Loading PR and media" />;
  }

  const imageOnly = hero && !showBannerContent(hero, false);
  const spotlight = featuredItems.length > 0 ? featuredItems : filteredItems.slice(0, 2);

  return (
    <main className={`pr-media-page${imageOnly ? " pr-media-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageImageBanner
          pageId="pr-media"
          hero={hero}
          className="pr-media-page-banner page-image-banner"
          srHeading={hero.title?.replace(/<[^>]+>/g, " ") || "PR and Media at Magneto The Mall"}
          alt="PR and media at Magneto The Mall, Raipur"
        />
      ) : hero ? (
        <ContentOverBanner
          hero={hero}
          className="pr-media-hero"
          bgClassName="pr-media-hero-bg"
          scrimClassName="pr-media-hero-scrim"
          innerClassName="pr-media-hero-inner pr-media-container"
          ariaLabel="PR and Media at Magneto"
        >
          <span className="pr-media-kicker">{hero.eyebrow}</span>
          <h1 className="pr-media-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
          <p className="pr-media-hero-lead">{hero.lead}</p>
        </ContentOverBanner>
      ) : null}

      {spotlight.length > 0 && (
        <section className="pr-media-spotlight" aria-label="Featured media">
          <div className="pr-media-container">
            <header className="pr-media-section-head">
              <span className="pr-media-section-kicker">{hero?.spotlight_kicker || "Highlights"}</span>
              <h2>{hero?.spotlight_title || "Featured coverage"}</h2>
            </header>
            <ul className="pr-media-spotlight-grid">
              {spotlight.slice(0, 2).map((item) => {
                const img = resolveImageUrl(item.img_url || item.image_url);
                const CardTag = item.external_link ? "a" : "article";
                const linkProps = item.external_link
                  ? { href: item.external_link, target: "_blank", rel: "noopener noreferrer" }
                  : {};
                return (
                  <li key={item.id}>
                    <CardTag className="pr-media-spotlight-card" {...linkProps}>
                      <div className="pr-media-spotlight-card__media">
                        {img ? <img src={img} alt="" loading="lazy" /> : (
                          <div className="pr-media-spotlight-card__placeholder" aria-hidden="true" />
                        )}
                      </div>
                      <div className="pr-media-spotlight-card__body">
                        <span className="pr-media-item-category">
                          {CATEGORY_LABELS[item.category] || item.category}
                        </span>
                        <h3 className="pr-media-card-title">{item.title}</h3>
                        {item.caption ? (
                          <p className="pr-media-card-subtitle">{item.caption}</p>
                        ) : null}
                        {item.published_label ? (
                          <span className="pr-media-item-date">{item.published_label}</span>
                        ) : null}
                      </div>
                    </CardTag>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="pr-media-gallery" aria-label="Media gallery">
        <div className="pr-media-container">
          <header className="pr-media-section-head">
            <span className="pr-media-section-kicker">{hero?.gallery_kicker || "Gallery"}</span>
            <h2>{hero?.gallery_title || "Press, campaigns & social"}</h2>
            {hero?.gallery_lead ? (
              <p className="pr-media-section-lead">{hero.gallery_lead}</p>
            ) : null}
          </header>

          <div className="pr-media-filters" role="tablist" aria-label="Filter media by category">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`pr-media-filter${activeCategory === cat.id ? " is-active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {filteredItems.length > 0 ? (
            <ul className="pr-media-grid">
              {filteredItems.map((item) => {
                const img = resolveImageUrl(item.img_url || item.image_url);
                const CardTag = item.external_link ? "a" : "article";
                const linkProps = item.external_link
                  ? { href: item.external_link, target: "_blank", rel: "noopener noreferrer" }
                  : {};
                return (
                  <li key={item.id}>
                    <CardTag className="pr-media-card" {...linkProps}>
                      <div className="pr-media-card__media">
                        {img ? <img src={img} alt="" loading="lazy" /> : (
                          <div className="pr-media-card__placeholder" aria-hidden="true" />
                        )}
                        <span className="pr-media-card__badge">
                          {CATEGORY_LABELS[item.category] || item.category}
                        </span>
                      </div>
                      <div className="pr-media-card__body">
                        <h3 className="pr-media-card-title">{item.title}</h3>
                        {item.caption ? (
                          <p className="pr-media-card-subtitle">{item.caption}</p>
                        ) : null}
                        {item.published_label ? (
                          <span className="pr-media-item-date">{item.published_label}</span>
                        ) : null}
                      </div>
                    </CardTag>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="pr-media-empty">No media items in this category yet. Check back soon.</p>
          )}
        </div>
      </section>
    </main>
  );
}
