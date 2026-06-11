"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { spotlightImageForEvent } from "@/shared/config/homeEventsSpotlight";

const ROTATE_MS = 4500;

/** Full-width upcoming events banner — home page hero at top */
export default function HomeUpcomingEventsBanner({ events = [], lead = false }) {
  const slides = useMemo(
    () => (Array.isArray(events) ? events.slice(0, 4) : []),
    [events]
  );
  const slideCount = slides.length;
  const [active, setActive] = useState(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    setActive(0);
  }, [slideCount]);

  useEffect(() => {
    if (slideCount <= 1) return undefined;

    const id = setInterval(() => {
      if (!pausedRef.current) {
        setActive((index) => (index + 1) % slideCount);
      }
    }, ROTATE_MS);

    return () => clearInterval(id);
  }, [slideCount]);

  if (!slideCount) return null;

  const current = slides[active] ?? slides[0];

  const goPrev = () => {
    setActive((index) => (index - 1 + slideCount) % slideCount);
  };

  const goNext = () => {
    setActive((index) => (index + 1) % slideCount);
  };

  return (
    <section
      className={`home-upcoming-events-banner${lead ? " home-upcoming-events-banner--lead" : ""}`}
      aria-roledescription="carousel"
      aria-label="Upcoming events at Magneto The Mall"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onFocusCapture={() => {
        pausedRef.current = true;
      }}
      onBlurCapture={() => {
        pausedRef.current = false;
      }}
    >
      <div className="home-upcoming-events-banner__stage">
        {slides.map((evt, idx) => {
          const src =
            spotlightImageForEvent(evt, idx) ||
            resolveImageUrl(evt.img_url || evt.image_url, "about", idx);
          return (
            <div
              key={evt.id || `banner-${idx}`}
              className={`home-upcoming-events-banner__slide${idx === active ? " is-active" : ""}`}
              aria-hidden={idx !== active}
            >
              {src ? <img src={src} alt="" /> : null}
            </div>
          );
        })}
        <div className="home-upcoming-events-banner__scrim" aria-hidden="true" />
        <div className="home-upcoming-events-banner__copy">
          <span className="home-upcoming-events-banner__kicker">Upcoming at Magneto</span>
          <div className="home-upcoming-events-banner__meta">
            {(current.day || current.month) && (
              <time className="home-upcoming-events-banner__date" dateTime={current.event_date || undefined}>
                <span className="home-upcoming-events-banner__date-day">{current.day}</span>
                <span className="home-upcoming-events-banner__date-month">{current.month}</span>
                {current.year ? (
                  <span className="home-upcoming-events-banner__date-year">{current.year}</span>
                ) : null}
              </time>
            )}
            {current.tag ? <span className="home-upcoming-events-banner__tag">{current.tag}</span> : null}
          </div>
          <h2 className="home-upcoming-events-banner__title">{current.title}</h2>
          {current.description ? (
            <p className="home-upcoming-events-banner__desc">{current.description}</p>
          ) : null}
          <div className="home-upcoming-events-banner__actions">
            <Link href="/events/enquire" className="home-upcoming-events-banner__cta">
              Event enquiry
            </Link>
            <Link href="/events" className="home-upcoming-events-banner__cta home-upcoming-events-banner__cta--ghost">
              All events
            </Link>
          </div>
        </div>

        {slideCount > 1 && (
          <>
            <button
              type="button"
              className="home-upcoming-events-banner__nav home-upcoming-events-banner__nav--prev"
              onClick={goPrev}
              aria-label="Previous event"
            >
              ‹
            </button>
            <button
              type="button"
              className="home-upcoming-events-banner__nav home-upcoming-events-banner__nav--next"
              onClick={goNext}
              aria-label="Next event"
            >
              ›
            </button>
          </>
        )}

        {slideCount > 1 && (
          <div className="home-upcoming-events-banner__dots" role="tablist" aria-label="Event slides">
            {slides.map((evt, idx) => (
              <button
                key={evt.id || `dot-${idx}`}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={evt.title}
                className={`home-upcoming-events-banner__dot${idx === active ? " is-active" : ""}`}
                onClick={() => setActive(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
