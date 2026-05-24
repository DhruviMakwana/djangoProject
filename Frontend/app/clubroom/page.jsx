"use client";

import { useEffect } from "react";

const MARQUEE_ITEMS = ["Resident DJ sets", "Bottle service", "Private booths", "Champagne lounge", "Late kitchen", "Guest list"];

const FEATURED = [
  {
    id: "dj",
    title: "Resident DJ nights",
    tag: "Thu-Sat - Late",
    desc: "House, disco, and club edits on a tuned sound system with table service that keeps the energy moving all night.",
    image: "https://images.unsplash.com/photo-1768981076552-a2c33cec3564?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    id: "live",
    title: "Live lounge sessions",
    tag: "Sundays - 8 PM",
    desc: "Curated live sets, vocal performances, and low-light cocktails for guests who want the room to feel intimate.",
    image: "https://images.unsplash.com/photo-1766844649151-f671c0ec206d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    id: "party",
    title: "Signature theme nights",
    tag: "Seasonal",
    desc: "Dress codes, artist-led programming, and special event production built for launch nights and high-energy weekends.",
    image: "https://images.unsplash.com/photo-1770541025973-dfc3c4c23fad?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
];

const HIGHLIGHTS = [
  {
    title: "Signature pours",
    text: "Champagne, rare spirits, and classic cocktails served table-side with a bar team that knows the room.",
    image: "https://images.unsplash.com/photo-1750124933194-e021f47b5f8b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Late-night ambience",
    text: "Moody lighting, velvet finishes, and a visual identity that feels polished without overpowering the music.",
    image: "https://images.unsplash.com/photo-1764581659095-ad0447049ce0?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Booths and private corners",
    text: "Semi-private seating, clear views of the stage, and hosts who keep service smooth from first pour to last call.",
    image: "https://images.unsplash.com/photo-1745052825406-06c1a649978c?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
];

const VENUE_SECTIONS = [
  {
    id: "bars",
    kicker: "Bars",
    title: "Bar concepts with character",
    lead: "Multiple bar moods across the Club Room, from high-energy cocktails to quieter places to start the night.",
    items: [
      {
        id: "b1",
        name: "Velvet Bar",
        vibe: "Cocktail lounge - main floor",
        desc: "Craft cocktails, polished service, and a warm seating mix that works for arrivals and first rounds.",
        image: "https://images.unsplash.com/photo-1724451344847-a66bb8a5ad70?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
      },
      {
        id: "b2",
        name: "Courtyard Terrace",
        vibe: "Open air - DJ adjacent",
        desc: "An outdoor spill-out space for pre-drinks, small groups, and the kind of table service that keeps people lingering.",
        image: "https://images.unsplash.com/photo-1635592230877-8f2d03b8907b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
      },
    ],
  },
  {
    id: "wine",
    kicker: "Wine",
    title: "Wine-led evenings",
    lead: "A calmer corner of the venue for premium bottles, conversation, and more personal service.",
    items: [
      {
        id: "w1",
        name: "Reserve Room",
        vibe: "Old World focus",
        desc: "A wine-forward setting for Burgundy, Piedmont, and by-the-glass pours selected by the sommelier team.",
        image: "https://images.unsplash.com/photo-1766267190666-5d49e5a9c2a7?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
      },
      {
        id: "w2",
        name: "Cellar Lounge",
        vibe: "Natural wines and late snacks",
        desc: "Low-intervention bottles, softer music, and a tucked-away feel for guests who want a slower pace.",
        image: "https://images.unsplash.com/photo-1739433437912-cca661ba902f?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29ja3RhaWwlMjBsb3VuZ2V8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000",
      },
    ],
  },
];

export default function ClubroomPage() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".club-io");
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
  }, []);

  return (
    <main className="club-page">
      <section className="club-hero" aria-label="Magneto Club Room">
        <div className="club-hero-bg" aria-hidden="true" />
        <div className="club-hero-scrim" aria-hidden="true" />
        <div className="club-hero-neon club-hero-neon--a" aria-hidden="true" />
        <div className="club-hero-neon club-hero-neon--b" aria-hidden="true" />
        <div className="club-hero-gridlines" aria-hidden="true" />
        <div className="club-hero-inner">
          <div className="club-hero-pills">
            <span className="club-hero-pill">Level 5 - After dark</span>
            <span className="club-hero-dot" aria-hidden="true" />
            <span className="club-hero-pill club-hero-pill--dim">Dress smart - 21+</span>
          </div>
          <h1 className="club-hero-title">
            Magneto <span className="club-hero-glow">Club Room</span>
          </h1>
          <p className="club-hero-lead">
            A nightlife destination with bars, wine rooms, private booths, and a main-floor club designed for late dinners, DJ nights, and bottle service.
          </p>
          <div className="club-hero-actions">
            <a href="/contact" className="club-btn club-btn--gold">
              Reserve a table
            </a>
            <a href="#club-featured" className="club-btn club-btn--outline">
              Tonight&apos;s lineup
            </a>
          </div>
        </div>
      </section>

      <section className="club-marquee club-io" aria-label="Nightlife services and amenities">
        <div className="club-marquee-inner">
          <div className="club-marquee-track" role="presentation">
            <span className="club-marquee-group">
              {MARQUEE_ITEMS.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </span>
            <span className="club-marquee-group" aria-hidden="true">
              {MARQUEE_ITEMS.map((t) => (
                <span key={`${t}-b`}>{t}</span>
              ))}
            </span>
          </div>
        </div>
      </section>

      <section className="club-featured-wrap" id="club-featured" aria-labelledby="club-featured-heading">
        <div className="club-container">
          <header className="club-section-head club-io">
            <span className="club-kicker">Featured nights</span>
            <h2 id="club-featured-heading">Experiences that own the weekend</h2>
            <p className="club-section-lead">Programming, service, and sound are treated like part of the venue experience, not a side note.</p>
          </header>
          <ul className="club-featured-grid">
            {FEATURED.map((f) => (
              <li key={f.id} className="club-feature-card club-io">
                <div className="club-feature-media">
                  <img src={f.image} alt="" width={1000} height={667} loading="lazy" />
                  <div className="club-feature-scrim" aria-hidden="true" />
                </div>
                <div className="club-feature-body">
                  <span className="club-feature-tag">{f.tag}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                  <a href="/contact" className="club-feature-cta">
                    Enquire -&gt;
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="club-highlights" aria-label="Premium nightlife highlights">
        <div className="club-container">
          <header className="club-section-head club-section-head--tight club-io">
            <span className="club-kicker">The standard</span>
            <h2>Drinks, ambience, seating</h2>
            <p className="club-section-lead">Three reasons guests stay longer, book again, and bring a bigger group next time.</p>
          </header>
          <ul className="club-highlight-grid">
            {HIGHLIGHTS.map((h) => (
              <li key={h.title} className="club-highlight-card club-io">
                <div className="club-highlight-media">
                  <img src={h.image} alt="" width={900} height={600} loading="lazy" />
                </div>
                <div className="club-highlight-body">
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="club-venues">
        {VENUE_SECTIONS.map((sec) => (
          <section key={sec.id} className="club-venue-section" aria-labelledby={`club-${sec.id}-heading`}>
            <div className="club-container">
              <header className="club-venue-head club-io">
                <span className="club-kicker">{sec.kicker}</span>
                <h2 id={`club-${sec.id}-heading`}>{sec.title}</h2>
                <p className="club-venue-lead">{sec.lead}</p>
              </header>
              <ul className={`club-venue-grid club-venue-grid--${sec.items.length}`}>
                {sec.items.map((v) => (
                  <li key={v.id} className="club-venue-card club-io">
                    <div className="club-venue-media">
                      <img src={v.image} alt="" width={800} height={600} loading="lazy" />
                      <div className="club-venue-glow" aria-hidden="true" />
                    </div>
                    <div className="club-venue-body">
                      <span className="club-venue-vibe">{v.vibe}</span>
                      <h3>{v.name}</h3>
                      <p>{v.desc}</p>
                      <a href="/contact" className="club-venue-cta">
                        Book this room
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="club-cta club-io" aria-label="Private events">
        <div className="club-container club-cta-inner">
          <div className="club-cta-copy">
            <h2>Buyouts &amp; brand nights</h2>
            <p>Full-floor takeovers, launch parties, and artist after-events with production, security, and hospitality managed through one Magneto desk.</p>
          </div>
          <a href="/contact" className="club-btn club-btn--gold">
            Plan an event
          </a>
        </div>
      </section>
    </main>
  );
}
