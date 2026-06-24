"use client";

import { useState } from "react";
import { useContactData } from "../state/useContactData";
import { submitContactInquiry } from "../services/contact.service";
import BrandPageLoading, { useBrandPageLoading } from "@/shared/components/BrandPageLoading";
import { useScrollReveal } from "@/shared/hooks/useScrollReveal";
import { useSiteSettings } from "@/shared/state/SiteSettingsProvider";
import PageBanner from "@/shared/components/PageBanner";
import { shouldUseBannerSlider } from "@/shared/utils/bannerDisplay";
import "@/styles/academia-public-pages.css";

export default function ContactPage() {
  const siteContact = useSiteSettings();
  const { isLoading, hero, bannerSlides, marquee, stats, reachInfo, bottomCta } = useContactData();
  const showPageLoader = useBrandPageLoading(isLoading);
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useScrollReveal(".contact-io", !showPageLoader, {
    rootMargin: "0px 0px -6% 0px",
    threshold: 0.08,
    revision: stats.length,
  });

  if (showPageLoader) {
    return <BrandPageLoading label="Loading contact" />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setSuccessMessage("");
    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone") || null,
      subject: formData.get("subject"),
      inquiry_type: formData.get("inquiryType"),
      message: formData.get("message"),
    };

    try {
      const data = await submitContactInquiry(payload);
      setStatus("sent");
      setSuccessMessage(
        data?.message || "Thank you for reaching out! Your inquiry has been submitted."
      );
      form.reset();
      window.setTimeout(() => {
        setStatus("idle");
        setSuccessMessage("");
      }, 8000);
    } catch (error) {
      console.error("Submission error:", error);
      setStatus("error");
      setErrorMessage(error.message || "Failed to submit. Please check the form data.");
    }
  }

  const bannerOnly = shouldUseBannerSlider(hero, bannerSlides, { contentDefault: true });

  return (
    <main className={`contact-page${bannerOnly ? " contact-page--banner-only" : ""}`}>
      <PageBanner
        pageId="contact"
        hero={hero}
        bannerSlides={bannerSlides}
        contentDefault={true}
        className="contact-page-banner page-image-banner"
        srHeading={hero?.title?.replace(/<[^>]+>/g, " ") || "Contact Avinash Magneto The Mall"}
        alt="Contact Avinash Magneto The Mall, Raipur"
        contentOverBanner={{
          className: "contact-hero",
          ariaLabel: "Contact Avinash Magneto Mall",
          bgClassName: "contact-hero-bg",
          scrimClassName: "contact-hero-scrim",
          innerClassName: "contact-hero-inner",
          children: (
            <>
              <div className="contact-hero-bokeh" aria-hidden="true" />
              <div className="contact-hero-grain" aria-hidden="true" />
              <div className="contact-hero-pills">
                <span className="contact-hero-season">{hero?.season_text}</span>
                <span className="contact-hero-dot" aria-hidden="true" />
                <span className="contact-hero-live">{hero?.languages_text}</span>
              </div>
              <p className="contact-hero-eyebrow">{hero?.eyebrow}</p>
              <h1 className="contact-hero-title" dangerouslySetInnerHTML={{ __html: hero?.title || "" }} />
              <p className="contact-hero-lead">{hero?.lead}</p>
              <div className="contact-hero-actions">
                <a className="contact-hero-btn contact-hero-btn--primary" href={hero?.btn1_link}>
                  {hero?.btn1_text}
                </a>
                <a className="contact-hero-btn contact-hero-btn--ghost" href={hero?.btn2_link}>
                  {hero?.btn2_text}
                </a>
              </div>
            </>
          ),
        }}
      />

      {marquee && marquee.length > 0 && (
        <div className="contact-marquee" aria-hidden="true">
          <div className="contact-marquee-inner">
            <div className="contact-marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="contact-marquee-group">
                  {marquee.map((label, i) => (
                    <span key={`${dup}-${i}`}>{label}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {stats && stats.length > 0 && (
        <section className="contact-stats" aria-label="At a glance">
          <div className="contact-container">
            <ul className="contact-stats-grid contact-io">
              {stats.map((stat, idx) => (
                <li key={stat.id || idx} className="contact-stat-card">
                  <span className="contact-stat-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" dangerouslySetInnerHTML={{ __html: stat.icon_svg }} />
                  </span>
                  <div>
                    <strong className="contact-stat-value">{stat.value}</strong>
                    <span className="contact-stat-label">{stat.label}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {reachInfo && (
        <section className="contact-body" aria-labelledby="contact-main-heading">
          <div className="contact-container">
            <header className="contact-body-head contact-io">
              <span className="contact-kicker">{reachInfo.connect_kicker}</span>
              <h2 id="contact-main-heading" className="contact-body-title">
                {reachInfo.connect_title}
              </h2>
              <p className="contact-body-lead">
                {reachInfo.connect_lead}
              </p>
            </header>

            <div className="contact-layout">
              <div id="contact-form" className="contact-form-column contact-io">
                <div className="contact-panel contact-form-panel">
                  <div className="contact-form-head">
                    <span className="contact-form-kicker">{reachInfo.form_kicker}</span>
                    <h3 className="contact-panel-title contact-panel-title--form">{reachInfo.form_title}</h3>
                    <p className="contact-panel-sub">{reachInfo.form_subtitle}</p>
                    <p className="contact-panel-note">
                      Submissions are saved securely for our guest services team—they are not shown publicly on this page.
                    </p>
                  </div>
                  <form className="contact-form" onSubmit={handleSubmit} noValidate>
                    <div className="contact-form-row contact-form-row--pair">
                      <label className="contact-field">
                        <span>Full name</span>
                        <input type="text" name="name" required autoComplete="name" placeholder="As on your ID or badge" />
                      </label>
                      <label className="contact-field">
                        <span>Email</span>
                        <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" />
                      </label>
                    </div>
                    <label className="contact-field">
                      <span>Phone</span>
                      <input type="tel" name="phone" autoComplete="tel" placeholder="Include country code" />
                    </label>
                    <label className="contact-field">
                      <span>Subject</span>
                      <input type="text" name="subject" required maxLength={200} placeholder="Short summary for our inbox" />
                    </label>
                    <label className="contact-field">
                      <span>Inquiry type</span>
                      <select name="inquiryType" className="contact-select" required defaultValue="">
                        <option value="" disabled>
                          Select inquiry type
                        </option>
                        <option value="visit">Visit, parking &amp; directions</option>
                        <option value="guest">Guest services &amp; concierge</option>
                        <option value="leasing">Leasing, retail &amp; F&amp;B</option>
                        <option value="events">Events, activations &amp; partnerships</option>
                        <option value="cinema">Cinemas &amp; private screenings</option>
                        <option value="club">Club Room &amp; nightlife</option>
                        <option value="offices">Offices &amp; workplace</option>
                        <option value="feedback">Feedback &amp; compliments</option>
                        <option value="other">Other</option>
                      </select>
                    </label>
                    <label className="contact-field">
                      <span>Message</span>
                      <textarea name="message" required rows={6} placeholder="Tell us dates, store names, or any reference numbers." />
                    </label>
                    <button type="submit" className="contact-submit" disabled={status === "submitting"}>
                      {status === "submitting" ? "Submitting..." : "Submit inquiry"}
                    </button>
                    {status === "sent" && successMessage ? (
                      <p className="contact-feedback" role="status">
                        {successMessage}
                      </p>
                    ) : null}
                    {status === "error" && (
                      <p className="contact-feedback contact-feedback--error" role="alert">
                        {errorMessage || "An error occurred. Please try again."}
                      </p>
                    )}
                  </form>
                </div>
              </div>

              <aside className="contact-aside" aria-label="Location and contact details">
                <div className="contact-aside-stack">
                  <div id="contact-reach" className="contact-panel contact-details-panel contact-io">
                    <span className="contact-aside-kicker">{reachInfo.reach_kicker}</span>
                    <h3 className="contact-panel-title contact-panel-title--aside">{reachInfo.reach_title}</h3>
                    <ul className="contact-details-list">
                      <li className="contact-detail">
                        <span className="contact-detail-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                          </svg>
                        </span>
                        <div>
                          <strong>Address</strong>
                          <p>{reachInfo.address}</p>
                        </div>
                      </li>
                      <li className="contact-detail">
                        <span className="contact-detail-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                          </svg>
                        </span>
                        <div>
                          <strong>Phone</strong>
                          <p>
                            <a href={reachInfo.phone ? `tel:${reachInfo.phone.replace(/[^+\d]/g, "")}` : "#"}>{reachInfo.phone}</a>
                          </p>
                        </div>
                      </li>
                      <li className="contact-detail">
                        <span className="contact-detail-icon" aria-hidden="true">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                          </svg>
                        </span>
                        <div>
                          <strong>Email</strong>
                          <p>
                            <a href={reachInfo.email ? `mailto:${reachInfo.email}` : "#"}>{reachInfo.email}</a>
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div id="contact-map" className="contact-panel contact-map contact-io">
                    <div className="contact-map-head">
                      <span className="contact-map-kicker">{reachInfo.map_kicker || "Arrival"}</span>
                      <h3 className="contact-map-title">{reachInfo.map_title || "Getting here"}</h3>
                      <p className="contact-map-lead">{reachInfo.map_lead}</p>
                    </div>
                    <div className="contact-map-frame">
                      <iframe
                        title="Avinash Magneto The Mall on Google Maps"
                        src={reachInfo.map_iframe_src || siteContact.googleMapsEmbed}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    </div>
                    <p className="contact-map-note">
                      <a href={siteContact.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                        Open in Google Maps
                      </a>
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      )}

      {bottomCta && (
        <section className="contact-bottom-cta contact-io" aria-label="Plan a private visit">
          <div className="contact-container">
            <div className="contact-bottom-inner">
              <div className="contact-bottom-copy">
                <span className="contact-kicker contact-kicker--on-dark">{bottomCta.kicker}</span>
                <h2 className="contact-bottom-title">{bottomCta.title}</h2>
                <p className="contact-bottom-text">{bottomCta.text}</p>
              </div>
              <a className="contact-bottom-btn" href={bottomCta.btn_link}>
                {bottomCta.btn_text}
              </a>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
