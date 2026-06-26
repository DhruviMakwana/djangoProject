"use client";

import React from "react";
import Link from "next/link";
import { useEventsData } from "../state/useEventsData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";
import PageBanner from "@/shared/components/PageBanner";
import { shouldUseBannerSlider } from "@/shared/utils/bannerDisplay";
import EventsFeaturedSpotlight from "./EventsFeaturedSpotlight";

function normalizeHighlight(h) {
  const blob = `${h.title || ""} ${h.cta || ""} ${h.eyebrow || ""}`.toLowerCase();
  if (blob.includes("plan your event") || blob.includes("event enquiry") || blob.includes("event booking")) {
    return { ...h, href: "/events/enquire", cta: h.cta || "Event booking enquiry" };
  }
  return h;
}

function EventsPromoCta({ href, children }) {
  if (!href) return null;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className="events-promo-cta">
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className="events-promo-cta">
      {children}
    </a>
  );
}

function EventsCardGrid({ events, gridClassName = "events-upcoming-grid" }) {
  if (!events.length) return null;

  return (
    <div className="events-scroll-wrap">
      <ul className={gridClassName}>
        {events.map((e, idx) => (
          <li key={e.id || idx} className="events-upcoming-card events-io">
            <article className="events-upcoming-poster">
              <img
                src={e.img_url || e.image_url}
                alt={e.title || "Event at Avinash Magneto The Mall"}
                width={640}
                height={400}
                loading="lazy"
                className="events-upcoming-poster__img"
              />
              <div className="events-upcoming-poster__scrim" aria-hidden="true" />
              <div className="events-upcoming-poster__content">
                {e.tag ? <span className="events-upcoming-tag">{e.tag}</span> : null}
                <h3 className="events-upcoming-title">{e.title}</h3>
                {e.description ? <p className="events-upcoming-desc">{e.description}</p> : null}
                <time className="events-upcoming-date" dateTime={e.date_iso || undefined}>
                  {e.date_display || `${e.day} ${e.month} ${e.year}`}
                </time>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function EventsPage() {
  const { isLoading, hero, bannerSlides, highlights, featured, upcoming } = useEventsData();
  const showPageLoader = useBrandPageLoading(isLoading);

  useScrollReveal(".events-io", !showPageLoader, {
    rootMargin: "0px 0px -8% 0px",
    threshold: 0.06,
    revision: featured.length + upcoming.length,
  });

  if (showPageLoader) {
    return <BrandPageLoading label="Loading events" />;
  }

  const bannerOnly = shouldUseBannerSlider(hero, bannerSlides, { contentDefault: false });
  const promoHighlights = highlights.map(normalizeHighlight);

  return (
    <main className={`events-page${bannerOnly ? " events-page--banner-only" : ""}`}>
      <PageBanner
        pageId="events"
        hero={hero}
        bannerSlides={bannerSlides}
        contentDefault={false}
        className="events-page-banner"
        srHeading="Events & Celebrations at Avinash Magneto The Mall, Raipur"
        alt="Events and celebrations at Avinash Magneto The Mall, Raipur"
        contentOverBanner={{
          className: "events-hero",
          ariaLabel: "Events at Avinash Magneto The Mall",
          bgClassName: "events-hero-bg",
          scrimClassName: "events-hero-scrim",
          innerClassName: "events-container events-hero-inner",
          children: (
            <>
              <div className="events-hero-bokeh" aria-hidden="true" />
              <div className="events-hero-pills">
                {hero?.season && <span className="events-hero-season">{hero.season}</span>}
                {hero?.season && hero?.live_text && <span className="events-hero-dot" aria-hidden="true" />}
                {hero?.live_text && <span className="events-hero-live">{hero.live_text}</span>}
              </div>
              {hero?.eyebrow && <span className="events-hero-eyebrow">{hero.eyebrow}</span>}
              <h1 className="events-hero-title">{hero?.title}</h1>
              {hero?.lead && <p className="events-hero-lead">{hero.lead}</p>}
            </>
          ),
        }}
      />

      {upcoming.length > 0 && (
        <section className="events-body events-body--lead" aria-labelledby="events-upcoming-heading">
          <div className="events-container">
            <header className="events-section-head events-io" id="events-upcoming">
              <span className="events-kicker">Coming up</span>
              <h2 id="events-upcoming-heading">Upcoming events</h2>
              <p>Seasonal décor, cultural programming, and brand-first activations across the atrium and plaza.</p>
            </header>
            <EventsCardGrid events={upcoming} />
          </div>
        </section>
      )}

      <section className="events-body" aria-labelledby="events-featured-heading">
        <div className="events-container">
          <header className="events-section-head events-io" id="events-featured">
            <span className="events-kicker">Featured</span>
            <h2 id="events-featured-heading">Signature mall past events</h2>
            <p>Flagship appearances and anchor celebrations that draw crowds to Magneto throughout the year.</p>
          </header>

          {featured.length > 0 && <EventsFeaturedSpotlight featured={featured} />}
        </div>
      </section>

      {promoHighlights.length > 0 && (
        <section className="events-promo-strip events-io" aria-label="Magneto events ecosystem">
          <div className="events-container">
            <header className="events-promo-head">
              <span className="events-kicker">What happens here</span>
              <h2>Events at Avinash Magneto The Mall</h2>
              <p>
                Live celebrations, brand launches, and family activities inside the mall — not just shopping,
                but experiences Raipur comes for.
              </p>
            </header>
            <ul className="events-promo-grid">
              {promoHighlights.map((h, idx) => (
                <li key={h.id || idx} className="events-promo-card">
                  <span className="events-promo-icon" aria-hidden="true">
                    {idx === 0 ? "✦" : idx === 1 ? "◆" : "★"}
                  </span>
                  <span className="events-promo-eyebrow">{h.eyebrow}</span>
                  <h3 className="events-promo-title">{h.title}</h3>
                  <p className="events-promo-sub">{h.subtitle}</p>
                  {h.cta && h.href ? (
                    <EventsPromoCta href={h.href}>{h.cta}</EventsPromoCta>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="events-body events-body--tail" aria-labelledby="event-enquiry-heading">
        <div className="events-container">
          <section
            className="events-enquiry-promo events-io"
            id="event-enquiry"
            aria-labelledby="event-enquiry-heading"
          >
            <div className="events-enquiry-promo__card">
              <div className="events-enquiry-promo__copy">
                <span className="events-enquiry-promo__kicker">Book &amp; enquire</span>
                <h2 id="event-enquiry-heading">Plan your event at Magneto</h2>
                <p>
                  Host exhibitions, brand evenings, and mall activations in Raipur&apos;s premier
                  destination — our events team will match you with the right space and dates.
                </p>
                <ul className="events-enquiry-promo__list" aria-label="Event types">
                  <li>Atrium exhibitions</li>
                  <li>Brand launches</li>
                  <li>Cultural programmes</li>
                  <li>Seasonal décor</li>
                </ul>
              </div>
              <div className="events-enquiry-promo__action">
                <Link href="/events/enquire" className="events-enquiry-promo__btn">
                  Start your enquiry
                  <span aria-hidden="true">→</span>
                </Link>
                <p className="events-enquiry-promo__note">We typically respond within 2 business days</p>
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
