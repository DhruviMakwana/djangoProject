"use client";

import BrandPageLoading from "@/shared/components/BrandPageLoading";
import PageImageBanner from "@/shared/components/PageImageBanner";
import ContentOverBanner from "@/shared/components/ContentOverBanner";
import { resolveHeroBannerUrl, showBannerContent } from "@/shared/utils/bannerDisplay";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { useOffersData } from "../state/useOffersData";
import "@/styles/brand-offers-page.css";

export default function OffersPage() {
  const { isLoading, loadError, hero, cards } = useOffersData();

  if (isLoading) {
    return <BrandPageLoading label="Loading offers" />;
  }

  const imageOnly = hero && !showBannerContent(hero, false);
  const bannerSrc = resolveHeroBannerUrl(hero);
  const showImageBanner = imageOnly && bannerSrc;
  const showTextHero = hero && !imageOnly;
  const showFallbackHero = !showImageBanner && !showTextHero;

  const visibleCards = cards.filter(
    (c) => c.title || c.description || c.img_url || c.image_url
  );

  return (
    <main className={`offers-page${showImageBanner ? " offers-page--banner-only" : ""}`}>
      {showImageBanner ? (
        <PageImageBanner
          pageId="offers"
          hero={hero}
          className="offers-page-banner page-image-banner"
          srHeading={hero?.title?.replace(/<[^>]+>/g, " ") || "Offers at Magneto The Mall"}
          alt="Offers at Magneto The Mall, Raipur"
        />
      ) : null}

      {showTextHero ? (
        <ContentOverBanner
          hero={hero}
          className="offers-hero"
          bgClassName="offers-hero-bg"
          scrimClassName="offers-hero-scrim"
          innerClassName="offers-hero-inner offers-container"
          ariaLabel="Offers at Magneto"
        >
          {hero.eyebrow ? <span className="offers-kicker">{hero.eyebrow}</span> : null}
          {hero.title ? (
            <h1 className="offers-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
          ) : (
            <h1 className="offers-hero-title">Offers</h1>
          )}
          {hero.lead ? <p className="offers-hero-lead">{hero.lead}</p> : null}
        </ContentOverBanner>
      ) : null}

      {showFallbackHero ? (
        <section className="offers-fallback-hero" aria-label="Offers at Magneto">
          <div className="offers-container">
            <h1 className="offers-fallback-hero__title">Offers</h1>
            {loadError ? (
              <p className="offers-fallback-hero__note">
                We could not load offers right now. Please refresh the page or try again shortly.
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="offers-list-section" aria-label="Current offers">
        <div className="offers-container">
          {visibleCards.length > 0 ? (
            <>
              <header className="offers-section-head">
                <span className="offers-section-kicker">Deals &amp; promotions</span>
                <h2 className="offers-section-title">Current offers</h2>
              </header>
              <ul className="offers-grid">
                {visibleCards.map((card) => {
                  const img = resolveImageUrl(card.img_url || card.image_url);
                  return (
                    <li key={card.id}>
                      <article className="offers-card">
                        <div className="offers-card__media">
                          {img ? (
                            <img src={img} alt={card.title || "Offer at Magneto The Mall"} loading="lazy" />
                          ) : (
                            <div className="offers-card__placeholder" aria-hidden="true" />
                          )}
                        </div>
                        <div className="offers-card__body">
                          {card.title ? <h3 className="offers-card__title">{card.title}</h3> : null}
                          {card.description ? (
                            <p className="offers-card__desc">{card.description}</p>
                          ) : null}
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <div className="offers-empty-panel">
              <h2 className="offers-empty-panel__title">No offers right now</h2>
              <p className="offers-empty-panel__text">
                {loadError
                  ? "Offers could not be loaded. If this keeps happening, the site may need a backend update."
                  : "Check back soon for shopping deals, dining specials, and mall promotions."}
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
