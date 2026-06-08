"use client";

import Link from "next/link";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { MALL_PHOTOS } from "@/shared/config/mallPhotos";

function eventImage(evt, idx) {
  const title = (evt.title || "").toLowerCase();
  const seasonal =
    title.includes("atrium") || title.includes("décor") || title.includes("decor")
      ? MALL_PHOTOS.atriumMultiHero
      : null;
  return resolveImageUrl(evt.img_url || evt.image_url, "about", idx) || seasonal;
}

export default function HomeEventsCalendar({
  events,
  activeIndex,
  onSelect,
}) {
  const displayEvents = events.slice(0, 4);
  if (!displayEvents.length) return null;

  return (
    <section className="home-events-calendar" aria-label="Events and celebrations">
      <div className="home-events-calendar__inner">
        <header className="home-events-calendar__head">
          <span className="home-events-calendar__kicker">Events &amp; Celebrations</span>
          <h2 className="home-events-calendar__title">What&apos;s on at Magneto</h2>
          <p className="home-events-calendar__lead">
            Seasonal atrium décor, brand launches, cultural evenings, and community programmes —
            curated for families and creators across Raipur.
          </p>
          <Link href="/events" className="home-events-calendar__link">
            View full calendar
          </Link>
        </header>

        <ul className="home-events-calendar__grid" role="list">
          {displayEvents.map((evt, idx) => {
            const img = eventImage(evt, idx);
            const isActive = idx === activeIndex;
            return (
              <li key={evt.id || `home-evt-${idx}`}>
                <button
                  type="button"
                  className={`home-event-card${isActive ? " is-active" : ""}`}
                  onClick={() => onSelect(idx)}
                  aria-pressed={isActive}
                >
                  <div className="home-event-card__media">
                    {img ? <img src={img} alt="" loading="lazy" /> : null}
                    {(evt.day || evt.month) && (
                      <span className="home-event-card__date">
                        {evt.day && <strong>{evt.day}</strong>}
                        <span>{evt.month}</span>
                      </span>
                    )}
                  </div>
                  <div className="home-event-card__body">
                    {evt.tag ? <span className="home-event-card__tag">{evt.tag}</span> : null}
                    <h3>{evt.title}</h3>
                    {evt.description ? <p>{evt.description}</p> : null}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
