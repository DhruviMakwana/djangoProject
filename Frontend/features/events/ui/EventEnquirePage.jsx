"use client";

import Link from "next/link";
import { useEventsData } from "../state/useEventsData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import EventEnquiryForm from "./EventEnquiryForm";
import { EVENTS_PHONE_DISPLAY, EVENTS_PHONE_TEL } from "@/shared/config/eventsContact";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import "@/styles/academia-public-pages.css";

export default function EventEnquirePage() {
  const { isLoading, upcoming, featured } = useEventsData();
  const showPageLoader = useBrandPageLoading(isLoading);
  const heroImage =
    resolveImageUrl(featured[0]?.img_url || featured[0]?.image_url) ||
    resolveImageUrl(upcoming[0]?.img_url || upcoming[0]?.image_url);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading event enquiry" />;
  }

  return (
    <main className="events-page events-enquire-page">
      <section className="events-enquire-hero" aria-labelledby="event-enquiry-title">
        <div className="events-container events-enquire-hero__grid">
          <div className="events-enquire-hero__copy">
            <Link href="/events" className="events-enquire-hero__back">
              ← Back to events
            </Link>
            <span className="events-enquire-hero__kicker">Magneto · Events</span>
            <h1 id="event-enquiry-title">Event booking &amp; enquiry</h1>
            <p className="events-enquire-hero__lead">
              Share your vision for activations, celebrations, and brand experiences at Magneto The
              Mall. Our team will review availability and follow up with venue options.
            </p>
            <ul className="events-enquire-trust" aria-label="Why book at Magneto">
              {/* <li>
                <strong>Atrium &amp; plaza</strong>
                <span>Flexible formats for 50–5,000 guests</span>
              </li> */}
              <li>
                <strong>Dedicated team</strong>
                <span>Concierge support from brief to show day</span>
              </li>
              <li>
                <strong>Call events team</strong>
                <span>
                  <a href={`tel:${EVENTS_PHONE_TEL}`}>{EVENTS_PHONE_DISPLAY}</a>
                </span>
              </li>
              <li>
                <strong>Central Raipur</strong>
                <span>G.E. Road visibility &amp; mall footfall</span>
              </li>
            </ul>
          </div>
          {heroImage ? (
            <div className="events-enquire-hero__visual" aria-hidden="true">
              <img src={heroImage} alt="" loading="lazy" />
              <div className="events-enquire-hero__visual-badge">Magneto Events</div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="events-enquire-body" aria-label="Event enquiry form">
        <div className="events-container">
          <div className="events-enquire-shell">
            <aside className="events-enquire-aside">
              <h2>What you can book</h2>
              <ul>
                {/* <li>Atrium exhibitions &amp; pop-up experiences</li> */}
                <li>Brand launches and influencer evenings</li>
                <li>Cultural performances &amp; seasonal décor</li>
                <li>Community activations &amp; CSR programmes</li>
              </ul>
              <p className="events-enquire-aside__tip">
                Include your preferred date and expected footfall so we can suggest the right space
                at Magneto.
              </p>
            </aside>
            <div className="events-enquire-form-card">
              <header className="events-enquire-form-head">
                <span className="events-enquire-form-kicker">Enquiry form</span>
                <h2>Tell us about your event</h2>
                <p>Complete the details below and our events concierge will be in touch.</p>
              </header>
              <EventEnquiryForm upcoming={upcoming} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
