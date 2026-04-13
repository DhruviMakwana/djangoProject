"use client";

import { useEffect } from "react";

const FEATURES = [
  {
    title: "Arcade arena",
    tag: "Level 3 - East gallery",
    text: "Classic cabinets, rhythm games, and ticket redemption built for quick drop-ins, group play, and birthday wins.",
    image: "https://images.unsplash.com/photo-1736864186914-a79cb4c2a587?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "VR mission bay",
    tag: "Timed sessions",
    text: "Headsets, motion platforms, and guided missions for friends, families, and team challenges in short rounds.",
    image: "https://images.unsplash.com/photo-1715279240000-9a50953e327d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Junior discovery zone",
    tag: "Family mornings",
    text: "Soft-play corners, tactile games, and a calmer setup for younger guests and their carers.",
    image: "https://images.unsplash.com/photo-1759038085938-83b376bbf7d7?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Boutique bowling",
    tag: "Evenings - 21+ lanes",
    text: "Lane-side dining, music, and a lounge feel that makes league nights and parties feel easy to host.",
    image: "https://images.unsplash.com/photo-1650314200456-a19942fd1c19?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Laser maze",
    tag: "Bookable squads",
    text: "Multi-level action, timed runs, and staff who keep teams moving without losing the fun.",
    image: "https://images.unsplash.com/photo-1738357955275-f6cbbce0c886?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Esports lounge",
    tag: "Stream-ready booths",
    text: "Low-latency rigs, shoutcaster desks, and replay walls for watch parties and casual tournaments.",
    image: "https://images.unsplash.com/photo-1759301495186-d3787210df5b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Prize vault",
    tag: "Ticket to treasure",
    text: "Redemption shelves, seasonal prizes, and a final stop that keeps kids and adults coming back for one more game.",
    image: "https://images.unsplash.com/photo-1766844649151-f671c0ec206d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
];

const STATS = [
  { value: "7", label: "Game zones" },
  { value: "18+", label: "Attractions & lanes" },
  { value: "7 days", label: "Timed entry & hosts" },
  { value: "Private", label: "Parties & buyouts" },
];

const PASSES = [
  {
    tag: "Most popular",
    title: "Family afternoon",
    text: "Four hours, two attractions, juice refills, and a dedicated host for queue management during busy windows.",
  },
  {
    tag: "Corporate",
    title: "Team circuit",
    text: "Bowling, VR, laser runs, and a lounge debrief with snack platters for company outings and client events.",
  },
  {
    tag: "Teen nights",
    title: "Friday arcade pass",
    text: "Extended hours, esports brackets, and parent check-in at arrival and pickup for a smooth group night.",
  },
];

export default function FunGamesPage() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".fun-io");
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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.07 }
    );
    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className="fun-page">
      <section className="fun-hero" aria-label="Fun and Games at Magneto">
        <div className="fun-hero-bg" aria-hidden="true" />
        <div className="fun-hero-scrim" aria-hidden="true" />
        <div className="fun-hero-inner">
          <span className="fun-kicker">Play - Compete - Celebrate</span>
          <h1 className="fun-hero-title">Fun &amp; Games</h1>
          <p className="fun-hero-lead">
            A dedicated entertainment deck inside Magneto with arcades, VR, bowling, laser games, and esports for families, friends, and parties.
          </p>
          <div className="fun-hero-actions">
            <a href="/contact" className="fun-btn fun-btn--primary">
              Book a lane
            </a>
            <a href="#fun-experiences" className="fun-btn fun-btn--ghost">
              Explore experiences
            </a>
          </div>
        </div>
      </section>

      <section className="fun-stats-strip" aria-label="Fun and Games at a glance">
        <ul className="fun-stats-inner">
          {STATS.map((s) => (
            <li key={s.label} className="fun-stat-block">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="fun-strip-banner fun-io" aria-labelledby="fun-strip-heading">
        <div className="fun-strip-banner__inner">
          <div
            className="fun-strip-banner__bg"
            aria-hidden="true"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1650314200456-a19942fd1c19?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000')",
            }}
          />
          <div className="fun-strip-banner__scrim" aria-hidden="true" />
          <div className="fun-strip-banner__copy">
            <span className="fun-kicker">Inside the mall</span>
            <h2 id="fun-strip-heading">Same roof as retail &amp; dining</h2>
            <p>
              Enter from the Grand Plaza escalators or the east parking bridge. Strollers, shopping bags, and birthday cakes move on separate lanes so
              families never feel rushed.
            </p>
          </div>
        </div>
      </section>

      <section className="fun-section" id="fun-experiences" aria-labelledby="fun-exp-heading">
        <div className="fun-container">
          <header className="fun-section-head fun-io">
            <span className="fun-kicker">Experiences</span>
            <h2 id="fun-exp-heading">Attractions you can mix in one visit</h2>
            <p>
              Every experience below has its own trained team, sound cap, and cleaning cadence. Swap wristbands at the central desk and keep one tab for
              the group.
            </p>
          </header>
          <ul className="fun-grid fun-grid--3">
            {FEATURES.map((f) => (
              <li key={f.title} className="fun-card fun-io">
                <div className="fun-card-media">
                  <img src={f.image} alt="" width={960} height={600} loading="lazy" />
                </div>
                <div className="fun-card-body">
                  <span className="fun-card-tag">{f.tag}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fun-section" aria-labelledby="fun-host-heading">
        <div className="fun-container">
          <div className="fun-story-split fun-io">
            <div className="fun-story-media">
              <img src="https://images.unsplash.com/photo-1715279240000-9a50953e327d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000" alt="Fun and Games entertainment deck at Magneto" width={1200} height={700} loading="lazy" />
            </div>
            <div className="fun-story-body">
              <span className="fun-kicker">Hosted celebrations</span>
              <h2 id="fun-host-heading">Parties with a floor manager, not a clipboard</h2>
              <p>
                Birthdays, team wins, and product launches get a single Magneto play producer. Timeline, catering handoffs, photography angles, and
                security briefs are rehearsed before guests arrive.
              </p>
              <p>
                Add-ons include prize upgrades, custom redemption bundles, and after-hours bowling with a private DJ feed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="fun-section fun-section--muted" aria-labelledby="fun-pass-heading">
        <div className="fun-container">
          <header className="fun-section-head fun-io">
            <span className="fun-kicker">Passes</span>
            <h2 id="fun-pass-heading">Magneto Play Circle</h2>
            <p>
              Reloadable wristbands, sibling bundles, and school-holiday passports. Credits work across arcade, VR, bowling, laser, and redemption with one
              statement.
            </p>
          </header>
          <ul className="fun-pass-grid">
            {PASSES.map((p) => (
              <li key={p.title} className="fun-pass-card fun-io">
                <span className="fun-card-tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fun-cta" aria-label="Plan a celebration">
        <div className="fun-container fun-cta-inner fun-io">
          <div>
            <h2>School groups &amp; summer camps</h2>
            <p>Chaperone ratios, wristband colours, and staggered arena entries. We coordinate with mall security and your bus bay so arrival feels calm.</p>
          </div>
          <a href="/contact" className="fun-btn fun-btn--primary">
            Enquire now
          </a>
        </div>
      </section>
    </main>
  );
}
