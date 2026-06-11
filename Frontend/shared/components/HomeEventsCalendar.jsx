"use client";

import Link from "next/link";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import { resolveHref } from "@/shared/utils/resolveHref";

export default function HomeEventsCalendar({ sectionData, events, activeIndex, onSelect }) {
  const displayEvents = events.slice(0, 4);
  if (!displayEvents.length) return null;

  const kicker = sectionData?.kicker;
  const title = sectionData?.title;
  const lead = sectionData?.lead;
  const ctaText = sectionData?.cta_text;
  const ctaLink = sectionData?.cta_link ? resolveHref(sectionData.cta_link, "/events") : "/events";

  return (
    <section className="home-events-calendar" aria-label={title || "Events and celebrations"}>
      <div className="home-events-calendar__inner">
        {(kicker || title || lead || ctaText) && (
          <header className="home-events-calendar__head">
            {kicker ? <span className="home-events-calendar__kicker">{kicker}</span> : null}
            {title ? <h2 className="home-events-calendar__title">{title}</h2> : null}
            {lead ? <p className="home-events-calendar__lead">{lead}</p> : null}
            {ctaText ? (
              <Link href={ctaLink} className="home-events-calendar__link">
                {ctaText}
              </Link>
            ) : null}
          </header>
        )}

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
