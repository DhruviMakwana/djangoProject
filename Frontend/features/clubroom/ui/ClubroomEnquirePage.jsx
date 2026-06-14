"use client";

import Link from "next/link";
import { useClubroomData } from "../state/useClubroomData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import ClubroomEnquiryForm from "./ClubroomEnquiryForm";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import "@/styles/brand-events-enquiry.css";

export default function ClubroomEnquirePage() {
  const { isLoading, hero, featuredNights } = useClubroomData();
  const showPageLoader = useBrandPageLoading(isLoading);
  const heroImage = resolveImageUrl(hero?.banner_image_url);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading clubroom enquiry" />;
  }

  return (
    <main className="events-page events-enquire-page clubroom-enquire-page">
      <section className="events-enquire-hero" aria-labelledby="clubroom-enquiry-title">
        <div className="events-container events-enquire-hero__grid">
          <div className="events-enquire-hero__copy">
            <Link href="/clubroom" className="events-enquire-hero__back">
              ← Back to Office &amp; Space
            </Link>
            <span className="events-enquire-hero__kicker">Magneto · Club Room</span>
            <h1 id="clubroom-enquiry-title">Club Room enquiry</h1>
            <p className="events-enquire-hero__lead">
              Book guest rooms, plan private evenings, and arrange stays at Magneto Clubroom on
              the 3rd floor. Our team will confirm availability and hospitality options.
            </p>
            <ul className="events-enquire-trust" aria-label="Why book Club Room at Magneto">
              <li>
                <strong>Guest rooms</strong>
                <span>Comfortable stays with 24×7 attendant service</span>
              </li>
              <li>
                <strong>Mall privileges</strong>
                <span>Dining, PVR, and events during your stay</span>
              </li>
            </ul>
          </div>
          {heroImage ? (
            <div className="events-enquire-hero__visual" aria-hidden="true">
              <img src={heroImage} alt="" loading="lazy" />
              <div className="events-enquire-hero__visual-badge">Club Room</div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="events-enquire-body" aria-label="Club Room enquiry form">
        <div className="events-container">
          <div className="events-enquire-shell">
            <aside className="events-enquire-aside">
              <h2>What you can book</h2>
              <ul>
                <li>Guest room reservations on the 3rd floor</li>
                <li>Corporate &amp; business stays near Offizo</li>
                <li>Private celebrations &amp; milestone evenings</li>
                <li>Pub nights &amp; on-property dining</li>
              </ul>
              <p className="events-enquire-aside__tip">
                Include your preferred dates and party size so we can suggest the right Club Room
                option.
              </p>
            </aside>
            <div className="events-enquire-form-card">
              <header className="events-enquire-form-head">
                <span className="events-enquire-form-kicker">Enquiry form</span>
                <h2>Tell us about your stay</h2>
                <p>Complete the details below and our Club Room team will be in touch.</p>
              </header>
              <ClubroomEnquiryForm featuredNights={featuredNights} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
