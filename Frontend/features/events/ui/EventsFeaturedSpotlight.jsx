"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

export default function EventsFeaturedSpotlight({ featured = [] }) {
  const [index, setIndex] = useState(0);
  const count = featured.length;

  const go = useCallback(
    (next) => {
      if (count < 1) return;
      setIndex((next + count) % count);
    },
    [count]
  );

  const goNext = useCallback(() => {
    if (count < 1) return;
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (count < 2) return undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return undefined;
    const timer = window.setInterval(goNext, 7000);
    return () => window.clearInterval(timer);
  }, [count, goNext]);

  if (count === 0) return null;

  const active = featured[index];
  const pad = String(index + 1).padStart(2, "0");
  const padTotal = String(count).padStart(2, "0");

  return (
    <div className="events-signature-spotlight events-io" aria-roledescription="carousel">
      <div className="events-signature-spotlight__rim" aria-hidden="true">
        <span className="events-signature-spotlight__spine">Signature</span>
      </div>

      <div className="events-signature-spotlight__stage">
        <AnimatePresence mode="wait">
          <motion.article
            key={active.id || index}
            className="events-signature-spotlight__slide"
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="events-signature-spotlight__visual">
              <img
                src={active.img_url || active.image_url}
                alt={active.title || "Signature event at Avinash Magneto The Mall"}
                loading="lazy"
              />
              <div className="events-signature-spotlight__visual-scrim" aria-hidden="true" />
              <div className="events-signature-spotlight__date-badge" aria-hidden="true">
                <span className="day">{active.day}</span>
                <span className="mon">{active.month}</span>
                <span className="year">{active.year}</span>
              </div>
            </div>

            <div className="events-signature-spotlight__copy">
              <span className="events-signature-spotlight__index">
                {pad}
                <span className="events-signature-spotlight__index-sep">/</span>
                {padTotal}
              </span>
              <span className="events-signature-spotlight__tag">{active.tag}</span>
              <h3 className="events-signature-spotlight__title">{active.title}</h3>
              <p className="events-signature-spotlight__desc">{active.description}</p>
              {active.time ? (
                <p className="events-signature-spotlight__time">{active.time}</p>
              ) : null}
              <Link href="/events/enquire" className="events-signature-spotlight__cta">
                Host your moment
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>

        {count > 1 ? (
          <>
            <button
              type="button"
              className="events-signature-spotlight__nav events-signature-spotlight__nav--prev"
              onClick={() => go(index - 1)}
              aria-label="Previous signature moment"
            >
              ‹
            </button>
            <button
              type="button"
              className="events-signature-spotlight__nav events-signature-spotlight__nav--next"
              onClick={() => go(index + 1)}
              aria-label="Next signature moment"
            >
              ›
            </button>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <div className="events-signature-spotlight__filmstrip" role="tablist" aria-label="Signature moments">
          {featured.map((item, i) => (
            <button
              key={item.id || i}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`events-signature-spotlight__thumb${i === index ? " is-active" : ""}`}
              onClick={() => setIndex(i)}
            >
              <img src={item.img_url || item.image_url} alt="" loading="lazy" />
              <span>{item.title}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
