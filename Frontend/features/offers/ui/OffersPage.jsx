"use client";

import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import PageBanner from "@/shared/components/PageBanner";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { useOffersData } from "../state/useOffersData";
import "@/styles/brand-offers-page.css";

export default function OffersPage() {
  const { isLoading, loadError, hero, bannerSlides, cards } = useOffersData();
  const showPageLoader = useBrandPageLoading(isLoading);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading offers" />;
  }

  const visibleCards = cards.filter(
    (c) => c.title || c.description || c.img_url || c.image_url
  );

  return (
    <main className="offers-page">
      <PageBanner
        pageId="offers"
        hero={hero}
        bannerSlides={bannerSlides}
        contentDefault={false}
        className="offers-page-banner"
        srHeading={hero?.title?.replace(/<[^>]+>/g, " ") || "Offers at Avinash Magneto The Mall"}
        alt="Offers at Avinash Magneto The Mall, Raipur"
        ariaLabel="Offers at Magneto"
        contentOverBanner={{
          className: "offers-hero",
          bgClassName: "offers-hero-bg",
          scrimClassName: "offers-hero-scrim",
          innerClassName: "offers-hero-inner offers-container",
          ariaLabel: "Offers at Magneto",
          children: (
            <>
              {hero?.eyebrow ? <span className="offers-kicker">{hero.eyebrow}</span> : (
                <span className="offers-kicker">Avinash Magneto The Mall</span>
              )}
              {hero?.title ? (
                <h1 className="offers-hero-title" dangerouslySetInnerHTML={{ __html: hero.title }} />
              ) : (
                <h1 className="offers-hero-title">Offers &amp; promotions</h1>
              )}
              {hero?.lead ? (
                <p className="offers-hero-lead">{hero.lead}</p>
              ) : (
                <p className="offers-hero-lead">
                  Shopping deals, dining specials, and seasonal celebrations at Raipur&apos;s premier mall.
                </p>
              )}
            </>
          ),
        }}
      />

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
                            <img src={img} alt={card.title || "Offer at Avinash Magneto The Mall"} loading="lazy" />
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
