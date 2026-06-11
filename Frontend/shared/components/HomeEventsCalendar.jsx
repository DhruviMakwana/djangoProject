"use client";

import Link from "next/link";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";

export default function HomeEventsCalendar({ events, activeIndex, onSelect }) {
  const displayEvents = events.slice(0, 4);
  if (!displayEvents.length) return null;

  return (
    <section className="home-events-calendar" aria-label="Events and celebrations">
      <div className="home-events-calendar__inner">
        <header className="home-events-calendar__head">
          <span className="home-events-calendar__kicker">What&apos;s on at Magneto</span>
          <h2 className="home-events-calendar__title">Events &amp; celebrations</h2>
          <p className="home-events-calendar__lead">
            Seasonal atrium décor, brand meet-ups, cultural showcases, and community activations.
          </p>
          <Link href="/events" className="home-events-calendar__link">
            View all events →
          </Link>
        </header>

        <ul className="home-events-calendar__grid">
          {displayEvents.map((evt, idx) => {
            const img = resolveImageUrl(evt.img_url || evt.image_url);
            const isActive = idx === activeIndex;
            return (
              <li key={evt.id || idx}>
                <button
                  type="button"
                  className={`home-event-card${isActive ? " is-active" : ""}`}
                  onClick={() => onSelect?.(idx)}
                  aria-pressed={isActive}
                >
                  <div className="home-event-card__media">
                    {img ? <img src={img} alt="" loading="lazy" /> : null}
                    {(evt.day || evt.month) && (
                      <time className="home-event-card__date" dateTime={evt.event_date}>
                        <strong>{evt.day}</strong>
                        <span>{evt.month}</span>
                      </time>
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
