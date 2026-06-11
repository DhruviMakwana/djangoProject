"use client";

import { useState } from "react";
import Link from "next/link";
import { submitContactInquiry } from "@/features/contact/services/contact.service";
import { SITE_CONTACT } from "@/shared/config/siteContact";

export default function ServicesEnquiryForm({ services = [] }) {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const serviceInterest = formData.get("serviceInterest");
    const visitDate = formData.get("visitDate");
    const extra = formData.get("message");

    const messageParts = [
      serviceInterest ? `Service: ${serviceInterest}` : null,
      visitDate ? `Visit date: ${visitDate}` : null,
      extra ? String(extra) : null,
    ].filter(Boolean);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone") || null,
      subject: formData.get("subject") || "Guest services enquiry at Magneto The Mall",
      inquiry_type: "guest",
      message: messageParts.join("\n"),
    };

    try {
      await submitContactInquiry(payload);
      setStatus("sent");
      form.reset();
      window.setTimeout(() => setStatus("idle"), 6000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message || "Could not send your enquiry. Please try again.");
    }
  }

  return (
    <section className="services-enquiry" aria-labelledby="services-enquiry-heading">
      <div className="services-enquiry__inner">
        <header className="services-enquiry__head">
          <span className="services-enquiry__kicker">Need assistance?</span>
          <h2 id="services-enquiry-heading">Guest services enquiry</h2>
          <p>
            Parking, wheelchair access, lost &amp; found, kids safety bands, and more — tell us what you need and our
            team will follow up.
          </p>
        </header>

        <form className="contact-form services-enquiry__form" onSubmit={handleSubmit} noValidate>
          <div className="contact-form-row contact-form-row--pair">
            <label className="contact-field">
              <span>Full name</span>
              <input type="text" name="name" required autoComplete="name" placeholder="Your name" />
            </label>
            <label className="contact-field">
              <span>Email</span>
              <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" />
            </label>
          </div>

          <label className="contact-field">
            <span>Phone</span>
            <input type="tel" name="phone" autoComplete="tel" placeholder="Mobile number" />
          </label>

          <label className="contact-field">
            <span>Service</span>
            <select name="serviceInterest" className="contact-select" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {services.map((item) => (
                <option key={item.id || item.title} value={item.title}>
                  {item.title}
                </option>
              ))}
              <option value="Other guest service">Other guest service</option>
            </select>
          </label>

          <div className="contact-form-row contact-form-row--pair">
            <label className="contact-field">
              <span>Visit date (optional)</span>
              <input type="date" name="visitDate" />
            </label>
            <label className="contact-field">
              <span>Subject</span>
              <input type="text" name="subject" maxLength={200} placeholder="How can we help?" />
            </label>
          </div>

          <label className="contact-field">
            <span>Your message</span>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="Share timing, location in the mall, or any special assistance you need."
            />
          </label>

          <div className="services-enquiry__actions">
            <button type="submit" className="services-enquiry__submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending…" : "Send enquiry"}
            </button>
            <p className="services-enquiry__note">
              Or call{" "}
              <a href={`tel:${SITE_CONTACT.phoneTel}`}>{SITE_CONTACT.phoneDisplay}</a>
              {" · "}
              <Link href="/contact">Full contact form</Link>
            </p>
          </div>

          {status === "sent" && (
            <p className="services-enquiry__success" role="status">
              Thank you — your enquiry has been saved. Our guest services team will reply shortly.
            </p>
          )}
          {status === "error" && (
            <p className="services-enquiry__error" role="alert">
              {errorMessage}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
