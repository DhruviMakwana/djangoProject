"use client";

import { useEffect } from "react";
import { useClubroomData } from "../state/useClubroomData";
import { useOfficesData } from "@/features/offices/state/useOfficesData";
import OfficesSections from "@/features/offices/ui/OfficesSections";
import BrandPageLoading from "@/shared/components/BrandPageLoading";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import PageBannerSlider from "@/shared/components/PageBannerSlider";
import { showBannerContent, heroBgStyle } from "@/shared/utils/bannerDisplay";
import ClubShowcaseCard from "./ClubShowcaseCard";

/** Office & Space — clubroom guestrooms/venues + Offizo workspaces. */
export default function ClubroomPage() {
  const club = useClubroomData();
  const offices = useOfficesData();

  const isLoading = club.isLoading || offices.isLoading;

  const {
    hero,
    bannerSlides,
    marqueeItems,
    featuredHeader,
    featuredNights,
    highlightsHeader,
    highlights,
    venueSections,
    cta,
  } = club;

  useEffect(() => {
    if (isLoading) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".club-io, .offices-io");
    if (reduced) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [isLoading]);

  if (isLoading) {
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
  const displayHighlightsHeader = highlightsHeader;
  const displayHighlights = highlights
    ? highlights.map((h) => ({
        title: h.title,
        text: h.text,
        image: resolveImageUrl(h.img_url || h.image_url),
      }))
    : [];
  const displayVenueSections = venueSections
    ? venueSections.map((sec) => ({
        id: sec.id,
        kicker: sec.kicker,
        title: sec.title,
        lead: sec.lead,
        items: (sec.items || []).map((v) => ({
          id: v.id,
          name: v.name,
          vibe: v.vibe,
          desc: v.desc,
          image: resolveImageUrl(v.img_url || v.image_url),
        })),
      }))
    : [];
  const displayCta = cta;

  const hasOfficesContent =
    offices.stats.length > 0 ||
    offices.splits.length > 0 ||
    offices.services.length > 0 ||
    offices.cta;

  const imageOnly = displayHero && !showBannerContent(displayHero, true);

  return (
    <main className={`club-page${imageOnly ? " club-page--banner-only" : ""}`}>
      {imageOnly ? (
        <PageBannerSlider
          pageId="clubroom"
          hero={displayHero}
          bannerSlides={bannerSlides}
          className="clubroom-page-banner page-image-banner"
          srHeading={`${displayHero.title_prefix || "Magneto"} ${displayHero.title_glow || "Office & Space"}`}
          alt="Office and Space at Magneto The Mall, Raipur"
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

      {displayHighlights.length > 0 && (
        <section className="club-highlights" aria-label="Premium highlights">
          <div className="club-container">
            {displayHighlightsHeader && (
              <header className="club-section-head club-section-head--tight club-io">
                <span className="club-kicker">{displayHighlightsHeader.kicker}</span>
                <h2>{displayHighlightsHeader.title}</h2>
                <p className="club-section-lead">{displayHighlightsHeader.lead}</p>
              </header>
            )}
            <ul className="club-highlight-grid">
              {displayHighlights.map((h, idx) => (
                <ClubShowcaseCard
                  key={`${h.title}-${idx}`}
                  image={h.image}
                  tag={displayHighlightsHeader?.kicker || "Included"}
                  title={h.title}
                  description={h.text}
                />
              ))}
            </ul>
          </div>
        </section>
      )}

      {displayVenueSections.length > 0 && (
        <div className="club-venues">
          {displayVenueSections.map((sec) => (
            <section
              key={sec.id}
              className="club-venue-section"
              aria-labelledby={`club-${sec.id}-heading`}
            >
              <div className="club-container">
                <header className="club-venue-head club-io">
                  <span className="club-kicker">{sec.kicker}</span>
                  <h2 id={`club-${sec.id}-heading`}>{sec.title}</h2>
                  <p className="club-venue-lead">{sec.lead}</p>
                </header>
                <ul className={`club-venue-grid club-venue-grid--${sec.items.length}`}>
                  {sec.items.map((v) => (
                    <ClubShowcaseCard
                      key={v.id}
                      image={v.image}
                      tag={v.vibe}
                      title={v.name}
                      description={v.desc}
                    />
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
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
