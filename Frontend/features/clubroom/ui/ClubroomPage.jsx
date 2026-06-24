"use client";

import { useClubroomData } from "../state/useClubroomData";
import { useOfficesData } from "@/features/offices/state/useOfficesData";
import OfficesSections from "@/features/offices/ui/OfficesSections";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import PageBannerSlider from "@/shared/components/PageBannerSlider";
import { heroBgStyle, shouldUseBannerSlider } from "@/shared/utils/bannerDisplay";
import ClubShowcaseCard from "./ClubShowcaseCard";
import BrandCollabCard from "./BrandCollabCard";

/** Office & Space — clubroom guestrooms/venues + Offizo workspaces. */
export default function ClubroomPage() {
  const club = useClubroomData();
  const offices = useOfficesData();

  const isLoading = club.isLoading || offices.isLoading;
  const showPageLoader = useBrandPageLoading(isLoading);

  const {
    hero,
    bannerSlides,
    marqueeItems,
    featuredHeader,
    featuredNights,
    brandCollabHeader,
    brandCollabCards,
    cta,
  } = club;

  useScrollReveal(".club-io, .offices-io", !showPageLoader, {
    rootMargin: "0px 0px -8% 0px",
    threshold: 0.06,
    revision: featuredNights.length + brandCollabCards.length,
  });

  if (showPageLoader) {
    return <BrandPageLoading label="Loading office and space" />;
  }

  const displayHero = hero;
  const displayMarquee = marqueeItems ? marqueeItems.map((item) => item.text).filter(Boolean) : [];
  const displayFeaturedHeader = featuredHeader;
  const displayFeatured = featuredNights
    ? featuredNights.map((fn) => ({
        id: fn.id,
        title: fn.title,
        tag: fn.tag,
        desc: fn.description,
        image: resolveImageUrl(fn.img_url || fn.image_url),
      }))
    : [];
  const displayBrandCollab = brandCollabCards
    ? brandCollabCards
        .map((card) => ({
          id: card.id,
          title: card.title,
          desc: card.description,
          image: resolveImageUrl(card.img_url || card.image_url),
        }))
        .filter((card) => card.title || card.desc || card.image)
    : [];
  const displayCta = cta;

  const hasOfficesContent =
    offices.stats.length > 0 ||
    offices.splits.length > 0 ||
    offices.services.length > 0 ||
    offices.cta;

  const bannerOnly = shouldUseBannerSlider(displayHero, bannerSlides, { contentDefault: true });

  return (
    <main className={`club-page${bannerOnly ? " club-page--banner-only" : ""}`}>
      {bannerOnly ? (
        <PageBannerSlider
          pageId="clubroom"
          hero={displayHero}
          bannerSlides={bannerSlides}
          className="clubroom-page-banner page-image-banner"
          srHeading={`${displayHero?.title_prefix || "Magneto"} ${displayHero?.title_glow || "Office & Space"}`}
          alt="Office and Space at Avinash Magneto The Mall, Raipur"
        />
      ) : displayHero ? (
        <section className="club-hero" aria-label="Magneto Office and Space">
          <div className="club-hero-bg" aria-hidden="true" style={heroBgStyle(displayHero)} />
          <div className="club-hero-scrim" aria-hidden="true" />
          <div className="club-hero-neon club-hero-neon--a" aria-hidden="true" />
          <div className="club-hero-neon club-hero-neon--b" aria-hidden="true" />
          <div className="club-hero-gridlines" aria-hidden="true" />
          <div className="club-hero-inner">
            <div className="club-hero-pills">
              <span className="club-hero-pill">{displayHero.pill1}</span>
              <span className="club-hero-dot" aria-hidden="true" />
              <span className="club-hero-pill club-hero-pill--dim">{displayHero.pill2}</span>
            </div>
            <h1 className="club-hero-title">
              {displayHero.title_prefix}{" "}
              <span className="club-hero-glow">{displayHero.title_glow}</span>
            </h1>
            <p className="club-hero-lead">{displayHero.lead}</p>
          </div>
        </section>
      ) : null}

      {displayMarquee.length > 0 && (
        <section className="club-marquee club-io" aria-label="Office and space amenities">
          <div className="club-marquee-inner">
            <div className="club-marquee-track" role="presentation">
              <span className="club-marquee-group">
                {displayMarquee.map((t, idx) => (
                  <span key={`${t}-${idx}`}>{t}</span>
                ))}
              </span>
              <span className="club-marquee-group" aria-hidden="true">
                {displayMarquee.map((t, idx) => (
                  <span key={`${t}-b-${idx}`}>{t}</span>
                ))}
              </span>
            </div>
          </div>
        </section>
      )}

      {displayFeatured.length > 0 && (
        <section className="club-featured-wrap" id="club-featured" aria-labelledby="club-featured-heading">
          <div className="club-container">
            {displayFeaturedHeader && (
              <header className="club-section-head club-io">
                <span className="club-kicker">{displayFeaturedHeader.kicker}</span>
                <h2 id="club-featured-heading">{displayFeaturedHeader.title}</h2>
                <p className="club-section-lead">{displayFeaturedHeader.lead}</p>
              </header>
            )}
            <ul className="club-featured-grid">
              {displayFeatured.map((f) => (
                <ClubShowcaseCard
                  key={f.id}
                  image={f.image}
                  tag={f.tag}
                  title={f.title}
                  description={f.desc}
                />
              ))}
            </ul>
          </div>
        </section>
      )}

      {displayCta && (
        <section className="club-cta club-io" aria-label="Enquiry">
          <div className="club-container club-cta-inner">
            <div className="club-cta-copy">
              <h2>{displayCta.title}</h2>
              <p>{displayCta.text}</p>
            </div>
            <a href={displayCta.btn_link} className="club-btn club-btn--gold">
              {displayCta.btn_text}
            </a>
          </div>
        </section>
      )}

      {displayBrandCollab.length > 0 && (
        <section
          className="club-brand-collab-wrap"
          id="brand-collaboration"
          aria-labelledby="club-brand-collab-heading"
        >
          <div className="club-container">
            <header className="club-section-head club-io">
              {brandCollabHeader?.kicker ? (
                <span className="club-kicker">{brandCollabHeader.kicker}</span>
              ) : null}
              <h2 id="club-brand-collab-heading">
                {brandCollabHeader?.title || "Brand & collaboration"}
              </h2>
              {brandCollabHeader?.lead ? (
                <p className="club-section-lead">{brandCollabHeader.lead}</p>
              ) : null}
            </header>
            <ul className="club-brand-collab-grid">
              {displayBrandCollab.map((card) => (
                <BrandCollabCard
                  key={card.id}
                  image={card.image}
                  title={card.title}
                  description={card.desc}
                />
              ))}
            </ul>
          </div>
        </section>
      )}

      {hasOfficesContent ? (
        <div className="club-offices-band">
          <section className="club-offices-bridge club-io" aria-labelledby="club-offices-bridge-heading">
            <div className="club-container club-offices-bridge__inner">
              <span className="club-kicker">Workspaces</span>
              <h2 id="club-offices-bridge-heading">Office &amp; commercial space</h2>
              <p className="club-section-lead">
                Magneto Offizo — premium workspaces and business suites on G.E. Road.
              </p>
            </div>
          </section>

          <OfficesSections
            stats={offices.stats}
            splits={offices.splits}
            operationsHeader={offices.operationsHeader}
            services={offices.services}
            cta={offices.cta}
          />
        </div>
      ) : null}
    </main>
  );
}
