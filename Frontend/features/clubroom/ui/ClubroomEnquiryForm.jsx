"use client";

import { useState } from "react";
import Link from "next/link";
import { submitContactInquiry } from "@/features/contact/services/contact.service";
import { useSiteSettings } from "@/shared/state/SiteSettingsProvider";

export default function ClubroomEnquiryForm({ featuredNights = [] }) {
  const contact = useSiteSettings();
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const nightOptions = featuredNights.map((n) => n.title).filter(Boolean);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setSuccessMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const nightInterest = formData.get("nightInterest");
    const eventDate = formData.get("eventDate");
    const guestCount = formData.get("guestCount");
    const extra = formData.get("message");

    const messageParts = [
      nightInterest ? `Night / experience: ${nightInterest}` : null,
      eventDate ? `Preferred date: ${eventDate}` : null,
      guestCount ? `Party size: ${guestCount}` : null,
      extra ? `Details: ${extra}` : null,
    ].filter(Boolean);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone") || null,
      subject: formData.get("subject") || "Club Room enquiry at Avinash Magneto The Mall",
      inquiry_type: "club",
      message: messageParts.join("\n"),
    };

    try {
      const data = await submitContactInquiry(payload);
      setStatus("sent");
      setSuccessMessage(
        data?.message || "Thank you — our Club Room team will get back to you shortly."
      );
      form.reset();
      window.setTimeout(() => {
        setStatus("idle");
        setSuccessMessage("");
      }, 8000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message || "Could not send your enquiry. Please try again.");
    }
  }

  return (
    <div className="event-enquiry-form-wrap clubroom-enquiry-form-wrap">
      <form className="contact-form event-enquiry-form clubroom-enquiry-form" onSubmit={handleSubmit} noValidate>
        <fieldset className="events-enquire-form-group">
          <legend>Your details</legend>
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
        </fieldset>

        <fieldset className="events-enquire-form-group">
          <legend>Club Room preferences</legend>
          <div className="contact-form-row contact-form-row--pair">
            <label className="contact-field">
              <span>Experience of interest</span>
              <select name="nightInterest" className="contact-select" defaultValue="">
                <option value="" disabled>
                  Select an experience
                </option>
                {nightOptions.map((title) => (
                  <option key={title} value={title}>
                    {title}
                  </option>
                ))}
                <option value="Private celebration">Private celebration</option>
                <option value="Corporate evening">Corporate evening</option>
                <option value="Other Club Room enquiry">Other Club Room enquiry</option>
              </select>
            </label>
          </div>

          <div className="contact-form-row contact-form-row--pair">
            <label className="contact-field">
              <span>Preferred date</span>
              <input type="date" name="eventDate" />
            </label>
            <label className="contact-field">
              <span>Party size</span>
              <input type="number" name="guestCount" min="1" placeholder="e.g. 20" />
            </label>
          </div>
        </fieldset>

        <fieldset className="events-enquire-form-group">
          <legend>Your brief</legend>
          <label className="contact-field">
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              maxLength={200}
              placeholder="Birthday, corporate mixer, VIP night…"
            />
          </label>
          <label className="contact-field">
            <span>Tell us about your evening</span>
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Share timing, hospitality needs, music preferences, or any questions for our Club Room team."
            />
          </label>
        </fieldset>

        <div className="event-enquiry-form__actions">
          <button type="submit" className="event-enquiry-form__submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send Club Room enquiry"}
          </button>
          <p className="event-enquiry-form__note">
            Prefer to call?{" "}
            <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
            {" · "}
            <Link href="/contact">General contact</Link>
          </p>
        </div>

        {status === "sent" && successMessage ? (
          <p className="event-enquiry-form__success" role="status">
            {successMessage}
          </p>
        ) : null}
        {status === "error" && (
          <p className="event-enquiry-form__error" role="alert">
            {errorMessage}
          </p>
        )}
      </form>
    </div>
  );
}
