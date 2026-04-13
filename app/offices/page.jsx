"use client";

import { useEffect } from "react";

const SUITES = [
  {
    title: "Headquarters suites",
    text: "Corner glass, acoustic ceilings, and furnished pantries for teams that want a polished corporate address.",
    image: "https://images.unsplash.com/photo-1748050870153-0b026bd58236?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Project studios",
    text: "Single-floor work plates with direct lift access, flexible layouts, and room for design, tech, or content teams.",
    image: "https://images.unsplash.com/photo-1759301495186-d3787210df5b?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Client arrival lobby",
    text: "Double-height reception, refined finishes, and visitor routing that keeps office arrivals separate from retail traffic.",
    image: "https://images.unsplash.com/photo-1767331290386-de84a43d7c49?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Hybrid collaboration wing",
    text: "Acoustic pods, writable walls, and bookable focus rooms for hybrid teams that need flexibility on busy days.",
    image: "https://images.unsplash.com/photo-1768270181430-3e3672a32283?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Board & signing suite",
    text: "Private lift access, a formal board table, and presentation-ready connectivity for investor and signing meetings.",
    image: "https://images.unsplash.com/photo-1770992176317-382f51aff35d?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
  {
    title: "Wellness floor",
    text: "Daylight fitness, mothers' suites, recovery rooms, and calm breakout spaces for a healthier workday.",
    image: "https://images.unsplash.com/photo-1762541693135-fb989de961e1?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000",
  },
];

const SERVICES = [
  {
    title: "Engineering desk",
    text: "24/7 BMS support, fault ticketing, and preventative maintenance aligned with the wider Magneto operations team.",
  },
  {
    title: "Connectivity",
    text: "Diverse fibre paths, meet-me rooms, and pre-cabled risers ready for fast handover to tenant IT teams.",
  },
  {
    title: "Security & access",
    text: "Turnstile analytics, visitor pre-registration, and controlled access routes designed for mixed-use operations.",
  },
  {
    title: "Sustainability",
    text: "Energy dashboards, EV charging, and waste partnerships shared with the rest of the Magneto precinct.",
  },
];

export default function OfficesPage() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = document.querySelectorAll(".offices-io");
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
    <main className="offices-page">
      <section className="offices-hero" aria-label="Magneto Offices">
        <div className="offices-hero-bg" aria-hidden="true" />
        <div className="offices-hero-scrim" aria-hidden="true" />
        <div className="offices-hero-inner">
          <span className="offices-kicker">Work above the plaza</span>
          <h1 className="offices-hero-title">Offices at Magneto</h1>
          <p className="offices-hero-lead">
            Grade-A workspace with strong infrastructure, 24/7 security, and a professional arrival experience designed for modern businesses.
          </p>
          <div className="offices-hero-actions">
            <a href="/contact" className="offices-btn offices-btn--primary">
              Schedule a tour
            </a>
            <a href="#offices-spec" className="offices-btn offices-btn--ghost">
              View specifications
            </a>
          </div>
        </div>
      </section>

      <section className="offices-stats" aria-label="Office highlights">
        <div className="offices-container">
          <ul className="offices-stats-grid offices-io">
            <li className="offices-stat">
              <strong>32</strong>
              <span>Storeys of workspace</span>
            </li>
            <li className="offices-stat">
              <strong>LEED</strong>
              <span>Gold-target core and shell</span>
            </li>
            <li className="offices-stat">
              <strong>1:8k</strong>
              <span>Raised floor loading</span>
            </li>
          </ul>
        </div>
      </section>

      <section className="offices-section" id="offices-spec" aria-labelledby="offices-spec-heading">
        <div className="offices-container">
          <div className="offices-split offices-io">
            <div className="offices-split-copy">
              <span className="offices-kicker">Specification</span>
              <h2 id="offices-spec-heading">Infrastructure without theatre</h2>
              <p>
                Dual telecom meet-me rooms, N+1 chillers, and floor-by-floor air quality dashboards are monitored from a single Magneto engineering
                desk, so issues are resolved quickly and consistently.
              </p>
              <p>
                Typical plates range from 12,000 to 28,000 sq ft clear span with 3.1 m finished ceilings, low-VOC finishes, and shading tuned for
                afternoon glare on south-west faces.
              </p>
            </div>
            <figure className="offices-split-figure">
              <div className="offices-split-frame">
                <img
                  src="https://images.unsplash.com/photo-1770425616829-61d6912705ad?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"
                  alt="Modern office workspace with desks and natural light"
                  loading="lazy"
                  width={900}
                  height={600}
                />
              </div>
            </figure>
          </div>

          <div className="offices-split offices-split--reverse offices-io">
            <div className="offices-split-copy">
              <span className="offices-kicker">Amenities</span>
              <h2>Tenant life on the podium</h2>
              <p>
                Members' salon, parent rooms, podcast suites, and a rooftop track, all badge-integrated with the retail loyalty programme for cross-use
                perks and guest parking validation.
              </p>
              <p>
                Dedicated shuttles sync with cinema and Club Room peaks so teams can entertain clients without leaving the district; private dining is
                handled through Magneto concierge.
              </p>
            </div>
            <figure className="offices-split-figure">
              <div className="offices-split-frame">
                <img
                  src="https://images.unsplash.com/photo-1748050869060-c8d7a93bff71?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"
                  alt="Professional office building interior and arrival space"
                  loading="lazy"
                  width={900}
                  height={600}
                />
              </div>
            </figure>
          </div>
        </div>
      </section>

      <section className="offices-services" aria-labelledby="offices-services-heading">
        <div className="offices-container">
          <header className="fun-section-head offices-services-head offices-io">
            <span className="offices-kicker">Operations</span>
            <h2 id="offices-services-heading">One command layer for the tower</h2>
            <p>Facilities, IT handoffs, and crisis playbooks are written for a mixed-use asset, so your workplace team inherits clarity on day one.</p>
          </header>
          <div className="offices-services-grid">
            {SERVICES.map((s) => (
              <div key={s.title} className="offices-service-pill offices-io">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="offices-section" aria-labelledby="offices-suites-heading">
        <div className="offices-container">
          <header className="fun-section-head offices-io">
            <span className="offices-kicker">Inventory</span>
            <h2 id="offices-suites-heading">Staged suites &amp; floor plates</h2>
            <p>
              Six reference configurations for tours, each with a distinct visual story, furniture palette, and load charts ready for your fit-out
              architect.
            </p>
          </header>
          <ul className="offices-feature-grid">
            {SUITES.map((s) => (
              <li key={s.title} className="offices-feature-card offices-io">
                <div className="offices-feature-media">
                  <img src={s.image} alt="" width={800} height={600} loading="lazy" />
                </div>
                <div className="offices-feature-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="offices-cta" aria-label="Leasing enquiry">
        <div className="offices-container offices-cta-box offices-io">
          <div>
            <h2>Talk to the Magneto workplace studio</h2>
            <p>
              Brokers, occupiers, and architect teams can request stacking plans, load charts, test-fit overlays, and a same-week walkthrough with
              engineering on the line.
            </p>
          </div>
          <a href="/contact" className="offices-btn offices-btn--primary">
            Email leasing
          </a>
        </div>
      </section>
    </main>
  );
}
