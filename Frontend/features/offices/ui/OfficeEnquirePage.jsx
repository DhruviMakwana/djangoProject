"use client";

import Link from "next/link";
import { useOfficesData } from "../state/useOfficesData";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import OfficeEnquiryForm from "./OfficeEnquiryForm";
import { resolveImageUrl } from "@/shared/utils/resolveImageUrl";
import "@/styles/brand-events-enquiry.css";

export default function OfficeEnquirePage() {
  const { isLoading, hero } = useOfficesData();
  const showPageLoader = useBrandPageLoading(isLoading);
  const heroImage = resolveImageUrl(hero?.banner_image_url);

  if (showPageLoader) {
    return <BrandPageLoading label="Loading office enquiry" />;
  }

  return (
    <main className="events-page events-enquire-page offices-enquire-page">
      <section className="events-enquire-hero" aria-labelledby="office-enquiry-title">
        <div className="events-container events-enquire-hero__grid">
          <div className="events-enquire-hero__copy">
            <Link href="/clubroom#offices" className="events-enquire-hero__back">
              ← Back to Office &amp; Space
            </Link>
            <span className="events-enquire-hero__kicker">Magneto · Offizo</span>
            <h1 id="office-enquiry-title">Office &amp; workspace enquiry</h1>
            <p className="events-enquire-hero__lead">
              Request floor plans, test fits, and a walkthrough of Magneto Offizo on G.E. Road.
              Our workplace team will follow up with availability and leasing options.
            </p>
            <ul className="events-enquire-trust" aria-label="Why lease at Magneto">
              <li>
                <strong>Mall-connected offices</strong>
                <span>Retail, dining, PVR, and guest services on your doorstep</span>
              </li>
              <li>
                <strong>Leasing desk</strong>
                <span>Brokers and occupiers supported end to end</span>
              </li>
            </ul>
          </div>
          {heroImage ? (
            <div className="events-enquire-hero__visual" aria-hidden="true">
              <img src={heroImage} alt="" loading="lazy" />
              <div className="events-enquire-hero__visual-badge">Magneto Offizo</div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="events-enquire-body" aria-label="Office enquiry form">
        <div className="events-container">
          <div className="events-enquire-shell">
            <aside className="events-enquire-aside">
              <h2>What you can request</h2>
              <ul>
                <li>Floor plans &amp; test-fit layouts</li>
                <li>On-site walkthroughs of Magneto Offizo</li>
                <li>Leasing terms for teams and occupiers</li>
                <li>Mall connectivity &amp; tenant services overview</li>
              </ul>
              <p className="events-enquire-aside__tip">
                Include your team size or area requirement so we can suggest the right workspace
                at Magneto.
              </p>
            </aside>
            <div className="events-enquire-form-card">
              <header className="events-enquire-form-head">
                <span className="events-enquire-form-kicker">Enquiry form</span>
                <h2>Tell us about your workspace</h2>
                <p>Complete the details below and our leasing team will be in touch.</p>
              </header>
              <OfficeEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
